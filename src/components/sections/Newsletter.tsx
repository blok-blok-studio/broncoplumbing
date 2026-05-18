"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { CheckCircleIcon } from "@/components/icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const prefersReducedMotion = useReducedMotion();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again?");
        return;
      }
      setStatus("success");
      setEmail("");
      setName("");
    } catch {
      setStatus("error");
      setErrorMsg("Network hiccup. Try again?");
    }
  }

  return (
    <section className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05]"
        animate={prefersReducedMotion ? undefined : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={prefersReducedMotion ? undefined : { duration: 22, repeat: Infinity, ease: "easeInOut" }}
        style={{
          backgroundSize: "300% 300%",
          backgroundImage:
            "radial-gradient(circle at 30% 50%, rgba(33,150,243,0.6), transparent 55%), radial-gradient(circle at 75% 60%, rgba(21,101,192,0.45), transparent 55%)",
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center scroll-rise">
        <motion.div
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4">
            Free Newsletter
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
            Plumbing tips for
            <br />
            <span className="text-chrome">Texas homeowners.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-white/70 text-base sm:text-lg leading-relaxed mb-7 sm:mb-8 max-w-xl mx-auto">
            Seasonal advice from Colton. Pre-freeze prep, water-heater maintenance, when to DIY and when to call. No
            spam, no upsells, just the stuff that saves you money.
          </motion.p>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card-service-dark p-7 sm:p-8 max-w-md mx-auto"
                role="status"
                aria-live="polite"
              >
                <CheckCircleIcon className="w-10 h-10 text-[color:var(--brand-blue-bright)] mx-auto mb-3" />
                <h3 className="font-display text-xl sm:text-2xl uppercase mb-2">You&apos;re on the list.</h3>
                <p className="text-white/70 text-sm sm:text-base">First tip is on the way to your inbox.</p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                variants={fadeUp}
                className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 max-w-2xl mx-auto"
              >
                <label className="sr-only" htmlFor="newsletter-name">Name</label>
                <input
                  id="newsletter-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  placeholder="First name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="input-dark"
                  disabled={status === "loading"}
                />
                <label className="sr-only" htmlFor="newsletter-email">Email</label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  maxLength={254}
                  placeholder="you@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-dark"
                  disabled={status === "loading"}
                />
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-cta px-6 py-3 rounded text-sm whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending…" : "Subscribe"}
                </motion.button>
                {status === "error" && (
                  <p className="sm:col-span-3 text-sm text-red-400 text-left" role="alert" aria-live="assertive">{errorMsg}</p>
                )}
                <p className="sm:col-span-3 text-xs text-white/40 mt-1 text-left">
                  By subscribing you agree to receive occasional plumbing tips from Bronco Plumbing. Unsubscribe anytime.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
