"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_DISPLAY, PHONE_HREF, OWNER_EMAIL } from "@/config/site";
import { SERVICE_CATEGORIES, TIMING_OPTIONS } from "@/lib/data";
import { PhoneIcon, MapIcon, ClockIcon, ChatIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/icons";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [otherCategory, setOtherCategory] = useState("");
  const [address, setAddress] = useState("");
  const [timing, setTiming] = useState("");
  const [message, setMessage] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const isOther = category === "Other (specify below)";
  const finalCategory = isOther && otherCategory.trim() ? otherCategory.trim() : category;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, category: finalCategory, address, timing, message, smsConsent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again?");
        return;
      }
      setStatus("success");
      setName(""); setEmail(""); setPhone(""); setCategory("");
      setOtherCategory(""); setAddress(""); setTiming(""); setMessage(""); setSmsConsent(false);
    } catch {
      setStatus("error");
      setErrorMsg("Network hiccup. Try again?");
    }
  }

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 pb-24 md:pb-28 bg-[var(--bg-primary)] overflow-hidden border-t border-[var(--border-subtle)]"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-[color:var(--brand-blue)]/5 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12">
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
            Request a Quote
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5"
          >
            Tell us about
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              the job.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[color:var(--text-secondary)] leading-relaxed mb-7 sm:mb-8 text-base sm:text-lg">
            The more you can share, the faster Colton can give you a real estimate. For emergencies, just call. Phone is fastest.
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
            <motion.li variants={fadeUp}>
              <a href={`mailto:${OWNER_EMAIL}`} className="flex items-center gap-4 group cursor-pointer">
                <ChatIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] group-hover:scale-110 transition-transform shrink-0" />
                <div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">Email</div>
                  <div className="font-display text-lg sm:text-xl text-[color:var(--text-primary)] group-hover:text-[color:var(--brand-blue)] transition-colors">
                    {OWNER_EMAIL}
                  </div>
                </div>
              </a>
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
                <h3 className="font-display text-2xl sm:text-3xl uppercase mb-2 text-[color:var(--text-primary)]">Message sent.</h3>
                <p className="text-[color:var(--text-secondary)] text-sm sm:text-base">
                  Colton will be in touch within 24 hours. Need it sooner?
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
                className="card-service p-5 sm:p-7 space-y-4"
              >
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
                <div>
                  <label htmlFor="contact-category" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                    What kind of job? <span className="text-[color:var(--brand-blue)]">*</span>
                  </label>
                  <select
                    id="contact-category" required value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="input-base" disabled={status === "loading"}
                  >
                    <option value="" disabled>Pick one…</option>
                    {SERVICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                {isOther && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <label htmlFor="contact-other" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                      Tell us what
                    </label>
                    <input
                      id="contact-other" type="text" required maxLength={140}
                      value={otherCategory} onChange={(e) => setOtherCategory(e.target.value)}
                      placeholder="Describe the type of work" className="input-base"
                      disabled={status === "loading"}
                    />
                  </motion.div>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-address" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                      Service address <span className="text-[color:var(--text-muted)] font-normal">(or city)</span>
                    </label>
                    <input
                      id="contact-address" type="text" maxLength={200}
                      value={address} onChange={(e) => setAddress(e.target.value)}
                      placeholder="123 Main St, Fort Worth" className="input-base"
                      disabled={status === "loading"} autoComplete="street-address"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-timing" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                      When do you need it?
                    </label>
                    <select
                      id="contact-timing" value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      className="input-base" disabled={status === "loading"}
                    >
                      <option value="">No preference</option>
                      {TIMING_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
                    Describe the job <span className="text-[color:var(--brand-blue)]">*</span>
                  </label>
                  <textarea
                    id="contact-message" required minLength={5} maxLength={1000} rows={4}
                    value={message} onChange={(e) => setMessage(e.target.value)}
                    placeholder="What's going on, when did it start, anything we should know before showing up. The more detail, the better the estimate."
                    className="input-base resize-none" disabled={status === "loading"}
                  />
                </div>
                {/* SMS consent. A2P 10DLC requires an unchecked-by-default box, a
                    description of the messages, frequency, rates, HELP/STOP, and
                    links to Terms and Privacy. Do not pre-check this. */}
                <div className="rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] p-4 sm:p-5">
                  <label htmlFor="contact-sms-consent" className="flex items-start gap-3 cursor-pointer">
                    <input
                      id="contact-sms-consent" type="checkbox" name="smsConsent"
                      checked={smsConsent} onChange={(e) => setSmsConsent(e.target.checked)}
                      disabled={status === "loading"}
                      className="mt-0.5 w-4 h-4 shrink-0 accent-[color:var(--brand-blue)] cursor-pointer"
                    />
                    <span className="text-sm font-bold text-[color:var(--text-primary)] leading-snug">
                      Yes, text me updates about my service request.
                    </span>
                  </label>
                  <div className="mt-3 pl-7 space-y-1.5 text-xs text-[color:var(--text-muted)] leading-relaxed">
                    <p>
                      Bronco Plumbing will send appointment confirmations, technician arrival
                      notices, and links to your quote and invoice.
                    </p>
                    <p>
                      <span className="font-bold text-[color:var(--text-secondary)]">Message frequency:</span>{" "}
                      Varies by job.{" "}
                      <span className="font-bold text-[color:var(--text-secondary)]">Standard rates:</span>{" "}
                      Message and data rates may apply depending on your mobile plan.{" "}
                      <span className="font-bold text-[color:var(--text-secondary)]">Help &amp; stop:</span>{" "}
                      Reply HELP for help or STOP to cancel at any time.
                    </p>
                    <p>
                      Consent is not required to book service. See our{" "}
                      <a href="/terms" className="text-[color:var(--brand-blue)] font-bold hover:underline">Terms of Service</a>
                      {" "}and{" "}
                      <a href="/privacy" className="text-[color:var(--brand-blue)] font-bold hover:underline">Privacy Policy</a>.
                    </p>
                  </div>
                </div>
                <motion.button
                  type="submit" disabled={status === "loading"}
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="btn-cta w-full sm:w-auto px-7 sm:px-8 py-4 text-base inline-flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending…" : "Send to Colton"}
                  {status !== "loading" && <ArrowRightIcon className="w-4 h-4" />}
                </motion.button>
                {status === "error" && (
                  <p className="text-sm text-red-600" role="alert" aria-live="assertive">{errorMsg}</p>
                )}
                <p className="text-xs text-[color:var(--text-muted)]">
                  For emergencies, just call. Phone gets you a faster response.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
