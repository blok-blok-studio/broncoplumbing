"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { SERVICE_AREA, SERVICE_CATEGORIES, TIMING_OPTIONS } from "@/lib/data";
import { CONSENT_VERSION, SERVICE_SMS_CONSENT, MARKETING_SMS_CONSENT, SMS_TERMS_LINE, NOT_A_CONDITION_LINE } from "@/lib/consent";
import { PhoneIcon, MapIcon, ClockIcon, ArrowRightIcon, CheckCircleIcon, CheckIcon } from "@/components/icons";

const OTHER_CATEGORY = "Other (specify below)";
const OTHER_CITY = "Another city";

const STEPS = [
  { key: "service", title: "What do you need help with?" },
  { key: "timing", title: "How soon do you need us?" },
  { key: "city", title: "Which city is the job in?" },
  { key: "details", title: "Tell us about the job." },
  { key: "contact", title: "Where should we send your estimate?" },
] as const;

/**
 * Homepage quote request, asked one question at a time.
 *
 * Same fields, same /api/contact payload and same inline success state as the
 * single-page form it replaced, so the database row, Colton's email and the
 * Bronco Ops handoff are unchanged. The only new field is city, which the API
 * stores in its own column and passes to Ops as customer.city.
 */
export function Contact() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("");
  const [otherCategory, setOtherCategory] = useState("");
  const [timing, setTiming] = useState("");
  const [cityChoice, setCityChoice] = useState("");
  const [otherCity, setOtherCity] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [smsMarketingConsent, setSmsMarketingConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);

  const isOtherCategory = category === OTHER_CATEGORY;
  const finalCategory = isOtherCategory && otherCategory.trim() ? otherCategory.trim() : category;
  const isOtherCity = cityChoice === OTHER_CITY;
  const finalCity = isOtherCity ? otherCity.trim() : cityChoice;

  // Move focus to the new question so keyboard and screen reader users land
  // on it, but never on first render, which would yank the page down to here.
  useEffect(() => {
    if (!hasInteracted.current) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function go(to: number) {
    hasInteracted.current = true;
    setDirection(to > step ? 1 : -1);
    setStep(to);
  }

  const canContinue = [
    !!category && (!isOtherCategory || otherCategory.trim().length >= 2),
    !!timing,
    finalCity.length >= 2,
    message.trim().length >= 5,
    true,
  ][step];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step < STEPS.length - 1) {
      if (canContinue) go(step + 1);
      return;
    }
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          category: finalCategory,
          address,
          city: finalCity,
          timing,
          message,
          smsConsent,
          smsMarketingConsent,
          consentVersion: CONSENT_VERSION,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again?");
        return;
      }
      setStatus("success");
      setName(""); setEmail(""); setPhone(""); setCategory(""); setOtherCategory("");
      setTiming(""); setCityChoice(""); setOtherCity(""); setAddress(""); setMessage("");
      setSmsConsent(false); setSmsMarketingConsent(false);
      setStep(0);
    } catch {
      setStatus("error");
      setErrorMsg("Network hiccup. Try again?");
    }
  }

  const progress = ((step + 1) / STEPS.length) * 100;
  const slide = prefersReducedMotion
    ? { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        enter: (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
      };

  return (
    <section id="contact" className="section-shell">
      <div className="panel panel-light panel-pad">
        <div className="relative grid lg:grid-cols-12 gap-10 lg:gap-14">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            className="lg:col-span-5"
          >
            <motion.p
              variants={fadeUp}
              className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 sm:mb-4 inline-flex items-center gap-2"
            >
              <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
              Free Estimate
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5"
            >
              Five questions.
              <br />
              <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
                One written estimate.
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-[color:var(--text-secondary)] leading-relaxed mb-7 sm:mb-8 text-base sm:text-lg">
              Answer a few quick questions and our team will come back with a real estimate, usually within the day.
              For emergencies, call. Phone is fastest.
            </motion.p>

            <motion.ul variants={staggerContainer} className="space-y-4">
              <motion.li variants={fadeUp}>
                <a href={PHONE_HREF} className="flex items-center gap-4 group cursor-pointer">
                  <PhoneIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] group-hover:scale-110 transition-transform shrink-0" />
                  <div>
                    <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">Phone</div>
                    <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)] group-hover:text-[color:var(--brand-blue)] transition-colors">
                      {PHONE_DISPLAY}
                    </div>
                  </div>
                </a>
              </motion.li>
              <motion.li variants={fadeUp} className="flex items-center gap-4">
                <MapIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] shrink-0" />
                <div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">Based In</div>
                  <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)]">Blue Mound, TX</div>
                  <div className="text-xs sm:text-sm text-[color:var(--text-muted)]">Serving the entire DFW Metroplex</div>
                </div>
              </motion.li>
              <motion.li variants={fadeUp} className="flex items-center gap-4">
                <ClockIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] shrink-0" />
                <div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">Hours</div>
                  <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)]">Available 24/7</div>
                  <div className="text-xs sm:text-sm text-[color:var(--text-muted)]">Any day, any hour</div>
                </div>
              </motion.li>
            </motion.ul>
          </motion.div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="card-service p-8 sm:p-10 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircleIcon className="w-12 h-12 text-[color:var(--brand-blue)] mx-auto mb-4" />
                  <h3 className="font-display text-2xl sm:text-3xl uppercase mb-2 text-[color:var(--text-primary)]">Request received.</h3>
                  <p className="text-[color:var(--text-secondary)] text-sm sm:text-base">
                    Our team will be in touch within 24 hours. Need it sooner?
                    <br />
                    <a href={PHONE_HREF} className="text-[color:var(--brand-blue)] font-bold hover:underline">
                      Call {PHONE_DISPLAY}
                    </a>
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="card-service p-5 sm:p-7"
                  noValidate={step < STEPS.length - 1}
                >
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-[color:var(--text-muted)] mb-2.5">
                      <span>
                        Step {step + 1} of {STEPS.length}
                      </span>
                      {step > 0 && (
                        <button
                          type="button"
                          onClick={() => go(step - 1)}
                          disabled={status === "loading"}
                          className="cursor-pointer text-[color:var(--brand-blue-deep)] hover:text-[color:var(--brand-blue)] transition-colors normal-case tracking-normal text-sm"
                        >
                          Back
                        </button>
                      )}
                    </div>
                    <div
                      className="h-1.5 rounded-full bg-[color:var(--bg-elevated)] overflow-hidden"
                      role="progressbar"
                      aria-valuemin={1}
                      aria-valuemax={STEPS.length}
                      aria-valuenow={step + 1}
                      aria-label="Quote request progress"
                    >
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)]"
                        initial={false}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    <motion.div
                      key={step}
                      custom={direction}
                      variants={slide}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25, ease: "easeOut" }}
                    >
                      <h3
                        ref={headingRef}
                        tabIndex={-1}
                        id="quiz-question"
                        className="font-display text-2xl sm:text-3xl uppercase text-[color:var(--text-primary)] leading-tight mb-5 outline-none"
                      >
                        {STEPS[step].title}
                      </h3>

                      {step === 0 && (
                        <div className="space-y-3">
                          <div role="group" aria-labelledby="quiz-question" className="grid sm:grid-cols-2 gap-2.5">
                            {SERVICE_CATEGORIES.map((c) => (
                              <OptionTile
                                key={c}
                                label={c}
                                selected={category === c}
                                onSelect={() => {
                                  setCategory(c);
                                  if (c !== OTHER_CATEGORY) go(1);
                                }}
                              />
                            ))}
                          </div>
                          {isOtherCategory && (
                            <div>
                              <label htmlFor="contact-other" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                                What kind of work?
                              </label>
                              <input
                                id="contact-other" type="text" maxLength={140} autoFocus
                                value={otherCategory} onChange={(e) => setOtherCategory(e.target.value)}
                                placeholder="Describe the type of work" className="input-base"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {step === 1 && (
                        <div role="group" aria-labelledby="quiz-question" className="grid sm:grid-cols-2 gap-2.5">
                          {TIMING_OPTIONS.map((t) => (
                            <OptionTile
                              key={t}
                              label={t}
                              selected={timing === t}
                              onSelect={() => {
                                setTiming(t);
                                go(2);
                              }}
                            />
                          ))}
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-4">
                          <div role="group" aria-labelledby="quiz-question" className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {[...SERVICE_AREA, OTHER_CITY].map((c) => (
                              <OptionTile key={c} label={c} compact selected={cityChoice === c} onSelect={() => setCityChoice(c)} />
                            ))}
                          </div>
                          {isOtherCity && (
                            <div>
                              <label htmlFor="contact-city" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                                City <span className="text-[color:var(--brand-blue)]">*</span>
                              </label>
                              <input
                                id="contact-city" type="text" maxLength={60} autoFocus
                                value={otherCity} onChange={(e) => setOtherCity(e.target.value)}
                                placeholder="e.g. Denton" className="input-base" autoComplete="address-level2"
                              />
                            </div>
                          )}
                          <div>
                            <label htmlFor="contact-address" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                              Street address <span className="text-[color:var(--text-muted)] font-normal">(optional)</span>
                            </label>
                            <input
                              id="contact-address" type="text" maxLength={200}
                              value={address} onChange={(e) => setAddress(e.target.value)}
                              placeholder="123 Main St" className="input-base" autoComplete="street-address"
                            />
                          </div>
                        </div>
                      )}

                      {step === 3 && (
                        <div>
                          <label htmlFor="contact-message" className="sr-only">Describe the job</label>
                          <textarea
                            id="contact-message" minLength={5} maxLength={1000} rows={5} autoFocus
                            value={message} onChange={(e) => setMessage(e.target.value)}
                            placeholder="What's going on, when did it start, anything we should know before arriving. The more detail, the more accurate the estimate."
                            className="input-base resize-none"
                          />
                        </div>
                      )}

                      {step === 4 && (
                        <div className="space-y-4">
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="contact-name" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                                Name <span className="text-[color:var(--brand-blue)]">*</span>
                              </label>
                              <input
                                id="contact-name" type="text" required minLength={2} maxLength={100}
                                value={name} onChange={(e) => setName(e.target.value)}
                                className="input-base" disabled={status === "loading"} autoComplete="name"
                              />
                            </div>
                            <div>
                              <label htmlFor="contact-phone" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                                Phone <span className="text-[color:var(--text-muted)] font-normal">(optional)</span>
                              </label>
                              <input
                                id="contact-phone" type="tel" maxLength={32}
                                value={phone} onChange={(e) => setPhone(e.target.value)}
                                placeholder="(817) 555-0123" className="input-base"
                                disabled={status === "loading"} autoComplete="tel" inputMode="tel"
                              />
                            </div>
                          </div>
                          <div>
                            <label htmlFor="contact-email" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                              Email <span className="text-[color:var(--brand-blue)]">*</span>
                            </label>
                            <input
                              id="contact-email" type="email" required maxLength={254}
                              value={email} onChange={(e) => setEmail(e.target.value)}
                              className="input-base" disabled={status === "loading"}
                              autoComplete="email" inputMode="email"
                            />
                          </div>

                          {/* Two separate consents. TCPA treats service messages and marketing
                              messages differently: marketing needs its own affirmative act, its
                              own disclosure, and can never be a condition of service. Neither box
                              is pre-checked, and one is never inferred from the other. */}
                          <div className="rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] p-4 sm:p-5 space-y-4">
                            <div>
                              <label htmlFor="contact-sms-consent" className="flex items-start gap-3 cursor-pointer">
                                <input
                                  id="contact-sms-consent" type="checkbox" name="smsConsent"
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
                              <label htmlFor="contact-sms-marketing" className="flex items-start gap-3 cursor-pointer">
                                <input
                                  id="contact-sms-marketing" type="checkbox" name="smsMarketingConsent"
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
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Service and timing advance on tap, so they only need a button
                      when "Other" asks for typed input. */}
                  {(step >= 2 || (step === 0 && isOtherCategory)) && (
                    <div className="mt-6 space-y-3">
                      <motion.button
                        type="submit"
                        disabled={status === "loading" || !canContinue}
                        whileHover={canContinue ? { scale: 1.02 } : undefined}
                        whileTap={canContinue ? { scale: 0.98 } : undefined}
                        className="btn-cta w-full sm:w-auto px-7 sm:px-8 py-4 text-base inline-flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {step < STEPS.length - 1 ? "Continue" : status === "loading" ? "Sending…" : "Get my estimate"}
                        {status !== "loading" && <ArrowRightIcon className="w-4 h-4" />}
                      </motion.button>
                      {status === "error" && (
                        <p className="text-sm text-red-600" role="alert" aria-live="assertive">{errorMsg}</p>
                      )}
                    </div>
                  )}
                  <p className="mt-4 text-xs text-[color:var(--text-muted)]">
                    For emergencies, call {PHONE_DISPLAY}. Phone gets you the fastest response.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function OptionTile({
  label,
  selected,
  onSelect,
  compact = false,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
  compact?: boolean;
}) {
  return (
    <button type="button" aria-pressed={selected} onClick={onSelect} className={`quiz-option ${compact ? "quiz-option-compact" : ""}`}>
      <span
        aria-hidden="true"
        className={`${compact ? "hidden sm:flex" : "flex"} items-center justify-center w-5 h-5 rounded-full border shrink-0 transition-colors ${
          selected
            ? "bg-[color:var(--brand-blue-deep)] border-[color:var(--brand-blue-deep)] text-white"
            : "border-[color:var(--border-subtle)]"
        }`}
      >
        {selected && <CheckIcon className="w-3 h-3" />}
      </span>
      <span>{label}</span>
    </button>
  );
}
