"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon, ArrowRightIcon } from "@/components/icons";

/**
 * Single-statement break between content sections, on a darkened job photo.
 * Its job is pacing: one idea, one action, then the page moves on.
 */
export function PhotoBanner() {
  return (
    <section className="section-shell">
      <div className="panel panel-photo">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src="/work-sewer-camera.webp"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            quality={60}
            className="object-cover object-[50%_40%] grayscale opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--brand-black)]/70 via-[color:var(--brand-black)]/55 to-[color:var(--brand-black)]/85" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(21,101,192,0.28),transparent_70%)]" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="relative max-w-3xl mx-auto text-center px-5 sm:px-10 py-20 sm:py-28 lg:py-32"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
            Drain &amp; Sewer
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl text-white mb-5">
            We camera the line
            <br />
            <span className="text-[color:var(--brand-blue-bright)]">before we quote it.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-base sm:text-lg text-white/75 leading-relaxed mb-8 max-w-xl mx-auto">
            You see the footage, then choose the repair. No guesswork on a job that can run into the thousands.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#contact" className="btn-cta px-6 py-4 text-base inline-flex items-center justify-center gap-3">
              Request an estimate
              <ArrowRightIcon className="w-4 h-4" />
            </a>
            <a href={PHONE_HREF} className="btn-ghost px-6 py-4 text-base inline-flex items-center justify-center gap-3">
              <PhoneIcon className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
