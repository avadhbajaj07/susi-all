import { NextResponse } from "next/server";
import { updateSupabaseContactStatus } from "@/lib/supabase-api";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function markUnsubscribed(rawEmail: string) {
  const email = rawEmail.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(email)) {
    return { ok: false, email: "" };
  }

  await updateSupabaseContactStatus(email, "Unsubscribed");

  if (SUPABASE_KEY) {
    // Also update status field directly in contacts and newsletter_subscribers where present
    await fetch(`${SUPABASE_URL}/rest/v1/contacts?email=eq.${encodeURIComponent(email)}`, {
      method: "PATCH",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        status: "Unsubscribed",
        consent_marketing: false,
      }),
    }).catch(() => {});

    const contactRes = await fetch(
      `${SUPABASE_URL}/rest/v1/contacts?email=eq.${encodeURIComponent(email)}&select=id&limit=1`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
        },
        cache: "no-store",
      }
    ).catch(() => null);

    if (contactRes?.ok) {
      const rows = await contactRes.json().catch(() => []);
      const contactId = Array.isArray(rows) ? rows[0]?.id : undefined;
      if (contactId) {
        await fetch(`${SUPABASE_URL}/rest/v1/newsletter_subscribers?contact_id=eq.${contactId}`, {
          method: "PATCH",
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: "unsubscribed",
          }),
        }).catch(() => {});
      }
    }
  }

  return { ok: true, email };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = searchParams.get("email") || "";
  const result = await markUnsubscribed(email);

  if (!result.ok) {
    return NextResponse.redirect(new URL("/unsubscribe?status=invalid", req.url));
  }

  return NextResponse.redirect(
    new URL(`/unsubscribe?email=${encodeURIComponent(result.email)}&status=done`, req.url)
  );
}

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let email = "";
    if (contentType.includes("application/json")) {
      const body = await req.json().catch(() => ({}));
      email = typeof body.email === "string" ? body.email : "";
    } else {
      const { searchParams } = new URL(req.url);
      email = searchParams.get("email") || "";
    }

    const result = await markUnsubscribed(email);
    if (!result.ok) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    return NextResponse.json({ success: true, email: result.email });
  } catch (err) {
    console.error("Unsubscribe error:", err);
    return NextResponse.json({ error: "Unable to process unsubscribe request." }, { status: 500 });
  }
}
