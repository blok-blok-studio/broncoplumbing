import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "@/config/site";
import { formatPostDate, getPostsChronological } from "@/data/posts";

const pageTitle = "Blog | Plumbing Advice for DFW Homeowners";
const pageDescription =
  "Straight answers from a working DFW plumber: water heater costs, slab leak warning signs, and honest advice on repairs, replacements, and maintenance.";

export const metadata: Metadata = {
  title: "Blog",
  description: pageDescription,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${SITE_URL}/blog`,
    siteName: "Bronco Plumbing",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "Bronco Plumbing. DFW Metroplex Plumber", type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
  ],
};

export default function BlogPage() {
  const allPosts = getPostsChronological();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* ── Hero ── */}
      <div className="relative bg-[color:var(--brand-black)] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--brand-blue-deep), transparent 70%)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 pt-32 pb-16 sm:pb-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50 hover:text-[color:var(--brand-blue-bright)] transition-colors mb-8 group"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            Back to Bronco Plumbing
          </Link>
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 inline-flex items-center gap-2">
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
            The Bronco Blog
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-none mb-6">
            Plumbing Advice,
            <br />
            <span className="text-chrome">Straight Up.</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed">
            Real answers from a working DFW plumber. What things cost, what warning
            signs mean, and when to fix it yourself versus pick up the phone.
          </p>
        </div>

        {/* Bottom fade */}
        <div aria-hidden="true" className="h-16 bg-gradient-to-b from-[color:var(--brand-black)] to-[color:var(--bg-primary)]" />
      </div>

      {/* ── Post list ── */}
      <div className="bg-[color:var(--bg-primary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="space-y-6">
            {allPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card-service group block p-6 sm:p-8 cursor-pointer"
              >
                <time
                  dateTime={post.datePublished}
                  className="text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue)]"
                >
                  {formatPostDate(post.datePublished)}
                </time>
                <h2 className="font-display text-2xl sm:text-3xl uppercase text-[color:var(--text-primary)] mt-3 leading-tight group-hover:text-[color:var(--brand-blue)] transition-colors">
                  {post.title}
                </h2>
                <p className="mt-3 text-[color:var(--text-secondary)] leading-relaxed">
                  {post.excerpt}
                </p>
                <p className="mt-5 text-sm font-bold uppercase tracking-wider text-[color:var(--brand-blue)] inline-flex items-center gap-2">
                  Read the article
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </p>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-[color:var(--brand-black)] text-white relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.1]"
              style={{
                background: "radial-gradient(circle at 80% 50%, var(--brand-blue), transparent 60%)",
              }}
            />
            <div className="relative">
              <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3">
                Got a plumbing problem right now?
              </p>
              <h3 className="font-display text-2xl sm:text-3xl uppercase mb-4">
                Skip the reading. Call Colton.
              </h3>
              <p className="text-white/60 leading-relaxed mb-6 max-w-lg">
                Owner answers the phone, and most DFW calls get same-day or
                next-day service. Free written estimates before any work starts.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="btn-cta px-6 py-3.5 rounded text-sm inline-flex items-center justify-center gap-2"
                >
                  Call {PHONE_DISPLAY}
                </a>
                <Link
                  href="/#contact"
                  className="btn-ghost px-6 py-3.5 rounded text-sm inline-flex items-center justify-center gap-2"
                >
                  Get a Free Estimate
                </Link>
              </div>
            </div>
          </div>

          {/* Footer nav */}
          <div className="mt-10 pt-8 border-t border-[color:var(--border-subtle)] flex items-center justify-between text-sm text-[color:var(--text-muted)]">
            <span>© {new Date().getFullYear()} Bronco Plumbing</span>
            <Link href="/" className="hover:text-[color:var(--brand-blue)] transition-colors font-medium">
              ← Back to homepage
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
