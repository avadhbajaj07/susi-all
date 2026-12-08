"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CheckCircle2, MailX } from "lucide-react";

function UnsubscribeContent() {
  const searchParams = useSearchParams();
  const initialEmail = searchParams.get("email") || "";
  const statusParam = searchParams.get("status");

  const [email, setEmail] = useState(initialEmail);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    statusParam === "done" ? "done" : "idle"
  );
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (statusParam === "done" && initialEmail) {
      setStatus("done");
      setEmail(initialEmail);
    }
  }, [statusParam, initialEmail]);

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === "submitting") return;
    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/subscribers/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to unsubscribe right now.");
      setStatus("done");
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message || "Unable to unsubscribe right now.");
    }
  };

  return (
    <div className="container-narrow" style={{ paddingTop: 60, paddingBottom: 80 }}>
      <div className="contact-form-card" style={{ maxWidth: 620, margin: "0 auto", textAlign: "center" }}>
          {status === "done" ? (
            <div>
              <div
                style={{
                  margin: "0 auto 16px",
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "rgba(38,145,186,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--blue)",
                }}
              >
                <CheckCircle2 size={32} />
              </div>
              <h2 className="section-heading" style={{ fontSize: 32, marginBottom: 12 }}>
                You Are Unsubscribed
              </h2>
              <p className="body-text" style={{ marginBottom: 24 }}>
                {email ? (
                  <>
                    <strong>{email}</strong> has been removed from Susi Davies&apos; newsletter mailing list. You will no longer receive newsletter broadcasts.
                  </>
                ) : (
                  "Your email address has been removed from Susi Davies' newsletter mailing list."
                )}
              </p>
              <Link href="/" className="btn-pill btn-pill-cyan">
                Return to Home Page
              </Link>
            </div>
          ) : (
            <div>
              <div
                style={{
                  margin: "0 auto 16px",
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  background: "rgba(38,145,186,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--blue)",
                }}
              >
                <MailX size={26} />
              </div>
              <h2 className="section-heading" style={{ fontSize: 32, marginBottom: 12 }}>
                Unsubscribe from Newsletter
              </h2>
              <p className="body-text" style={{ marginBottom: 24 }}>
                Enter your email address below to unsubscribe from Susi Davies&apos; Journal and monthly newsletter updates.
              </p>

              <form onSubmit={handleUnsubscribe} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <input
                  type="email"
                  required
                  className="form-input"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {status === "error" && (
                  <p style={{ color: "#C0392B", fontSize: 14, margin: 0 }}>{message}</p>
                )}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn-pill btn-pill-cyan"
                  style={{ width: "100%" }}
                >
                  {status === "submitting" ? "UPDATING PREFERENCES..." : "UNSUBSCRIBE"}
                </button>
              </form>
              <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 18, marginBottom: 0 }}>
                Read our{" "}
                <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                  Privacy Policy
                </Link>{" "}
                or return to{" "}
                <Link href="/blog" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                  Susi&apos;s Journal
                </Link>
                .
              </p>
            </div>
        )}
      </div>
    </div>
  );
}

export function UnsubscribeClient() {
  return (
    <main>
      <SiteHeader />

      <section className="page-banner" style={{ minHeight: 240, padding: "50px 20px" }}>
        <div>
          <h1>Newsletter Preferences</h1>
        </div>
        <span className="page-banner-arrow">⌄</span>
      </section>

      <Suspense fallback={<div className="container-narrow" style={{ minHeight: "40vh", display: "grid", placeItems: "center" }}>Loading...</div>}>
        <UnsubscribeContent />
      </Suspense>

      <SiteFooter />
    </main>
  );
}
