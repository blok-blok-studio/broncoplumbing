# Bronco Plumbing

Marketing site for Bronco Plumbing, a licensed plumbing company serving the DFW Metroplex out of Blue Mound, TX. Built by Blok Blok Studio.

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

- `DATABASE_URL`: Postgres, holds `Subscriber` and `Contact`
- `RESEND_API_KEY`: Resend account for sending email
- `RESEND_FROM_EMAIL`: verified sender on a Resend domain
- `RESEND_REPLY_TO`: where contact-form notifications land (Colton)
- `CRON_SECRET`: legacy fallback secret for signing unsubscribe tokens
- `UNSUBSCRIBE_SECRET`: HMAC secret for one-click unsubscribe links

Optional, for the Google Ads campaign. Every tag stays inert until its value is
set, so the site runs fine without them:

- `NEXT_PUBLIC_GOOGLE_ADS_ID`: conversion account, looks like `AW-123456789`
- `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL`: conversion label for a form submission
- `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL`: conversion label for a phone tap

## Deploying

Push to `main` and Vercel auto-deploys.

Schema changes are the exception. `prisma migrate deploy` is deliberately not
in the build, because Prisma's migration engine cannot reliably reach
`db.prisma.io:5432` from a Vercel build container. Apply the migration first,
then deploy:

```bash
DATABASE_URL="<production url>" npm run db:migrate
npm run db:status   # should report the schema up to date
```

See `prisma/migrations/README.md`. Applying after the deploy is what silently
loses writes.

## Project layout

Pages:

- `src/app/page.tsx`: the main page (Hero · Marquee · Services · Why · About · Service Area · Newsletter · FAQ · Contact · Footer), plus the site's `FAQPage` schema
- `src/app/services/[slug]/page.tsx`: paid-campaign landing pages, one per entry in `src/lib/campaigns.ts`. Currently `/services/sewer-repair`
- `src/app/thank-you/page.tsx`: conversion endpoint. Noindex, fires the lead conversion once on mount
- `src/app/blog`, `src/app/privacy`, `src/app/terms`

Supporting:

- `src/app/layout.tsx`: fonts, metadata, JSON-LD (Plumber + Person + WebSite), GA4 and Google Ads tags
- `src/lib/campaigns.ts`: campaign page content. Adding a campaign is a data change, not a new page
- `src/lib/tracking.ts`: Google Ads lead and call conversions
- `src/components/shared/ClickTracking.tsx`: one delegated listener reporting `cta_click` for every link and button, and firing every call conversion
- `src/app/api/contact`: contact form handler, writes to `Contact` and notifies Colton
- `src/app/api/subscribe`: newsletter signup and welcome email
- `src/lib/emails.ts`: welcome and contact-confirmation templates
- `prisma/schema.prisma`: `Subscriber` and `Contact`
- `prisma/migrations`: schema history, baselined 2026-08-26

## Newsletter

One welcome email on signup. The five-step drip sequence and its cron runner
were removed in `6a4277f`; `vercel.json` has no cron and there is no
`/api/cron/sequence` route.

## Tracking

GA4 runs site-wide. Google Ads conversions need two conversion actions, one for
form submissions and one for phone taps, wired through the env vars above.
`ClickTracking` is the only place a call conversion fires, so a tap can neither
be missed nor counted twice.
