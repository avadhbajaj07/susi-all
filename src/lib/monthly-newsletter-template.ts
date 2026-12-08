export interface MonthlyNewsletterFields {
  monthLabel: string;
  introHeading: string;
  introText: string;
  photoUrl: string;
  photoAlt: string;
  yogaUpdatesTitle: string;
  yogaUpdatesText: string;
  workshopTitle: string;
  workshopText: string;
  retreatTitle: string;
  retreatText: string;
  ctaLabel: string;
  ctaUrl: string;
}

export const DEFAULT_MONTHLY_NEWSLETTER: MonthlyNewsletterFields = {
  monthLabel: "Monthly Movement & Mindfulness Note",
  introHeading: "Welcome to This Month's Practice Note",
  introText:
    "I hope this note finds you moving with ease and taking a quiet moment to breathe. As the seasons shift, our practice invites us back into balance—combining functional strength, mindful breathwork, and space for stillness.",
  photoUrl: "https://susidavies.com/images/susi-davies10.jpg",
  photoAlt: "Susi Davies Yoga and Movement Practice",
  yogaUpdatesTitle: "Weekly Live Online Classes & Practice Focus",
  yogaUpdatesText:
    "Join our weekly Dynamic Movement classes live via Teams (Monday 18:30–19:30, Tuesday 11:45–12:45, Wednesday 09:00–10:00 CHF 25.– / TWINT accepted) or book a tailored 1-on-1 private session in Thalwil or online.",
  workshopTitle: "Upcoming Workshop: The Essence of Vinyasa Flow",
  workshopText:
    "Thursday, 28 January 2027 · 18:30 – 20:30 at BODYTALKS, Alte Landstrasse 32, Thalwil (CHF 60.– · RSVP by 18 January 2027). Small-group flow, breathwork, and guided self-inquiry.",
  retreatTitle: "Retreat Preview: Yoga & Climbing Retreat — Greece 2028",
  retreatText:
    "Save the date for June 3–10, 2028 in Leonidio, Greece. Combining daily yoga for all levels with 3 afternoons of personalised outdoor rock climbing (all gear provided). Pricing to be advised — register your interest on our Retreats page.",
  ctaLabel: "Book a Class or Register Your Interest",
  ctaUrl: "https://susidavies.com/book",
};

export const DEFAULT_MONTHLY_NEWSLETTER_SUBJECT =
  "Monthly Movement Notes, Live Classes & Greece 2028 Retreat — Susi Davies";

export const DEFAULT_MONTHLY_NEWSLETTER_TEXT = `Dear Practice Member,

I hope this note finds you well and taking a mindful pause in your day.

--- PERSONAL INTRODUCTION ---
As our practice evolves through the season, we focus on functional strength, nervous system regulation, and moving with genuine awareness—whether you practise with me in Thalwil or online from home.

--- YOGA & CLASS UPDATES ---
Weekly Live Online Classes (CHF 25.– · TWINT accepted):
• Monday Evening: 18:30 – 19:30
• Tuesday Midday: 11:45 – 12:45
• Wednesday Morning: 09:00 – 10:00

Private 1-on-1 Sessions & Mentoring are also available at Gewerbestrasse 24, Thalwil or online via video call.

--- UPCOMING WORKSHOP ---
The Essence of Vinyasa Flow with Susi Davies
• Date: Thursday, 28 January 2027 · 18:30 – 20:30
• Venue: BODYTALKS, Alte Landstrasse 32, Thalwil
• RSVP by: 18 January 2027 · CHF 60.–

--- RETREAT PREVIEW (JUNE 2028) ---
Yoga & Climbing Retreat — Leonidio, Greece (June 3–10, 2028)
For all levels. Daily yoga combined with 3 afternoons of personalised outdoor rock climbing (all gear provided). Price to be advised — register your interest at https://susidavies.com/retreats

--- BOOK YOUR NEXT STEP ---
Reserve your online class, workshop spot, or private session at: https://susidavies.com/book`;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/** Renders rich, mobile-friendly HTML sections for Susi's reusable monthly newsletter. */
export function renderMonthlyNewsletterSectionsHtml(fields: MonthlyNewsletterFields = DEFAULT_MONTHLY_NEWSLETTER): string {
  return `
    <div style="margin-bottom: 18px;">
      <span style="display:inline-block; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:0.16em; color:#1f78b4; background-color:#EAF6FB; padding:5px 12px; border-radius:100px; border:1px solid #BCD4E3;">
        ${escapeHtml(fields.monthLabel)}
      </span>
      <h2 style="font-family: Georgia, 'Crimson Pro', serif; font-size: 26px; font-weight: 400; color: #1f78b4; margin: 12px 0 10px; line-height: 1.25;">
        ${escapeHtml(fields.introHeading)}
      </h2>
      <p style="margin: 0 0 18px; color: #2C3E50; font-size: 15px; line-height: 1.75;">
        ${escapeHtml(fields.introText)}
      </p>
    </div>

    <div style="background-color: #FBF9F4; border: 1px solid #E2DDD3; border-radius: 14px; padding: 20px 22px; margin-bottom: 16px;">
      <h3 style="font-family: Georgia, 'Crimson Pro', serif; font-size: 20px; font-weight: 400; color: #1f78b4; margin: 0 0 8px;">
        ${escapeHtml(fields.yogaUpdatesTitle)}
      </h3>
      <p style="margin: 0; color: #2C3E50; font-size: 14.5px; line-height: 1.65;">
        ${escapeHtml(fields.yogaUpdatesText)}
      </p>
    </div>

    <div style="background-color: #F4F9FC; border: 1px solid #BCD4E3; border-radius: 14px; padding: 20px 22px; margin-bottom: 16px;">
      <h3 style="font-family: Georgia, 'Crimson Pro', serif; font-size: 20px; font-weight: 400; color: #1f78b4; margin: 0 0 8px;">
        ${escapeHtml(fields.workshopTitle)}
      </h3>
      <p style="margin: 0; color: #2C3E50; font-size: 14.5px; line-height: 1.65;">
        ${escapeHtml(fields.workshopText)}
      </p>
    </div>

    <div style="background-color: #FBF9F4; border: 1px solid #E2DDD3; border-radius: 14px; padding: 20px 22px; margin-bottom: 24px;">
      <h3 style="font-family: Georgia, 'Crimson Pro', serif; font-size: 20px; font-weight: 400; color: #1f78b4; margin: 0 0 8px;">
        ${escapeHtml(fields.retreatTitle)}
      </h3>
      <p style="margin: 0; color: #2C3E50; font-size: 14.5px; line-height: 1.65;">
        ${escapeHtml(fields.retreatText)}
      </p>
    </div>

    <div style="text-align: center; margin: 26px 0 10px;">
      <a href="${escapeHtml(fields.ctaUrl)}" target="_blank" style="display: inline-block; background-color: #2CA8D4; color: #ffffff; text-decoration: none; font-family: 'Open Sans', Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 14px 30px; border-radius: 100px;">
        ${escapeHtml(fields.ctaLabel)} &rarr;
      </a>
    </div>
  `;
}
