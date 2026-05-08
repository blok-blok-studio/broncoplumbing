# Bronco Plumbing

Marketing site for Bronco Plumbing — owner-operated plumber serving the DFW Metroplex out of Blue Mound, TX. Built by BlokBlok Studio.

- Owner: Colton Staley · (682) 540-5053
- Stack: Next.js 16 (App Router) · TypeScript · Tailwind v4 · Framer Motion · Prisma · Resend
- Hosting: Vercel

## Local dev

```bash
npm install
cp .env.example .env.local   # fill in DATABASE_URL, RESEND_API_KEY, etc.
npm run dev
```

Open <http://localhost:3000>.

## Required env vars

See `.env.example`. At minimum:

- `DATABASE_URL` — Postgres for the newsletter subscriber table
- `RESEND_API_KEY` — Resend account for sending email
- `RESEND_FROM_EMAIL` — verified sender on a Resend domain
- `RESEND_REPLY_TO` — where contact-form notifications land (Colton)
- `CRON_SECRET` — protects `/api/cron/sequence`
- `UNSUBSCRIBE_SECRET` — HMAC secret for one-click unsubscribe links

## Deploying

Push to `main` and Vercel auto-deploys.

## Project layout

- `src/app/page.tsx` — the one-pager (Hero · Marquee · Services · Why · About · Service Area · Newsletter · Contact · Footer)
- `src/app/layout.tsx` — fonts, metadata, JSON-LD (Plumber + Person + WebSite + FAQPage)
- `src/app/api/contact` — contact form handler
- `src/app/api/subscribe` — newsletter signup + welcome email
- `src/app/api/cron/sequence` — daily drip-sequence runner
- `src/lib/emails.ts` — newsletter email templates (5-step sequence)
- `prisma/schema.prisma` — `Subscriber` model

## Drip sequence

5 plumbing tips for DFW homeowners over ~50 days. Sent by `vercel.json` cron at 09:00 daily.

1. Day 0 — Welcome + main shut-off valve tip
2. Day 7 — Texas freeze prep
3. Day 18 — Water-heater warning signs
4. Day 32 — DIY vs. call-a-plumber gut check
5. Day 50 — How Bronco actually works (soft CTA)
