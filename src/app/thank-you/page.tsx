import type { Metadata } from "next";
import Link from "next/link";
import { PHONE_DISPLAY, SITE_URL } from "@/config/site";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { PhoneIcon, CheckCircleIcon } from "@/components/icons";
import { CallLink } from "@/components/shared/CallLink";
import { ConversionBeacon } from "./ConversionBeacon";

export const metadata: Metadata = {
  title: "Request received",
  description: "Your request reached Bronco Plumbing. We will call you back shortly.",
  // Conversion endpoint, not a search result. Keeping it out of the index also
  // stops it being reached without a submission, which would inflate the count.
  robots: { index: false, follow: false },
  alternates: { canonical: `${SITE_URL}/thank-you` },
};

export default function ThankYouPage() {
  return (
    <>
      <ConversionBeacon />
      <Header />

      <section className="relative min-h-[80svh] flex items-center bg-radial-blue overflow-hidden pt-28 pb-16 px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[color:var(--brand-black)] pointer-events-none"
        />
        <div className="relative max-w-2xl mx-auto text-center text-white">
          <CheckCircleIcon className="w-16 h-16 text-[color:var(--brand-blue-bright)] mx-auto mb-6" />

          <h1 className="font-display text-4xl sm:text-6xl leading-[0.95] mb-5">
            <span className="block text-chrome">Request received.</span>
            <span className="block text-[color:var(--brand-blue-bright)]">Our team is on it.</span>
          </h1>

          <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-8">
            Your request is confirmed and a confirmation email is on its way. Our team will call you
            back with an arrival window. If this is an active emergency, calling gets you a
            faster response than waiting on the callback.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <CallLink
              source="thank-you"
              className="btn-cta px-7 py-4 rounded text-base inline-flex items-center justify-center gap-3"
            >
              <PhoneIcon className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </CallLink>
            <Link
              href="/"
              className="btn-ghost px-7 py-4 rounded text-base inline-flex items-center justify-center gap-3"
            >
              Back to the site
            </Link>
          </div>

          <div className="border-t border-white/10 pt-8 text-left grid sm:grid-cols-3 gap-6">
            {[
              { title: "We call you", body: "Usually within the hour during business hours." },
              { title: "We look first", body: "Diagnosis before any number gets quoted." },
              { title: "You get it in writing", body: "A written estimate before work starts." },
            ].map((item) => (
              <div key={item.title}>
                <h2 className="font-display text-base uppercase text-white mb-1.5 tracking-wide">
                  {item.title}
                </h2>
                <p className="text-sm text-white/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
