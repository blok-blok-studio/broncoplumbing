/* ─────────────────── EMAIL TEMPLATES ───────────────────
 * Bronco Plumbing newsletter sequence.
 *
 * Each template returns { html, text } so Resend sends a multipart message 
 * significantly improves deliverability.
 *
 * Every email includes:
 * - Visible unsubscribe link (CAN-SPAM / GDPR)
 * - Physical location (required for bulk senders)
 * - "You're receiving this because.." reminder
 *
 * The API handler also sets List-Unsubscribe and List-Unsubscribe-Post headers
 * for RFC 8058 one-click unsubscribe (Gmail / Apple Mail).
 */

import { SITE_URL, PHONE_DISPLAY, PHONE_HREF, FB_URL, IG_URL, BUSINESS_NAME, BUSINESS_LOCATION } from "@/config/site";

const BRAND_COLOR = "#1e88e5";
const BRAND_DARK = "#0a0a0a";

export type EmailContent = { html: string; text: string };

// Shared dark header with the Bronco logo. PNG (not the site's webp) for
// email-client compatibility. Outlook and older clients don't render webp.
// Square 480px source rendered at 96px gives a crisp retina mark.
function headerHtml() {
 return `<div style="background:${BRAND_DARK}; padding: 20px 32px; border-bottom: 4px solid ${BRAND_COLOR}; text-align:center;">
 <a href="${SITE_URL}" style="text-decoration:none; display:inline-block;">
 <img src="${SITE_URL}/logo-email.png" alt="${BUSINESS_NAME}" width="96" height="96" style="display:block; border:0; outline:none; text-decoration:none; width:96px; height:96px;" />
 </a>
 </div>`;
}

function layoutHtml(content: string, unsubscribeUrl: string) {
 return `<!doctype html>
<html lang="en">
 <body style="margin:0; padding:0; background:#f5f7fa;">
 <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 580px; margin: 0 auto; background:#ffffff;">
 ${headerHtml()}
 <div style="padding: 32px; color:#222;">
 ${content}
 </div>
 <div style="padding: 24px 32px; background:#f5f7fa; border-top: 1px solid #e6e9ec;">
 <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0 0 8px;">
 You signed up for plumbing tips at
 <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbingdfw.com</a>.
 </p>
 <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0 0 8px;">
 <strong>${BUSINESS_NAME}</strong><br />
 ${BUSINESS_LOCATION}<br />
 <a href="${PHONE_HREF}" style="color: ${BRAND_COLOR};">${PHONE_DISPLAY}</a> ·
 <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbingdfw.com</a> ·
 <a href="${FB_URL}" style="color: #6b7280;">Facebook</a> ·
 <a href="${IG_URL}" style="color: #6b7280;">Instagram</a>
 </p>
 <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0;">
 Don't want these emails?
 <a href="${unsubscribeUrl}" style="color: #4a4f55; text-decoration: underline;">Unsubscribe here</a>.
 </p>
 </div>
 </div>
 </body>
</html>`;
}

function layoutText(content: string, unsubscribeUrl: string) {
 return `${content}

---
You signed up for plumbing tips at ${SITE_URL}.

${BUSINESS_NAME}
${BUSINESS_LOCATION}
${PHONE_DISPLAY}
${SITE_URL}

Don't want these emails? Unsubscribe here: ${unsubscribeUrl}
`;
}

function buttonHtml(text: string, href: string) {
 return `
 <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:24px 0;">
 <tr>
 <td align="center" bgcolor="${BRAND_COLOR}" style="background:${BRAND_COLOR};border-radius:4px;">
 <a href="${href}"
 style="display:inline-block;background:${BRAND_COLOR};color:#ffffff;padding:14px 28px;border-radius:4px;text-decoration:none;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:14px;">
 ${text}
 </a>
 </td>
 </tr>
 </table>`;
}

/* ── Email 1: Welcome ── */
export function welcomeEmail(firstName: string, unsubscribeUrl: string): EmailContent {
 const html = layoutHtml(
 `
 <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">Welcome, ${firstName}.</h1>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 Thank you for subscribing to plumbing guidance from Bronco Plumbing.
 Our aim is to help DFW homeowners catch small problems before they
 become expensive ones.
 </p>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 You will hear from our team every few weeks with seasonal guidance:
 preparing for a Texas freeze, water heater warning signs, and how to
 tell a simple fix from a job for a licensed technician.
 </p>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 Your first tip:
 </p>
 <div style="background:#f5f7fa; border-left: 4px solid ${BRAND_COLOR}; padding: 16px 20px; margin: 20px 0; border-radius: 0 4px 4px 0;">
 <p style="margin: 0; font-weight: 600; color:${BRAND_DARK};">
 Know where your home's main water shut-off valve is, before you
 need it.
 </p>
 <p style="margin: 8px 0 0; line-height: 1.6;">
 It is usually near the front of the house where the water line comes
 in, or in the garage. Locate it now, so that if a pipe bursts you can
 stop the water in seconds.
 </p>
 </div>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 If you have a plumbing issue now, call our team. We answer 24/7.
 </p>
 ${buttonHtml(`Call ${PHONE_DISPLAY}`, PHONE_HREF)}
 <p style="line-height: 1.7; margin: 0;">
The Bronco Plumbing Team<br />
 <strong>Bronco Plumbing</strong>
 </p>
 `,
 unsubscribeUrl
 );

 const text = layoutText(
 `Welcome, ${firstName}.

Thank you for subscribing to plumbing guidance from Bronco Plumbing. Our aim is to help DFW homeowners catch small problems before they become expensive ones.

You will hear from our team every few weeks with seasonal guidance: preparing for a Texas freeze, water heater warning signs, and how to tell a simple fix from a job for a licensed technician.

Your first tip:

> Know where your home's main water shut-off valve is, before you need it.
It is usually near the front of the house where the water line comes in, or in the garage. Locate it now, so that if a pipe bursts you can stop the water in seconds.

If you have a plumbing issue now, call our team. We answer 24/7.

Call ${PHONE_DISPLAY}: ${PHONE_HREF}

 The Bronco Plumbing Team
Bronco Plumbing`,
 unsubscribeUrl
 );

 return { html, text };
}

/* ── Contact form confirmation ── */
export function contactConfirmationEmail(firstName: string): EmailContent {
 const html = `<!doctype html>
<html lang="en">
 <body style="margin:0; padding:0; background:#f5f7fa;">
 <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 580px; margin: 0 auto; background:#ffffff;">
 ${headerHtml()}
 <div style="padding: 32px; color:#222;">
 <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">Thank you, ${firstName}.</h1>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 We have received your request. A member of our team will call you
 shortly to discuss the job and arrange your free estimate. We do not
 quote sight-unseen, so your estimate reflects the actual work.
 </p>
 <p style="line-height: 1.7; margin: 0 0 16px;">
 For an emergency such as a burst pipe, loss of water or a sewer backup,
 please call our 24/7 line directly for the fastest response.
 </p>
 ${buttonHtml(`Call ${PHONE_DISPLAY}`, PHONE_HREF)}
 <p style="line-height: 1.7; margin: 0;">
 Regards,<br />
 <strong>The Bronco Plumbing Team</strong><br />
 Blue Mound, TX
 </p>
 </div>
 <div style="padding: 24px 32px; background:#f5f7fa; border-top: 1px solid #e6e9ec;">
 <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0;">
 <strong>${BUSINESS_NAME}</strong><br />
 ${BUSINESS_LOCATION}<br />
 <a href="${PHONE_HREF}" style="color: ${BRAND_COLOR};">${PHONE_DISPLAY}</a> ·
 <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbingdfw.com</a>
 </p>
 </div>
 </div>
 </body>
</html>`;

 const text = `Thank you, ${firstName}.

We have received your request. A member of our team will call you shortly to discuss the job and arrange your free estimate. We do not quote sight-unseen, so your estimate reflects the actual work.

For an emergency such as a burst pipe, loss of water or a sewer backup, please call our 24/7 line directly for the fastest response.

Call ${PHONE_DISPLAY}: ${PHONE_HREF}

Regards,
The Bronco Plumbing Team
Blue Mound, TX

---
${BUSINESS_NAME}
${BUSINESS_LOCATION}
${SITE_URL}`;

 return { html, text };
}

/* ── Sequence config ──
 * Welcome email only. The newsletter sends a single welcome on signup, no
 * drip follow-ups. SEQUENCE stays an array so the subscribe route's SEQUENCE[0]
 * lookup is unchanged, but there is no cron and no steps 2+. */
export const SEQUENCE = [
 { step: 1, delayDays: 0, subject: "Welcome to Bronco Plumbing: your first tip", template: welcomeEmail },
] as const;
