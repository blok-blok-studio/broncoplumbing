"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { FAQS } from "@/lib/data";

export function FAQ() {
  return (
    <section id="faq" className="section-shell">
      <div className="panel panel-light panel-pad">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="mb-10 sm:mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 sm:mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
            Common Questions
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-3 sm:mb-4"
          >
            Questions homeowners
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              ask before booking.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-[color:var(--text-secondary)] leading-relaxed">
            Don&apos;t see your question? Call and our team will answer it directly.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          {FAQS.map((faq) => (
            <motion.details key={faq.q} variants={fadeUp} className="faq-item">
              <summary>
                <span>{faq.q}</span>
              </summary>
              <div className="faq-body">{faq.a}</div>
            </motion.details>
          ))}
        </motion.div>
      </div>
      </div>
    </section>
  );
}
