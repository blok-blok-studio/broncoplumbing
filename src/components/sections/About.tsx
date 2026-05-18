"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_HREF, FB_URL, IG_URL } from "@/config/site";
import { PhoneIcon, FacebookIcon, InstagramIcon } from "@/components/icons";

export function About() {
  return (
    <section
      id="about"
      className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[color:var(--brand-blue)]/5 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center scroll-rise">
        <motion.div
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
            Meet the Owner
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-5 sm:mb-6"
          >
            Colton Staley.
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Plumber first.
            </span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="space-y-4 text-base sm:text-lg text-[color:var(--text-secondary)] leading-relaxed"
          >
            <p>
              Starting Bronco Plumbing was something Colton had been thinking about for a long time. After 6 years and
              2,500+ homes across DFW, he wanted to build a company that treated people honestly, showed up when it said
              it would, and actually took pride in the work. Being from this area, it means a lot to serve the same
              communities he grew up around.
            </p>
            <p>
              Bronco exists to give homeowners a plumber they can call without feeling pressured or taken advantage of.
              Every call goes to Colton. Every job gets the same attention &mdash; whether it&apos;s a $150 faucet repair
              or a $15,000 re-pipe.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-7 sm:mt-8 flex flex-wrap gap-3">
            <motion.a
              href={PHONE_HREF}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-cta px-6 py-3.5 rounded text-base inline-flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start"
            >
              <PhoneIcon className="w-4 h-4" />
              Talk to Colton
            </motion.a>
            <motion.a
              href={FB_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-3.5 rounded border border-[color:var(--border-subtle)] text-[color:var(--text-primary)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors text-base inline-flex items-center gap-2 cursor-pointer font-display tracking-wider uppercase w-full sm:w-auto justify-center sm:justify-start"
            >
              <FacebookIcon className="w-4 h-4" />
              Facebook
            </motion.a>
            <motion.a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-3.5 rounded border border-[color:var(--border-subtle)] text-[color:var(--text-primary)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors text-base inline-flex items-center gap-2 cursor-pointer font-display tracking-wider uppercase w-full sm:w-auto justify-center sm:justify-start"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={false}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="lg:col-span-5"
        >
          <motion.div
            variants={fadeUp}
            className="relative bg-[color:var(--brand-black)] text-white rounded p-6 sm:p-8 overflow-hidden mb-3"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-water-flow opacity-[0.12]" />
            <div className="relative">
              <span aria-hidden="true" className="font-display text-4xl sm:text-6xl text-[color:var(--brand-blue-bright)] leading-none block">&ldquo;</span>
              <p className="font-display text-xl sm:text-2xl md:text-3xl uppercase leading-tight -mt-3 sm:-mt-4">
                Tell you what&apos;s wrong.
                <br />
                <span className="text-chrome">Fix what needs fixing.</span>
                <br />
                <span className="text-[color:var(--brand-blue-bright)]">Stand behind it.</span>
              </p>
              <div className="mt-4 sm:mt-5 flex items-center gap-3 text-xs sm:text-sm">
                <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
                <span className="uppercase tracking-[0.2em] font-bold text-white/80">Colton Staley</span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={staggerContainer} className="grid grid-cols-2 gap-3">
            {[
              { num: "6 Yrs", label: "Industry experience" },
              { num: "2,500+", label: "DFW homes served" },
              { num: "24/7", label: "Phone answered" },
              { num: "1-Yr", label: "Workmanship guarantee" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -4, borderColor: "var(--brand-blue)" }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="card-service p-4 sm:p-5 text-center"
              >
                <div className="font-display text-2xl sm:text-3xl bg-gradient-to-br from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent mb-0.5 sm:mb-1">
                  {stat.num}
                </div>
                <div className="text-[10px] sm:text-[11px] uppercase tracking-wider text-[color:var(--text-muted)] font-bold">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
