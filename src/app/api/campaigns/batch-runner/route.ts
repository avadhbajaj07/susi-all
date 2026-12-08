import { NextResponse } from "next/server";
import { renderSusiEmailTemplate } from "@/lib/email-template";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatQueuedBody(body: string) {
  const trimmed = body.trim();
  if (trimmed.startsWith("<div") || trimmed.startsWith("<section") || trimmed.startsWith("<table")) {
    return trimmed;
  }
  return `<div style="white-space: pre-line;">${escapeHtml(body)}</div>`;
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.NEXT_PUBLIC_RESEND_API_KEY;

export async function GET() {
  try {
    const todayStr = new Date().toISOString().split("T")[0];

    if (!SUPABASE_KEY || !RESEND_API_KEY) {
      return NextResponse.json({ error: "Missing required API keys" }, { status: 500 });
    }

    // 1. Query pending emails scheduled for today or earlier
    const resQueue = await fetch(
      `${SUPABASE_URL}/rest/v1/email_campaign_queue?status=eq.pending&scheduled_date=lte.${todayStr}&limit=80&order=batch_number.asc,created_at.asc`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        cache: "no-store",
      }
    );

    if (!resQueue.ok) {
      return NextResponse.json({ error: "Failed to fetch email queue from Supabase" }, { status: 500 });
    }

    const pendingQueue: any[] = await resQueue.json();

    if (!Array.isArray(pendingQueue) || pendingQueue.length === 0) {
      return NextResponse.json({
        success: true,
        message: "No pending email batches scheduled for today.",
        dispatchedCount: 0,
        timestamp: new Date().toISOString(),
      });
    }

    let sentCount = 0;
    let failedCount = 0;
    const details: string[] = [];

    for (const item of pendingQueue) {
      try {
        const unsubscribeUrl = `https://susidavies.com/api/subscribers/unsubscribe?email=${encodeURIComponent(item.recipient_email)}`;
        // Send email via Resend API using the branded Susi Davies template
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: `${item.from_name || "Susi Davies"} <hello@susidavies.com>`,
            to: [item.recipient_email],
            subject: item.subject,
            headers: {
              "List-Unsubscribe": `<${unsubscribeUrl}>`,
              "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
            },
            html: renderSusiEmailTemplate({
              title: item.subject,
              bodyHtml: formatQueuedBody(item.body || ""),
              recipientEmail: item.recipient_email,
              headerImage: item.image_url || undefined,
            }),
          }),
        });

        if (emailRes.ok) {
          sentCount++;
          details.push(`✓ ${item.recipient_email} (Sent)`);

          // Update Supabase queue item status to 'sent'
          await fetch(`${SUPABASE_URL}/rest/v1/email_campaign_queue?id=eq.${item.id}`, {
            method: "PATCH",
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              status: "sent",
              sent_at: new Date().toISOString(),
            }),
          }).catch(() => {});
        } else {
          failedCount++;
          const errData = await emailRes.json().catch(() => ({}));
          const errMsg = errData.message || `HTTP ${emailRes.status}`;
          details.push(`✗ ${item.recipient_email} (${errMsg})`);

          // Update Supabase queue item status to 'failed'
          await fetch(`${SUPABASE_URL}/rest/v1/email_campaign_queue?id=eq.${item.id}`, {
            method: "PATCH",
            headers: {
              apikey: SUPABASE_KEY,
              Authorization: `Bearer ${SUPABASE_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              status: "failed",
              error_message: errMsg,
            }),
          }).catch(() => {});
        }
      } catch (err: any) {
        failedCount++;
        details.push(`✗ ${item.recipient_email} (${err.message})`);
      }
    }

    return NextResponse.json({
      success: true,
      message: `Daily batch runner executed. ${sentCount} sent, ${failedCount} failed out of ${pendingQueue.length} queued.`,
      dispatchedCount: sentCount,
      failedCount,
      totalProcessed: pendingQueue.length,
      timestamp: new Date().toISOString(),
      details,
    });
  } catch (err: any) {
    console.error("GET /api/campaigns/batch-runner error:", err);
    return NextResponse.json({ error: err.message || "Batch runner failed" }, { status: 500 });
  }
}

export async function POST() {
  return GET();
}
