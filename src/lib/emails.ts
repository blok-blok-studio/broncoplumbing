/* ─────────────────── EMAIL TEMPLATES ───────────────────
 * Bronco Plumbing newsletter sequence.
 *
 * Each template returns { html, text } so Resend sends a multipart message —
 * significantly improves deliverability.
 *
 * Every email includes:
 *  - Visible unsubscribe link (CAN-SPAM / GDPR)
 *  - Physical location (required for bulk senders)
 *  - "You're receiving this because..." reminder
 *
 * The API handler also sets List-Unsubscribe and List-Unsubscribe-Post headers
 * for RFC 8058 one-click unsubscribe (Gmail / Apple Mail).
 */

const BRAND_COLOR = "#1e88e5";
const BRAND_DARK = "#0a0a0a";
const SITE_URL = "https://broncoplumbing.com";
const PHONE_DISPLAY = "(682) 540-5053";
const PHONE_HREF = "tel:+16825405053";
const FB_URL = "https://www.facebook.com/profile.php?id=61572233836011";
const IG_URL = "https://www.instagram.com/bronco_plumbing_dfw";
const BUSINESS_NAME = "Bronco Plumbing";
const BUSINESS_LOCATION = "Blue Mound, TX · Serving the DFW Metroplex";

export type EmailContent = { html: string; text: string };

function layoutHtml(content: string, unsubscribeUrl: string) {
  return `<!doctype html>
<html lang="en">
  <body style="margin:0; padding:0; background:#f5f7fa;">
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 580px; margin: 0 auto; background:#ffffff;">
      <div style="background:${BRAND_DARK}; padding: 24px 32px; border-bottom: 4px solid ${BRAND_COLOR};">
        <a href="${SITE_URL}" style="color:#ffffff; text-decoration:none; font-weight:800; letter-spacing:0.04em; font-size:18px;">
          BRONCO <span style="color:${BRAND_COLOR};">PLUMBING</span>
        </a>
      </div>
      <div style="padding: 32px; color:#222;">
        ${content}
      </div>
      <div style="padding: 24px 32px; background:#f5f7fa; border-top: 1px solid #e6e9ec;">
        <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0 0 8px;">
          You signed up for plumbing tips at
          <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbing.com</a>.
        </p>
        <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0 0 8px;">
          <strong>${BUSINESS_NAME}</strong><br />
          ${BUSINESS_LOCATION}<br />
          <a href="${PHONE_HREF}" style="color: ${BRAND_COLOR};">${PHONE_DISPLAY}</a> ·
          <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbing.com</a> ·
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
export function welcomeEmail(
  firstName: string,
  unsubscribeUrl: string,
  // Kept for API compatibility with the existing subscribe route handler.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _timeline?: string
): EmailContent {
  const html = layoutHtml(
    `
    <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">Hey ${firstName} — welcome aboard.</h1>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      I'm Colton Staley, owner of Bronco Plumbing. Thanks for jumping on the
      tips list. The goal here is simple: help DFW homeowners avoid the kind
      of plumbing problems that turn into expensive plumbing problems.
    </p>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      You'll get a short note from me every few weeks — seasonal stuff, what
      to check before a Texas freeze, water-heater warning signs, when it's
      worth a DIY and when to just call. No fluff, no upsells.
    </p>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Here's tip #1 to get started:
    </p>
    <div style="background:#f5f7fa; border-left: 4px solid ${BRAND_COLOR}; padding: 16px 20px; margin: 20px 0; border-radius: 0 4px 4px 0;">
      <p style="margin: 0; font-weight: 600; color:${BRAND_DARK};">
        Know where your home's main water shut-off valve is — before you
        need it.
      </p>
      <p style="margin: 8px 0 0; line-height: 1.6;">
        Usually it's near the front of the house where the water line comes
        in, or in the garage. Walk over and find it now. When a pipe bursts
        at 2am, you'll thank yourself.
      </p>
    </div>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Got a plumbing problem brewing? Just call. Owner answers.
    </p>
    ${buttonHtml(`Call ${PHONE_DISPLAY}`, PHONE_HREF)}
    <p style="line-height: 1.7; margin: 0;">
      — Colton<br />
      <strong>Bronco Plumbing</strong>
    </p>
  `,
    unsubscribeUrl
  );

  const text = layoutText(
    `Hey ${firstName} — welcome aboard.

I'm Colton Staley, owner of Bronco Plumbing. Thanks for jumping on the tips list. The goal here is simple: help DFW homeowners avoid the kind of plumbing problems that turn into expensive plumbing problems.

You'll get a short note from me every few weeks — seasonal stuff, what to check before a Texas freeze, water-heater warning signs, when it's worth a DIY and when to just call. No fluff, no upsells.

Here's tip #1 to get started:

> Know where your home's main water shut-off valve is — before you need it.
Usually it's near the front of the house where the water line comes in, or in the garage. Walk over and find it now. When a pipe bursts at 2am, you'll thank yourself.

Got a plumbing problem brewing? Just call. Owner answers.

Call ${PHONE_DISPLAY}: ${PHONE_HREF}

— Colton
Bronco Plumbing`,
    unsubscribeUrl
  );

  return { html, text };
}

/* ── Email 2: Texas freeze prep ── */
export function trainingTipEmail(firstName: string, unsubscribeUrl: string): EmailContent {
  const html = layoutHtml(
    `
    <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">${firstName}, this one saves pipes (and floors).</h1>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      DFW gets just enough cold weather to wreck unprotected plumbing — and
      most homes around here weren't built for it. The 2021 freeze taught us
      that the hard way.
    </p>
    <p style="line-height: 1.7; margin: 0 0 16px; font-weight:600; color:${BRAND_DARK};">
      Three things to do before the next hard freeze:
    </p>
    <ol style="line-height: 1.9; padding-left: 20px; margin: 0 0 16px;">
      <li><strong>Disconnect the garden hoses.</strong> Water trapped in the hose freezes back into the spigot and cracks the pipe behind the wall.</li>
      <li><strong>Insulate exterior spigots.</strong> $3 foam covers from any hardware store. They pay for themselves in one cold snap.</li>
      <li><strong>Open cabinet doors under sinks on exterior walls.</strong> Lets warm air circulate. Sounds dumb, works great.</li>
    </ol>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Drip indoor faucets when the forecast hits the 20s. A pencil-thin
      stream is enough to keep the line moving.
    </p>
    <p style="line-height: 1.7; margin: 0;">
      Stay warm,<br />
      <strong>Colton</strong>
    </p>
  `,
    unsubscribeUrl
  );

  const text = layoutText(
    `${firstName}, this one saves pipes (and floors).

DFW gets just enough cold weather to wreck unprotected plumbing — and most homes around here weren't built for it. The 2021 freeze taught us that the hard way.

Three things to do before the next hard freeze:

1. Disconnect the garden hoses. Water trapped in the hose freezes back into the spigot and cracks the pipe behind the wall.
2. Insulate exterior spigots. $3 foam covers from any hardware store. They pay for themselves in one cold snap.
3. Open cabinet doors under sinks on exterior walls. Lets warm air circulate. Sounds dumb, works great.

Drip indoor faucets when the forecast hits the 20s. A pencil-thin stream is enough to keep the line moving.

Stay warm,
Colton`,
    unsubscribeUrl
  );

  return { html, text };
}

/* ── Email 3: Water heater warning signs ── */
export function nutritionEmail(firstName: string, unsubscribeUrl: string): EmailContent {
  const html = layoutHtml(
    `
    <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">${firstName}, watch your water heater.</h1>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Most water heaters last 8–12 years. They almost always give you warning
      signs before they fail catastrophically — most homeowners just don't
      know what to look for.
    </p>
    <p style="line-height: 1.7; margin: 0 0 16px; font-weight:600; color:${BRAND_DARK};">
      Call a plumber if you see any of these:
    </p>
    <ul style="line-height: 1.9; padding-left: 20px; margin: 0 0 16px;">
      <li><strong>Rusty water</strong> — especially the hot side. Tank is corroding from the inside.</li>
      <li><strong>Pooling water</strong> at the base of the tank. Even a small puddle = warning.</li>
      <li><strong>Popping or rumbling sounds.</strong> Sediment buildup. Tank's working too hard and won't last long.</li>
      <li><strong>Hot water runs out fast</strong> when it didn't used to.</li>
    </ul>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Quick maintenance trick: drain a few gallons from the tank every year
      to flush out sediment. Adds years to a water heater's life. There's a
      drain valve at the bottom — hose attaches right to it.
    </p>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      If yours is past 10 years old, start budgeting. Tank failures are
      almost always emergencies, and emergency replacements cost more.
    </p>
    ${buttonHtml(`Get a free estimate`, `${SITE_URL}#contact`)}
    <p style="line-height: 1.7; margin: 0;">
      — Colton
    </p>
  `,
    unsubscribeUrl
  );

  const text = layoutText(
    `${firstName}, watch your water heater.

Most water heaters last 8–12 years. They almost always give you warning signs before they fail catastrophically — most homeowners just don't know what to look for.

Call a plumber if you see any of these:
- Rusty water — especially the hot side. Tank is corroding from the inside.
- Pooling water at the base of the tank. Even a small puddle = warning.
- Popping or rumbling sounds. Sediment buildup. Tank's working too hard and won't last long.
- Hot water runs out fast when it didn't used to.

Quick maintenance trick: drain a few gallons from the tank every year to flush out sediment. Adds years to a water heater's life. There's a drain valve at the bottom — hose attaches right to it.

If yours is past 10 years old, start budgeting. Tank failures are almost always emergencies, and emergency replacements cost more.

Get a free estimate: ${SITE_URL}#contact

— Colton`,
    unsubscribeUrl
  );

  return { html, text };
}

/* ── Email 4: When to DIY, when to call ── */
export function testimonialEmail(firstName: string, unsubscribeUrl: string): EmailContent {
  const html = layoutHtml(
    `
    <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">${firstName}, when to DIY (and when to step away).</h1>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Plenty of plumbing jobs are safe DIY territory. Plenty are not. Here's
      a quick gut-check to save you from yourself.
    </p>
    <div style="background:#f5f7fa; padding: 20px; border-radius: 4px; border-left: 4px solid ${BRAND_COLOR}; margin: 20px 0;">
      <p style="margin: 0 0 8px; font-weight:700; color:${BRAND_DARK};">DIY is fine for:</p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8;">
        <li>Replacing a faucet aerator or showerhead</li>
        <li>Snaking a single slow drain</li>
        <li>Swapping a toilet flapper or fill valve</li>
        <li>Replacing a P-trap under a sink</li>
      </ul>
    </div>
    <div style="background:#fff3f3; padding: 20px; border-radius: 4px; border-left: 4px solid #c92a2a; margin: 20px 0;">
      <p style="margin: 0 0 8px; font-weight:700; color:${BRAND_DARK};">Call a plumber for:</p>
      <ul style="margin: 0; padding-left: 20px; line-height: 1.8;">
        <li>Anything in a wall or under a slab</li>
        <li>Any gas line work — full stop</li>
        <li>Sewer back-ups affecting more than one drain</li>
        <li>Water heater install or major repair</li>
        <li>Anything that involves a permit</li>
      </ul>
    </div>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      Rule of thumb: if you'd be uncomfortable explaining the fix to your
      city's plumbing inspector, it's worth a phone call.
    </p>
    <p style="line-height: 1.7; margin: 0;">
      — Colton
    </p>
  `,
    unsubscribeUrl
  );

  const text = layoutText(
    `${firstName}, when to DIY (and when to step away).

Plenty of plumbing jobs are safe DIY territory. Plenty are not. Here's a quick gut-check to save you from yourself.

DIY is fine for:
- Replacing a faucet aerator or showerhead
- Snaking a single slow drain
- Swapping a toilet flapper or fill valve
- Replacing a P-trap under a sink

Call a plumber for:
- Anything in a wall or under a slab
- Any gas line work — full stop
- Sewer back-ups affecting more than one drain
- Water heater install or major repair
- Anything that involves a permit

Rule of thumb: if you'd be uncomfortable explaining the fix to your city's plumbing inspector, it's worth a phone call.

— Colton`,
    unsubscribeUrl
  );

  return { html, text };
}

/* ── Email 5: Soft CTA — how Bronco works ── */
export function coachingPitchEmail(firstName: string, unsubscribeUrl: string): EmailContent {
  const html = layoutHtml(
    `
    <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">${firstName}, how Bronco actually works.</h1>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      You've gotten a few tips from me now. If you ever need a plumber out
      in the DFW Metroplex — for anything from a leaky faucet to a full
      re-pipe — here's how working with Bronco goes:
    </p>
    <ol style="line-height: 1.9; padding-left: 20px; margin: 0 0 16px;">
      <li>You call. I answer. (Or I call you back fast — owner-operated.)</li>
      <li>I come look at the actual problem. No phone diagnoses.</li>
      <li>You get a written estimate before any work starts. No surprises on the invoice.</li>
      <li>I do the job. Same plumber who quoted it.</li>
      <li>Workmanship guaranteed for a year.</li>
    </ol>
    <p style="line-height: 1.7; margin: 0 0 16px;">
      No call centers. No high-pressure upsells. No "we found something else
      while we were under there" routine. Just honest plumbing.
    </p>
    ${buttonHtml(`Call ${PHONE_DISPLAY}`, PHONE_HREF)}
    <p style="line-height: 1.7; margin: 0 0 16px;">
      And if you've got a friend in DFW who's been burned by a big plumbing
      shop, send them my way. I'll take care of them.
    </p>
    <p style="line-height: 1.7; margin: 0;">
      Thanks for following along,<br />
      <strong>Colton Staley</strong><br />
      Owner, Bronco Plumbing
    </p>
  `,
    unsubscribeUrl
  );

  const text = layoutText(
    `${firstName}, how Bronco actually works.

You've gotten a few tips from me now. If you ever need a plumber out in the DFW Metroplex — for anything from a leaky faucet to a full re-pipe — here's how working with Bronco goes:

1. You call. I answer. (Or I call you back fast — owner-operated.)
2. I come look at the actual problem. No phone diagnoses.
3. You get a written estimate before any work starts. No surprises on the invoice.
4. I do the job. Same plumber who quoted it.
5. Workmanship guaranteed for a year.

No call centers. No high-pressure upsells. No "we found something else while we were under there" routine. Just honest plumbing.

Call ${PHONE_DISPLAY}: ${PHONE_HREF}

And if you've got a friend in DFW who's been burned by a big plumbing shop, send them my way. I'll take care of them.

Thanks for following along,
Colton Staley
Owner, Bronco Plumbing`,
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
      <div style="background:${BRAND_DARK}; padding: 24px 32px; border-bottom: 4px solid ${BRAND_COLOR};">
        <a href="${SITE_URL}" style="color:#ffffff; text-decoration:none; font-weight:800; letter-spacing:0.04em; font-size:18px;">
          BRONCO <span style="color:${BRAND_COLOR};">PLUMBING</span>
        </a>
      </div>
      <div style="padding: 32px; color:#222;">
        <h1 style="font-size: 24px; color:${BRAND_DARK}; margin: 0 0 16px;">Got it, ${firstName}.</h1>
        <p style="line-height: 1.7; margin: 0 0 16px;">
          Your message landed. I'll get back to you within 24 hours — usually
          much faster.
        </p>
        <p style="line-height: 1.7; margin: 0 0 16px;">
          If it's an emergency (burst pipe, no water, sewer back-up), please
          just call directly — phone gets you a faster response.
        </p>
        ${buttonHtml(`Call ${PHONE_DISPLAY}`, PHONE_HREF)}
        <p style="line-height: 1.7; margin: 0;">
          Talk soon,<br />
          <strong>Colton Staley</strong><br />
          Owner, Bronco Plumbing
        </p>
      </div>
      <div style="padding: 24px 32px; background:#f5f7fa; border-top: 1px solid #e6e9ec;">
        <p style="color: #6b7280; font-size: 12px; line-height: 1.6; margin: 0;">
          <strong>${BUSINESS_NAME}</strong><br />
          ${BUSINESS_LOCATION}<br />
          <a href="${PHONE_HREF}" style="color: ${BRAND_COLOR};">${PHONE_DISPLAY}</a> ·
          <a href="${SITE_URL}" style="color: #6b7280;">broncoplumbing.com</a>
        </p>
      </div>
    </div>
  </body>
</html>`;

  const text = `Got it, ${firstName}.

Your message landed. I'll get back to you within 24 hours — usually much faster.

If it's an emergency (burst pipe, no water, sewer back-up), please just call directly — phone gets you a faster response.

Call ${PHONE_DISPLAY}: ${PHONE_HREF}

Talk soon,
Colton Staley
Owner, Bronco Plumbing

---
${BUSINESS_NAME}
${BUSINESS_LOCATION}
${SITE_URL}`;

  return { html, text };
}

/* ── Sequence config ── */
export const SEQUENCE = [
  { step: 1, delayDays: 0, subject: "Welcome to the Bronco list — first tip inside", template: welcomeEmail },
  { step: 2, delayDays: 7, subject: "DFW freeze prep — three things to do this week", template: trainingTipEmail },
  { step: 3, delayDays: 18, subject: "Water-heater warning signs every homeowner should know", template: nutritionEmail },
  { step: 4, delayDays: 32, subject: "When to DIY a plumbing job (and when to step away)", template: testimonialEmail },
  { step: 5, delayDays: 50, subject: "How Bronco actually works — no call centers, no upsells", template: coachingPitchEmail },
] as const;
