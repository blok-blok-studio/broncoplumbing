import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Bronco Plumbing collects, uses, and protects your personal information when you submit a quote request, subscribe to the newsletter, or use broncoplumbingdfw.com.",
  keywords: [
    "bronco plumbing privacy policy",
    "bronco plumbing dfw privacy",
    "plumber data collection",
    "newsletter subscription privacy",
    "contact form privacy",
    "broncoplumbingdfw.com privacy",
  ],
  robots: { index: false, follow: false },
  // Its own URL, not the homepage the root layout would otherwise hand down.
  alternates: { canonical: `${SITE_URL}/privacy` },
};

const EFFECTIVE_DATE = "May 2025";

const sections = [
  {
    id: "collected",
    title: "What We Collect",
    content: [
      {
        sub: "Contact form",
        body: "When you submit a quote request we collect your name, email address, phone number (optional), service address (optional), the type of job, and the message you write. This information is used solely to respond to your inquiry.",
      },
      {
        sub: "Newsletter signup",
        body: "If you subscribe to our plumbing tips list we collect your first name and email address. We use these to send you seasonal maintenance advice and occasional updates from Bronco Plumbing. You can unsubscribe at any time.",
      },
      {
        sub: "Analytics",
        body: "We use Vercel Analytics, which collects anonymized data about page visits without cookies. We also use Google Analytics, which does set cookies and records how visitors move through the site so we can see which pages help people and which do not.",
      },
      {
        sub: "Advertising measurement",
        body: "When we run Google Ads, we measure which ads lead to real enquiries. If you submit our quote form after arriving from an ad, we send Google a scrambled, one-way version of your email address and phone number so it can match your enquiry to the ad you clicked. Scrambled means Google receives a fingerprint it cannot reverse: it can check whether the fingerprint matches someone who clicked an ad, and it cannot read your actual details from it. This is measurement, not marketing. It tells us an ad worked. It does not add you to any advertising list, and nobody receives your details to market to you.",
      },
    ],
  },
  {
    id: "use",
    title: "How We Use It",
    content: [
      {
        sub: "Responding to you",
        body: "Contact form submissions are forwarded to our team by email. We do not add you to any marketing list from a contact form submission.",
      },
      {
        sub: "Email newsletter",
        body: "Newsletter subscribers receive a short sequence of plumbing tips (freeze prep, water heater maintenance, DIY vs. call guides) followed by occasional updates. We send no more than a few emails per month. Every email includes a one-click unsubscribe link.",
      },
      {
        sub: "No selling, no sharing",
        body: "We do not sell or rent your personal information, and we do not hand it to anyone to market to you. The only thing that leaves us is described under Advertising measurement above: a scrambled version of your email address, sent to Google purely so we can tell which ad brought you here.",
      },
    ],
  },
  {
    id: "sms",
    title: "Text Messages (SMS)",
    content: [
      {
        sub: "What we send",
        body: "If you give us your mobile number and agree to text updates, Bronco Plumbing sends you service messages about your job: appointment confirmations, scheduling changes, a notice when your technician is on the way, and links to your quote and invoice. You can reply to any of them to reach us directly.",
      },
      {
        sub: "How you opt in",
        body: "You opt in either by checking the text-updates box on our contact form, or by telling us yes when we ask for your number over the phone. The box is never pre-checked, and consent is never required to book service.",
      },
      {
        sub: "Message frequency",
        body: "Message frequency varies by job. A typical service call involves a handful of messages between the time you book and the time the invoice is paid. We do not send recurring marketing blasts.",
      },
      {
        sub: "Rates",
        body: "Message and data rates may apply, depending on your mobile plan. Bronco Plumbing does not charge you for text messages.",
      },
      {
        sub: "Opting out",
        body: "Reply STOP to any message to cancel. We stop texting that number right away and continue by phone instead. Reply HELP for help, or call the number at the bottom of this page. Reply START if you opted out and want messages again.",
      },
      {
        sub: "Two separate permissions",
        body: "Texts about your job and texts that promote something are different, and we ask for them separately. Ticking the box for service updates does not sign you up for offers, and you can agree to one, both, or neither. Neither is required to book work or get a quote, and either can be stopped by replying STOP.",
      },
      {
        sub: "Numbers are never shared",
        body: "Mobile numbers and SMS consent are never sold, rented, or shared with third parties or affiliates for marketing purposes. Nobody buys your number from us and nobody else texts you. Your number is used by Bronco Plumbing to service your job, is handled by Twilio, the messaging provider that delivers our texts, and, if you arrived from one of our ads, is sent to Google only as the scrambled fingerprint described under Advertising measurement above, which is used to count that enquiry and nothing else.",
      },
    ],
  },
  {
    id: "storage",
    title: "Data Storage & Security",
    content: [
      {
        sub: "Where it lives",
        body: "Newsletter subscriber data is stored in a secured PostgreSQL database hosted on Vercel infrastructure. Contact form submissions are delivered by email and are not stored in a database.",
      },
      {
        sub: "Email delivery",
        body: "Emails are sent via Resend (resend.com), a transactional email provider. Resend stores message logs in accordance with their own privacy policy.",
      },
      {
        sub: "Retention",
        body: "We keep subscriber records for as long as your subscription is active. When you unsubscribe your record is marked inactive and you will not receive further emails. You may request deletion at any time by contacting us.",
      },
    ],
  },
  {
    id: "rights",
    title: "Your Rights",
    content: [
      {
        sub: "Unsubscribe",
        body: "Every newsletter email contains a one-click unsubscribe link at the bottom. Clicking it immediately stops all future emails.",
      },
      {
        sub: "Access or deletion",
        body: `You may request a copy of the data we hold about you, or ask us to delete it, at any time. Call ${PHONE_DISPLAY} and tell us you are making a data request. We will respond within 5 business days.`,
      },
      {
        sub: "Corrections",
        body: "If any information we hold is inaccurate, contact us and we will correct it promptly.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies",
    content: [
      {
        sub: "Our use",
        body: "Vercel Analytics runs without cookies. Google Analytics sets cookies to recognise a returning visit and work out where our traffic comes from. While a Google Ads campaign is running, Google also sets a cookie that connects an ad click to an enquiry so we can tell which ads are worth paying for.",
      },
      {
        sub: "Turning them off",
        body: "You can block or delete cookies in your browser settings at any time, and browsers with tracking protection will already be blocking some of these. Nothing on this site stops working if you do. The quote form and the phone number work either way.",
      },
      {
        sub: "Third-party embeds",
        body: "The service area map on our homepage is embedded via Google Maps, which may set its own cookies subject to Google's privacy policy.",
      },
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: [
      {
        sub: "",
        body: "We may update this policy occasionally. When we do, the effective date at the top of this page will change. Continued use of the site or newsletter after changes are posted constitutes acceptance.",
      },
    ],
  },
];

export default function PrivacyPage() {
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
            Privacy
            <br />
            <span className="text-chrome">Policy.</span>
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed">
            What data Bronco Plumbing collects, why we collect it, and how it is protected. If
            anything here is unclear, our team will answer your questions directly.
          </p>
          <p className="mt-4 text-white/35 text-sm">Effective: {EFFECTIVE_DATE}</p>
        </div>

      </div>

      {/* ── Content ── */}
      <div className="section-shell pb-24 md:pb-12">
        <div className="panel panel-light px-5 sm:px-10 lg:px-16 py-12 sm:py-16">
        <div className="max-w-4xl mx-auto">

          {/* Intro card */}
          <div className="mb-12 sm:mb-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[color:var(--bg-elevated)] to-white border border-[color:var(--border-subtle)]">
            <p className="text-[color:var(--text-secondary)] leading-relaxed text-base sm:text-lg">
              Bronco Plumbing is a licensed plumbing company headquartered in Blue Mound,
              TX. This website exists to help DFW homeowners contact Bronco Plumbing and read plumbing tips.
              We collect the minimum data needed to make that work.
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
                Speak with our team directly.
              </h3>
              <p className="text-white/60 leading-relaxed mb-6 max-w-lg">
                Privacy policies should never be a barrier. If you have a question about your
                data, or you just want it deleted, reach out.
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
      </div>
    </>
  );
}
