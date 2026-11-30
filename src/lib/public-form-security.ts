import "server-only";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const requestLog = new Map<string, number[]>();

export const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com",
  "guerrillamail.com",
  "tempmail.com",
  "yopmail.com",
  "trashmail.com",
  "10minutemail.com",
  "dispostable.com",
  "sharklasers.com",
  "getairmail.com",
  "mohmal.com",
  "temp-mail.org",
  "fakeinbox.com",
  "burnermail.io",
  "throwawaymail.com",
  "tempail.com",
  "mytemp.email",
  "generator.email",
  "dropmail.me",
  "nada.ltd",
  "inboxkitten.com",
  "crazymailing.com",
  "maildrop.cc",
]);

export function getClientIp(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

export function isAllowedPublicOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host")?.split(":")[0].toLowerCase();
  if (!origin || !host) return false;

  try {
    const originUrl = new URL(origin);
    if (originUrl.hostname === "localhost" || originUrl.hostname === "127.0.0.1") {
      return host === "localhost" || host === "127.0.0.1";
    }
    return (
      originUrl.protocol === "https:" &&
      originUrl.hostname === host &&
      (host === "susidavies.com" || host === "www.susidavies.com" || host.endsWith(".vercel.app"))
    );
  } catch {
    return false;
  }
}

export function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (requestLog.get(ip) || []).filter((timestamp) => now - timestamp < WINDOW_MS);
  recent.push(now);
  requestLog.set(ip, recent);

  if (requestLog.size > 2_000) {
    for (const [key, timestamps] of requestLog) {
      if (!timestamps.some((timestamp) => now - timestamp < WINDOW_MS)) requestLog.delete(key);
    }
  }

  return recent.length > MAX_REQUESTS_PER_WINDOW;
}

export function cleanText(value: unknown, maxLength: number) {
  return typeof value === "string"
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, maxLength)
    : "";
}

export function isValidEmail(value: string) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value);
}

export function isDisposableEmail(email: string): boolean {
  if (!email || !email.includes("@")) return false;
  const domain = email.split("@")[1]?.toLowerCase().trim();
  return DISPOSABLE_EMAIL_DOMAINS.has(domain);
}

export function isHoneypotTriggered(payload: Record<string, unknown>): boolean {
  if (!payload || typeof payload !== "object") return false;
  const hpFields = ["website", "hp_field", "company", "fax_number", "url"];
  for (const field of hpFields) {
    const val = payload[field];
    if (typeof val === "string" && val.trim().length > 0) {
      return true;
    }
  }
  return false;
}

export function looksLikeAutomatedJunk(name: string, email: string, message: string = "") {
  const compactMessage = message.replace(/\s/g, "");
  const noWordBreaks = message.length >= 12 && !/\s/.test(message);
  const mixedRandomCase = /[a-z]/.test(message) && /[A-Z]/.test(message);
  const longConsonantRun = /[bcdfghjklmnpqrstvwxyz]{6,}/i.test(compactMessage);

  // Machine-like gibberish name check (e.g. Jsaorlfr Ohdkadyt, Xciph Zsmbubrf)
  const parts = name.split(/\s+/).filter(Boolean);
  const randomName = parts.some((part) => {
    if (/[bcdfghjklmnpqrstvwxyz]{5,}/i.test(part)) return true;
    const vowels = (part.match(/[aeiou]/gi) || []).length;
    return part.length >= 6 && vowels <= 1;
  });

  // Machine-like email: multiple dots and numbers (e.g. che.r.y.lc.ole.m.an.q.f.h4.9.2@gmail.com)
  const emailUsername = (email.split("@")[0] || "").toLowerCase();
  const dotCount = (emailUsername.match(/\./g) || []).length;
  const machineLikeEmail = dotCount >= 3;

  if (randomName || machineLikeEmail || isDisposableEmail(email)) {
    return true;
  }

  return Number(noWordBreaks) + Number(mixedRandomCase && longConsonantRun) + Number(randomName) + Number(machineLikeEmail) >= 2;
}

export function isPlausibleFormTiming(startedAt: unknown) {
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) return false;
  const elapsed = Date.now() - startedAt;
  return elapsed >= 2_000 && elapsed <= 2 * 60 * 60 * 1000;
}

export async function verifyTurnstileToken(token: string | undefined, ip?: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // If Turnstile is not enabled in environment, permit submission
  if (!secret) return true;
  if (!token) return false;

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    });
    const data = await res.json();
    return !!data.success;
  } catch {
    return true;
  }
}
