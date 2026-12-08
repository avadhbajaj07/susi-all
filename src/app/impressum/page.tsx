import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum / Legal Notice",
  description:
    "Impressum and legal notice for Susi Davies (Thalwil, Switzerland), including business contact information, ownership details, and copyright.",
  alternates: {
    canonical: "https://susidavies.com/impressum",
  },
  openGraph: {
    title: "Impressum / Legal Notice | Susi Davies",
    description:
      "Official Impressum and legal disclosure for susidavies.com (Thalwil, Switzerland).",
    url: "https://susidavies.com/impressum",
  },
};

export default function ImpressumPage() {
  return (
    <main>
      <SiteHeader />

      <section className="page-banner" style={{ minHeight: 260, padding: "60px 20px" }}>
        <div>
          <h1>Impressum / Legal Notice</h1>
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
          <strong>Draft Notice (Client Confirmation Required):</strong> Verified website contact details are pre-filled below. Missing statutory registration items (legal form, UID / commercial register number if applicable, and VAT/MWST status) are marked for confirmation by Susi Davies prior to final sign-off.
        </div>

        <article className="contact-form-card" style={{ padding: "42px 38px", gap: 22 }}>
          <section>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Swiss Legal Disclosure</span>
            <h2 className="section-heading" style={{ fontSize: 34, marginTop: 8, marginBottom: 18 }}>
              Website Ownership &amp; Contact Information
            </h2>

            <div style={{ display: "grid", gap: 12, fontSize: 16, lineHeight: 1.7, color: "var(--ink-body)" }}>
              <p style={{ margin: 0 }}>
                <strong>Business / Owner Name:</strong> {site.name} (Susi Davies Studio)
              </p>
              <p style={{ margin: 0 }}>
                <strong>Registered Business Address:</strong> {site.address}, Switzerland
              </p>
              <p style={{ margin: 0 }}>
                <strong>Email Address:</strong>{" "}
                <a href={`mailto:${site.email}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                  {site.email}
                </a>
              </p>
              <p style={{ margin: 0 }}>
                <strong>Telephone / WhatsApp:</strong>{" "}
                <a href={`tel:${site.phone}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                  {site.phone}
                </a>
              </p>
              <p style={{ margin: 0 }}>
                <strong>Website:</strong>{" "}
                <Link href="/" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                  https://susidavies.com
                </Link>
              </p>
              <p style={{ margin: 0 }}>
                <strong>Authorized Representative:</strong> Susi Davies
              </p>
              <p style={{ margin: 0 }}>
                <strong>UID Rego Nr. (Swiss Enterprise Identification Number):</strong> CHE-445.028.008
              </p>
            </div>
          </section>

          <section
            style={{
              backgroundColor: "#F4F9FC",
              border: "1px solid #BCD4E3",
              borderRadius: 12,
              padding: "18px 20px",
            }}
          >
            <h3 style={{ fontSize: 22, marginBottom: 10 }}>
              Business Registration &amp; Tax Details (Pending Client Confirmation)
            </h3>
            <div style={{ display: "grid", gap: 8, fontSize: 15, color: "#2B3D44" }}>
              <p style={{ margin: 0 }}>
                <strong>Legal Form:</strong> <em>[To be confirmed by client — e.g. Sole Proprietorship / Einzelfirma]</em>
              </p>
              <p style={{ margin: 0 }}>
                <strong>UID Number:</strong> CHE-445.028.008 (Confirmed)
              </p>
              <p style={{ margin: 0 }}>
                <strong>VAT / MWST Status:</strong>{" "}
                <em>[To be confirmed by client — confirm whether VAT-registered under CHE-445.028.008 MWST or VAT-exempt under Swiss turnover threshold]</em>
              </p>
            </div>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>Workshop Partner Venue</h3>
            <p className="body-text">
              Selected in-person workshops are hosted at BODYTALKS, Alte Landstrasse 32, 8800 Thalwil, Switzerland, unless otherwise stated on the respective event page.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>Liability for Content &amp; External Links</h3>
            <p className="body-text">
              {site.name} compiles the information on this website with care, but assumes no warranty as to the completeness, accuracy, or continuous availability of published information, except as required under mandatory Swiss law. External links to third-party platforms (such as WhatsApp or external retreat partners) lead to external content over which we have no control; responsibility for external websites rests solely with their respective operators.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>Copyright</h3>
            <p className="body-text" style={{ marginBottom: 0 }}>
              All texts, photographs, logos, branding, and media published on{" "}
              <Link href="/" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                susidavies.com
              </Link>{" "}
              are protected by copyright and belong exclusively to {site.name} or the respective rights holders. Any reproduction, editing, distribution, or commercial use requires prior written permission. See also our{" "}
              <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Privacy Policy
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
