"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon, CheckIcon, ArrowRightIcon } from "@/components/icons";

// Colour per highlighted service. Blue is the brand; heat marks water heaters.
const SWATCHES = {
  blue: {
    glowA: "bg-[color:var(--brand-blue-deep)]",
    glowB: "bg-[color:var(--brand-blue)]",
    pill: "bg-[color:var(--brand-blue-deep)]",
    accent: "text-[color:var(--brand-blue-bright)]",
    button: "btn-cta",
  },
  heat: {
    glowA: "bg-[color:var(--heat-deep)]",
    glowB: "bg-[color:var(--heat)]",
    pill: "bg-[color:var(--heat-deep)]",
    accent: "text-[color:var(--heat)]",
    button: "btn-heat",
  },
} as const;

export function Services() {
  const featured = SERVICES.filter((s) => s.featured);
  const rest = SERVICES.filter((s) => !s.featured);

  return (
    <section id="services" className="section-shell">
      <div className="panel panel-light panel-pad">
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
            Our Services
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5"
          >
            Full-service plumbing
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] via-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              for DFW homes.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-[color:var(--text-secondary)] leading-relaxed">
            From a single fixture repair to a sewer line replacement, one licensed team handles the job from written
            estimate to final inspection, across the whole DFW Metroplex.
          </motion.p>
        </motion.div>

        {featured.length > 0 && (
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.05 }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-4 sm:mb-5"
          >
            {featured.map((service) => {
              const sw = SWATCHES[service.featured!.swatch];
              return (
                <motion.article
                  key={service.title}
                  variants={fadeUp}
                  className="relative overflow-hidden rounded-[20px] bg-[color:var(--brand-black)] text-white p-6 sm:p-8 group border border-white/5 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.7)]"
                >
                  <div aria-hidden="true" className={`absolute -top-24 -right-24 w-72 h-72 rounded-full ${sw.glowA} opacity-40 blur-3xl`} />
                  <div aria-hidden="true" className={`absolute -bottom-32 -left-16 w-72 h-72 rounded-full ${sw.glowB} opacity-15 blur-3xl`} />
                  <div className="relative flex flex-col h-full">
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className={`px-3 py-1 rounded-full ${sw.pill} text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em]`}>
                        {service.featured!.badge}
                      </span>
                      <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${sw.accent}`}>
                        {service.featured!.tagline}
                      </span>
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl uppercase leading-none mb-3">{service.title}</h3>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-5 max-w-2xl">{service.blurb}</p>
                    <ul className="grid grid-cols-1 xs:grid-cols-2 gap-x-4 gap-y-2 mb-6">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-white/90">
                          <CheckIcon className={`w-4 h-4 mt-0.5 ${sw.accent} shrink-0`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-col xs:flex-row gap-3">
                      {service.href && (
                        <Link
                          href={service.href}
                          className={`${sw.button} px-5 py-3 text-sm inline-flex items-center justify-center gap-2`}
                        >
                          {service.linkLabel ?? `${service.title} details`}
                          <ArrowRightIcon className="w-4 h-4" />
                        </Link>
                      )}
                      <a href={PHONE_HREF} className="btn-ghost px-5 py-3 text-sm inline-flex items-center justify-center gap-2">
                        <PhoneIcon className="w-4 h-4" />
                        Call {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {rest.map((service) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              className="card-service p-5 sm:p-6 group relative overflow-hidden h-full flex flex-col"
            >
              <div className="absolute -top-px -right-px w-24 h-24 bg-gradient-to-br from-[color:var(--brand-blue)]/0 via-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="font-display text-lg sm:text-xl text-[color:var(--text-primary)] uppercase leading-tight mb-3 relative">
                {service.title}
              </h3>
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
                <Link
                  href={service.href}
                  className="btn-cta mt-5 px-5 py-3 text-sm inline-flex items-center justify-center gap-2 relative cursor-pointer"
                >
                  {service.linkLabel ?? `${service.title} details`}
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              )}
            </motion.article>
          ))}
        </motion.div>

        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
          <p className="text-[color:var(--text-primary)] font-bold text-sm sm:text-base">
            Need something not listed? If it is plumbing, our team handles it.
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
