import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms that apply when you use broncoplumbingdfw.com, submit a quote request, or receive text message updates from Bronco Plumbing.",
  keywords: [
    "bronco plumbing terms of service",
    "bronco plumbing dfw terms",
    "plumber terms and conditions",
    "sms terms of service",
    "text message terms",
    "broncoplumbingdfw.com terms",
  ],
  robots: { index: false, follow: false },
};

const EFFECTIVE_DATE = "August 2026";

const sections = [
  {
    id: "acceptance",
    title: "Accepting These Terms",
    content: [
      {
        sub: "What this covers",
        body: "These terms apply when you use broncoplumbingdfw.com, submit a quote request through the contact form, subscribe to the newsletter, or exchange text messages with us. By doing any of those things you agree to what is written here.",
      },
      {
        sub: "Who we are",
        body: "Bronco Plumbing is an owner-operated plumbing company based in Blue Mound, TX, serving the DFW Metroplex. References to we, us, and our mean Bronco Plumbing.",
      },
    ],
  },
  {
    id: "site",
    title: "Using This Site",
    content: [
      {
        sub: "Personal use",
        body: "You may browse this site, read the blog, and contact us about plumbing work. Please do not scrape it, attempt to break into it, submit false information through the forms, or use it to send anything unlawful.",
      },
      {
        sub: "Our content",
        body: "The text, photographs, logo, and design on this site belong to Bronco Plumbing and may not be copied or republished without permission. Blog posts may be quoted with a link back to the original.",
      },
      {
        sub: "Availability",
        body: "We try to keep the site up and accurate, but we do not guarantee it will always be available or free of errors. We may change or remove content at any time.",
      },
    ],
  },
  {
    id: "sms",
    title: "Text Messages (SMS)",
    content: [
      {
        sub: "Program description",
        body: "Bronco Plumbing runs two separate text programs. Service messages are about a job you asked us to do: appointment confirmations, scheduling changes, a notice when your technician is on the way, and links to your quote and invoice. Promotional messages are the other kind: seasonal maintenance reminders and occasional offers. You can reply to any message to reach us directly.",
      },
      {
        sub: "How you opt in",
        body: "Each program has its own checkbox on our contact form, and neither is ever pre-checked. Agreeing to service updates does not sign you up for promotional messages, and we will not treat one as permission for the other. You can also opt in to service messages by saying yes when we ask for your mobile number on a call.",
      },
      {
        sub: "Consent is never required",
        body: "Consent to receive texts of either kind is not a condition of booking service, getting a quote, or any purchase. Decline both and we will simply call you instead.",
      },
      {
        sub: "Message frequency",
        body: "Message frequency varies by job. A typical service call involves a handful of messages between the time you book and the time the invoice is paid. If you opted in to promotional messages, expect those only occasionally, a few times a year around seasonal work.",
      },
      {
        sub: "Rates",
        body: "Message and data rates may apply, depending on your mobile plan. Bronco Plumbing does not charge you for text messages.",
      },
      {
        sub: "Opting out",
        body: "Reply STOP to any message to cancel at any time. We stop texting that number right away and reach you by phone instead. If you want to keep service updates but stop the promotional ones, reply STOP to a promotional message or just tell us, and we will remove you from that list only. Reply START if you have opted out and want messages again.",
      },
      {
        sub: "Getting help",
        body: `Reply HELP to any message or call ${PHONE_DISPLAY}. Carriers are not liable for delayed or undelivered messages.`,
      },
      {
        sub: "Supported carriers",
        body: "Our messages work across major US mobile carriers. Delivery depends on your carrier and is not guaranteed.",
      },
      {
        sub: "Numbers are never shared",
        body: "Mobile numbers and SMS consent are never sold, rented, or shared with third parties or affiliates for marketing purposes.",
      },
    ],
  },
  {
    id: "quotes",
    title: "Quote Requests & Estimates",
    content: [
      {
        sub: "Submitting a request",
        body: "The contact form starts a conversation. It is not a booking, and sending it does not create a scheduled appointment until we confirm one with you.",
      },
      {
        sub: "Estimates",
        body: "Any price we discuss before seeing the job is an estimate based on what you have described. The final price is the one we confirm with you after we have looked at the actual work. We will not do work you have not approved.",
      },
      {
        sub: "Accurate information",
        body: "Please give us correct contact and address details. We are not responsible for missed appointments caused by wrong information on a request.",
      },
    ],
  },
  {
    id: "third-party",
    title: "Third-Party Services",
    content: [
      {
        sub: "Who we use",
        body: "This site and our messaging rely on outside providers, including Vercel for hosting, Resend for email, and Twilio for text messages. Their handling of data is governed by their own terms and privacy policies.",
      },
      {
        sub: "Outbound links",
        body: "Where we link to another site, we do not control it and are not responsible for its content or practices.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    content: [
      {
        sub: "",
        body: "We may update these terms occasionally. When we do, the effective date at the top of this page will change. Continuing to use the site or our text messages after changes are posted means you accept them.",
      },
    ],
  },
];

export default function TermsPage() {
  return (
    <>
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
            Legal
          </p>
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl uppercase leading-none mb-6">
            Terms of
            <br />
            <span className="text-chrome">Service.</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed">
            The plain-English rules for using this site, requesting a quote, and getting text
            updates about your job. Short, readable, no traps.
          </p>
          <p className="mt-4 text-white/35 text-sm">Effective: {EFFECTIVE_DATE}</p>
        </div>

        {/* Bottom fade */}
        <div aria-hidden="true" className="h-16 bg-gradient-to-b from-[color:var(--brand-black)] to-[color:var(--bg-primary)]" />
      </div>

      {/* ── Content ── */}
      <div className="bg-[color:var(--bg-primary)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20">

          {/* Intro card */}
          <div className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[color:var(--bg-elevated)] to-white border border-[color:var(--border-subtle)]">
            <p className="text-[color:var(--text-secondary)] leading-relaxed text-base sm:text-lg">
              Bronco Plumbing is a one-person, owner-operated plumbing company based in Blue Mound,
              TX. These terms cover how you use this website and our text messages. For how we
              handle your data, see the{" "}
              <Link href="/privacy" className="text-[color:var(--brand-blue)] font-bold hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          {/* Sections */}
          <div className="space-y-12 sm:space-y-16">
            {sections.map((section, i) => (
              <section key={section.id} id={section.id}>
                <div className="flex items-baseline gap-4 mb-6 pb-4 border-b border-[color:var(--border-subtle)]">
                  <span className="font-display text-sm text-[color:var(--brand-blue)] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl text-[color:var(--text-primary)] uppercase">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-6">
                  {section.content.map((item) => (
                    <div key={item.sub || item.body.slice(0, 20)} className="grid sm:grid-cols-[200px_1fr] gap-2 sm:gap-8">
                      {item.sub && (
                        <div className="font-display text-sm uppercase tracking-wider text-[color:var(--text-primary)] pt-0.5">
                          {item.sub}
                        </div>
                      )}
                      <p className={`text-[color:var(--text-secondary)] leading-relaxed ${!item.sub ? "sm:col-span-2" : ""}`}>
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Contact block */}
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
                Questions?
              </p>
              <h3 className="font-display text-2xl sm:text-3xl uppercase mb-4">
                Talk to Colton directly.
              </h3>
              <p className="text-white/60 leading-relaxed mb-6 max-w-lg">
                If anything here is unclear, or you want to stop receiving texts, reach out and
                we will sort it out.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="btn-cta px-6 py-3.5 rounded text-sm inline-flex items-center justify-center gap-2"
                >
                  {PHONE_DISPLAY}
                </a>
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
