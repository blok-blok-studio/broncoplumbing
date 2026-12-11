# Project status

Last updated: 2026-12-10

Snapshot of where the site stands, what is outstanding, and the things that
are easy to get wrong. Update this when the situation changes.

## Water heater landing page: LIVE since 2026-12-10 (PR #18)

`/services/water-heater-replacement` is the destination for the Google Ads
campaign "Search - Water Heaters". It is a second entry in
`src/lib/campaigns.ts` and renders through the same template as the sewer page,
so tracking is identical: phone taps report `ppc:water-heater-replacement:hero`,
`:footer` and the sticky bar `ppc:water-heater-replacement`; the form sends the
click ids, remembers `ppc:water-heater-replacement` and routes to `/thank-you`,
where the lead conversion fires. No new tracking code or labels were added.

- The template is now service-agnostic. Headings that used to be hard-coded
  sewer copy are campaign fields: `reviewKeywords`, `symptomsHeading`,
  `diagnosisHeading`, `solutionsHeading`, `faqAccent`, `formPlaceholder`, and
  the solution pill is `badge?: string` (was `trenchless: boolean`). The sewer
  page's rendered HTML was diffed before and after and is unchanged.
- Copy stays general on purpose (Chase, 2026-12-10): no haul-away or
  gas/electric conversion claims, and the fourth option is "Flush &
  maintenance". Do not add those specifics.
- Homepage (PR #19, live 2026-12-10): Water Heaters is a second highlight
  card beside Drain & Sewer, in its own heat swatch (`--heat*`, `.btn-heat`);
  Drain & Sewer keeps brand blue. `featured` in `SERVICES` is now
  `{ badge, tagline, swatch }`. The schema offer
  catalog, sitemap and `llms.txt` pick the page up automatically; `llms.txt`
  also gets a water heater explainer built from the page data.
- Financing section has `id="financing"` for the Ads sitelink
  `https://www.broncoplumbingdfw.com/#financing`.
- Search Console, 2026-12-10: indexing requested for the new URL and the
  homepage, sitemap resubmitted (now 3 pages), and the two bad "sitemap"
  entries (homepage and sewer page URLs submitted Aug 28) removed.
- **Indexed 2026-12-10.** URL inspection: the water heater page is on Google
  (crawled Dec 10, 7:03 PM, Googlebot smartphone, canonical is its own URL,
  breadcrumbs valid). Homepage recrawled Dec 10, 5:35 PM. Sitemap: Success,
  3 pages. GA4 and the Ads tag load on the
  page in production.
- Preview test lead "Test Lead WaterHeater" (test@example.com) was submitted
  2026-12-10 with a fake gclid; ignore it in Ops and Colton's inbox.
- Google Ads, checked 2026-12-10: the "Search - Water Heaters" ad and the
  "Water Heater Services" sitelink point to the new page; "Financing
  Available" points to `/#financing`.
- **GA4 fixed 2026-12-10 (PR #20).** The CSP in `next.config.ts` only allowed
  `www.google-analytics.com`, so GA4 hits (sent to regional hosts and
  `www.google.com/g/collect`) were blocked and the stream showed no data. The
  CSP now uses Google's host list for GA4 + Ads. Verified on production:
  `page_view` returns 204 and shows in GA4 Realtime. If GA4 goes quiet again,
  check the browser for CSP violations first.

## Homepage facelift: LIVE since 2026-12-01 (PR #14)

Chase approved and it was merged the same day. What changed:

- Section rhythm copied from the Coach Luki site: a dark page canvas that
  alternates open dark sections (centred heading, no container), rounded light
  panels, and a photo banner panel. Never two of the same kind in a row. The
  three kinds are documented at the top of the panel styles in `globals.css`.
  The gradient bridges and the blue marquee are no longer rendered; the
  component files are still in the repo.
- Order: hero, trust strip, **reviews** (open), services (panel), Bronco
  Standard (open), sewer camera photo banner, about (panel), recent work
  (open), financing (panel), service area (open), FAQ (panel), quote quiz
  (open), newsletter (dark panel).
- Drain & Sewer is the first service and renders as a dark "most requested"
  card. It is still the only link to the sewer page, as agreed.
- Grid line backgrounds removed from the hero, Why and Service Area.
- **Corporate voice across every page** (homepage, sewer page, thank-you,
  privacy, terms, 404, error page, both customer emails, page metadata).
  Bronco is presented as an established company: "our team", "our
  technicians", "dispatch line", no first-person-singular, no "folks", "Pipe's
  Burst", "welcome aboard" and the like. Colton stays named as founder in
  About and in schema. Real Google reviews are untouched. Privacy and terms no
  longer call Bronco "a one-person, owner-operated" company; they now say "a
  licensed plumbing company headquartered in Blue Mound", which is true at any
  size. **No size claims were invented**: no fleet numbers, staff counts or
  years beyond what the site already said (6+ years, 2,500+ homes).
- Sewer page, privacy and terms use the same panel and open-section rhythm.
- Responsive pass at 320, 375, 390, 430 (iPhones), 768, 820, 1024 (iPads),
  1280, 1440, 1920 and 2560 on every page: no horizontal overflow anywhere.
  Below 1024 the header shows logo and call button only, the trust strip is two
  columns, reviews show one at a time and step one at a time, and on tablets the
  hero headline sits above the photo.
- Homepage quote form is now a five-step quiz: service, timing, city, details,
  contact. Same `/api/contact` payload plus `city`. Inline success state is
  unchanged, so tracking behaves as before.
- Both forms ask for **city**. It is stored in `Contact.city`, shown in
  Colton's email, and sent to Bronco Ops as `customer.city` (Ops already read
  that field; it was being sent empty).

**SEO and agentic SEO, updated 2026-12-01 to match:**
- Title is now "Bronco Plumbing | DFW Plumbing Company, Blue Mound TX". Meta,
  Open Graph and Twitter descriptions use the company voice and lead with drain
  and sewer. "owner operated plumber dfw" keyword replaced with plumbing
  company terms.
- Business schema: corporate description, drain and sewer first in
  `serviceType`, `founder` linked to the Person node, a 24/7 `contactPoint`,
  `knowsAbout`, and a `hasOfferCatalog` generated from `SERVICES` (the sewer
  offer links to its page).
- `llms.txt` adds the Bronco Standard, how to request service (24/7 line,
  five-question quote, sewer page) and every FAQ, all generated from
  `src/lib/data.ts` so it cannot drift from the page.
- `/privacy` and `/terms` are noindex on purpose. They are now out of the
  sitemap (they contradicted their own robots tag) and canonical to their own
  URL instead of inheriting the homepage's.

**Migration done.** `20261201000000_contact_city` was applied to production
on 2026-12-01 and `db:status` reports the schema up to date. The column is
nullable and the live site ignores it, so the current production code is
unaffected. Nothing else is needed before merging.

## Deadline

Google Ads campaign one goes live **Sept 1**. Campaign was presented to Colton
on **Aug 30 or 31** for review.

## Billing

Two separate money flows. Keep them separate when talking to Colton, because
conflating them is how a $2,400 Google charge and a $360 invoice turn into an
argument.

### Ad spend, Google to Colton directly

Colton's card sits on the Google Ads account, not Blok Blok's. Ad spend is a
pass-through cost the client carries, the same rule as Twilio and ElevenLabs on
other projects. Blok Blok never fronts it.

- **Postpay.** No balance to top up. A zero balance is normal and is not a
  problem to fix. Ads run, cost accrues, Google charges the card afterwards.
- Billed on the 1st of the month, or immediately whenever the accrued balance
  crosses the payment threshold. The threshold starts at **$10** and steps up as
  payments clear, so the first days produce several small charges rather than
  one. Warn Colton before launch: repeated small Google charges on a card that
  has never seen them is exactly what triggers bank fraud holds, and a declined
  or disputed charge pauses the campaign immediately.
- **Daily budget is the only spend control.** The monthly ceiling is
  `daily budget x 30.4`. At $98.68/day that is $3,000. At $100/day it is
  $3,040, which is $40 above what Colton agreed, so check the figure before
  assuming it matches the quote.
- Google may spend up to twice the daily budget on a single day. That is normal
  and self-corrects. Do not panic-edit the budget when a $190 day appears.
- Spend is what it is. The campaign cannot spend money the search volume does
  not support, and a new account on a niche service usually underspends at
  first. Underspend is not failure. Judge cost per lead, not budget used.

### Blok Blok fees, current deal (agreed 2026-10-10)

- **$1,500 a month base**, billed by the Stripe "Ad Support" subscription on
  the **10th** of each month.
- **Plus 10% of total ad spend, Google Ads and LSA combined**, for the billing
  window that runs from the 10th to the 9th of the next month.
- Take the spend figures from Billing > Transactions (or the period's Net cost)
  in Google Ads and the LSA billing, not the Campaigns tab. Invalid-click credits
  post after the fact, and Colton can only check what his card was charged.
- Put the spend on the invoice line, not just the fee, for example
  `Ads + LSA spend Nov 10 to Dec 9 $X, 10% = $Y`.
- **Superseded:** the Aug 25 terms ($500 one-off setup plus 15% of Google Ads
  spend, invoiced in arrears at the start of each month, no floor) no longer
  apply. Do not quote them to Colton.

## Outstanding in Google Ads

**Everything left is inside Google Ads, not the site.** The account, both
conversion actions and all three env vars exist, and the tag is live and
verified on the homepage, the sewer landing page and /thank-you. Remaining:

1. Goals > Settings: set **Submit lead form** and **Phone call lead** as account
   default goals. Both showed as attached to 0 of 1 campaigns, and a goal the
   campaign does not carry is a goal Smart Bidding never optimises toward.
2. Archive the two dead form conversion actions. Three were created while the
   goal category was being settled and only the last is wired:
   - `PfQpCKTIwekcEPCu_MtE`, the original placeholder. Archive.
   - `LfYYCNLMi-scEPCu_MtE`, "Sewer and Drain Request quote". Archive.
   - `A-keCNCtjOscEPCu_MtE`, "Sewer and drain Submit lead form". **Keep.**
   An unreferenced action sits at zero forever and splits the reporting.
3. Confirm **Enhanced conversions** is on for "Sewer and drain Submit lead
   form" and the customer data terms are accepted. The site already sends hashed
   email and phone on every submission, and Google ignores all of it until
   this is on.
4. "Phone call lead" needs Google's number swap to actually render. Verify on
   a real ad click that the displayed number changes to a forwarding number.

Account and conversion IDs, all set in Vercel production on Aug 31.
The lead action is "Sewer and drain Submit lead form", under the "Submit lead
form" goal, counting once per click on a 30 day click-through window:

```
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-18412935024
NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL=A-keCNCtjOscEPCu_MtE
NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_ID=AW-18412935024/9Mj8COGtiescEPCu_MtE
```

Google reported "No tag found for this account" while setting up the call
action. That was Google not having crawled the site yet, not a missing tag, and
it resolved itself once the tag deployed. Verify any time with:
`curl -s https://www.broncoplumbingdfw.com/ | grep AW-18412935024`.

**Calls use reporting, not tap tracking.** Colton's action is a "Phone call
lead", which is the number-swap kind, so it is wired through
`NEXT_PUBLIC_GOOGLE_ADS_CALL_CONVERSION_ID`. `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL`
must stay unset. Setting both counts one call twice.

## Live and done

- Premium brand shift. Visitor-facing copy is company-first, Colton stays as
  founder in About and in schema. Real Google reviews naming him are untouched.
- `/services/sewer-repair`, structured as one problem then its four repairs,
  written around why sewer lines fail in North Texas specifically. No prices.
- `/thank-you`, noindex, fires the lead conversion only after a real submission.
- Google Ads lead and call conversions, enhanced conversions on email and
  phone, and site-wide `cta_click` tracking on every link and button.
- Database working, under Prisma migrations, `0_init` baselined 2026-08-26.
- Privacy policy and terms rewritten to match what the site actually does.
- Two separate SMS consents captured and stored.

## Deliberate decisions, do not "fix" these

- **Hero photo stays** until Colton sends the wrapped-van fleet shot. Agreed on
  the call: change everything except that image. Caption already reads
  "Bronco Plumbing / Serving DFW".
- **No prices on the sewer page.** The ranges that were there came from market
  research, not Colton's numbers. They come back only once he confirms them.
- **No email address anywhere on the site**, including /privacy and /terms.
  Phone is the contact method. Notification email to Colton is unaffected,
  that is `RESEND_REPLY_TO`.
- **The sewer page is reachable only from its service card** on the homepage.
  Not in the navbar, not in the footer. That was asked for explicitly.
- **`prisma migrate deploy` is not in the build.** It broke a production deploy
  with P1001 because Prisma's migration engine cannot reliably reach
  db.prisma.io from a Vercel build container. Apply migrations first, then
  deploy. See `prisma/migrations/README.md`.
- **No em dashes anywhere**, including comments and log lines.
- **Enhanced conversions is email plus phone.** The A2P promise is scoped to
  selling, renting, or sharing for marketing, which stays true because this is
  a one-way hash used only to attribute an enquiry. Keep the code, the privacy
  policy and the SMS terms in step if this changes.

## SMS consent

Two separate permissions, because TCPA treats them differently.

- `smsConsent`: service messages about a job. Covered by the existing Twilio
  campaign, which is registered for Bronco Ops customer care.
- `smsMarketingConsent`: promotional outreach. Being collected now so there is
  a legitimately opted-in list when the outreach campaign is built. Consent
  cannot be obtained retroactively, which is why collection started before the
  campaign exists.
- `consentVersion` records which disclosure wording the person saw. If the
  wording in `src/lib/consent.ts` changes, **bump `CONSENT_VERSION`**. A TCPA
  defense rests on showing what someone agreed to, not just that they agreed.

When the outreach campaign is built: register it as a **separate** A2P
campaign, and only text rows where `smsMarketingConsent = true`.

## Outstanding, not blocking

- Wrapped-van fleet photo from Colton, for the hero.
- Colton's sewer service write-up: title, detailed paragraph, price, rough
  completion time. Asked for on the Aug 25 call. Feeds the ad copy, and matters
  more now the page carries no numbers.
- **Review flow decision.** Colton asked for a satisfaction gate that sends
  only happy customers to the Google review link. That is review gating, it
  violates Google's policies, and it risks the Business Profile that currently
  drives his leads. Compliant alternative achieving the same thing: everyone
  gets the link, a low rating triggers an immediate alert to Colton so he can
  reach them first. Undecided.
- SMS consent lives in the website database. Technicians text from Bronco Ops,
  which has its own database and cannot see it. That split is the remaining gap
  in the consent paper trail.
- Bronco Ops items from the call, all in `~/Projects/broncodemo`, not this repo:
  review flow, Stripe hosted checkout, Twilio automation.

## Things worth knowing

- The production database credential silently died around Aug 16 and was not
  noticed until Aug 25. Contact and Subscriber were both empty, so nothing was
  lost, but the form had never once persisted a lead. If writes ever look wrong
  again, check the credential before anything else.
- The contact route retries an insert without the consent columns if Postgres
  rejects them, so a schema lag degrades instead of dropping a lead. It is a
  backstop, not a substitute for running the migration.
- `.env.production.local` holds live production secrets. Gitignored. Delete it
  if you would rather not keep it on disk.
