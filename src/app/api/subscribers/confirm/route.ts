import { NextResponse } from "next/server";
import { updateSupabaseContactStatus } from "@/lib/supabase-api";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bszyzttyashekzqmehxg.supabase.co";
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email")?.toLowerCase().trim();

    if (!email || !email.includes("@")) {
      return new Response(
        `<!DOCTYPE html><html><body style="font-family: Georgia, serif; text-align: center; padding: 60px 20px; color: #1C313A;"><h2>Invalid Confirmation Link</h2><p>The confirmation link appears incomplete.</p><p><a href="https://susidavies.com" style="color: #2691BA;">Return to susidavies.com</a></p></body></html>`,
        { headers: { "Content-Type": "text/html" } }
      );
    }

    if (SUPABASE_KEY) {
      await fetch(`${SUPABASE_URL}/rest/v1/contacts?email=eq.${encodeURIComponent(email)}`, {
        method: "PATCH",
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: "Subscribed",
          consent_marketing: true,
          consent_at: new Date().toISOString(),
        }),
      });
    }

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Subscription Confirmed — Susi Davies</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #FAF8F5;
      font-family: Georgia, serif;
      color: #1A252C;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .card {
      background: #ffffff;
      max-width: 520px;
      margin: 20px;
      padding: 40px 32px;
      border-radius: 20px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
      text-align: center;
      border: 1px solid #E2DDD3;
    }
    .icon {
      font-size: 40px;
      color: #27AE60;
      margin-bottom: 16px;
    }
    h1 {
      font-size: 26px;
      color: #2691BA;
      font-weight: normal;
      margin: 0 0 14px;
    }
    p {
      color: #556B73;
      font-size: 15px;
      line-height: 1.6;
      margin: 0 0 24px;
    }
    .btn {
      display: inline-block;
      background-color: #2691BA;
      color: #ffffff;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: 100px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 14px;
      font-weight: 600;
      letter-spacing: 0.5px;
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="icon">✓</div>
    <h1>Subscription Confirmed</h1>
    <p>Thank you for confirming your email (<strong>${email}</strong>). You are now subscribed to Susi Davies' Journal and will receive practice notes, workshop updates, and retreat details directly in your inbox.</p>
    <a href="https://susidavies.com" class="btn">Return to Susi Davies</a>
  </div>
</body>
</html>`;

    return new Response(html, { headers: { "Content-Type": "text/html" } });
  } catch (err: any) {
    return new Response(
      `<!DOCTYPE html><html><body style="font-family: Georgia, serif; text-align: center; padding: 60px 20px;"><h2>Confirmation Error</h2><p>${err.message}</p></body></html>`,
      { headers: { "Content-Type": "text/html" } }
    );
  }
}
