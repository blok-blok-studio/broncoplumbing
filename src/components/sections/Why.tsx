"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { TRUST_POINTS } from "@/lib/data";
import { CountUp } from "@/components/shared/CountUp";

export function Why() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? ["0%", "0%"] : ["0%", "30%"]);

  return (
    <section id="why" ref={ref} className="section-shell">
      <div className="panel panel-dark panel-pad">
      <motion.div style={{ y: bgY }} aria-hidden="true" className="absolute -inset-x-0 -top-1/4 h-[150%] pointer-events-none">
        <div className="absolute top-1/4 right-[-10%] w-[60%] h-[60%] rounded-full bg-[radial-gradient(circle,rgba(33,150,243,0.16)_0%,transparent_65%)]" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="desktop-only-blob absolute top-1/2 left-1/4 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-15 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, 50, 0], y: [-50, 50, -50], scale: [1, 1.2, 1] }}
        transition={prefersReducedMotion ? undefined : { duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="desktop-only-blob absolute bottom-0 right-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full bg-[color:var(--brand-blue-bright)] opacity-10 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, -40, 0], y: [40, -40, 40], scale: [1, 1.3, 1] }}
        transition={prefersReducedMotion ? undefined : { duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
            The Bronco Standard
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
            <span className="text-chrome">Written estimates.</span>
            <br />
            <span>Licensed technicians.</span>
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Work under warranty.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/70 leading-relaxed max-w-2xl">
            Four commitments every Bronco job is held to, whichever technician arrives and whatever the size of the
            ticket.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {TRUST_POINTS.map((p, i) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -8, borderColor: "var(--brand-blue)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="card-service-dark p-5 sm:p-6 relative overflow-hidden group"
              aria-label={`${p.title}: ${p.body}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <CountUp
                  to={i + 1}
                  className="font-display text-4xl sm:text-5xl text-[color:var(--brand-blue-bright)] mb-2 sm:mb-3 block"
                  format={(n) => String(n).padStart(2, "0")}
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg sm:text-xl uppercase mb-2">{p.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{p.body}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
      </div>
    </section>
  );
}
