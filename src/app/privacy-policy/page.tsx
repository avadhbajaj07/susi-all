import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Susi Davies (susidavies.com) under the Swiss Federal Act on Data Protection (FADP) and EU GDPR, covering forms, newsletters, hosting, and your rights.",
  alternates: {
    canonical: "https://susidavies.com/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Susi Davies",
    description:
      "How Susi Davies handles personal data, contact forms, bookings, and newsletter subscriptions under Swiss FADP and GDPR.",
    url: "https://susidavies.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <SiteHeader />

      <section className="page-banner" style={{ minHeight: 260, padding: "60px 20px" }}>
        <div>
          <h1>Privacy Policy</h1>
        </div>
        <span className="page-banner-arrow">⌄</span>
      </section>

      <div className="container-narrow" style={{ paddingTop: 60, paddingBottom: 80 }}>
        <div
          style={{
            backgroundColor: "#FFF8E7",
            border: "1px solid #E6C677",
            borderRadius: 12,
            padding: "14px 18px",
            marginBottom: 32,
            fontSize: 13.5,
            color: "#5C4711",
          }}
        >
          <strong>Draft Notice (Pending Client Confirmation):</strong> This Privacy Policy accurately documents the technical infrastructure currently running on <code>susidavies.com</code> (Vercel, Supabase, and Resend) under Swiss FADP and GDPR, and awaits final review by Susi Davies.
        </div>

        <article className="contact-form-card" style={{ padding: "42px 38px", gap: 22 }}>
          <section>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Swiss FADP (revDSG) &amp; EU GDPR</span>
            <h2 className="section-heading" style={{ fontSize: 34, marginTop: 8, marginBottom: 14 }}>
              Data Protection &amp; Privacy Notice
            </h2>
            <p className="body-text">
              We take the protection of your personal data seriously. This Privacy Policy explains what personal data{" "}
              <strong>{site.name}</strong> collects when you visit{" "}
              <Link href="/" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                susidavies.com
              </Link>
              , submit a contact or booking request, or subscribe to our newsletter, and how your data is processed in accordance with the Swiss Federal Act on Data Protection (FADP / revDSG) and, where applicable, the EU General Data Protection Regulation (GDPR).
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>1. Data Controller</h3>
            <p className="body-text">
              <strong>{site.name}</strong> (Susi Davies Studio)
              <br />
              {site.address}, Switzerland
              <br />
              Email:{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.email}
              </a>
              <br />
              Phone:{" "}
              <a href={`tel:${site.phone}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.phone}
              </a>
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>2. Contact, Booking &amp; Registration Forms</h3>
            <p className="body-text">
              When you submit a contact enquiry, private session request, online class reservation, workshop registration, retreat enquiry, app question, or blog comment, we process the information you provide:
            </p>
            <ul className="bullet-list" style={{ marginBottom: 16 }}>
              <li>Name and email address</li>
              <li>Phone / WhatsApp number (when entered on booking or workshop forms)</li>
              <li>Session preferences, dates, optional location, and message or injury/goal notes you voluntarily share</li>
              <li>Technical spam-prevention metadata (IP address and country region header used transiently for rate limiting and security notices)</li>
            </ul>
            <p className="body-text">
              <strong>Purpose &amp; Legal Basis:</strong> To respond to your inquiry, arrange and confirm sessions or events, and protect forms against automated spam (contractual / pre-contractual measures and legitimate interest in secure website operation).
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>3. Newsletter Subscriptions &amp; Consent</h3>
            <p className="body-text">
              You may subscribe to Susi Davies&apos; Journal &amp; Newsletter either through the dedicated subscription form on our Journal page or by actively checking the optional newsletter consent box on our contact and booking forms. Subscriptions are never pre-checked as a condition for submitting an inquiry.
            </p>
            <p className="body-text">
              <strong>Double Opt-In &amp; Unsubscribe:</strong> Upon subscribing on the Journal page, you receive a confirmation email with a verification link to confirm your email address. You can withdraw your consent and unsubscribe at any time via the{" "}
              <Link href="/unsubscribe" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Unsubscribe page
              </Link>
              , the unsubscribe link included in our newsletter emails, or by emailing{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.email}
              </a>
              .
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>4. Website Hosting &amp; Service Providers Actually Used</h3>
            <p className="body-text">
              To operate <code>susidavies.com</code> reliably and securely, we use only the following technical service providers (data processors):
            </p>
            <ul className="bullet-list" style={{ marginBottom: 16 }}>
              <li>
                <strong>Vercel Inc. (Hosting &amp; Edge Delivery):</strong> Hosts the Next.js website and serverless API endpoints, processing standard server/HTTP request metadata (such as IP address and request country header) necessary to deliver pages and mitigate abuse.
              </li>
              <li>
                <strong>Supabase (Database &amp; Content Storage):</strong> Stores published journal articles, moderated reader comments, newsletter subscriber records (email, name, segment, opt-in status, and consent timestamp), and email dispatch logs.
              </li>
              <li>
                <strong>Resend (Transactional &amp; Newsletter Email Delivery):</strong> Dispatches booking/inquiry confirmations, newsletter confirmation links, and newsletters, and tracks delivery/bounce/suppression status so invalid addresses are not repeatedly emailed.
              </li>
            </ul>
            <p className="body-text">
              <em>Note on Legacy Platforms:</em> Although earlier versions of this website were previously built on Wix, the live site at <code>susidavies.com</code> currently runs on Vercel, Supabase, and Resend—not Wix. Fonts are self-hosted directly from the site so your browser does not send font requests to external servers.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>5. Cookies, Analytics &amp; Third-Party Links</h3>
            <p className="body-text">
              <strong>Cookies &amp; Trackers:</strong> This public website currently does <strong>not</strong> use Google Analytics, Meta/Facebook Pixel, advertising trackers, or behavioral profiling cookies. Only strictly necessary technical storage or anti-spam checks required for secure form operation may occur.
            </p>
            <p className="body-text">
              <strong>WhatsApp Contact Button:</strong> Clicking a WhatsApp link (<code>wa.me</code>) opens WhatsApp as an external third-party service governed by WhatsApp&apos;s own privacy policy. No data is transmitted to WhatsApp unless you choose to click that link.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>6. Data Storage, Cross-Border Transfers &amp; Retention</h3>
            <p className="body-text">
              Data processed through Vercel, Supabase, and Resend may be processed in Switzerland, the EEA, or other countries (including the United States) subject to recognized safeguards such as the Swiss-U.S. Data Privacy Framework or Standard Contractual Clauses (SCCs). We retain personal data only as long as necessary to fulfill the purpose for which it was collected, maintain your active newsletter subscription, or comply with statutory Swiss retention obligations (e.g., accounting records).
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>7. Your Privacy Rights</h3>
            <p className="body-text">
              Under the Swiss FADP and, where applicable, the EU GDPR, you have the right to:
            </p>
            <ul className="bullet-list" style={{ marginBottom: 16 }}>
              <li>Request information about and access to your personal data we process</li>
              <li>Request correction of inaccurate or incomplete personal data</li>
              <li>Request deletion (&ldquo;right to be forgotten&rdquo;) or restriction of processing, unless statutory retention duties apply</li>
              <li>Receive your data in a portable format or request transfer where applicable</li>
              <li>Withdraw consent at any time (with future effect) and object to direct marketing</li>
              <li>Lodge a complaint with the Swiss Federal Data Protection and Information Commissioner (FDPIC / EDÖB) or your local EU supervisory authority</li>
            </ul>
            <p className="body-text" style={{ marginBottom: 0 }}>
              To exercise any privacy right, please contact{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.email}
              </a>
              . See also our{" "}
              <Link href="/impressum" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Impressum
              </Link>{" "}
              and{" "}
              <Link href="/yoga-disclaimer" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Yoga Disclaimer
              </Link>
              .
            </p>
          </section>
        </article>
      </div>

      <SiteFooter />
    </main>
  );
}
