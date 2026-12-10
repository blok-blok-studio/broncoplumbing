"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { SERVICE_AREA, TIMING_OPTIONS } from "@/lib/data";
import { CONSENT_VERSION, SERVICE_SMS_CONSENT, MARKETING_SMS_CONSENT, SMS_TERMS_LINE, NOT_A_CONDITION_LINE } from "@/lib/consent";
import { getClickIds, rememberLeadSource, setLeadIdentity } from "@/lib/tracking";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";

/**
 * Quote form for paid-campaign landing pages.
 *
 * Differs from the homepage Contact form in two ways that matter for ads:
 * the service category is fixed to the campaign rather than chosen, and a
 * successful submit routes to /thank-you so the Google Ads conversion has a
 * real endpoint to fire on. Shorter field list on purpose, since every extra
 * field on a paid landing page costs completions.
 */
export function CampaignQuoteForm({
  category,
  serviceName,
  source,
  detailsPlaceholder = "When did it start, which drains are affected, anything our technician should know before arriving.",
}: {
  category: string;
  serviceName: string;
  source: string;
  /** Hint text for the "What is going on?" box. */
  detailsPlaceholder?: string;
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [timing, setTiming] = useState("");
  const [message, setMessage] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [smsMarketingConsent, setSmsMarketingConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, category, address, city: city.trim(), timing, message, smsConsent, smsMarketingConsent, consentVersion: CONSENT_VERSION, ...getClickIds() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again?");
        return;
      }
      // The conversion fires on /thank-you, not here, so a failed submit can
      // never be counted as a lead. Both of these are staged first: the source
      // proves the visit followed a submission, and the identity feeds enhanced
      // conversions when the tag fires on the next page.
      setLeadIdentity({ email, phone });
      rememberLeadSource(source);
      router.push("/thank-you");
    } catch {
      setStatus("error");
      setErrorMsg("Network hiccup. Try again, or give us a call.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-service p-5 sm:p-7 space-y-4">
      <div>
        <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-1">
          Free Estimate
        </p>
        <h3 className="font-display text-2xl sm:text-3xl uppercase text-[color:var(--text-primary)] leading-tight">
          Get a price on your {serviceName.toLowerCase()}
        </h3>
        <p className="text-sm text-[color:var(--text-secondary)] mt-2 leading-relaxed">
          Send this over and our team will call you back with an arrival window. In an
          active emergency, calling is faster.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lp-name" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
            Name <span className="text-[color:var(--brand-blue)]">*</span>
          </label>
          <input
            id="lp-name" type="text" required minLength={2} maxLength={100}
            value={name} onChange={(e) => setName(e.target.value)}
            className="input-base" disabled={status === "loading"} autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="lp-phone" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
            Phone <span className="text-[color:var(--brand-blue)]">*</span>
          </label>
          <input
            id="lp-phone" type="tel" required maxLength={32}
            value={phone} onChange={(e) => setPhone(e.target.value)}
            placeholder="(817) 555-0123" className="input-base"
            disabled={status === "loading"} autoComplete="tel" inputMode="tel"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lp-email" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
          Email <span className="text-[color:var(--brand-blue)]">*</span>
        </label>
        <input
          id="lp-email" type="email" required maxLength={254}
          value={email} onChange={(e) => setEmail(e.target.value)}
          className="input-base" disabled={status === "loading"}
          autoComplete="email" inputMode="email"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lp-city" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
            City <span className="text-[color:var(--brand-blue)]">*</span>
          </label>
          <input
            id="lp-city" type="text" required minLength={2} maxLength={60} list="lp-city-options"
            value={city} onChange={(e) => setCity(e.target.value)}
            placeholder="Fort Worth" className="input-base"
            disabled={status === "loading"} autoComplete="address-level2"
          />
          <datalist id="lp-city-options">
            {SERVICE_AREA.map((c) => <option key={c} value={c} />)}
          </datalist>
        </div>
        <div>
          <label htmlFor="lp-timing" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
            How soon?
          </label>
          <select
            id="lp-timing" value={timing}
            onChange={(e) => setTiming(e.target.value)}
            className="input-base" disabled={status === "loading"}
          >
            <option value="">No preference</option>
            {TIMING_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="lp-address" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
          Street address <span className="text-[color:var(--text-muted)] font-normal">(optional)</span>
        </label>
        <input
          id="lp-address" type="text" maxLength={200}
          value={address} onChange={(e) => setAddress(e.target.value)}
          placeholder="123 Main St" className="input-base"
          disabled={status === "loading"} autoComplete="street-address"
        />
      </div>

      <div>
        <label htmlFor="lp-message" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
          What is going on? <span className="text-[color:var(--brand-blue)]">*</span>
        </label>
        <textarea
          id="lp-message" required minLength={5} maxLength={1000} rows={4}
          value={message} onChange={(e) => setMessage(e.target.value)}
          placeholder={detailsPlaceholder}
          className="input-base resize-none" disabled={status === "loading"}
        />
      </div>
      {/* Two separate consents. TCPA treats service messages and marketing
          messages differently: marketing needs its own affirmative act, its
          own disclosure, and can never be a condition of service. Neither box
          is pre-checked, and one is never inferred from the other. */}
      <div className="rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] p-4 sm:p-5 space-y-4">
        <div>
          <label htmlFor="lp-sms-consent" className="flex items-start gap-3 cursor-pointer">
            <input
              id="lp-sms-consent" type="checkbox" name="smsConsent"
              checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)}
              disabled={status === "loading"}
              className="mt-0.5 w-4 h-4 shrink-0 accent-[color:var(--brand-blue)] cursor-pointer"
            />
            <span className="text-sm font-bold text-[color:var(--text-primary)] leading-snug">
              {SERVICE_SMS_CONSENT.label}
            </span>
          </label>
          <p className="mt-2 pl-7 text-xs text-[color:var(--text-muted)] leading-relaxed">
            {SERVICE_SMS_CONSENT.detail}
          </p>
        </div>

        <div className="border-t border-[color:var(--border-subtle)] pt-4">
          <label htmlFor="lp-sms-marketing" className="flex items-start gap-3 cursor-pointer">
            <input
              id="lp-sms-marketing" type="checkbox" name="smsMarketingConsent"
              checked={smsMarketingConsent} onChange={(e) => setSmsMarketingConsent(e.target.checked)}
              disabled={status === "loading"}
              className="mt-0.5 w-4 h-4 shrink-0 accent-[color:var(--brand-blue)] cursor-pointer"
            />
            <span className="text-sm font-bold text-[color:var(--text-primary)] leading-snug">
              {MARKETING_SMS_CONSENT.label}
            </span>
          </label>
          <p className="mt-2 pl-7 text-xs text-[color:var(--text-muted)] leading-relaxed">
            {MARKETING_SMS_CONSENT.detail}
          </p>
        </div>

        <div className="border-t border-[color:var(--border-subtle)] pt-4 pl-7 space-y-1.5 text-xs text-[color:var(--text-muted)] leading-relaxed">
          <p>{SMS_TERMS_LINE}</p>
          <p>
            {NOT_A_CONDITION_LINE} See our{" "}
            <a href="/terms" className="text-[color:var(--brand-blue)] font-bold hover:underline">Terms of Service</a>
            {" "}and{" "}
            <a href="/privacy" className="text-[color:var(--brand-blue)] font-bold hover:underline">Privacy Policy</a>.
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <motion.button
          type="submit" disabled={status === "loading"}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
          className="btn-cta flex-1 px-7 py-4 text-base inline-flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending…" : "Request my estimate"}
          {status !== "loading" && <ArrowRightIcon className="w-4 h-4" />}
        </motion.button>
        <a
          href={PHONE_HREF}
          data-call-source={`${source}:form`}
          className="btn-outline px-6 py-4 rounded text-base inline-flex items-center justify-center gap-2 sm:w-auto"
        >
          <PhoneIcon className="w-4 h-4" />
          {PHONE_DISPLAY}
        </a>
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600" role="alert" aria-live="assertive">{errorMsg}</p>
      )}
    </form>
  );
}
