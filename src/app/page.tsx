import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MessageCircle } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { HomeContactForm } from "@/components/home-contact-form";

export const metadata: Metadata = {
  title: "Susi Davies | Yoga, Movement Therapy & Coaching in Thalwil",
  description:
    "Discover personalized yoga, movement therapy, breathwork, private 1-on-1 sessions, mentoring, and retreats with Susi Davies (30+ years experience) in Thalwil & online.",
  alternates: {
    canonical: "https://susidavies.com",
  },
  openGraph: {
    title: "Susi Davies | A Complete Path to Transformation",
    description:
      "Private yoga, movement therapy, breathwork, teacher mentoring, live online classes, and Greece retreats led by Susi Davies in Thalwil, Switzerland.",
    url: "https://susidavies.com",
  },
};

const serviceCards = [
  {
    title: "Personalised 1:1 Transformation",
    text: "Deep, tailored sessions designed specifically for your body, your goals, and your life situation.",
    href: "/private-sessions",
  },
  {
    title: "Mentoring & Coaching",
    text: "Ready to learn directly from Susi's decades of experience?",
    href: "/coaching-mentoring",
  },
  {
    title: "Retreats",
    text: "Reset your body. Reconnect your mind. Step away from daily life.",
    href: "/retreats",
  },
  {
    title: "Online Programs / App",
    text: "Yoga, breathwork, meditation and guidance—anywhere, anytime.",
    href: "/yoga-dynamics-app",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where is Susi Davies Studio located, and are sessions available online?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Susi Davies Studio is located at Gewerbestrasse 24, 8800 Thalwil, Zurich, Switzerland. Private 1-on-1 sessions, mentoring, and weekly Dynamic Movement classes are available both in person and live online worldwide via Teams or Zoom.",
      },
    },
    {
      "@type": "Question",
      name: "When do Susi Davies' weekly live online yoga classes take place?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Weekly live Dynamic Movement online classes take place on Monday evenings (18:30–19:30), Tuesday midday (11:45–12:45), and Wednesday mornings (09:00–10:00) for CHF 25 per session, with TWINT accepted.",
      },
    },
    {
      "@type": "Question",
      name: "What certifications and experience does Susi Davies hold?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Susi Davies has over 30 years of teaching experience across Australia and Switzerland, is an E-RYT 500 Yoga Alliance registered master teacher, and is QualiCert certified (health insurance recognized in Switzerland).",
      },
    },
    {
      "@type": "Question",
      name: "When is the next Susi Davies yoga retreat?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The upcoming Yoga & Climbing Retreat in Leonidio, Peloponnese, Greece is scheduled for June 3–10, 2028, open to all levels with 3 afternoons of outdoor rock climbing and all climbing gear provided.",
      },
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      {/* Floating WhatsApp Button */}
      <div className="whatsapp-widget">
        <a
          href="https://wa.me/41798549752"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
          aria-label="Contact Susi Davies on WhatsApp"
        >
          <MessageCircle size={28} />
        </a>
      </div>

      {/* Hero Section */}
      <HomeHero />

      <div className="container">
        {/* Block 1: Susi Image 1 — Image Left, Text Right */}
        <section className="grid-2col">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/susi-davies1.jpg"
                alt="Susi Davies demonstrating yoga and functional movement practice"
                width={1370}
                height={559}
                sizes="(max-width: 958px) 100vw, 50vw"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "20px" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">Work with a multi-disciplinary expert</span>
            <h2 className="section-heading">
              Susi doesn&apos;t follow a single method — she chooses what works best for you.
            </h2>
            <ul className="bullet-list">
              <li>Remedial Therapy (injury, pain, recovery)</li>
              <li>Yoga &amp; Asana Practice</li>
              <li>Breathwork &amp; Nervous System Regulation</li>
              <li>Movement Therapy &amp; Functional Training</li>
              <li>Life Coaching &amp; Mentorship</li>
            </ul>
          </div>
        </section>

        <div className="section-divider-line" />

        {/* Block 2: Main Susi Portrait Image (susi-davies10.jpg) — Text Left, Image Right */}
        <section className="grid-2col-alt">
          <div className="col-media">
            <div className="badge-overlay-container">
              <div className="image-card-rounded">
                <Image
                  src="/images/susi-davies10.jpg"
                  alt="Portrait of Susi Davies, yoga teacher and movement therapist"
                  width={2048}
                  height={838}
                  sizes="(max-width: 958px) 100vw, 50vw"
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: "20px" }}
                />
              </div>
              <div className="badge-overlay-card">
                Every person is different. That&apos;s why every path should be too.
              </div>
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">30+ years of experience</span>
            <h2 className="section-heading">A Teacher. A Therapist. A Guide.</h2>
            <p className="body-text">
              Susi Davies has spent over three decades helping people reconnect with their bodies, overcome limitations, and step into a stronger version of themselves.
            </p>
            <p className="body-text">
              From owning yoga studios in Australia and Switzerland to mentoring students worldwide, her work goes far beyond traditional yoga.
            </p>
            <Link
              href="/coaching-mentoring"
              className="btn-pill btn-pill-cyan"
              style={{ marginTop: 14 }}
              aria-label="Learn more about Susi Davies coaching and mentoring"
            >
              LEARN MORE<span className="sr-only"> about coaching and mentoring</span>
            </Link>
          </div>
        </section>

        <div className="section-divider-line" />

        {/* Space To Reconnect - 4 Cards Grid */}
        <section className="space-reconnect">
          <h2>A Space To Reconnect</h2>
          <div className="service-cards-4grid">
            {serviceCards.map((card) => (
              <div className="service-card-item" key={card.title}>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <div>
                  <Link
                    href={card.href}
                    className="btn-pill btn-pill-cyan"
                    aria-label={`Learn more about ${card.title}`}
                  >
                    LEARN MORE<span className="sr-only"> about {card.title}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="section-divider-line" />

        {/* Block 3: Susi Image 2 — Image Left, Text Right */}
        <section className="grid-2col">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/susi-davies2.jpg"
                alt="Susi Davies somatic stretch and balance practice"
                width={1039}
                height={1599}
                sizes="(max-width: 958px) 100vw, 50vw"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "20px" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">How I help you</span>
            <h2 className="section-heading">Come As You Are. Leave Transformed.</h2>
            <p className="body-text">
              Whether you&apos;re dealing with stress, physical pain, lack of direction, or simply want to grow—Susi meets you exactly where you are.
            </p>
            <ul className="bullet-list">
              <li>Movement</li>
              <li>Breath</li>
              <li>Strength</li>
              <li>Awareness</li>
              <li>Coaching</li>
            </ul>
          </div>
        </section>
      </div>

      {/* Dark App Banner Section */}
      <section className="app-banner-section">
        <div className="app-banner-inner" style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="app-banner-text">
            <span className="eyebrow-light" style={{ color: "#ffffff", opacity: 0.85 }}>
              DYNAMIC YOGA · ONLINE APP
            </span>
            <h2 style={{ fontSize: 42, color: "#ffffff", margin: "16px 0 20px" }}>Susi Davies. In Your Pocket.</h2>
            <p style={{ fontSize: 18, lineHeight: 1.8, color: "rgba(255,255,255,0.9)", marginBottom: 30 }}>
              The Dynamic Yoga app brings yoga lessons, live sessions, meditation, pranayama and yoga philosophy directly to you anywhere in the world.
            </p>
            <Link href="/yoga-dynamics-app" className="btn-pill btn-pill-cyan" style={{ padding: "16px 36px" }}>
              EXPLORE THE APP
            </Link>
          </div>
        </div>
      </section>

      {/* Block 4: Susi Image 3 — Image Left, Contact Form Right */}
      <div className="container-narrow">
        <section className="grid-2col">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/susi-davies3.jpg"
                alt="Susi Davies restorative yoga and meditation posture"
                width={1024}
                height={644}
                sizes="(max-width: 958px) 100vw, 50vw"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: "20px" }}
              />
            </div>
          </div>
          <div className="col-content">
            <HomeContactForm />
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
