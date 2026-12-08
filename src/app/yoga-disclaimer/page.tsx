import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Yoga & Participation Disclaimer",
  description:
    "Yoga and participation disclaimer for Susi Davies online classes, private sessions, group classes, workshops, and retreats in Switzerland and internationally.",
  alternates: {
    canonical: "https://susidavies.com/yoga-disclaimer",
  },
  openGraph: {
    title: "Yoga & Participation Disclaimer | Susi Davies",
    description:
      "Health, safety, and participation guidelines for Susi Davies yoga, movement, breathwork, workshops, and retreats under Swiss law.",
    url: "https://susidavies.com/yoga-disclaimer",
  },
};

export default function YogaDisclaimerPage() {
  return (
    <main>
      <SiteHeader />

      <section className="page-banner" style={{ minHeight: 260, padding: "60px 20px" }}>
        <div>
          <h1>Yoga &amp; Participation Disclaimer</h1>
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
          <strong>Draft Notice (Pending Client Confirmation):</strong> This Yoga &amp; Participation Disclaimer has been prepared in line with Swiss legal principles for review and final approval by Susi Davies. It does not replace individual legal counsel.
        </div>

        <article className="contact-form-card" style={{ padding: "42px 38px", gap: 22 }}>
          <section>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Scope of Application</span>
            <h2 className="section-heading" style={{ fontSize: 34, marginTop: 8, marginBottom: 14 }}>
              General Participation &amp; Health Guidelines
            </h2>
            <p className="body-text">
              This Yoga &amp; Participation Disclaimer applies to all classes, sessions, and events offered by{" "}
              <strong>{site.name}</strong> (online and in-person), including:
            </p>
            <ul className="bullet-list" style={{ marginBottom: 20 }}>
              <li>Online yoga, movement, and breathwork classes (live and on-demand / app content)</li>
              <li>Private 1-on-1 yoga, movement, remedial, and mentoring sessions</li>
              <li>Group yoga and movement classes</li>
              <li>In-person workshops and special practice intensives</li>
              <li>Domestic and international yoga retreats (including outdoor retreat activities)</li>
            </ul>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>1. Voluntary Participation &amp; Personal Responsibility</h3>
            <p className="body-text">
              Participation in any class, private session, workshop, online program, or retreat is entirely voluntary and undertaken at your own personal responsibility and risk. You are responsible for assessing your own readiness, health status, and physical capacity before and during every session.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>2. Respecting Physical Limitations &amp; Health Disclosure</h3>
            <p className="body-text">
              Mindful movement requires attentive self-awareness. You agree to respect your individual physical and mental limitations, never force postures or breathing exercises, and stop or modify any movement immediately if you experience pain, dizziness, shortness of breath, or discomfort.
            </p>
            <p className="body-text">
              Please inform {site.name} before the start of any class, private session, workshop, or retreat of any existing or recent injuries, surgeries, chronic medical conditions, cardiovascular issues, neurological conditions, or pregnancy so that practices can be adapted appropriately. For online classes and recorded sessions, you are responsible for ensuring a safe, clear, hazard-free practice environment, as direct physical supervision or hands-on adjustment is not possible remotely.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>3. Not a Substitute for Medical Advice</h3>
            <p className="body-text">
              Yoga, functional movement, remedial movement techniques, fascia release, breathwork, meditation, and life coaching or mentoring offered on{" "}
              <Link href="/" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                susidavies.com
              </Link>{" "}
              are educational and holistic wellbeing practices. They do <strong>not</strong> constitute medical diagnosis, medical treatment, physiotherapy, or psychotherapy, and are not a substitute for professional medical advice from a physician or qualified healthcare provider. If you have any medical concerns, pre-existing conditions, or doubts about whether physical exercise is appropriate for you, please consult your doctor before participating.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>4. Workshops, Retreats &amp; Outdoor Activities</h3>
            <p className="body-text">
              Workshops and retreats—especially retreats combining yoga with outdoor activities such as rock climbing—involve additional physical exertion and natural-environment risks. While activities are adapted to individual ability and guided appropriately, participants must follow all safety instructions provided by {site.name} and any qualified activity instructors or mountain/climbing guides. Participants are strongly advised to maintain valid personal health, accident, and (for retreats) travel and cancellation insurance.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>5. Liability under Swiss Law</h3>
            <p className="body-text">
              Nothing in this disclaimer excludes or limits liability where such exclusion or limitation is unenforceable under mandatory Swiss law—in particular liability for unlawful intent (<em>Absicht</em>), gross negligence (<em>grobe Fahrlässigkeit</em>), or statutory liability for personal injury (Art. 100 Swiss Code of Obligations / OR). To the extent permitted by applicable Swiss law, liability for slight negligence as well as indirect or consequential damages arising from voluntary participation or unsupervised home practice is excluded.
            </p>
          </section>

          <section>
            <h3 style={{ fontSize: 24, marginBottom: 10 }}>6. Governing Law &amp; Contact</h3>
            <p className="body-text" style={{ marginBottom: 12 }}>
              This disclaimer is governed by Swiss substantive law, subject to mandatory consumer protection provisions that may apply in your jurisdiction.
            </p>
            <p className="body-text" style={{ marginBottom: 0 }}>
              Questions? Contact {site.name} at{" "}
              <a href={`mailto:${site.email}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.email}
              </a>{" "}
              or{" "}
              <a href={`tel:${site.phone}`} style={{ color: "var(--blue)", textDecoration: "underline" }}>
                {site.phone}
              </a>
              . See also our{" "}
              <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/impressum" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                Impressum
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
