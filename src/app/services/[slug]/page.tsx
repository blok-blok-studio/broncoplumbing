import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAMPAIGNS, getCampaign } from "@/lib/campaigns";
import { SERVICE_AREA, TESTIMONIALS } from "@/lib/data";
import { PHONE_DISPLAY, SITE_URL, BUSINESS_NAME } from "@/config/site";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { StickyMobileCallBar } from "@/components/sections/StickyMobileCallBar";
import { CampaignQuoteForm } from "@/components/sections/CampaignQuoteForm";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { CallLink } from "@/components/shared/CallLink";
import { PhoneIcon, CheckIcon, ArrowRightIcon } from "@/components/icons";

export function generateStaticParams() {
  return CAMPAIGNS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) return {};
  const url = `${SITE_URL}/services/${campaign.slug}`;
  return {
    title: campaign.metaTitle,
    description: campaign.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: BUSINESS_NAME,
      title: campaign.metaTitle,
      description: campaign.metaDescription,
      images: [{ url: "/og", width: 1200, height: 630, alt: `${BUSINESS_NAME}. ${campaign.name}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: campaign.metaTitle,
      description: campaign.metaDescription,
      images: ["/og"],
    },
  };
}

export default async function ServiceLandingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const campaign = getCampaign(slug);
  if (!campaign) notFound();

  const url = `${SITE_URL}/services/${campaign.slug}`;
  // Reviews that mention this line of work read as more relevant than the
  // general set, so prefer them and top up if there are not enough.
  const keywords = ["sewer", "drain", "repipe", "re-pipe"];
  const relevant = TESTIMONIALS.filter((t) =>
    keywords.some((k) => t.quote.toLowerCase().includes(k)),
  );
  const reviews = [...relevant, ...TESTIMONIALS.filter((t) => !relevant.includes(t))].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: campaign.name,
        serviceType: campaign.name,
        description: campaign.metaDescription,
        url,
        provider: { "@type": "LocalBusiness", "@id": `${SITE_URL}/#business` },
        areaServed: [
          ...SERVICE_AREA.map((name) => ({ "@type": "City", name })),
          { "@type": "AdministrativeArea", name: "Dallas-Fort Worth Metroplex" },
        ],
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: { "@type": "ContactPoint", telephone: "+16825405053" },
          serviceUrl: url,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumbs`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: campaign.name, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: campaign.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      {/* Hero */}
      <section className="relative bg-radial-blue overflow-hidden pt-28 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[color:var(--brand-black)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 text-white">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex items-center gap-2 text-xs text-white/50">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white/80">{campaign.name}</li>
              </ol>
            </nav>

            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
              {campaign.hero.eyebrow}
            </p>

            <h1 className="font-display text-[40px] sm:text-6xl lg:text-7xl leading-[0.95] mb-5">
              <span className="block text-chrome">{campaign.hero.headline}</span>
              <span className="block text-[color:var(--brand-blue-bright)]">
                {campaign.hero.headlineAccent}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-white/75 max-w-xl leading-relaxed mb-7">
              {campaign.hero.sub}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <CallLink
                source={`ppc:${campaign.slug}:hero`}
                className="btn-cta px-6 py-4 rounded text-base inline-flex items-center justify-center gap-3"
              >
                <PhoneIcon className="w-5 h-5" />
                Call {PHONE_DISPLAY}
              </CallLink>
              <a
                href="#quote"
                className="btn-ghost px-6 py-4 rounded text-base inline-flex items-center justify-center gap-3"
              >
                Get a free estimate
                <ArrowRightIcon className="w-4 h-4" />
              </a>
            </div>

            <ul className="grid grid-cols-1 xs:grid-cols-2 gap-3 max-w-xl">
              {campaign.hero.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2 text-sm text-white/70">
                  <CheckIcon className="w-4 h-4 mt-0.5 text-[color:var(--brand-blue-bright)] shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Form sits in the hero on desktop so the primary action is above the fold. */}
          <div id="quote" className="lg:col-span-5 w-full scroll-mt-28">
            <CampaignQuoteForm
              category={campaign.formCategory}
              serviceName={campaign.name}
              source={`ppc:${campaign.slug}`}
            />
          </div>
        </div>
      </section>

      {/* Symptoms */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
              What you are seeing
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)]">
              Signs it is the{" "}
              <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                main line.
              </span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {campaign.symptoms.map((s) => (
              <article key={s.title} className="card-service p-5 sm:p-6">
                <h3 className="font-display text-lg uppercase text-[color:var(--text-primary)] mb-2 leading-tight">
                  {s.title}
                </h3>
                <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE PROBLEM: why sewer lines fail in this specific soil */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
              {campaign.problem.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-5xl mb-5">
              <span className="block text-chrome">{campaign.problem.headline}</span>
              <span className="block bg-gradient-to-r from-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                {campaign.problem.headlineAccent}
              </span>
            </h2>
            <p className="text-base sm:text-lg text-white/70 leading-relaxed">
              {campaign.problem.intro}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {campaign.problem.causes.map((c) => (
              <article key={c.title} className="card-service-dark p-5 sm:p-6">
                <h3 className="font-display text-lg uppercase mb-2 leading-tight text-[color:var(--brand-blue-bright)]">
                  {c.title}
                </h3>
                <p className="text-sm text-white/70 leading-relaxed">{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIAGNOSIS: how the problem gets identified */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
              Finding It
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)]">
              No price
              <br />
              <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                before the camera.
              </span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {campaign.diagnosis.map((d) => (
              <article key={d.step} className="card-service p-5 sm:p-6">
                <div className="font-display text-4xl sm:text-5xl text-[color:var(--brand-blue)]/40 mb-3">
                  {d.step}
                </div>
                <h3 className="font-display text-lg uppercase mb-2 leading-tight text-[color:var(--text-primary)]">
                  {d.title}
                </h3>
                <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed">{d.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE SOLUTIONS: what fixes it, and when each one applies */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
              The Fix
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)]">
              Four ways to fix it.
              <br />
              <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                The line picks which.
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {campaign.solutions.map((sol) => (
              <article key={sol.name} className="card-service p-5 sm:p-7 flex flex-col">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display text-xl sm:text-2xl uppercase text-[color:var(--text-primary)] leading-tight">
                    {sol.name}
                  </h3>
                  {sol.trenchless && (
                    <span className="shrink-0 text-[10px] font-bold uppercase tracking-wider text-[color:var(--brand-blue)] border border-[color:var(--brand-blue)]/40 rounded-full px-2.5 py-1">
                      No digging
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-[color:var(--text-muted)] mb-3">
                  Best for: {sol.bestFor}
                </p>
                <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed mb-4 flex-1">
                  {sol.body}
                </p>
                <p className="font-display text-base text-[color:var(--brand-blue)] uppercase tracking-wide mt-auto pt-4 border-t border-[var(--border-subtle)]">
                  {sol.range}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 p-5 sm:p-7 rounded bg-gradient-to-br from-[var(--bg-elevated)] to-white border border-[var(--border-subtle)]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue-deep)] mb-2">
              Straight talk on price
            </p>
            <p className="text-sm sm:text-base text-[color:var(--text-secondary)] leading-relaxed">
              {campaign.costNote}
            </p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-10">
            <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 inline-flex items-center gap-2">
              <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
              DFW Homeowners
            </p>
            <h2 className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)]">
              Rated five stars,
              <br />
              <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                job after job.
              </span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
            {reviews.map((t) => (
              <ReviewCard key={t.name} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)]">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)] mb-8 sm:mb-10">
            Questions we get
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              on every sewer call.
            </span>
          </h2>
          <div className="space-y-3">
            {campaign.faqs.map((f) => (
              <details key={f.q} className="card-service p-5 sm:p-6 group">
                <summary className="font-display text-lg sm:text-xl uppercase text-[color:var(--text-primary)] cursor-pointer list-none flex items-start justify-between gap-4 leading-tight">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-[color:var(--brand-blue)] shrink-0 transition-transform group-open:rotate-45 text-2xl leading-none"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[color:var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-5xl mb-4">
            <span className="text-chrome">Get it looked at</span>{" "}
            <span className="text-[color:var(--brand-blue-bright)]">today.</span>
          </h2>
          <p className="text-white/70 leading-relaxed mb-8">
            Serving {SERVICE_AREA.slice(0, 6).join(", ")}, and the rest of the DFW Metroplex.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <CallLink
              source={`ppc:${campaign.slug}:footer`}
              className="btn-cta px-7 py-4 rounded text-base inline-flex items-center justify-center gap-3"
            >
              <PhoneIcon className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </CallLink>
            <a
              href="#quote"
              className="btn-ghost px-7 py-4 rounded text-base inline-flex items-center justify-center gap-3"
            >
              Request an estimate
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <StickyMobileCallBar source={`ppc:${campaign.slug}`} />
    </>
  );
}
