"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useMotionValue,
  useSpring,
  useAnimationFrame,
  AnimatePresence,
  type Variants,
} from "framer-motion";

const PHONE_DISPLAY = "(682) 540-5053";
const PHONE_HREF = "tel:+16825405053";
const FB_URL = "https://www.facebook.com/profile.php?id=61572233836011";
const IG_URL = "https://www.instagram.com/bronco_plumbing_dfw";

const SERVICES = [
  {
    title: "Residential Repair",
    blurb:
      "Leaky faucets, running toilets, busted disposals, slab leaks. The everyday stuff homeowners hit — fixed right the first time, no upsell.",
    items: ["Faucet & fixture repair", "Toilet repair / replacement", "Garbage disposals", "Slab leak detection"],
  },
  {
    title: "Water Heaters",
    blurb:
      "Cold showers are a no. We install, repair, and replace tank and tankless units from every major brand. Energy-efficient options for Texas homes.",
    items: ["Tank water heater install", "Tankless water heaters", "Repair & flush service", "Gas & electric models"],
  },
  {
    title: "Drain & Sewer",
    blurb:
      "Slow drains, sewer back-ups, root intrusion. Camera inspection so we know exactly what we're dealing with before quoting a fix.",
    items: ["Drain cleaning", "Hydro-jetting", "Camera inspection", "Sewer line repair"],
  },
  {
    title: "Re-Pipes & New Construction",
    blurb:
      "Old galvanized lines, polybutylene replacements, gas line installs, full new-construction rough-in. Code-compliant work that lasts decades.",
    items: ["Whole-home re-pipes", "Gas line installation", "New construction rough-in", "Pressure regulator install"],
  },
];

const TRUST_POINTS = [
  {
    title: "Owner-Operated",
    body: "Your call goes straight to Colton — not a call center. The person quoting the job is the person doing the work.",
  },
  {
    title: "Licensed & Insured",
    body: "Fully licensed and insured in Texas. We pull permits when the job calls for it. No corner-cutting.",
  },
  {
    title: "Upfront Pricing",
    body: "Written estimates before we start. No surprise add-ons, no \"we found something\" line on the invoice.",
  },
  {
    title: "Fast Response",
    body: "DFW-wide service with same-day availability for most calls. Burst pipes and no-water emergencies jump the line.",
  },
];

const SERVICE_AREA = [
  "Fort Worth",
  "Dallas",
  "Arlington",
  "Blue Mound",
  "Saginaw",
  "Haslet",
  "Keller",
  "Watauga",
  "North Richland Hills",
  "Roanoke",
  "Southlake",
  "Grapevine",
];

const MARQUEE_TAGS = [
  "Same-Day Service",
  "Owner On Every Call",
  "Licensed & Insured",
  "Upfront Pricing",
  "Texas Tough",
  "DFW Wide",
  "24/7 Emergency",
  "1-Year Workmanship Guarantee",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <Hero />
      <Marquee />
      <Services />
      <Why />
      <About />
      <ServiceArea />
      <Newsletter />
      <Contact />
      <Footer />
    </>
  );
}

/* ─────────────── SCROLL PROGRESS BAR ─────────────── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[color:var(--brand-blue-deep)] via-[color:var(--brand-blue-bright)] to-[color:var(--brand-blue-deep)] origin-left z-[60]"
    />
  );
}

/* ─────────────── HEADER ─────────────── */
function Header() {
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.7, 0.95]);
  const blur = useTransform(scrollY, [0, 80], [4, 16]);
  const backdropFilter = useTransform(blur, (v) => `blur(${v}px)`);
  return (
    <motion.header
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(10, 10, 10, ${v})`),
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
      }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 cursor-pointer group">
          <motion.div
            whileHover={{ rotate: -8, scale: 1.06 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
          >
            <Image
              src="/logo.png"
              alt="Bronco Plumbing"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              priority
            />
          </motion.div>
          <span className="font-display text-white text-lg sm:text-xl tracking-wide">
            BRONCO <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          {[
            { href: "#services", label: "Services" },
            { href: "#why", label: "Why Bronco" },
            { href: "#about", label: "About" },
            { href: "#contact", label: "Contact" },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative hover:text-white transition-colors cursor-pointer group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[color:var(--brand-blue-bright)] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>
        <motion.a
          href={PHONE_HREF}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="btn-cta px-4 py-2 rounded text-sm flex items-center gap-2"
          aria-label={`Call Bronco Plumbing at ${PHONE_DISPLAY}`}
        >
          <PhoneIcon className="w-4 h-4" />
          <span className="hidden sm:inline">{PHONE_DISPLAY}</span>
          <span className="sm:hidden">Call</span>
        </motion.a>
      </div>
    </motion.header>
  );
}

/* ─────────────── HERO ─────────────── */
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yLogo = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Gentle floating motion for the logo
  const floatY = useMotionValue(0);
  useAnimationFrame((t) => {
    floatY.set(Math.sin(t / 1200) * 10);
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex items-center bg-radial-blue overflow-hidden pt-20"
    >
      {/* Animated grid */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.06 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Animated gradient blobs */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-water-flow opacity-30 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -bottom-40 -right-32 w-[600px] h-[600px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-25 blur-3xl"
        animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Animated water-flow line */}
      <FlowingPipe />

      <motion.div
        style={{ y: yText, opacity }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 grid lg:grid-cols-12 gap-10 items-center w-full z-10"
      >
        <motion.div
          className="lg:col-span-7 text-white"
          initial="hidden"
          animate="show"
          variants={staggerContainer}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold tracking-wider uppercase text-white/80 mb-6 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[color:var(--brand-blue-bright)] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[color:var(--brand-blue-bright)]" />
            </span>
            Serving the DFW Metroplex
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[88px] leading-[0.92] mb-6"
          >
            <motion.span variants={fadeUp} className="block">Plumbing</motion.span>
            <motion.span variants={fadeUp} className="block text-chrome">Done Right.</motion.span>
            <motion.span variants={fadeUp} className="block text-[color:var(--brand-blue-bright)]">
              Done Once.
            </motion.span>
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg md:text-xl text-white/75 max-w-xl leading-relaxed mb-8">
            Owner-operated plumbing for Dallas–Fort Worth homeowners. Honest
            estimates, clean work, and the kind of fix that holds up — backed by
            Colton Staley personally.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
            <motion.a
              href={PHONE_HREF}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-cta px-6 py-4 rounded text-base inline-flex items-center gap-3"
            >
              <PhoneIcon className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-ghost px-6 py-4 rounded text-base inline-flex items-center gap-3"
            >
              Free estimate
              <ArrowRightIcon className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.ul variants={fadeUp} className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
            {[
              "Owner on every call",
              "Licensed & insured",
              "Upfront pricing",
              "Same-day service",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-white/70">
                <CheckIcon className="w-4 h-4 mt-0.5 text-[color:var(--brand-blue-bright)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          style={{ y: yLogo }}
          className="lg:col-span-5 relative"
        >
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="relative max-w-md mx-auto"
          >
            {/* Animated glow behind the photo */}
            <motion.div
              aria-hidden="true"
              className="absolute -inset-6 bg-water-flow rounded-2xl blur-3xl opacity-40"
              animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            {/* Floating logo badge — top-right */}
            <motion.div
              style={{ y: floatY }}
              className="absolute -top-6 -right-6 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[color:var(--brand-black)] border-2 border-[color:var(--brand-blue-bright)] shadow-[0_15px_40px_rgba(33,150,243,0.5)] flex items-center justify-center p-3"
            >
              <Image
                src="/logo.png"
                alt="Bronco Plumbing logo"
                width={96}
                height={96}
                className="object-contain"
                priority
              />
            </motion.div>

            {/* Hero portrait */}
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
              <Image
                src="/colton-and-wife.jpg"
                alt="Colton Staley, owner of Bronco Plumbing, with his wife in front of the Bronco work truck"
                width={1200}
                height={1600}
                className="w-full h-auto object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
              {/* Caption strip */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-5 sm:p-6">
                <p className="font-display text-lg sm:text-xl text-white uppercase tracking-wide leading-tight">
                  Colton Staley
                </p>
                <p className="text-xs sm:text-sm text-[color:var(--brand-blue-bright)] uppercase tracking-[0.2em] font-semibold mt-1">
                  Owner · DFW
                </p>
              </div>
            </div>

            {/* Decorative bracket corners */}
            <span aria-hidden="true" className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[color:var(--brand-blue-bright)] z-10" />
            <span aria-hidden="true" className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[color:var(--brand-blue-bright)] z-10" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-10"
      >
        <span className="text-[10px] font-semibold tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDownIcon className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* Animated water-flow SVG cutting across the hero */
function FlowingPipe() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 w-full h-32 sm:h-40 pointer-events-none z-0"
      viewBox="0 0 1440 200"
      fill="none"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1565c0" stopOpacity="0" />
          <stop offset="50%" stopColor="#2196f3" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1565c0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d="M 0 140 Q 360 90 720 130 T 1440 110"
        stroke="url(#flow)"
        strokeWidth="3"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.path
        d="M 0 160 Q 360 110 720 150 T 1440 130"
        stroke="#2196f3"
        strokeWidth="1.5"
        fill="none"
        opacity="0.4"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, ease: "easeInOut", delay: 0.8 }}
      />
    </svg>
  );
}

/* ─────────────── MARQUEE ─────────────── */
function Marquee() {
  return (
    <div className="bg-[color:var(--brand-blue)] text-white border-y border-[color:var(--brand-blue-deep)] overflow-hidden py-4 relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.2) 25%, rgba(255,255,255,0.2) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.2) 75%)",
          backgroundSize: "20px 20px",
        }}
      />
      <motion.div
        className="flex gap-12 whitespace-nowrap relative"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
          <span key={i} className="font-display text-xl tracking-[0.2em] uppercase flex items-center gap-12">
            {tag}
            <span className="w-2 h-2 rounded-full bg-white/60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─────────────── SERVICES ─────────────── */
function Services() {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="max-w-3xl mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
            What We Do
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-5"
          >
            Real plumbing work,
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] via-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              no runaround.
            </span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg text-[color:var(--text-secondary)] leading-relaxed">
            From a dripping faucet to a full re-pipe, Bronco handles every
            residential plumbing job in the DFW Metroplex. Same plumber on the
            quote, same plumber under your sink.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 250, damping: 22 }}
              className="card-service p-7 sm:p-8 group relative overflow-hidden"
            >
              <div className="absolute -top-px -right-px w-24 h-24 bg-gradient-to-br from-[color:var(--brand-blue)]/0 via-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="flex items-center gap-4 mb-4 relative">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="w-12 h-12 rounded bg-[color:var(--brand-blue)]/10 border border-[color:var(--brand-blue)]/20 flex items-center justify-center text-[color:var(--brand-blue)] font-display text-2xl"
                >
                  0{i + 1}
                </motion.div>
                <h3 className="font-display text-2xl sm:text-3xl text-[color:var(--text-primary)] uppercase">
                  {service.title}
                </h3>
              </div>
              <p className="text-[color:var(--text-secondary)] leading-relaxed mb-5 relative">
                {service.blurb}
              </p>
              <ul className="grid grid-cols-2 gap-2 relative">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[color:var(--text-primary)]"
                  >
                    <CheckIcon className="w-4 h-4 mt-0.5 text-[color:var(--brand-blue)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-between gap-4 p-6 rounded bg-gradient-to-br from-[var(--bg-elevated)] to-white border border-[var(--border-subtle)]"
        >
          <p className="text-[color:var(--text-primary)] font-semibold">
            Don&apos;t see what you need? If it&apos;s plumbing, ask.
          </p>
          <motion.a
            href={PHONE_HREF}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-cta px-5 py-3 rounded text-sm inline-flex items-center gap-2"
          >
            <PhoneIcon className="w-4 h-4" />
            Call {PHONE_DISPLAY}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── WHY ─────────────── */
function Why() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section
      id="why"
      ref={ref}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden"
    >
      <motion.div
        style={{ y: bgY }}
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.06]"
      >
        <div
          className="w-full h-[140%]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "100% 96px",
          }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-15 blur-3xl"
        animate={{ x: [0, 50, 0], y: [-50, 50, -50], scale: [1, 1.2, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-[450px] h-[450px] rounded-full bg-[color:var(--brand-blue-bright)] opacity-10 blur-3xl"
        animate={{ x: [0, -40, 0], y: [40, -40, 40], scale: [1, 1.3, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="max-w-3xl mb-14"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
            Why Bronco
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl mb-5">
            <span className="text-chrome">No call centers.</span>
            <br />
            <span>No surprise charges.</span>
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Just the plumber.
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {TRUST_POINTS.map((p, i) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -8, borderColor: "var(--brand-blue)" }}
              transition={{ type: "spring", stiffness: 300, damping: 22 }}
              className="card-service-dark p-6 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <CountUp
                  to={i + 1}
                  className="font-display text-5xl text-[color:var(--brand-blue-bright)] mb-3 block"
                  format={(n) => String(n).padStart(2, "0")}
                />
                <h3 className="font-display text-xl uppercase mb-2">{p.title}</h3>
                <p className="text-sm text-white/70 leading-relaxed">{p.body}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* Animated counter — counts to a target number when in view */
function CountUp({
  to,
  className = "",
  format = (n: number) => String(n),
  duration = 1.2,
}: {
  to: number;
  className?: string;
  format?: (n: number) => string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useAnimationFrame(() => {
    if (!inView) return;
    if (val >= to) return;
    setVal((prev) => Math.min(to, prev + to / (duration * 60)));
  });

  return (
    <span ref={ref} className={className}>
      {format(Math.round(val))}
    </span>
  );
}

/* ─────────────── ABOUT ─────────────── */
function About() {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[color:var(--brand-blue)]/5 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="lg:col-span-7"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
            Meet the Owner
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-6"
          >
            Colton Staley.
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Plumber first.
            </span>
          </motion.h2>
          <motion.div
            variants={fadeUp}
            className="space-y-4 text-lg text-[color:var(--text-secondary)] leading-relaxed"
          >
            <p>
              Bronco Plumbing is family-owned and Texas-built. Colton runs
              the trucks and the work — every job, every quote, every
              follow-up. Bronco was started to do the opposite of the big
              shops: tell you what&apos;s actually wrong, fix what actually
              needs fixing, and stand behind the work.
            </p>
            <p>
              Based in Blue Mound and serving every corner of the DFW
              Metroplex — from Fort Worth and Dallas to Keller, Haslet,
              Saginaw, and beyond. Every call goes to Colton. Every job gets
              the same attention, whether it&apos;s a $150 faucet or a
              $15,000 re-pipe.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <motion.a
              href={PHONE_HREF}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="btn-cta px-6 py-3.5 rounded text-base inline-flex items-center gap-2"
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
              className="px-5 py-3.5 rounded border border-[color:var(--border-subtle)] text-[color:var(--text-primary)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors text-base inline-flex items-center gap-2 cursor-pointer font-display tracking-wider uppercase"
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
              className="px-5 py-3.5 rounded border border-[color:var(--border-subtle)] text-[color:var(--text-primary)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors text-base inline-flex items-center gap-2 cursor-pointer font-display tracking-wider uppercase"
            >
              <InstagramIcon className="w-4 h-4" />
              Instagram
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="lg:col-span-5"
        >
          {/* Pull-quote card */}
          <motion.div
            variants={fadeUp}
            className="relative bg-[color:var(--brand-black)] text-white rounded p-7 sm:p-8 overflow-hidden mb-3"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-water-flow opacity-[0.12]"
            />
            <div className="relative">
              <span aria-hidden="true" className="font-display text-7xl text-[color:var(--brand-blue-bright)] leading-none block">&ldquo;</span>
              <p className="font-display text-2xl sm:text-3xl uppercase leading-tight -mt-4">
                Tell you what&apos;s wrong.
                <br />
                <span className="text-chrome">Fix what needs fixing.</span>
                <br />
                <span className="text-[color:var(--brand-blue-bright)]">Stand behind it.</span>
              </p>
              <div className="mt-5 flex items-center gap-3 text-sm">
                <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
                <span className="uppercase tracking-[0.2em] font-semibold text-white/80">Colton Staley</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 gap-3"
          >
            {[
              { num: "100%", label: "Owner-on-site" },
              { num: "DFW", label: "Metroplex-wide" },
              { num: "24/7", label: "Phone answered" },
              { num: "1-Yr", label: "Workmanship guarantee" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -4, borderColor: "var(--brand-blue)" }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="card-service p-5 text-center"
              >
                <div className="font-display text-3xl sm:text-4xl bg-gradient-to-br from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent mb-1">
                  {stat.num}
                </div>
                <div className="text-[11px] uppercase tracking-wider text-[color:var(--text-muted)] font-semibold">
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

/* ─────────────── SERVICE AREA ─────────────── */
function ServiceArea() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[var(--bg-elevated)]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="flex flex-wrap items-end justify-between gap-6 mb-8"
        >
          <div>
            <motion.p
              variants={fadeUp}
              className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 inline-flex items-center gap-2"
            >
              <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
              Service Area
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-3xl sm:text-4xl lg:text-5xl text-[color:var(--text-primary)]"
            >
              The whole DFW Metroplex.
            </motion.h2>
          </div>
          <motion.p variants={fadeUp} className="text-[color:var(--text-secondary)] max-w-md">
            If you&apos;re in Dallas–Fort Worth, you&apos;re in the service area.
            Don&apos;t see your city listed? Call — odds are we cover it.
          </motion.p>
        </motion.div>

        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.04 } },
          }}
          className="flex flex-wrap gap-2"
        >
          {SERVICE_AREA.map((city) => (
            <motion.li
              key={city}
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
              }}
              whileHover={{ scale: 1.06, backgroundColor: "var(--brand-blue)", color: "#fff" }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="px-4 py-2 rounded-full bg-white border border-[var(--border-subtle)] text-sm font-medium text-[color:var(--text-primary)] cursor-default"
            >
              {city}
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ─────────────── NEWSLETTER ─────────────── */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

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
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-water-flow opacity-[0.1]"
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundSize: "200% 200%" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue-bright)] to-transparent"
      />

      <div className="relative max-w-3xl mx-auto text-center">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={staggerContainer}
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-4"
          >
            Free Newsletter
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl mb-5">
            Plumbing tips for
            <br />
            <span className="text-chrome">Texas homeowners.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-white/70 text-lg leading-relaxed mb-8 max-w-xl mx-auto"
          >
            Seasonal advice from Colton — pre-freeze prep, water-heater
            maintenance, when to DIY and when to call. No spam, no upsells.
            Just the stuff that saves you money.
          </motion.p>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="card-service-dark p-8 max-w-md mx-auto"
              >
                <CheckCircleIcon className="w-10 h-10 text-[color:var(--brand-blue-bright)] mx-auto mb-3" />
                <h3 className="font-display text-2xl uppercase mb-2">
                  You&apos;re on the list.
                </h3>
                <p className="text-white/70">First tip is on the way to your inbox.</p>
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
                  <p className="sm:col-span-3 text-sm text-red-400 text-left">{errorMsg}</p>
                )}
                <p className="sm:col-span-3 text-xs text-white/40 mt-1 text-left">
                  By subscribing you agree to receive occasional plumbing tips
                  from Bronco Plumbing. Unsubscribe anytime.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── CONTACT ─────────────── */
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Try again?");
        return;
      }
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network hiccup. Try again?");
    }
  }

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-[color:var(--brand-blue)]/5 to-transparent"
      />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="lg:col-span-5"
        >
          <motion.p
            variants={fadeUp}
            className="text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
            Get In Touch
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-5"
          >
            Need a plumber?
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Call. We answer.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-[color:var(--text-secondary)] leading-relaxed mb-8 text-lg"
          >
            Fastest way is the phone — that goes straight to Colton. If you&apos;d
            rather send a note, the form works too.
          </motion.p>

          <motion.ul variants={staggerContainer} className="space-y-4">
            <motion.li variants={fadeUp}>
              <a
                href={PHONE_HREF}
                className="flex items-center gap-4 group cursor-pointer"
              >
                <span className="w-12 h-12 rounded bg-[color:var(--brand-blue)]/10 border border-[color:var(--brand-blue)]/20 flex items-center justify-center text-[color:var(--brand-blue)] group-hover:bg-[color:var(--brand-blue)] group-hover:text-white transition-colors">
                  <PhoneIcon className="w-5 h-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-semibold">
                    Phone
                  </div>
                  <div className="font-display text-2xl text-[color:var(--text-primary)] group-hover:text-[color:var(--brand-blue)] transition-colors">
                    {PHONE_DISPLAY}
                  </div>
                </div>
              </a>
            </motion.li>
            <motion.li variants={fadeUp} className="flex items-center gap-4">
              <span className="w-12 h-12 rounded bg-[color:var(--brand-blue)]/10 border border-[color:var(--brand-blue)]/20 flex items-center justify-center text-[color:var(--brand-blue)]">
                <MapIcon className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-semibold">
                  Based In
                </div>
                <div className="font-display text-2xl text-[color:var(--text-primary)]">
                  Blue Mound, TX
                </div>
                <div className="text-sm text-[color:var(--text-muted)]">
                  Serving the entire DFW Metroplex
                </div>
              </div>
            </motion.li>
            <motion.li variants={fadeUp} className="flex items-center gap-4">
              <span className="w-12 h-12 rounded bg-[color:var(--brand-blue)]/10 border border-[color:var(--brand-blue)]/20 flex items-center justify-center text-[color:var(--brand-blue)]">
                <ClockIcon className="w-5 h-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-semibold">
                  Hours
                </div>
                <div className="font-display text-2xl text-[color:var(--text-primary)]">
                  Mon–Sat · 7am–7pm
                </div>
                <div className="text-sm text-[color:var(--text-muted)]">
                  Emergency calls 24/7
                </div>
              </div>
            </motion.li>
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="card-service p-10 text-center"
              >
                <CheckCircleIcon className="w-12 h-12 text-[color:var(--brand-blue)] mx-auto mb-4" />
                <h3 className="font-display text-3xl uppercase mb-2 text-[color:var(--text-primary)]">
                  Message sent.
                </h3>
                <p className="text-[color:var(--text-secondary)]">
                  Colton will be in touch within 24 hours. Need it sooner?
                  <br />
                  <a href={PHONE_HREF} className="text-[color:var(--brand-blue)] font-semibold hover:underline">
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
                className="card-service p-6 sm:p-8 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold mb-1.5 text-[color:var(--text-primary)]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={100}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="input-base"
                      disabled={status === "loading"}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold mb-1.5 text-[color:var(--text-primary)]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      maxLength={254}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="input-base"
                      disabled={status === "loading"}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold mb-1.5 text-[color:var(--text-primary)]">
                    What&apos;s going on?
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={5}
                    maxLength={500}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Brief description — leak, no hot water, drain back-up, etc. Include your city if you can."
                    className="input-base resize-none"
                    disabled={status === "loading"}
                  />
                </div>
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-cta w-full sm:w-auto px-8 py-4 rounded text-base inline-flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "loading" ? "Sending…" : "Send message"}
                  {status !== "loading" && <ArrowRightIcon className="w-4 h-4" />}
                </motion.button>
                {status === "error" && (
                  <p className="text-sm text-red-600">{errorMsg}</p>
                )}
                <p className="text-xs text-[color:var(--text-muted)]">
                  For emergencies, please call instead — phone gets you a faster
                  response.
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────── FOOTER ─────────────── */
function Footer() {
  return (
    <footer className="bg-[color:var(--brand-black)] text-white border-t border-white/5 relative overflow-hidden">
      <div className="divider-pipe absolute top-0 left-0 right-0" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 relative">
        <div className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Bronco Plumbing"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <span className="font-display text-xl tracking-wide">
                BRONCO <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Owner-operated plumbing for the DFW Metroplex. Honest pricing.
              Real fixes. Texas-tough work.
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">
              Contact
            </div>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={PHONE_HREF}
                  className="hover:text-[color:var(--brand-blue-bright)] transition-colors cursor-pointer"
                >
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="text-white/60">Blue Mound, TX</li>
              <li className="text-white/60">Mon–Sat · 7am–7pm</li>
              <li>
                <a
                  href={FB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[color:var(--brand-blue-bright)] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <FacebookIcon className="w-4 h-4" /> Facebook
                </a>
              </li>
              <li>
                <a
                  href={IG_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[color:var(--brand-blue-bright)] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <InstagramIcon className="w-4 h-4" /> Instagram
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">
              Services
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Residential plumbing repair</li>
              <li>Water heaters · tank & tankless</li>
              <li>Drain cleaning · sewer line</li>
              <li>Re-pipes · gas lines · new construction</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 mt-10 pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-white/40">
          <p>© {new Date().getFullYear()} Bronco Plumbing · Owned & operated by Colton Staley</p>
          <p>Licensed & insured in Texas</p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────── ICONS (inline SVG, no emoji) ─────────────── */
function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function CheckCircleIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function MapIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ClockIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ChevronDownIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
