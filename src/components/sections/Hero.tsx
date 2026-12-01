"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon, ArrowRightIcon, CheckIcon } from "@/components/icons";
import { TrustStrip } from "@/components/sections/TrustStrip";

function FlowingPipe() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 w-full h-24 sm:h-40 pointer-events-none z-0"
      viewBox="0 0 1440 200"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" style={{ stopColor: "var(--brand-blue-deep)" }} stopOpacity="0" />
          <stop offset="50%" style={{ stopColor: "var(--brand-blue-bright)" }} stopOpacity="0.8" />
          <stop offset="100%" style={{ stopColor: "var(--brand-blue-deep)" }} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M 0 140 Q 360 90 720 130 T 1440 110"
        stroke="url(#flow)"
        strokeWidth="3"
        fill="none"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 2.5, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.path
        d="M 0 160 Q 360 110 720 150 T 1440 130"
        style={{ stroke: "var(--brand-blue-bright)" }}
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 3, ease: "easeInOut", delay: 0.8 }}
      />
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yLogo = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], prefersReducedMotion ? [1, 1] : [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex flex-col justify-center bg-radial-blue overflow-hidden pt-24 pb-16 sm:pb-20"
    >
      <motion.div
        aria-hidden="true"
        className="desktop-only-blob absolute -top-40 -left-40 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full bg-water-flow opacity-30 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={prefersReducedMotion ? undefined : { duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="desktop-only-blob absolute -bottom-40 -right-32 w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-25 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={prefersReducedMotion ? undefined : { duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      <FlowingPipe />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[color:var(--brand-black)] pointer-events-none z-[1]"
      />

      <motion.div
        style={{ y: yText, opacity }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full z-10"
      >
        <motion.div
          className="lg:col-span-7 text-white order-2 md:order-1"
          initial="hidden"
          animate="show"
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 sm:mb-5 inline-flex items-center gap-2"
          >
            Licensed Texas Plumbing Company
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="font-display text-[44px] xs:text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.92] mb-5 sm:mb-6"
          >
            <motion.span variants={fadeUp} className="block">Plumbing</motion.span>
            <motion.span variants={fadeUp} className="block text-chrome">Done Right.</motion.span>
            <motion.span variants={fadeUp} className="block text-[color:var(--brand-blue-bright)]">
              Done Once.
            </motion.span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-base sm:text-lg md:text-xl text-white/75 max-w-xl leading-relaxed mb-6 sm:mb-8">
            Residential plumbing services across Dallas-Fort Worth, delivered by licensed technicians to one company
            standard. A written estimate before work begins, and every repair backed by our warranty.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <motion.a
              href={PHONE_HREF}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-cta px-6 py-4 rounded text-base inline-flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              <PhoneIcon className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-ghost px-6 py-4 rounded text-base inline-flex items-center justify-center gap-3 w-full sm:w-auto"
            >
              Free estimate
              <ArrowRightIcon className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl">
            {["Vetted technicians", "Licensed & insured", "Upfront pricing", "Same-day service"].map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-white/70">
                <CheckIcon className="w-4 h-4 mt-0.5 text-[color:var(--brand-blue-bright)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div style={{ y: yLogo }} className="lg:col-span-5 relative order-1 md:order-2 md:mt-12 lg:mt-0">
          <motion.div
            initial={{ y: 30, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="relative max-w-[280px] sm:max-w-sm md:max-w-md mx-auto"
          >
            <motion.div
              aria-hidden="true"
              className="absolute -inset-4 sm:-inset-6 bg-water-flow rounded-2xl blur-3xl opacity-40"
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={prefersReducedMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="float-anim gpu-layer absolute -top-6 -right-2 sm:-top-10 sm:-right-4 z-20 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 drop-shadow-[0_15px_40px_rgba(33,150,243,0.55)]">
              <Image
                src="/logo.webp"
                alt="Bronco Plumbing logo"
                width={208}
                height={208}
                className="object-contain w-full h-full"
                sizes="(max-width: 640px) 128px, (max-width: 768px) 176px, 208px"
                priority
                fetchPriority="high"
              />
            </div>

            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <Image
                src="/colton-and-wife.webp"
                alt="Bronco Plumbing founder Colton Staley and his wife beside a Bronco Plumbing service truck"
                width={1200}
                height={1600}
                className="w-full h-auto object-cover"
                sizes="(max-width: 640px) 280px, (max-width: 768px) 384px, 448px"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 sm:p-6">
                <p className="font-display text-base sm:text-xl text-white uppercase tracking-wide leading-tight">
                  Bronco Plumbing
                </p>
                <p className="text-[10px] sm:text-sm text-[color:var(--brand-blue-bright)] uppercase tracking-[0.2em] font-bold mt-1">
                  Serving DFW
                </p>
              </div>
            </div>

            <span aria-hidden="true" className="hidden sm:block absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[color:var(--brand-blue-bright)] z-10" />
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[color:var(--brand-blue-bright)] z-10" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Inside the hero so it sits on the hero's own background; the fade to
          the page canvas happens below it, not in a hard band above it. */}
      <div className="relative z-10 w-full mt-8 sm:mt-12">
        <TrustStrip />
      </div>
    </section>
  );
}
