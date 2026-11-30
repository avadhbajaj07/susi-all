import { NextResponse } from "next/server";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const RESEND_API_KEY = process.env.RESEND_API_KEY || process.env.NEXT_PUBLIC_RESEND_API_KEY;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const campaignId = searchParams.get("campaignId");

    if (!SUPABASE_KEY) {
      return NextResponse.json({ error: "Supabase key missing" }, { status: 500 });
    }

    // 1. Fetch suppression list from Resend to know bounced emails
    const bouncedEmails = new Set<string>();
    if (RESEND_API_KEY) {
      try {
        const suppRes = await fetch("https://api.resend.com/suppressions", {
          headers: { Authorization: `Bearer ${RESEND_API_KEY}` },
          cache: "no-store",
        });
        if (suppRes.ok) {
          const suppData = await suppRes.json();
          if (Array.isArray(suppData?.data)) {
            suppData.data.forEach((s: any) => {
              if (s.email) bouncedEmails.add(s.email.toLowerCase().trim());
            });
          }
        }
      } catch (err) {
        console.error("Resend suppression fetch error:", err);
      }
    }

    // 2. Fetch queue items from Supabase
    let queryUrl = `${SUPABASE_URL}/rest/v1/email_campaign_queue?select=*&order=batch_number.asc,created_at.asc&limit=5000`;
    if (campaignId && campaignId !== "all") {
      queryUrl = `${SUPABASE_URL}/rest/v1/email_campaign_queue?campaign_id=eq.${encodeURIComponent(campaignId)}&select=*&order=batch_number.asc,created_at.asc&limit=5000`;
    }

    const resQueue = await fetch(queryUrl, {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      cache: "no-store",
    });

    if (!resQueue.ok) {
      return NextResponse.json({ error: "Failed to fetch delivery logs" }, { status: 500 });
    }

    let rows: any[] = await resQueue.json();

    // If no exact match on campaign_id, fetch all or fallback to contacts
    if ((!rows || rows.length === 0) && campaignId && campaignId !== "all") {
      const fallbackRes = await fetch(`${SUPABASE_URL}/rest/v1/email_campaign_queue?select=*&order=created_at.desc&limit=5000`, {
        headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
      });
      if (fallbackRes.ok) {
        const allQueue = await fallbackRes.json();
        rows = allQueue.filter((q: any) => q.campaign_id === campaignId || q.subject?.includes(campaignId));
      }
    }

    // Build recipient list and summary
    let deliveredCount = 0;
    let sentCount = 0;
    let bouncedCount = 0;
    let failedCount = 0;
    let pendingCount = 0;

    const recipients = (rows || []).map((item) => {
      const cleanEmail = (item.recipient_email || "").toLowerCase().trim();
      const isBounced = bouncedEmails.has(cleanEmail);

      let status = item.status || "pending";
      let reason = item.error_message || "-";

      if (isBounced) {
        status = "bounced";
        reason = "Hard bounced or suppressed by mail server";
        bouncedCount++;
      } else if (status === "sent") {
        status = "delivered";
        deliveredCount++;
        sentCount++;
      } else if (status === "failed") {
        failedCount++;
      } else if (status === "pending") {
        pendingCount++;
        reason = `Scheduled for Batch ${item.batch_number || 1} (${item.scheduled_date || "Upcoming"})`;
      }

      return {
        id: item.id,
        email: item.recipient_email,
        batch: item.batch_number || 1,
        status, // delivered, sent, bounced, failed, pending
        timestamp: item.sent_at || item.created_at || item.scheduled_date,
        reason,
      };
    });

    const summary = {
      total: recipients.length,
      delivered: deliveredCount,
      sent: sentCount,
      bounced: bouncedCount,
      failed: failedCount,
      pending: pendingCount,
    };

    const firstItem = rows?.[0] || {};

    return NextResponse.json({
      campaign: {
        id: firstItem.campaign_id || campaignId || "CMP-REPORT",
        subject: firstItem.subject || "Email Broadcast Campaign",
        created_at: firstItem.created_at,
        from_name: firstItem.from_name || "Susi Davies",
      },
      summary,
      recipients,
    });
  } catch (err: any) {
    console.error("Delivery report error:", err);
    return NextResponse.json({ error: err.message || "Failed to generate delivery report" }, { status: 500 });
  }
}
