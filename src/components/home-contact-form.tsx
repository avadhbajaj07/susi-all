"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export function HomeContactForm() {
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMsg, setFormMsg] = useState("");
  const [formStatus, setFormStatus] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || !isHumanVerified || !formName || !formEmail || !formMsg || isSubmitting) return;

    setIsSubmitting(true);
    setFormStatus("Sending message to Susi Davies...");

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "home",
          website: honeypot,
          startedAt: formStartedAt,
          fields: { name: formName, email: formEmail, message: formMsg, subscribeNewsletter },
        }),
      });
      if (!response.ok) throw new Error("Website enquiry was not accepted");

      setFormStatus(
        "Thank you for your query! An automated confirmation has been sent to your email, and our team will connect with you within 24 hours."
      );
      setFormStartedAt(Date.now());
      setFormName("");
      setFormEmail("");
      setFormMsg("");
    } catch (err: any) {
      console.error("Website enquiry failed:", err);
      setFormStatus("We could not send your message. Please wait a moment and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-form-card">
      <span className="eyebrow">Get in touch</span>
      <h2 className="section-heading" style={{ fontSize: 34, marginBottom: 12 }}>
        Ready to Transform Your Life?
      </h2>
      <p className="body-text" style={{ fontSize: 15, marginBottom: 24, color: "#6B7A70" }}>
        Send a message directly to Susi Davies to inquire about private sessions, mentoring, or retreat availability.
      </p>

      {formStatus && (
        <div
          style={{
            padding: "12px 16px",
            borderRadius: 10,
            backgroundColor: "#54BC3318",
            border: "1px solid #45A027",
            color: "#45A027",
            fontSize: 14,
            marginBottom: 18,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <CheckCircle size={16} />
          <span>{formStatus}</span>
        </div>
      )}

      <form onSubmit={handleContactSubmit}>
        <div className="form-group" style={{ marginBottom: 14 }}>
          <input
            type="text"
            className="form-input"
            placeholder="Your full name"
            required
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 14 }}>
          <input
            type="email"
            className="form-input"
            placeholder="Your email address"
            required
            value={formEmail}
            onChange={(e) => setFormEmail(e.target.value)}
          />
        </div>
        <div className="form-group" style={{ marginBottom: 20 }}>
          <textarea
            className="form-textarea"
            rows={4}
            placeholder="Your message or inquiry..."
            required
            value={formMsg}
            onChange={(e) => setFormMsg(e.target.value)}
          ></textarea>
        </div>
        {/* Honeypot field for bot protection */}
        <input
          type="text"
          name="website_hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        {/* Newsletter Subscription Opt-in */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 10,
            marginBottom: 12,
            padding: "10px 14px",
            backgroundColor: "#FAFBFB",
            borderRadius: 10,
            border: "1px solid #E2DDD3",
          }}
        >
          <input
            type="checkbox"
            id="subCheckHome"
            checked={subscribeNewsletter}
            onChange={(e) => setSubscribeNewsletter(e.target.checked)}
            style={{ width: 18, height: 18, marginTop: 2, cursor: "pointer", accentColor: "#2691BA" }}
          />
          <label
            htmlFor="subCheckHome"
            style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500, lineHeight: 1.45 }}
          >
            Subscribe to Susi Davies&apos; Newsletter &amp; Monthly Movement Insights (optional — see{" "}
            <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
              Privacy Policy
            </Link>
            ).
          </label>
        </div>

        {/* Anti-Spam Human Verification */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 18,
            padding: "10px 14px",
            backgroundColor: "#F4F7F6",
            borderRadius: 10,
            border: "1px solid #E2DDD3",
          }}
        >
          <input
            type="checkbox"
            id="humanCheckHome"
            required
            checked={isHumanVerified}
            onChange={(e) => setIsHumanVerified(e.target.checked)}
            style={{ width: 18, height: 18, cursor: "pointer", accentColor: "#2691BA" }}
          />
          <label htmlFor="humanCheckHome" style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500 }}>
            🔒 I am human (Not a spam robot)
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !isHumanVerified}
          className="btn-pill btn-pill-cyan"
          style={{ width: "100%", padding: "16px", fontSize: 15, opacity: isSubmitting || !isHumanVerified ? 0.7 : 1 }}
        >
          {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE TO SUSI"}
        </button>
        <p style={{ fontSize: 12, color: "var(--muted)", textAlign: "center", marginTop: 12, marginBottom: 0 }}>
          By submitting this form, you acknowledge our{" "}
          <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  );
}
