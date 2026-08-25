"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon, CheckIcon, ArrowRightIcon } from "@/components/icons";

export function Services() {
  return (
    <section
      id="services"
      className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 sm:mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
            What We Do
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5"
          >
            Real plumbing work,
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] via-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              no runaround.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-[color:var(--text-secondary)] leading-relaxed">
            From a dripping faucet to a slab leak under the foundation, Bronco handles every residential plumbing job in
            the DFW Metroplex. Same plumber on the quote, same plumber under your sink.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              className="card-service p-5 sm:p-6 group relative overflow-hidden h-full flex flex-col"
            >
              <div className="absolute -top-px -right-px w-24 h-24 bg-gradient-to-br from-[color:var(--brand-blue)]/0 via-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-3 mb-3 relative">
                <span className="font-display text-3xl sm:text-4xl text-[color:var(--brand-blue)]/35 leading-none shrink-0 w-6 sm:w-8 text-left">
                  {i + 1}
                </span>
                <h3 className="font-display text-lg sm:text-xl text-[color:var(--text-primary)] uppercase leading-tight">
                  {service.title}
                </h3>
              </div>
              <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed mb-4 relative">{service.blurb}</p>
              <ul className="grid grid-cols-1 gap-1.5 relative mt-auto">
                {service.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[color:var(--text-primary)]">
                    <CheckIcon className="w-3.5 h-3.5 mt-0.5 text-[color:var(--brand-blue)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {service.href && (
                <>
                  {/* Covers the whole card so any part of it is the link, while
                      the visible cue only appears on hover or keyboard focus. */}
                  <Link
                    href={service.href}
                    aria-label={`${service.title}: see details`}
                    className="absolute inset-0 z-10 cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--brand-blue)]"
                  />
                  <span
                    aria-hidden="true"
                    className="relative mt-4 inline-flex items-center gap-2 text-xs font-display uppercase tracking-wider text-[color:var(--brand-blue)] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-300"
                  >
                    See details
                    <ArrowRightIcon className="w-3.5 h-3.5" />
                  </span>
                </>
              )}
            </motion.article>
          ))}
        </motion.div>

        <div
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6 rounded bg-gradient-to-br from-[var(--bg-elevated)] to-white border border-[var(--border-subtle)]"
        >
          <p className="text-[color:var(--text-primary)] font-bold text-sm sm:text-base">
            Don&apos;t see what you need? If it&apos;s plumbing, ask.
          </p>
          <motion.a
            href={PHONE_HREF}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-cta px-5 py-3 rounded text-sm inline-flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <PhoneIcon className="w-4 h-4" />
            Call {PHONE_DISPLAY}
          </motion.a>
        </div>
      </div>
    </section>
  );
}
