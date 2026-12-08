export interface SusiEmailOptions {
  title?: string;
  preheader?: string;
  bodyHtml: string;
  recipientName?: string;
  recipientEmail?: string;
  headerImage?: string;
}

export function renderSusiEmailTemplate({ title, preheader, bodyHtml, recipientName, recipientEmail, headerImage }: SusiEmailOptions): string {
  const logoUrl = "https://susidavies.com/images/susi-davies-logo-white-official.png";
  const unsubscribeUrl = recipientEmail
    ? `https://susidavies.com/api/subscribers/unsubscribe?email=${encodeURIComponent(recipientEmail)}`
    : "https://susidavies.com/unsubscribe";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title || "Susi Davies"}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Alex+Brush&family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&family=Open+Sans:wght@400;600;700&display=swap');
    body {
      margin: 0;
      padding: 0;
      background-color: #F4F7F9;
      font-family: 'Open Sans', Helvetica, Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    @media only screen and (max-width: 620px) {
      .email-body-pad {
        padding: 24px 20px !important;
      }
      .email-contact-bar td {
        display: block !important;
        padding: 4px 0 !important;
      }
      .email-contact-sep {
        display: none !important;
      }
    }
  </style>
</head>
<body style="margin:0; padding:30px 10px; background-color:#F4F7F9;">
  ${preheader ? `<div style="display:none;font-size:1px;color:#F4F7F9;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">${preheader}</div>` : ""}

  <div style="max-width: 640px; margin: 0 auto; background-color: #ffffff; border-radius: 18px; overflow: hidden; box-shadow: 0 10px 40px rgba(0,0,0,0.08); border: 1px solid #E2DDD3;">
    
    <!-- Top Header Bar with Logo -->
    <div style="background-color: #1f78b4; padding: 25px 30px; text-align: center;">
      <a href="https://susidavies.com" target="_blank" style="text-decoration: none; display: inline-block;">
        <img src="${logoUrl}" alt="Susi Davies Logo" height="82" style="height: 82px; width: auto; max-width: 280px; border: 0; display: block; margin: 0 auto;" />
      </a>
      <div style="font-family: 'Open Sans', sans-serif; font-size: 11px; text-transform: uppercase; letter-spacing: 0.18em; color: rgba(255,255,255,0.85); margin-top: 8px;">
        Yoga · Movement · Breathwork · Mentoring
      </div>
    </div>

    <!-- Optional Uploaded Broadcast Header Image -->
    ${headerImage ? `
      <div style="text-align: center; background-color: #ffffff; padding: 25px 30px 0;">
        <img src="${headerImage}" alt="Header Banner" style="max-width: 100%; height: auto; border-radius: 12px; border: 1px solid #E2DDD3; display: block; margin: 0 auto;" />
      </div>
    ` : ""}

    <!-- Main Message Body -->
    <div class="email-body-pad" style="padding: 35px 40px; color: #2C3E50; font-size: 15px; line-height: 1.7; font-family: 'Open Sans', Helvetica, Arial, sans-serif;">
      ${recipientName ? `<p style="margin-top: 0; font-size: 16px;">Dear <strong>${recipientName}</strong>,</p>` : ""}
      ${bodyHtml}
    </div>

    <!-- Outstanding Susi Davies Signature Footer (Exact match to Invoice) -->
    <div style="background-color: #FBF9F4; border-top: 1px solid #E2DDD3; padding: 35px 30px 30px; text-align: center;">
      
      <!-- Lotus Divider -->
      <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 14px;">
        <tr>
          <td align="right" style="padding-right: 15px;"><div style="height: 1px; background-color: #BCD4E3; width: 80px; display: inline-block;"></div></td>
          <td align="center" width="30">
            <svg width="24" height="24" viewBox="0 0 50 50" fill="none" stroke="#1f78b4" stroke-width="1.6" style="vertical-align: middle;">
              <path d="M25 35 C16 25 8 20 8 15 C8 10 15 8 25 20 C35 8 42 10 42 15 C42 20 34 25 25 35 Z" />
              <path d="M25 35 C12 30 4 24 4 17 C4 12 12 12 25 24 C38 12 46 12 46 17 C46 24 38 30 25 35 Z" />
            </svg>
          </td>
          <td align="left" style="padding-left: 15px;"><div style="height: 1px; background-color: #BCD4E3; width: 80px; display: inline-block;"></div></td>
        </tr>
      </table>

      <!-- Namaste Heading -->
      <div style="font-family: Georgia, 'Crimson Pro', serif; font-size: 26px; color: #1f78b4; margin-bottom: 4px; font-weight: 400;">
        Namaste
      </div>

      <!-- Inspirational Quote -->
      <div style="font-family: Georgia, 'Crimson Pro', serif; font-style: italic; font-size: 15px; color: #1f78b4; margin-bottom: 14px;">
        &ldquo;May you move with grace, breathe with ease, and live with intention.&rdquo;
      </div>

      <!-- Cursive Signature -->
      <div style="font-family: 'Alex Brush', cursive, Georgia, serif; font-size: 34px; color: #1f78b4; margin-bottom: 22px;">
        &mdash; Susi Davies
      </div>

      <!-- Contact Info Bar with Vertical Dividers -->
      <table role="presentation" class="email-contact-bar" align="center" border="0" cellspacing="0" cellpadding="0" style="margin: 0 auto; font-family: 'Open Sans', Helvetica, Arial, sans-serif; font-size: 13px; color: #1f78b4; font-weight: 600;">
        <tr>
          <td style="padding: 0 10px; color: #1f78b4;">
            <a href="tel:+41798549752" style="color: #1f78b4; text-decoration: none;">&#128222; +41 79 854 97 52</a>
          </td>
          <td class="email-contact-sep" style="color: #AED0E4; font-weight: 300;">|</td>
          <td style="padding: 0 10px; color: #1f78b4;">
            <a href="mailto:hello@susidavies.com" style="color: #1f78b4; text-decoration: none;">&#9993; hello@susidavies.com</a>
          </td>
          <td class="email-contact-sep" style="color: #AED0E4; font-weight: 300;">|</td>
          <td style="padding: 0 10px; color: #1f78b4;">
            <a href="https://susidavies.com" target="_blank" style="color: #1f78b4; text-decoration: none;">&#127760; susidavies.com</a>
          </td>
        </tr>
      </table>

      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #EAE4D8; font-family: 'Open Sans', Helvetica, Arial, sans-serif; font-size: 11.5px; color: #6B7A70; line-height: 1.6;">
        <div>Susi Davies Studio · Gewerbestrasse 24, 8800 Thalwil, Switzerland</div>
        <div style="margin-top: 4px;">
          <a href="${unsubscribeUrl}" style="color: #1f78b4; text-decoration: underline;">Unsubscribe</a>
          &nbsp;&middot;&nbsp;
          <a href="https://susidavies.com/privacy-policy" style="color: #6B7A70; text-decoration: underline;">Privacy Policy</a>
          &nbsp;&middot;&nbsp;
          <a href="https://susidavies.com/yoga-disclaimer" style="color: #6B7A70; text-decoration: underline;">Yoga Disclaimer</a>
        </div>
      </div>

    </div>

  </div>
</body>
</html>
  `;
}
