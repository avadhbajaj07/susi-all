"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingDisclaimer } from "@/components/booking-disclaimer";
import { CheckCircle2 } from "lucide-react";

const galleryImages = [
  { id: 1, src: "/images/retreat/susidavies_retreat1.jpg", cat: "location" },
  { id: 2, src: "/images/retreat/susidavies_retreat20.jpg", cat: "accommodation" },
  { id: 3, src: "/images/retreat/susidavies_retreat21.jpg", cat: "accommodation" },
  { id: 4, src: "/images/retreat/susidavies_retreat22.jpg", cat: "accommodation" },
  { id: 5, src: "/images/retreat/susidavies_retreat23.jpg", cat: "accommodation" },
  { id: 6, src: "/images/retreat/susidavies_retreat24.jpg", cat: "accommodation" },
  { id: 7, src: "/images/retreat/susidavies_retreat8.jpg", cat: "yoga" },
  { id: 8, src: "/images/retreat/susidavies_retreat33.jpg", cat: "yoga" },
  { id: 9, src: "/images/retreat/susidavies_retreat34.jpg", cat: "accommodation" },
  { id: 10, src: "/images/retreat/susidavies_retreat35.jpg", cat: "accommodation" },
  { id: 11, src: "/images/retreat/susidavies_retreat36.jpg", cat: "yoga" },
  { id: 12, src: "/images/retreat/susidavies_retreat18.jpg", cat: "location" },
  { id: 13, src: "/images/retreat/susidavies_retreat37.jpg", cat: "location" },
  { id: 14, src: "/images/retreat/susidavies_retreat38.jpg", cat: "location" },
  { id: 15, src: "/images/retreat/susidavies_retreat6.jpg", cat: "location" },
  { id: 16, src: "/images/retreat/susidavies_retreat7.jpg", cat: "location" },
];

export default function RetreatsPage() {
  const [filter, setFilter] = useState("all");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());

  const handleRetreatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || !isHumanVerified || !name || !email || !message || status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "retreat",
          website: honeypot,
          startedAt: formStartedAt,
          fields: { name, email, message, subscribeNewsletter },
        }),
      });
      if (!response.ok) throw new Error("Retreat inquiry was not accepted");
      setStatus("success");
      setFormStartedAt(Date.now());
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  const filteredPhotos = filter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.cat === filter);

  return (
    <main>
      <SiteHeader />

      {/* Structured Data: Schema.org Event JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            "name": "Yoga & Climbing Retreat",
            "description": "Yoga & Climbing Retreat with Susi Davies in Peloponnese, Greece. June 3–10, 2028. Daily yoga, climbing, breathwork, and restorative practice.",
            "startDate": "2028-06-03",
            "endDate": "2028-06-10",
            "eventStatus": "https://schema.org/EventScheduled",
            "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
            "location": {
              "@type": "Place",
              "name": "Leonidio, Peloponnese, Greece",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Leonidio",
                "addressRegion": "Peloponnese",
                "addressCountry": "GR"
              }
            },
            "image": [
              "https://susidavies.com/images/retreat/susidavies_retreat3.jpg"
            ],
            "offers": {
              "@type": "Offer",
              "url": "https://susidavies.com/retreats",
              "priceCurrency": "CHF",
              "description": "To be advised",
              "availability": "https://schema.org/PreOrder"
            },
            "organizer": {
              "@type": "Person",
              "name": "Susi Davies",
              "url": "https://susidavies.com"
            }
          })
        }}
      />

      {/* Hero Banner */}
      <section className="page-banner">
        <div>
          <h1>Yoga &amp; Climbing Retreat – Peloponnese, Greece</h1>
        </div>
        <span className="page-banner-arrow">⌄</span>
      </section>

      <div className="container">
        {/* Intro Info */}
        <section style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="eyebrow" style={{ color: "var(--blue)", fontSize: 14 }}>
            June 3–10, 2028 · Leonidio, Greece
          </span>
          <h2 className="section-heading" style={{ margin: "12px 0 24px" }}>
            Yoga &amp; Climbing Retreat in Greece
          </h2>
          <p className="body-text" style={{ maxWidth: 760, margin: "0 auto 30px" }}>
            A retreat combining the mindful movement of yoga with the adventure and challenge of rock climbing. Find balance between strength and relaxation, explore new heights, and reconnect with yourself and nature. The retreat includes yoga sessions, climbing experiences, time to unwind, and the opportunity to connect with like-minded people.
          </p>
          <Link href="#enquire-form" className="btn-pill btn-pill-cyan">
            REGISTER YOUR INTEREST
          </Link>
        </section>

        {/* Large Villa Aerial Photo */}
        <section style={{ marginBottom: 70 }}>
          <div className="image-card-rounded">
            <Image
              src="/images/retreat/susidavies_retreat3.jpg"
              alt="Yoga & Climbing Retreat Location, Greece 2028"
              width={1100}
              height={580}
              priority
            />
          </div>
        </section>

        {/* Detail Section 1: Text Left, Image Right */}
        <section className="grid-2col-alt">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/retreat/susidavies_retreat4.jpg"
                alt="Sunset Villa View"
                width={500}
                height={400}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">For all levels</span>
            <h2 className="section-heading">Yoga &amp; Climbing Retreat in Greece</h2>
            <p className="body-text">
              A retreat combining the mindful movement of yoga with the adventure and challenge of rock climbing. Find balance between strength and relaxation, explore new heights, and reconnect with yourself and nature.
            </p>
            <p className="body-text">
              The retreat includes yoga sessions, climbing experiences, time to unwind, and the opportunity to connect with like-minded people.
            </p>
          </div>
        </section>

        {/* Side-by-side Pools */}
        <section className="grid-2col" style={{ marginBottom: 70 }}>
          <div className="image-card-rounded">
            <Image
              src="/images/retreat/susidavies_retreat6.jpg"
              alt="Illuminated Pool at Night"
              width={500}
              height={340}
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>
          <div className="image-card-rounded">
            <Image
              src="/images/retreat/susidavies_retreat7.jpg"
              alt="Ocean View Infinity Pool"
              width={500}
              height={340}
              style={{ width: "100%", height: "auto", objectFit: "contain" }}
            />
          </div>
        </section>

        {/* Indoor Yoga Studio: Image Left, Text Right */}
        <section className="grid-2col">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/retreat/susidavies_retreat8.jpg"
                alt="Indoor Yoga Studio Space"
                width={500}
                height={380}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">Retreat Accommodation</span>
            <h2 className="section-heading">ACCOMMODATION &amp; APARTMENTS</h2>
            <p className="body-text">
              Set in Leonidio, Peloponnese, the retreat venue offers comfortable, air-conditioned rooms with stunning views, high-speed Wi-Fi, and all the amenities needed for deep rest and recovery.
            </p>
            <p className="body-text">
              Full accommodation details to be confirmed. Register your interest below to be notified when all details are released.
            </p>
          </div>
        </section>

        {/* Outdoor Rock Climbing Section */}
        <section className="grid-2col-alt" style={{ marginTop: 70, marginBottom: 70 }}>
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/retreat/susidavies_retreat18.jpg"
                alt="Outdoor Rock Climbing - Leonidio Greece"
                width={500}
                height={400}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">Outdoor Rock Climbing</span>
            <h2 className="section-heading">3 Afternoons of Outdoor Climbing</h2>
            <p className="body-text">
              3 afternoons outdoor rock climbing with personalised coaching and guidance. Adapted to individual ability and experience. All climbing gear provided.
            </p>
            <p className="body-text" style={{ fontStyle: "italic", color: "var(--muted)" }}>
              For all levels — no experience necessary.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="pricing-grid">
          <div className="pricing-card">
            <h3>Twin share</h3>
            <div className="price">To be advised</div>
            <p>Price to be announced. Register your interest below to be notified when pricing is released.</p>
          </div>
          <div className="pricing-card">
            <h3>Sole occupancy</h3>
            <div className="price">To be advised</div>
            <p>Private suite option available. Register your interest below to be notified when pricing is released.</p>
          </div>
        </section>

        <p className="body-text" style={{ textAlign: "center", marginBottom: 70, fontSize: 13 }}>
          Includes accommodation, all yoga sessions and props, outdoor climbing with all gear, brunches, dinners, snacks, tea and coffee. Flights and transfers not included.
        </p>

        {/* Filterable Photo Gallery */}
        <section style={{ marginBottom: 90 }}>
          <div className="gallery-filter-tabs">
            <button
              className={`gallery-tab-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              ALL
            </button>
            <button
              className={`gallery-tab-btn ${filter === "accommodation" ? "active" : ""}`}
              onClick={() => setFilter("accommodation")}
            >
              ACCOMMODATION
            </button>
            <button
              className={`gallery-tab-btn ${filter === "location" ? "active" : ""}`}
              onClick={() => setFilter("location")}
            >
              LOCATION
            </button>
            <button
              className={`gallery-tab-btn ${filter === "yoga" ? "active" : ""}`}
              onClick={() => setFilter("yoga")}
            >
              YOGA
            </button>
          </div>

          <div className="photo-gallery-grid">
            {filteredPhotos.map((photo) => (
              <div key={photo.id} className="gallery-thumb">
                <Image src={photo.src} alt={`Retreat photo ${photo.id}`} width={320} height={320} />
              </div>
            ))}
          </div>
        </section>

        {/* Enquiry Form Section (Without Map) */}
        <section id="enquire-form" className="grid-2col">
          <div className="col-media">
            <div className="image-card-rounded">
              <Image
                src="/images/retreat/susidavies_retreat10.jpg"
                alt="Greece Retreat Location"
                width={500}
                height={620}
                style={{ width: "100%", height: "auto", objectFit: "contain" }}
              />
            </div>
          </div>
          <div className="col-content">
            <div className="contact-form-card">
              <span className="eyebrow">Enquire about the retreat</span>
              <h2 className="section-heading" style={{ fontSize: 36 }}>Reserve Your Spot</h2>
              {status === "success" ? (
                <div style={{ textAlign: "center", padding: "30px 15px" }}>
                  <div style={{ margin: "0 auto 14px", width: 56, height: 56, borderRadius: "50%", background: "rgba(38,145,186,0.12)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--blue)" }}>
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 style={{ fontFamily: "var(--serif)", fontSize: 26, color: "#2691BA", marginBottom: 10 }}>
                    Retreat Interest Received!
                  </h3>
                  <p className="body-text" style={{ fontSize: 15, marginBottom: 20 }}>
                    Thank you! Susi has received your retreat enquiry and will send details for June 3–10, 2028 shortly.
                  </p>
                  <button onClick={() => setStatus("idle")} className="btn-pill btn-pill-cyan">
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRetreatSubmit}>
                  <div className="form-group">
                    <input type="text" className="form-input" placeholder="Your name" required value={name} onChange={(e) => setName(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <input type="email" className="form-input" placeholder="Your email" required value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <textarea className="form-textarea" rows={4} placeholder="Your message" required value={message} onChange={(e) => setMessage(e.target.value)}></textarea>
                  </div>
                  <input
                    type="text"
                    name="website_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    style={{ display: "none" }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <BookingDisclaimer context="retreat" />

                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12, padding: "10px 14px", backgroundColor: "#FAFBFB", borderRadius: 10, border: "1px solid #E2DDD3" }}>
                    <input
                      type="checkbox"
                      id="subCheckRetreat"
                      checked={subscribeNewsletter}
                      onChange={(e) => setSubscribeNewsletter(e.target.checked)}
                      style={{ width: 18, height: 18, marginTop: 2, cursor: "pointer", accentColor: "#2691BA" }}
                    />
                    <label htmlFor="subCheckRetreat" style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500, lineHeight: 1.45 }}>
                      Subscribe to Susi Davies&apos; Newsletter &amp; Retreat Updates (optional — see{" "}
                      <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                        Privacy Policy
                      </Link>
                      ).
                    </label>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 15, padding: "10px 14px", backgroundColor: "#F4F7F6", borderRadius: 10, border: "1px solid #E2DDD3" }}>
                    <input
                      type="checkbox"
                      id="humanCheckRetreat"
                      required
                      checked={isHumanVerified}
                      onChange={(e) => setIsHumanVerified(e.target.checked)}
                      style={{ width: 18, height: 18, cursor: "pointer", accentColor: "#2691BA" }}
                    />
                    <label htmlFor="humanCheckRetreat" style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500 }}>
                      I am human (Not a spam robot)
                    </label>
                  </div>

                  {status === "error" && (
                    <p style={{ color: "#C0392B", fontSize: 14, marginBottom: 12 }}>
                      Something went wrong. Please email hello@susidavies.com directly.
                    </p>
                  )}

                  <button type="submit" disabled={status === "sending" || !isHumanVerified} className="btn-pill btn-pill-green" style={{ width: "100%", marginTop: 6, opacity: (status === "sending" || !isHumanVerified) ? 0.7 : 1 }}>
                    {status === "sending" ? "SENDING..." : "SUBMIT"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>

      <SiteFooter />
    </main>
  );
}
