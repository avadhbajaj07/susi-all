"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingDisclaimer } from "@/components/booking-disclaimer";
import { MapPin, Calendar, Clock, CheckCircle2, ChevronRight, Wind, Brain, Sparkles, Users } from "lucide-react";

const dates = [
  {
    title: "The Essence of Vinyasa Flow with Susi Davies",
    date: "Thursday, 28 January 2027",
    time: "18:30 – 20:30",
    rsvp: "RSVP by: 18 January 2027",
    spots: "Limited spots",
    venue: "BODYTALKS, Alte Landstrasse 32, Thalwil",
    price: "CHF 60.–",
  },
];

const whatToExpect = [
  { icon: Wind, title: "Breathwork", desc: "Conscious breathing techniques to regulate the nervous system, calm the mind, and access deeper states of presence." },
  { icon: Brain, title: "Yoga Philosophy", desc: "Explore the deeper teachings of yoga — the Yamas, Niyamas, and classical texts — and how to integrate them into daily life." },
  { icon: Sparkles, title: "Meditation & Self-Inquiry", desc: "Guided meditation and silent reflection practices that develop inner clarity, stillness, and self-awareness." },
  { icon: Users, title: "Group Practice", desc: "Practice alongside a small, committed group of students in an intimate, supportive environment." },
];

export default function WorkshopsPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [selectedDates, setSelectedDates] = useState<string[]>(["Thursday, 28 January 2027"]);
  const [honeypot, setHoneypot] = useState("");
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [subscribeNewsletter, setSubscribeNewsletter] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());

  const set = (field: string, value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const toggleDate = (date: string) => {
    setSelectedDates((prev) =>
      prev.includes(date) ? prev.filter((d) => d !== date) : [...prev, date]
    );
  };

  const totalPrice = selectedDates.length * 60;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || !isHumanVerified || !form.name || !form.email || selectedDates.length === 0 || status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "workshop",
          website: honeypot,
          startedAt: formStartedAt,
          fields: { ...form, selectedDates, subscribeNewsletter },
        }),
      });
      if (!response.ok) throw new Error("Workshop registration was not accepted");

      setStatus("success");
      setFormStartedAt(Date.now());
      setForm({ name: "", email: "", phone: "", message: "" });
      setSelectedDates(["Thursday, 28 January 2027"]);
    } catch {
      setStatus("error");
    }
  };

  return (
    <main>
      <SiteHeader />

      {/* Hero Banner */}
      <section className="page-banner" style={{ minHeight: 300, padding: "70px 20px" }}>
        <div>
          <span style={{ display: "inline-block", fontSize: 13, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.75)", marginBottom: 14 }}>
            In-Person Workshop · Thalwil, Switzerland
          </span>
          <h1 style={{ fontSize: "clamp(34px, 5.2vw, 62px)", lineHeight: 1.15 }}>The Essence of Vinyasa Flow</h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.85)", marginTop: 16, fontFamily: "var(--serif)", fontStyle: "italic" }}>
            Yoga with Susi Davies · 28 January 2027
          </p>
        </div>
        <span className="page-banner-arrow">⌄</span>
      </section>

      <div className="container">

        {/* Intro Section with Flyer */}
        <section className="grid-2col-alt" style={{ marginTop: 70, marginBottom: 70 }}>
          <div className="col-media">
            <div className="image-card-rounded" style={{ borderRadius: 24, overflow: "hidden", boxShadow: "0 14px 45px rgba(0,0,0,0.12)" }}>
              <Image
                src="/images/vinyasa-flow-flyer.jpg"
                alt="The Essence of Vinyasa Flow with Susi Davies workshop flyer for 28 January 2027 at BODYTALKS Thalwil"
                width={763}
                height={1024}
                sizes="(max-width: 958px) 100vw, 45vw"
                style={{ width: "100%", height: "auto", display: "block" }}
              />
            </div>
          </div>
          <div className="col-content">
            <span className="eyebrow">Upcoming In-Person Workshop</span>
            <h2 className="section-heading" style={{ marginBottom: 16 }}>
              The Essence of Vinyasa Flow
            </h2>

            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 22 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "#F4F9FC", border: "1px solid #BCD4E3", padding: "9px 14px", borderRadius: 10, fontSize: 13, color: "var(--blue)", fontWeight: 700 }}>
                <Calendar size={15} /> Thursday, 28 January 2027
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "#F4F9FC", border: "1px solid #BCD4E3", padding: "9px 14px", borderRadius: 10, fontSize: 13, color: "var(--blue)", fontWeight: 700 }}>
                <Clock size={15} /> 18:30 – 20:30
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "rgba(230,126,34,0.1)", border: "1px solid rgba(230,126,34,0.3)", padding: "9px 14px", borderRadius: 10, fontSize: 13, color: "#E67E22", fontWeight: 700 }}>
                ❄️ RSVP by: 18 January 2027
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "#F4F9FC", border: "1px solid #BCD4E3", padding: "9px 14px", borderRadius: 10, fontSize: 13, color: "var(--blue)", fontWeight: 700 }}>
                <MapPin size={15} /> BODYTALKS, Thalwil
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, backgroundColor: "rgba(84,188,51,0.1)", border: "1px solid rgba(84,188,51,0.3)", padding: "9px 14px", borderRadius: 10, fontSize: 13, color: "#45A027", fontWeight: 700 }}>
                💰 CHF 60.– (TWINT accepted)
              </span>
            </div>

            <p className="body-text">
              Step beyond the modern practice and reconnect with the roots of yoga. In this special in-person workshop, Susi Davies guides an immersive journey exploring <strong>The Essence of Vinyasa Flow</strong>.
            </p>
            <p className="body-text">
              We will explore yoga as it was traditionally taught — with mindful movement, breath-led transitions, functional alignment, and how conscious sequencing awakens a deeper connection between body, mind, and spirit.
            </p>
            <p className="body-text">
              Led by Susi Davies (E-RYT 500 Master Teacher, QualiCert certified) with over 30 years of teaching and movement therapy experience, this evening offers a focused, intimate space to slow down and deepen your practice.
            </p>

            <div style={{ padding: "20px 24px", backgroundColor: "rgba(38,145,186,0.06)", border: "1.5px solid var(--blue)", borderRadius: 16, marginTop: 24 }}>
              <strong style={{ fontSize: 15, color: "var(--blue)", display: "block", marginBottom: 6 }}>
                🌿 What We Will Explore:
              </strong>
              <ul className="bullet-list" style={{ marginTop: 8 }}>
                <li>Traditional Vinyasa sequencing logic &amp; breath-led flow</li>
                <li>Functional alignment principles to protect joints and build strength</li>
                <li>Heart coherence meditation &amp; nervous system regulation</li>
                <li>Intimate small-group practice at BODYTALKS Thalwil</li>
              </ul>
            </div>
          </div>
        </section>

        {/* What to Expect */}
        <section style={{ marginBottom: 80 }}>
          <div style={{ textAlign: "center", marginBottom: 50 }}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>What to Expect</span>
            <h2 className="section-heading" style={{ margin: "12px 0 0" }}>Each Evening Includes</h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 28 }}>
            {whatToExpect.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                style={{ backgroundColor: "#ffffff", borderRadius: 20, padding: "32px 28px", border: "1px solid #E2DDD3", boxShadow: "0 4px 20px rgba(0,0,0,0.04)", display: "flex", flexDirection: "column", gap: 14 }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 14, backgroundColor: "rgba(38,145,186,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={26} color="var(--blue)" />
                </div>
                <strong style={{ fontSize: 18, color: "var(--blue)", fontFamily: "var(--serif)" }}>{title}</strong>
                <p style={{ fontSize: 15, color: "var(--muted)", lineHeight: 1.65, margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Workshop Date from Flyer */}
        <section style={{ marginBottom: 90 }}>
          <div style={{ textAlign: "center", marginBottom: 46 }}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Upcoming 2027 Workshop</span>
            <h2 className="section-heading" style={{ margin: "12px 0 0" }}>Upcoming Workshop Date</h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 780, margin: "0 auto" }}>
            {dates.map((d, i) => (
              <div
                key={i}
                style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, padding: "26px 30px", backgroundColor: "#ffffff", borderRadius: 18, border: "1.5px solid #E2DDD3", boxShadow: "0 6px 20px rgba(0,0,0,0.05)", flexWrap: "wrap" }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <div style={{ width: 50, height: 50, borderRadius: 14, backgroundColor: "rgba(38,145,186,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Calendar size={24} color="var(--blue)" />
                  </div>
                  <div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: "var(--blue)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 2 }}>
                      {d.title}
                    </span>
                    <strong style={{ fontSize: 18, color: "var(--ink-title)", display: "block" }}>{d.date}</strong>
                    <div style={{ display: "flex", gap: 14, fontSize: 14, color: "var(--blue)", fontWeight: 700, marginTop: 4, flexWrap: "wrap" }}>
                      <span>
                        <Clock size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />{d.time}
                      </span>
                      <span style={{ color: "#E67E22" }}>
                        ❄️ {d.rsvp}
                      </span>
                      <span style={{ color: "#45A027" }}>
                        {d.price}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexShrink: 0 }}>
                  <span style={{ fontSize: 12, color: "#E67E22", backgroundColor: "rgba(230,126,34,0.1)", padding: "5px 12px", borderRadius: 100, fontWeight: 700 }}>
                    {d.spots}
                  </span>
                  <a
                    href="#register"
                    style={{ display: "inline-flex", alignItems: "center", gap: 5, backgroundColor: "var(--blue)", color: "#fff", padding: "11px 22px", borderRadius: 100, fontSize: 13, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }}
                  >
                    Register <ChevronRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Venue Card */}
          <div style={{ maxWidth: 780, margin: "24px auto 0", padding: "24px 30px", backgroundColor: "rgba(38,145,186,0.05)", border: "1px solid #BCD4E3", borderRadius: 18, display: "flex", gap: 16, alignItems: "flex-start" }}>
            <MapPin size={22} color="var(--blue)" style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ fontSize: 15, color: "var(--blue)", display: "block", marginBottom: 4 }}>Venue: BODYTALKS</strong>
              <p style={{ fontSize: 14, color: "var(--muted)", margin: 0 }}>Alte Landstrasse 32, Thalwil, Switzerland · WhatsApp: +41 79 854 97 52</p>
            </div>
          </div>
        </section>

        {/* Registration Form */}
        <section id="register" style={{ marginBottom: 100 }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="eyebrow" style={{ color: "var(--blue)" }}>Secure Your Place</span>
            <h2 className="section-heading" style={{ margin: "12px 0 16px" }}>Register for a Workshop</h2>
            <p className="body-text" style={{ maxWidth: 580, margin: "0 auto" }}>
              Spaces are limited to maintain an intimate group experience. Register below and Susi will confirm your place within 24 hours.
            </p>
          </div>

          {status === "success" ? (
            <div style={{ maxWidth: 620, margin: "0 auto", textAlign: "center", padding: "60px 40px", backgroundColor: "#EAF6FB", borderRadius: 24, border: "1px solid #BCD4E3" }}>
              <CheckCircle2 size={52} color="var(--blue)" style={{ marginBottom: 20 }} />
              <h3 style={{ fontFamily: "var(--serif)", fontSize: 28, color: "var(--blue)", marginBottom: 12 }}>
                Registration Received!
              </h3>
              <p className="body-text">
                Thank you! Susi will personally confirm your spot within 24 hours along with payment details (CHF 60.– via TWINT).
              </p>
              <button onClick={() => setStatus("idle")} className="btn-pill btn-pill-cyan" style={{ marginTop: 28 }}>
                Register for Another Date
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              style={{ maxWidth: 700, margin: "0 auto", backgroundColor: "#ffffff", borderRadius: 24, border: "1px solid #E2DDD3", padding: "48px 48px 44px", boxShadow: "0 8px 40px rgba(0,0,0,0.06)" }}
            >
              {/* Select Date */}
              <div className="form-group" style={{ marginBottom: 22 }}>
                <label style={{ fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <Calendar size={14} /> Workshop Date &amp; Theme *
                </label>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {dates.map((d) => {
                    const checked = selectedDates.includes(d.date);
                    return (
                      <label
                        key={d.date}
                        style={{ display: "flex", alignItems: "center", gap: 14, padding: "18px 20px", borderRadius: 14, border: `2px solid ${checked ? "var(--blue)" : "#E2DDD3"}`, backgroundColor: checked ? "rgba(38,145,186,0.05)" : "#FAFAF8", cursor: "pointer", transition: "all 0.2s" }}
                      >
                        <input
                          type="checkbox"
                          value={d.date}
                          checked={checked}
                          onChange={() => toggleDate(d.date)}
                          style={{ accentColor: "var(--blue)", width: 19, height: 19, flexShrink: 0 }}
                        />
                        <div style={{ flex: 1 }}>
                          <strong style={{ fontSize: 15, color: "var(--ink-title)", display: "block", marginBottom: 2 }}>
                            {d.date} — {d.title}
                          </strong>
                          <span style={{ fontSize: 13, color: "var(--blue)", fontWeight: 600 }}>
                            {d.time} · {d.price} · <span style={{ color: "#E67E22" }}>{d.rsvp}</span>
                          </span>
                        </div>
                        {checked && (
                          <span style={{ fontSize: 12, backgroundColor: "var(--blue)", color: "#fff", padding: "4px 10px", borderRadius: 100, fontWeight: 700 }}>✓ Selected</span>
                        )}
                      </label>
                    );
                  })}
                </div>

                {/* Live total */}
                {selectedDates.length > 0 && (
                  <div style={{ marginTop: 14, padding: "14px 18px", backgroundColor: "rgba(38,145,186,0.06)", border: "1.5px solid var(--blue)", borderRadius: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 14, color: "var(--blue)", fontWeight: 600 }}>
                      The Essence of Vinyasa Flow (28 Jan 2027)
                    </span>
                    <strong style={{ fontSize: 16, color: "var(--blue)" }}>Total: CHF {totalPrice}.–</strong>
                  </div>
                )}
              </div>

              {/* Name & Email */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
                <div className="form-group">
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>Full Name *</label>
                  <input type="text" className="form-input" required placeholder="Your full name" value={form.name} onChange={(e) => set("name", e.target.value)} />
                </div>
                <div className="form-group">
                  <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>Email Address *</label>
                  <input type="email" className="form-input" required placeholder="your@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>Phone / WhatsApp (optional)</label>
                <input type="tel" className="form-input" placeholder="+41 79 000 00 00" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
              </div>

              <div className="form-group" style={{ marginBottom: 30 }}>
                <label style={{ fontSize: 13, fontWeight: 700, display: "block", marginBottom: 6 }}>Any questions or notes for Susi? (optional)</label>
                <textarea className="form-textarea" rows={3} placeholder="e.g. Is this suitable for beginners? Do I need a yoga mat?" value={form.message} onChange={(e) => set("message", e.target.value)} />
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

              {/* Participation Disclaimer */}
              <BookingDisclaimer context="workshop" />

              {/* Newsletter Subscription Opt-in */}
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 14, padding: "10px 14px", backgroundColor: "#FAFBFB", borderRadius: 10, border: "1px solid #E2DDD3" }}>
                <input
                  type="checkbox"
                  id="subCheckWork"
                  checked={subscribeNewsletter}
                  onChange={(e) => setSubscribeNewsletter(e.target.checked)}
                  style={{ width: 18, height: 18, marginTop: 2, cursor: "pointer", accentColor: "#2691BA" }}
                />
                <label htmlFor="subCheckWork" style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500, lineHeight: 1.45 }}>
                  Subscribe to Susi Davies&apos; Newsletter &amp; Monthly Movement Insights (optional — see{" "}
                  <Link href="/privacy-policy" style={{ color: "var(--blue)", textDecoration: "underline" }}>
                    Privacy Policy
                  </Link>
                  ).
                </label>
              </div>

              {/* Anti-Spam Human Verification */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20, padding: "10px 14px", backgroundColor: "#F4F7F6", borderRadius: 10, border: "1px solid #E2DDD3" }}>
                <input
                  type="checkbox"
                  id="humanCheckWork"
                  required
                  checked={isHumanVerified}
                  onChange={(e) => setIsHumanVerified(e.target.checked)}
                  style={{ width: 18, height: 18, cursor: "pointer", accentColor: "#2691BA" }}
                />
                <label htmlFor="humanCheckWork" style={{ fontSize: 13, color: "#2B3D44", cursor: "pointer", userSelect: "none", fontWeight: 500 }}>
                  🔒 I am human (Not a spam robot)
                </label>
              </div>

              {status === "error" && (
                <p style={{ color: "#E74C3C", fontSize: 14, marginBottom: 16 }}>Something went wrong. Please email hello@susidavies.com directly.</p>
              )}

              <button
                type="submit"
                className="btn-pill btn-pill-cyan"
                disabled={status === "sending" || selectedDates.length === 0 || !isHumanVerified}
                style={{ width: "100%", justifyContent: "center", fontSize: 16, padding: "16px 24px", opacity: (status === "sending" || selectedDates.length === 0 || !isHumanVerified) ? 0.5 : 1 }}
              >
                {status === "sending" ? "Sending Registration…" : selectedDates.length === 0 ? "Select date to register" : `Register for Workshop — CHF ${totalPrice}.– →`}
              </button>

              <p style={{ textAlign: "center", fontSize: 13, color: "var(--muted)", marginTop: 16 }}>
                CHF 60.– per participant · Payment via TWINT · RSVP by 18 January 2027 · Susi confirms within 24 hours
              </p>
            </form>
          )}
        </section>

        {/* Also Interested CTA */}
        <section style={{ marginBottom: 90, textAlign: "center" }}>
          <p className="body-text" style={{ color: "var(--muted)", marginBottom: 20 }}>
            Also looking for private one-to-one sessions or weekly online classes?
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/private-sessions" className="btn-pill btn-pill-cyan">Book a Private Session</Link>
            <Link href="/online-courses" style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "12px 28px", borderRadius: 100, border: "2px solid var(--blue)", color: "var(--blue)", fontWeight: 700, fontSize: 14, textDecoration: "none" }}>
              View All Classes &amp; Courses
            </Link>
          </div>
        </section>

      </div>

      <SiteFooter />
    </main>
  );
}
