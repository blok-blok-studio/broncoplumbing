import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "@/config/site";
import { formatPostDate, getPost, posts, type Post } from "@/data/posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: `${SITE_URL}${path}`,
      siteName: "Bronco Plumbing",
      locale: "en_US",
      type: "article",
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
      images: [{ url: "/og", width: 1200, height: 630, alt: "Bronco Plumbing. DFW Metroplex Plumber", type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: ["/og"],
    },
  };
}

function articleJsonLd(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}/#article`,
        headline: post.title,
        description: post.seoDescription,
        datePublished: post.datePublished,
        dateModified: post.dateModified ?? post.datePublished,
        url,
        mainEntityOfPage: url,
        author: { "@id": `${SITE_URL}/#business` },
        publisher: { "@id": `${SITE_URL}/#business` },
        image: `${SITE_URL}/og`,
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };
}

/**
 * Renders a paragraph string, converting inline markdown links
 * [text](https://url) into anchors. Everything else passes through as text.
 */
function InlineLinks({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
        if (!match) return <span key={i}>{part}</span>;
        return (
          <a
            key={i}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[color:var(--brand-blue)] underline decoration-[color:var(--brand-blue)]/30 underline-offset-2 hover:decoration-[color:var(--brand-blue)] transition-colors"
          >
            {match[1]}
          </a>
        );
      })}
    </>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(post)) }}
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
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/50 hover:text-[color:var(--brand-blue-bright)] transition-colors mb-8 group"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            All Articles
          </Link>
          <p className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 inline-flex items-center gap-2">
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
            <time dateTime={post.datePublished}>{formatPostDate(post.datePublished)}</time>
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl uppercase leading-none mb-6 max-w-3xl">
            {post.title}
          </h1>
        </div>

        {/* Bottom fade */}
        <div aria-hidden="true" className="h-16 bg-gradient-to-b from-[color:var(--brand-black)] to-[color:var(--bg-primary)]" />
      </div>

      {/* ── Content ── */}
      <article className="bg-[color:var(--bg-primary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">

          {/* Answer-first summary — direct, self-contained, cite-ready */}
          <div className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[color:var(--bg-elevated)] to-white border border-[color:var(--border-subtle)]">
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3">
              The Short Answer
            </p>
            <p className="text-[color:var(--text-secondary)] leading-relaxed text-base sm:text-lg">
              {post.answerFirst}
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-12 sm:space-y-14">
            {post.sections.map((section, i) => (
              <section key={section.heading}>
                <div className="flex items-baseline gap-4 mb-5 pb-4 border-b border-[color:var(--border-subtle)]">
                  <span className="font-display text-sm text-[color:var(--brand-blue)] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-[color:var(--text-primary)] uppercase">
                    {section.heading}
                  </h2>
                </div>
                <div className="space-y-4">
                  {section.paragraphs.map((para, j) => (
                    <p key={j} className="text-[color:var(--text-secondary)] leading-relaxed sm:text-lg">
                      <InlineLinks text={para} />
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA block */}
          <div className="mt-16 sm:mt-20 p-6 sm:p-8 rounded-2xl bg-[color:var(--brand-black)] text-white relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.1]"
              style={{
                background: "radial-gradient(circle at 80% 50%, var(--brand-blue), transparent 60%)",
              }}
            />
            <div className="relative">
              <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3">
                Need a plumber in DFW?
              </p>
              <h3 className="font-display text-2xl sm:text-3xl uppercase mb-4">
                Talk to Colton directly.
              </h3>
              <p className="text-white/60 leading-relaxed mb-6 max-w-lg">
                Owner-operated, licensed and insured in Texas, serving the whole
                Metroplex. Free written estimates before any wrench gets turned.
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
            <Link href="/blog" className="hover:text-[color:var(--brand-blue)] transition-colors font-medium">
              ← All articles
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
