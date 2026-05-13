"use client";

import Image from "next/image";
import { useState, useRef, useCallback, useEffect } from "react";
import {
 motion,
 animate,
 useScroll,
 useTransform,
 useInView,
 useMotionValue,
 useSpring,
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
 "Leaks, running toilets, busted disposals, slab leaks. The everyday stuff that pops up around the house, fixed right the first time. No upsells.",
 items: ["Faucet & fixture repair", "Toilet repair / replace", "Garbage disposals", "Slab leak detection"],
 },
 {
 title: "Water Heaters",
 blurb:
 "Cold showers are a no. Tank or tankless, gas or electric, repair or full replacement. Energy-efficient options sized right for your family.",
 items: ["Tank water heaters", "Tankless installs", "Repair & flush service", "Gas & electric"],
 },
 {
 title: "Drain & Sewer",
 blurb:
 "Slow drains, sewer back-ups, root intrusion. Camera inspection so we know exactly what we're dealing with before quoting any work.",
 items: ["Drain cleaning", "Hydro-jetting", "Sewer camera inspection", "Sewer line repair"],
 },
 {
 title: "Slab Leaks",
 blurb:
 "Hidden leaks under your foundation can rack up huge water bills and rot your home from underneath. We find them, fix them, and document everything for insurance.",
 items: ["Electronic leak detection", "Pinhole pipe repair", "Re-route options", "Insurance docs"],
 },
 {
 title: "Gas Lines",
 blurb:
 "Gas work isn't a place to cut corners. Code-compliant gas line installs, repairs, and pressure tests, fully permitted where required.",
 items: ["Gas line installs", "Gas line repair", "Pressure testing", "Appliance hookups"],
 },
 {
 title: "Water Softeners & Filtration",
 blurb:
 "DFW water is hard. We install softeners and whole-home filtration that protect your pipes, your appliances, and your skin.",
 items: ["Water softeners", "Whole-home filters", "RO drinking systems", "Maintenance plans"],
 },
 {
 title: "Re-Pipes & New Construction",
 blurb:
 "Old galvanized lines, polybutylene replacements, full new-construction rough-ins. Code-compliant work that lasts decades.",
 items: ["Whole-home re-pipes", "Polybutylene swap", "New construction", "Pressure regulators"],
 },
 {
 title: "Emergency Service",
 blurb:
 "Burst pipe at 2am? No water? Sewer back-up flooding the laundry room? Call. Owner answers and we get a truck rolling.",
 items: ["Burst pipes", "No-water calls", "Sewer back-ups", "After-hours availability"],
 },
];

const TRUST_POINTS = [
 {
 title: "Owner-Operated",
 body: "Your call goes straight to Colton. The person who quotes the job is the same person who does the work.",
 },
 {
 title: "Licensed & Insured",
 body: "Fully licensed and insured in Texas. Permits pulled when the job calls for them. No corner-cutting.",
 },
 {
 title: "Upfront Pricing",
 body: "Written estimates before any work starts. No surprise charges, no “we found something” line on the invoice.",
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

/*
 * TESTIMONIALS — add real customer quotes here once collected.
 * Each entry: { quote, name, city, service, rating }
 * When this array contains real names (not "Sample Name"), the
 * Testimonials section automatically switches from the review-CTA
 * view to the full testimonial grid.
 */
const TESTIMONIALS: {
  quote: string;
  name: string;
  city: string;
  service: string;
  rating: number;
}[] = [
  {
    quote: "Reliable 10/10!",
    name: "Angie Perez",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "I had a problem with the ole toilet on Friday night Colton answered the phone quickly and treated me with the upmost respect, was at my house and fixed the problem within 3 hours very very experienced and very respectful HIGHLY RECOMMEND",
    name: "Shane Shivers",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Great experience from the first introduction and initial consultation, to the multiple bids and options available, to the install and final cleanup. Colton did an awesome job!!!",
    name: "Stuart Morrison",
    city: "Blue Mound",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Colton came out today to fix my water heater. It was leaking everywhere but he was able to swap it out very quickly. Cannot recommend them enough!",
    name: "Denyce Venegas",
    city: "Arlington",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "I can't recommend Bronco Plumbing enough. From the first call they were professional and responsive. The tech arrived on time, was super respectful of my home, and diagnosed the problem quickly. He walked me through options, gave me an honest price, and had it fixed the same day. No surprise fees, no mess left behind, just great work. If you need a plumber you can trust, this is the team.",
    name: "Ivonne Fernandez",
    city: "Saginaw",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "5 stars! Colton showed up on-time, went over the scope of work, completed job on schedule and on budget. Definitely recommend!",
    name: "Jeff Welch",
    city: "Fort Worth",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "I had Bronco Plumbing out for a leak in my shower. Colton came out and was very informative and efficient. He explained very thoroughly what was going on and how to fix it. I highly recommend Bronco Plumbing.",
    name: "Julie Staley",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Very professional and affordable. Highly recommend them!",
    name: "AlpineStar94",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Had a couple problems with my drains at my rental property, came out and fixed em quick. 10/10 would recommend",
    name: "Chris Williston",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Colton came out and did an amazing job",
    name: "Rylan McKinnie",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Great quality work with great service too, couldn't recommend Bronco Plumbing enough",
    name: "Jimmy Wallen",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "Full repipe and my system is working amazing. I don't know where I'd be if it weren't for them being able to work so efficiently, as well as great customer service. 10/10 would go with them again!",
    name: "Samuel Friedrich",
    city: "",
    service: "Google Review",
    rating: 5,
  },
];

const SERVICE_CATEGORIES = [
  "Residential repair",
  "Water heater (tank or tankless)",
  "Drain or sewer line",
  "Slab leak",
  "Gas line",
  "Water softener or filtration",
  "Re-pipe or new construction",
  "Emergency / no water / burst pipe",
  "Not sure, just need some advice",
  "Other (specify below)",
];

const TIMING_OPTIONS = [
  "ASAP / Emergency",
  "Today if possible",
  "Within 24 hours",
  "This week",
  "Specific date (note in description)",
  "Flexible",
];

const FAQS = [
 {
 q: "What areas of DFW do you serve?",
 a: "The whole Metroplex. Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, and most of the towns in between. Not sure if you're in our area? Call. If we can't help, we'll point you to someone who can.",
 },
 {
 q: "Do you give free estimates?",
 a: "Yes. We come look at the actual job, walk you through what's going on, and hand you a written estimate before any wrench gets turned. No pressure to book on the spot.",
 },
 {
 q: "Are you licensed and insured?",
 a: "Fully licensed and insured in the state of Texas. We pull permits when the city requires them, and we don't bend code to save a few bucks.",
 },
 {
 q: "Do you handle emergencies?",
 a: "Yep. Burst pipes, no hot water, sewer back-ups, gas leaks. Call (682) 540-5053 day or night. Owner answers, we get a truck rolling fast.",
 },
 {
 q: "Tank water heater or tankless? Which is right for me?",
 a: "Depends on your family's hot-water habits, your gas/electric setup, and your budget. Tankless saves space and energy long-term but costs more up front. Tanks are cheaper to install and a known quantity. We'll lay both options out and let you decide.",
 },
 {
 q: "Do you offer financing?",
 a: "Yes. We offer financing through Service Finance and Hearth Financial for larger jobs like re-pipes, water heater replacements, and slab leak repairs. Ask us for details when we're on the job or when you get your estimate.",
 },
 {
 q: "How fast can you get out here?",
 a: "Most DFW calls get same-day or next-day service. Emergencies jump the line. The fastest way to get a real ETA is to pick up the phone.",
 },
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
 <TrustStrip />
 <SectionBridge variant="dark-to-blue" />
 <Marquee />
 <SectionBridge variant="blue-to-light" />
 <Services />
 <Gallery />
 <Financing />
 <SectionBridge variant="light-to-dark" />
 <Why />
 <SectionBridge variant="dark-to-light" />
 <Testimonials />
 <About />
 <SectionBridge variant="light-to-dark" />
 <ServiceArea />
 <Newsletter />
 <SectionBridge variant="dark-to-light" />
 <FAQ />
 <Contact />
 <SectionBridge variant="light-to-dark-final" />
 <Footer />
 <StickyMobileCallBar />
 </>
 );
}

/* ─────────────── SECTION BRIDGE ─────────────── */
function SectionBridge({
 variant,
}: {
 variant:
 | "light-to-dark"
 | "dark-to-light"
 | "light-to-elevated"
 | "elevated-to-dark"
 | "dark-to-blue"
 | "blue-to-light"
 | "light-to-dark-final";
}) {
 const className = {
 "light-to-dark": "bridge-light-to-dark",
 "dark-to-light": "bridge-dark-to-light",
 "light-to-elevated": "bridge-light-to-elevated",
 "elevated-to-dark": "bridge-elevated-to-dark",
 "dark-to-blue": "bridge-dark-to-blue",
 "blue-to-light": "bridge-blue-to-light",
 "light-to-dark-final": "bridge-light-to-dark-final",
 }[variant];
 return <div className={className} aria-hidden="true" />;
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

/* Smooth-scroll a target into view, accounting for the fixed header so the
 * landed section sits with breathing room instead of glued to the navbar.
 */
function useSmoothScroll() {
 return useCallback((id: string) => {
 const el = document.getElementById(id);
 if (!el) return;
 const headerOffset = 112;
 const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
 const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
 history.replaceState(null, "", `#${id}`);
 }, []);
}

/* ─────────────── HEADER ─────────────── */
function Header() {
 const { scrollY } = useScroll();
 const bgOpacity = useTransform(scrollY, [0, 80], [0.7, 0.95]);
 const blur = useTransform(scrollY, [0, 80], [4, 16]);
 const backdropFilter = useTransform(blur, (v) => `blur(${v}px)`);
 const scrollTo = useSmoothScroll();

 const navLinks = [
 { id: "services", label: "Services" },
 { id: "why", label: "Why Bronco" },
 { id: "about", label: "About" },
 { id: "faq", label: "FAQ" },
 { id: "contact", label: "Contact" },
 ];

 return (
 <motion.header
 style={{
 backgroundColor: useTransform(bgOpacity, (v) => `rgba(10, 10, 10, ${v})`),
 backdropFilter,
 WebkitBackdropFilter: backdropFilter,
 }}
 className="header-blur fixed top-0 left-0 right-0 z-50 border-b border-white/5"
 >
 <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
 <a
 href="#top"
 onClick={(e) => {
 e.preventDefault();
 window.scrollTo({ top: 0, behavior: "smooth" });
 }}
 className="flex items-center gap-2 cursor-pointer group min-w-0"
 >
 <motion.div
 whileHover={{ rotate: -8, scale: 1.06 }}
 transition={{ type: "spring", stiffness: 300, damping: 18 }}
 className="shrink-0"
 >
 <Image
 src="/logo.webp"
 alt="Bronco Plumbing"
 width={64}
 height={64}
 className="h-12 w-12 sm:h-14 sm:w-14 object-contain"
 priority
 />
 </motion.div>
 <span className="font-display text-base sm:text-xl tracking-wide whitespace-nowrap truncate">
 <span className="text-chrome hidden xs:inline">BRONCO </span>
 <span className="text-chrome xs:hidden">B </span>
 <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
 </span>
 </a>
 <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80">
 {navLinks.map((link) => (
 <a
 key={link.id}
 href={`#${link.id}`}
 onClick={(e) => {
 e.preventDefault();
 scrollTo(link.id);
 }}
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
 className="btn-cta px-3 sm:px-4 py-2 rounded text-xs sm:text-sm flex items-center gap-2 shrink-0"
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


 return (
 <section
 id="top"
 ref={ref}
 className="relative min-h-[100svh] flex items-center bg-radial-blue overflow-hidden pt-24 pb-12 sm:pb-16"
 >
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

 <motion.div
 aria-hidden="true"
 className="desktop-only-blob absolute -top-40 -left-40 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] rounded-full bg-water-flow opacity-30 blur-3xl"
 animate={{ x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
 transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
 />
 <motion.div
 aria-hidden="true"
 className="desktop-only-blob absolute -bottom-40 -right-32 w-[450px] sm:w-[600px] h-[450px] sm:h-[600px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-25 blur-3xl"
 animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
 transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
 />

 <FlowingPipe />

 {/* Bottom fade so hero blends seamlessly into TrustStrip's solid black,
 * no visible horizontal seam between the two sections. */}
 <div
 aria-hidden="true"
 className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-[color:var(--brand-black)] pointer-events-none z-[1]"
 />

 <motion.div
 style={{ y: yText, opacity }}
 className="relative max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center w-full z-10"
 >
 <motion.div
 className="lg:col-span-7 text-white order-2 lg:order-1"
 initial="hidden"
 animate="show"
 variants={staggerContainer}
 >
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
 Owner-operated plumbing for Dallas and Fort Worth homeowners.
 Honest estimates, clean work, and the kind of fix that holds up.
 Backed personally by Colton Staley.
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
 {[
 "Owner on every call",
 "Licensed & insured",
 "Upfront pricing",
 "Same-day service",
 ].map((item) => (
 <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-white/70">
 <CheckIcon className="w-4 h-4 mt-0.5 text-[color:var(--brand-blue-bright)] shrink-0" />
 <span>{item}</span>
 </li>
 ))}
 </motion.ul>
 </motion.div>

 <motion.div
 style={{ y: yLogo }}
 className="lg:col-span-5 relative order-1 lg:order-2"
 >
 <motion.div
 initial={{ opacity: 0, y: 30, scale: 0.96 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
 className="relative max-w-[280px] sm:max-w-sm md:max-w-md mx-auto"
 >
 <motion.div
 aria-hidden="true"
 className="absolute -inset-4 sm:-inset-6 bg-water-flow rounded-2xl blur-3xl opacity-40"
 animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
 />
 <div
 className="float-anim gpu-layer absolute -top-6 -right-2 sm:-top-10 sm:-right-4 z-20 w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 drop-shadow-[0_15px_40px_rgba(33,150,243,0.55)]"
 >
 <Image
 src="/logo.webp"
 alt="Bronco Plumbing logo"
 width={208}
 height={208}
 className="object-contain w-full h-full"
 priority
 />
 </div>

 <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
 <Image
 src="/colton-and-wife.webp"
 alt="Colton Staley, owner of Bronco Plumbing, with his wife in front of the Bronco work truck"
 width={1200}
 height={1600}
 className="w-full h-auto object-cover"
 sizes="(max-width: 1024px) 80vw, 40vw"
 priority
 />
 <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4 sm:p-6">
 <p className="font-display text-base sm:text-xl text-white uppercase tracking-wide leading-tight">
 Colton Staley
 </p>
 <p className="text-[10px] sm:text-sm text-[color:var(--brand-blue-bright)] uppercase tracking-[0.2em] font-bold mt-1">
 Owner · DFW
 </p>
 </div>
 </div>

 <span aria-hidden="true" className="hidden sm:block absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-[color:var(--brand-blue-bright)] z-10" />
 <span aria-hidden="true" className="hidden sm:block absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-[color:var(--brand-blue-bright)] z-10" />
 </motion.div>
 </motion.div>
 </motion.div>

 </section>
 );
}

function FlowingPipe() {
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

/* ─────────────── TRUST STRIP ─────────────── */
function TrustStrip() {
 const items = [
 { label: "Owner-Operated", sub: "Colton answers" },
 { label: "Licensed in TX", sub: "Insured & bonded" },
 { label: "Family-Owned", sub: "Based in Blue Mound" },
 { label: "Same-Day Service", sub: "Most DFW calls" },
 ];
 return (
 <div className="bg-[color:var(--brand-black)] py-5 sm:py-6 relative">
 <div
 aria-hidden="true"
 className="absolute inset-0 opacity-[0.04]"
 style={{
 backgroundImage:
 "radial-gradient(circle at 30% 50%, rgba(33,150,243,0.4), transparent 60%)",
 }}
 />
 <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
 {items.map((item) => (
 <div key={item.label} className="flex items-center gap-3">
 <CheckIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--brand-blue-bright)] shrink-0" />
 <div className="min-w-0">
 <div className="font-display text-sm sm:text-base text-white uppercase leading-tight tracking-wide truncate">
 {item.label}
 </div>
 <div className="text-[11px] sm:text-xs text-white/55 leading-tight mt-0.5">
 {item.sub}
 </div>
 </div>
 </div>
 ))}
 </div>
 </div>
 );
}

/* ─────────────── MARQUEE ─────────────── */
function Marquee() {
 return (
 <div className="bg-[color:var(--brand-blue)] text-white overflow-hidden py-3 sm:py-4 relative">
 <div
 aria-hidden="true"
 className="absolute inset-0 opacity-10"
 style={{
 backgroundImage: "linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.2) 25%, rgba(255,255,255,0.2) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.2) 75%)",
 backgroundSize: "20px 20px",
 }}
 />
 <motion.div
 className="flex gap-12 whitespace-nowrap relative gpu-layer"
 animate={{ x: ["0%", "-50%"] }}
 transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
 >
 {[...MARQUEE_TAGS, ...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
 <span key={i} className="font-display text-base sm:text-xl tracking-[0.2em] uppercase flex items-center gap-12">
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
 viewport={{ once: true, amount: 0.3 }}
 variants={staggerContainer}
 className="max-w-3xl mb-10 sm:mb-14"
 >
 <motion.p
 variants={fadeUp}
 className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2"
 >
 <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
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
 From a dripping faucet to a slab leak under the foundation,
 Bronco handles every residential plumbing job in the DFW
 Metroplex. Same plumber on the quote, same plumber under your
 sink.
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
 <p className="text-sm text-[color:var(--text-secondary)] leading-relaxed mb-4 relative">
 {service.blurb}
 </p>
 <ul className="grid grid-cols-1 gap-1.5 relative mt-auto">
 {service.items.map((item) => (
 <li
 key={item}
 className="flex items-start gap-2 text-xs text-[color:var(--text-primary)]"
 >
 <CheckIcon className="w-3.5 h-3.5 mt-0.5 text-[color:var(--brand-blue)] shrink-0" />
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
 className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden"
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
 className="desktop-only-blob absolute top-1/2 left-1/4 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-15 blur-3xl"
 animate={{ x: [0, 50, 0], y: [-50, 50, -50], scale: [1, 1.2, 1] }}
 transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
 />
 <motion.div
 aria-hidden="true"
 className="desktop-only-blob absolute bottom-0 right-1/4 w-[350px] sm:w-[450px] h-[350px] sm:h-[450px] rounded-full bg-[color:var(--brand-blue-bright)] opacity-10 blur-3xl"
 animate={{ x: [0, -40, 0], y: [40, -40, 40], scale: [1, 1.3, 1] }}
 transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
 />

 <div className="relative max-w-7xl mx-auto">
 <motion.div
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.3 }}
 variants={staggerContainer}
 className="max-w-3xl mb-10 sm:mb-14"
 >
 <motion.p
 variants={fadeUp}
 className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4 inline-flex items-center gap-2"
 >
 <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
 Why Bronco
 </motion.p>
 <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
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
 className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
 >
 {TRUST_POINTS.map((p, i) => (
 <motion.article
 key={p.title}
 variants={fadeUp}
 whileHover={{ y: -8, borderColor: "var(--brand-blue)" }}
 transition={{ type: "spring", stiffness: 300, damping: 22 }}
 className="card-service-dark p-5 sm:p-6 relative overflow-hidden group"
 >
 <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--brand-blue)]/0 to-[color:var(--brand-blue)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
 <div className="relative">
 <CountUp
 to={i + 1}
 className="font-display text-4xl sm:text-5xl text-[color:var(--brand-blue-bright)] mb-2 sm:mb-3 block"
 format={(n) => String(n).padStart(2, "0")}
 />
 <h3 className="font-display text-lg sm:text-xl uppercase mb-2">{p.title}</h3>
 <p className="text-sm text-white/70 leading-relaxed">{p.body}</p>
 </div>
 </motion.article>
 ))}
 </motion.div>
 </div>
 </section>
 );
}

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
 const count = useMotionValue(0);

 useEffect(() => {
 if (!inView) return;
 const controls = animate(count, to, {
 duration,
 ease: "easeOut",
 onUpdate: (v) => setVal(Math.round(v)),
 });
 return () => controls.stop();
 }, [inView, to, duration, count]);

 return (
 <span ref={ref} className={className}>
 {format(val)}
 </span>
 );
}

/* ─────────────── ABOUT ─────────────── */
function About() {
 return (
 <section
 id="about"
 className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
 >
 <div
 aria-hidden="true"
 className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-[color:var(--brand-blue)]/5 to-transparent"
 />
 <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
 <motion.div
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.3 }}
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
 Starting Bronco Plumbing was something Colton had been
 thinking about for a long time. After 6 years and 2,500+
 homes across DFW, he wanted to build a company that treated
 people honestly, showed up when it said it would, and
 actually took pride in the work. Being from this area, it
 means a lot to serve the same communities he grew up around.
 </p>
 <p>
 Bronco exists to give homeowners a plumber they can call
 without feeling pressured or taken advantage of. Every call
 goes to Colton. Every job gets the same attention &mdash; whether
 it&apos;s a $150 faucet repair or a $15,000 re-pipe.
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
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.2 }}
 variants={staggerContainer}
 className="lg:col-span-5"
 >
 <motion.div
 variants={fadeUp}
 className="relative bg-[color:var(--brand-black)] text-white rounded p-6 sm:p-8 overflow-hidden mb-3"
 >
 <div
 aria-hidden="true"
 className="absolute inset-0 bg-water-flow opacity-[0.12]"
 />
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

 <motion.div
 variants={staggerContainer}
 className="grid grid-cols-2 gap-3"
 >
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

/* ─────────────── TESTIMONIALS ─────────────── */
// Each entry needs: quote, name (or initials), city, service, rating.
function Testimonials() {
 type Review = { quote: string; name: string; city: string; service: string; rating: number };
 const [liveReviews, setLiveReviews] = useState<Review[]>([]);
 const [current, setCurrent] = useState(0);
 const [paused, setPaused] = useState(false);
 const [direction, setDirection] = useState(1);

 useEffect(() => {
  let cancelled = false;
  async function fetchReviews() {
   try {
    const res = await fetch("/api/reviews");
    if (!res.ok) return;
    const data = await res.json();
    if (!cancelled && Array.isArray(data.reviews) && data.reviews.length > 0) {
     setLiveReviews(data.reviews);
    }
   } catch { /* fall back to hardcoded */ }
  }
  fetchReviews();
  const interval = setInterval(fetchReviews, 5 * 60 * 1000);
  return () => { cancelled = true; clearInterval(interval); };
 }, []);

 const allReviews: Review[] = [
  ...TESTIMONIALS,
  ...liveReviews.filter((g) => !TESTIMONIALS.some((t) => t.name === g.name)),
 ];

 const CARDS_DESKTOP = 4;
 const total = allReviews.length;

 const goTo = useCallback((idx: number, dir: number) => {
  setDirection(dir);
  setCurrent((idx + total) % total);
 }, [total]);

 useEffect(() => {
  if (paused || total === 0) return;
  const t = setInterval(() => goTo(current + CARDS_DESKTOP, 1), 5000);
  return () => clearInterval(t);
 }, [current, paused, total, goTo]);

 if (total === 0) return null;

 const visibleDesktop = Array.from({ length: CARDS_DESKTOP }, (_, i) =>
  allReviews[(current + i) % total]
 );

 const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
 };

 return (
  <section
   id="testimonials"
   className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
  >
   <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent" />
   <div aria-hidden="true" className="absolute -top-20 left-1/3 w-[300px] h-[300px] rounded-full bg-[color:var(--brand-blue)]/5 blur-3xl pointer-events-none" />
   <div className="relative max-w-7xl mx-auto">
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={staggerContainer} className="max-w-3xl mb-10 sm:mb-14">
     <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2">
      <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
      What Folks Are Saying
     </motion.p>
     <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5">
      Real DFW homeowners.
      <br />
      <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">Real receipts.</span>
     </motion.h2>
    </motion.div>

    {/* Desktop: 3-up sliding carousel */}
    <div
     className="carousel-container hidden md:block overflow-hidden h-[430px]"
     onMouseEnter={() => setPaused(true)}
     onMouseLeave={() => setPaused(false)}
    >
     <AnimatePresence mode="sync" custom={direction}>
      <motion.div
       key={current}
       custom={direction}
       variants={variants}
       initial="enter"
       animate="center"
       exit="exit"
       transition={{ duration: 0.4, ease: "easeInOut" }}
       className="grid grid-cols-4 gap-4 h-full"
      >
       {visibleDesktop.map((t, i) => (
        <ReviewCard key={t.name + i} t={t} />
       ))}
      </motion.div>
     </AnimatePresence>
    </div>

    {/* Mobile: 1-up carousel */}
    <div
     className="carousel-container md:hidden overflow-hidden h-[400px]"
     onTouchStart={() => setPaused(true)}
     onTouchEnd={() => setPaused(false)}
    >
     <AnimatePresence mode="sync" custom={direction}>
      <motion.div
       key={current + "-mobile"}
       custom={direction}
       variants={variants}
       initial="enter"
       animate="center"
       exit="exit"
       transition={{ duration: 0.35, ease: "easeInOut" }}
      >
       <ReviewCard t={allReviews[current]} />
      </motion.div>
     </AnimatePresence>
    </div>

    {/* Controls */}
    <div className="flex items-center justify-center gap-4 mt-8">
     <button
      onClick={() => goTo(current - CARDS_DESKTOP, -1)}
      aria-label="Previous reviews"
      className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[color:var(--text-muted)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors cursor-pointer"
     >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
     </button>
     <div className="flex gap-2">
      {Array.from({ length: Math.ceil(total / CARDS_DESKTOP) }).map((_, i) => {
       const pageStart = i * CARDS_DESKTOP;
       const active = current >= pageStart && current < pageStart + CARDS_DESKTOP;
       return (
        <button
         key={i}
         onClick={() => goTo(pageStart, pageStart > current ? 1 : -1)}
         aria-label={`Go to reviews ${pageStart + 1}–${Math.min(pageStart + CARDS_DESKTOP, total)}`}
         className={`rounded-full transition-all cursor-pointer ${active ? "w-6 h-2 bg-[color:var(--brand-blue)]" : "w-2 h-2 bg-[var(--border-subtle)] hover:bg-[color:var(--brand-blue)]/50"}`}
        />
       );
      })}
     </div>
     <button
      onClick={() => goTo(current + CARDS_DESKTOP, 1)}
      aria-label="Next reviews"
      className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[color:var(--text-muted)] hover:border-[color:var(--brand-blue)] hover:text-[color:var(--brand-blue)] transition-colors cursor-pointer"
     >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
     </button>
    </div>
   </div>
  </section>
 );
}

function ReviewCard({ t }: { t: { quote: string; name: string; city: string; service: string; rating: number } }) {
 return (
  <article className="card-service p-6 sm:p-7 relative overflow-hidden flex flex-col h-full">
   <div aria-hidden="true" className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[color:var(--brand-blue)]/8 to-transparent" />
   <div className="relative flex flex-col flex-1">
    <div className="flex items-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
     {Array.from({ length: 5 }).map((_, idx) => (
      <StarIcon key={idx} className={`w-4 h-4 ${idx < t.rating ? "text-[color:var(--brand-blue-bright)]" : "text-[color:var(--border-subtle)]"}`} />
     ))}
    </div>
    <span aria-hidden="true" className="font-display text-5xl text-[color:var(--brand-blue)]/20 leading-none block -mb-3">&ldquo;</span>
    <div className="relative mb-5 flex-1 min-h-0">
     <p className="text-[color:var(--text-primary)] leading-relaxed text-base sm:text-[17px] italic line-clamp-5">{t.quote}</p>
    </div>
    <div className="pt-4 border-t border-[var(--border-subtle)] mt-auto">
     <div className="font-display text-base text-[color:var(--text-primary)] uppercase tracking-wide leading-tight">{t.name}</div>
     <div className="text-xs text-[color:var(--text-muted)] mt-0.5">{[t.city, t.service].filter(Boolean).join(" · ")}</div>
    </div>
   </div>
  </article>
 );
}
/* ─────────────── GALLERY ─────────────── */
const GALLERY = [
 {
  src: "/work-water-heater-diagnostic.webp",
  alt: "Colton Staley inspecting a water heater connection for Bronco Plumbing in DFW",
  label: "Water Heater Diagnostic",
  wide: true,
 },
 {
  src: "/work-water-heater-install.webp",
  alt: "A.O. Smith water heater installation completed by Bronco Plumbing in Fort Worth TX",
  label: "Water Heater Install",
  wide: false,
 },
 {
  src: "/work-sewer-camera.webp",
  alt: "Sewer camera inspection by Bronco Plumbing at a Fort Worth home",
  label: "Sewer Camera Inspection",
  wide: false,
 },
 {
  src: "/work-slab-leak.webp",
  alt: "Colton Staley performing slab leak repair at a DFW residence for Bronco Plumbing",
  label: "Slab Leak Repair",
  wide: false,
 },
];

function Gallery() {
 return (
  <section className="relative py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden">
   <div className="relative max-w-7xl mx-auto">
    <motion.div
     initial="hidden"
     whileInView="show"
     viewport={{ once: true, amount: 0.2 }}
     variants={staggerContainer}
     className="mb-8 sm:mb-12"
    >
     <motion.p
      variants={fadeUp}
      className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2"
     >
      <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
      Real Jobs. Real Work.
     </motion.p>
     <motion.h2
      variants={fadeUp}
      className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)]"
     >
      Seen it all.
      <br />
      <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">Fixed it all.</span>
     </motion.h2>
    </motion.div>

    <motion.div
     initial="hidden"
     whileInView="show"
     viewport={{ once: true, amount: 0.1 }}
     variants={staggerContainer}
     className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
    >
     {GALLERY.map((item) => (
      <motion.div
       key={item.src}
       variants={fadeUp}
       whileHover={{ scale: 1.02 }}
       transition={{ type: "spring", stiffness: 260, damping: 22 }}
       className="relative overflow-hidden rounded-sm group aspect-[3/4]"
      >
       <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes="(max-width: 768px) 50vw, 25vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
       />
       <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
       <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-0 opacity-100 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
        <p className="text-white font-display text-sm sm:text-base uppercase tracking-wide">{item.label}</p>
       </div>
      </motion.div>
     ))}
    </motion.div>
   </div>
  </section>
 );
}


/* ─────────────── SERVICE AREA ─────────────── */
function ServiceArea() {
 const stats = [
 { value: `${SERVICE_AREA.length}+`, label: "Cities Served" },
 { value: "DFW", label: "Metroplex-Wide" },
 { value: "24/7", label: "Emergency Line" },
 ];

 return (
 <section className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden">
 {/* Background grid */}
 <div
 aria-hidden="true"
 className="absolute inset-0 opacity-[0.04]"
 style={{
 backgroundImage:
 "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
 backgroundSize: "64px 64px",
 }}
 />
 {/* Blue glow blobs */}
 <div aria-hidden="true" className="desktop-only-blob absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-20 blur-3xl pointer-events-none" />
 <div aria-hidden="true" className="desktop-only-blob absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[color:var(--brand-blue)] opacity-10 blur-3xl pointer-events-none" />

 <div className="relative max-w-7xl mx-auto">
 <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">

 {/* ── Left column ── */}
 <motion.div
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.25 }}
 variants={staggerContainer}
 className="lg:col-span-5 flex flex-col"
 >
 <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4 inline-flex items-center gap-2">
 <span className="w-8 h-px bg-[color:var(--brand-blue-bright)]" />
 Service Area
 </motion.p>
 <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl mb-6 sm:mb-8 leading-none">
 The whole
 <br />
 <span className="bg-gradient-to-r from-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
 DFW Metroplex.
 </span>
 </motion.h2>

 {/* Stats row */}
 <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mb-8 sm:mb-10">
 {stats.map((s) => (
 <div key={s.label} className="bg-white/5 border border-white/8 rounded-xl p-4 text-center">
 <div className="font-display text-2xl sm:text-3xl text-[color:var(--brand-blue-bright)] mb-1">{s.value}</div>
 <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-bold">{s.label}</div>
 </div>
 ))}
 </motion.div>

 {/* City tags */}
 <motion.ul
 variants={staggerContainer}
 className="flex flex-wrap gap-2 mb-8"
 >
 {SERVICE_AREA.map((city) => (
 <motion.li
 key={city}
 variants={{
 hidden: { opacity: 0, scale: 0.85 },
 show: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
 }}
 whileHover={{ scale: 1.08, backgroundColor: "var(--brand-blue)", borderColor: "var(--brand-blue)" }}
 transition={{ type: "spring", stiffness: 300, damping: 20 }}
 className="px-3 py-1.5 rounded-full bg-white/5 border border-white/12 text-xs sm:text-sm text-white/80 cursor-default"
 >
 {city}
 </motion.li>
 ))}
 </motion.ul>

 <motion.p variants={fadeUp} className="text-white/50 text-sm mb-6">
 Don&apos;t see your city? Call. Odds are we cover it.
 </motion.p>
 <motion.a
 variants={fadeUp}
 href={PHONE_HREF}
 whileHover={{ scale: 1.04, y: -2 }}
 whileTap={{ scale: 0.97 }}
 className="btn-cta px-6 py-3.5 rounded text-sm inline-flex items-center gap-2 self-start"
 >
 <PhoneIcon className="w-4 h-4" />
 {PHONE_DISPLAY}
 </motion.a>
 </motion.div>

 {/* ── Right column: map ── */}
 <motion.div
 initial={{ opacity: 0, x: 40 }}
 whileInView={{ opacity: 1, x: 0 }}
 viewport={{ once: true, amount: 0.2 }}
 transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
 className="lg:col-span-7 relative"
 >
 {/* Outer glow */}
 <div aria-hidden="true" className="absolute -inset-3 rounded-2xl bg-[color:var(--brand-blue)]/15 blur-2xl" />

 {/* Home base badge — label only, no dot (dot lives on the map) */}
 <div className="mb-3">
 <span className="px-3 py-1.5 rounded-full bg-white/5 border border-[color:var(--brand-blue)]/30 text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue-bright)] whitespace-nowrap">
 Home Base · Blue Mound, TX
 </span>
 </div>

 {/* Map frame */}
 <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_0_1px_rgba(33,150,243,0.2),0_32px_64px_rgba(0,0,0,0.6)]" style={{ height: "clamp(260px, 55vw, 480px)" }}>
 {/* Google Maps — centered on DFW midpoint; interaction locked so badge stays put */}
 <iframe
 src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d435000!2d-97.064!3d32.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1"
 width="100%"
 height="100%"
 style={{ border: 0, filter: "invert(92%) hue-rotate(180deg) saturate(0.9) brightness(0.85)", pointerEvents: "none" }}
 loading="lazy"
 referrerPolicy="no-referrer-when-downgrade"
 title="Bronco Plumbing DFW Service Area"
 />

 {/* Edge fades to blend into section bg */}
 <div aria-hidden="true" className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#0a0a0a] to-transparent pointer-events-none z-10" />
 <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-10" />
 <div aria-hidden="true" className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none z-10" />
 <div aria-hidden="true" className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none z-10" />

 {/* Pulsing dot — Blue Mound (32.8536,-97.3351) offset from DFW center (-97.064,32.82)
 Calibrated from live map: ~36% left, ~47% top */}
 <div className="absolute z-20 pointer-events-none flex items-center justify-center w-16 h-16" style={{ left: "36%", top: "47%", transform: "translate(-50%, -50%)" }}>
 <span aria-hidden="true" className="absolute w-16 h-16 rounded-full bg-[color:var(--brand-blue)] opacity-20 animate-ping" />
 <span aria-hidden="true" className="absolute w-10 h-10 rounded-full bg-[color:var(--brand-blue)] opacity-30 animate-ping" style={{ animationDelay: "0.4s" }} />
 <span className="relative w-4 h-4 rounded-full bg-[color:var(--brand-blue-bright)] border-2 border-white shadow-[0_0_12px_rgba(33,150,243,0.8)]" />
 </div>

 {/* Corner accent marks */}
 <span aria-hidden="true" className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
 <span aria-hidden="true" className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
 <span aria-hidden="true" className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
 <span aria-hidden="true" className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
 </div>

 {/* Caption below map */}
 <p className="mt-3 text-center text-xs text-white/30 tracking-wider uppercase">
 Blue Mound, TX · Serving the entire DFW Metroplex
 </p>
 </motion.div>
 </div>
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
 <section className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden">
 <motion.div
 aria-hidden="true"
 className="absolute inset-0 opacity-[0.05]"
 animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
 transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
 style={{
 backgroundSize: "300% 300%",
 backgroundImage:
 "radial-gradient(circle at 30% 50%, rgba(33,150,243,0.6), transparent 55%), radial-gradient(circle at 75% 60%, rgba(21,101,192,0.45), transparent 55%)",
 }}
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
 className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4"
 >
 Free Newsletter
 </motion.p>
 <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl mb-4 sm:mb-5">
 Plumbing tips for
 <br />
 <span className="text-chrome">Texas homeowners.</span>
 </motion.h2>
 <motion.p
 variants={fadeUp}
 className="text-white/70 text-base sm:text-lg leading-relaxed mb-7 sm:mb-8 max-w-xl mx-auto"
 >
 Seasonal advice from Colton. Pre-freeze prep, water-heater
 maintenance, when to DIY and when to call. No spam, no
 upsells, just the stuff that saves you money.
 </motion.p>

 <AnimatePresence mode="wait">
 {status === "success" ? (
 <motion.div
 key="success"
 initial={{ opacity: 0, scale: 0.9 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.9 }}
 className="card-service-dark p-7 sm:p-8 max-w-md mx-auto"
 >
 <CheckCircleIcon className="w-10 h-10 text-[color:var(--brand-blue-bright)] mx-auto mb-3" />
 <h3 className="font-display text-xl sm:text-2xl uppercase mb-2">
 You&apos;re on the list.
 </h3>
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
 <p className="sm:col-span-3 text-sm text-red-400 text-left">{errorMsg}</p>
 )}
 <p className="sm:col-span-3 text-xs text-white/40 mt-1 text-left">
 By subscribing you agree to receive occasional plumbing
 tips from Bronco Plumbing. Unsubscribe anytime.
 </p>
 </motion.form>
 )}
 </AnimatePresence>
 </motion.div>
 </div>
 </section>
 );
}

/* ─────────────── FAQ ─────────────── */
function FAQ() {
 return (
 <section id="faq" className="py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)]">
 <div className="max-w-4xl mx-auto">
 <motion.div
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.3 }}
 variants={staggerContainer}
 className="mb-10 sm:mb-12"
 >
 <motion.p
 variants={fadeUp}
 className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2"
 >
 <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
 Common Questions
 </motion.p>
 <motion.h2
 variants={fadeUp}
 className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-3 sm:mb-4"
 >
 Stuff folks ask
 <br />
 <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
 before they call.
 </span>
 </motion.h2>
 <motion.p variants={fadeUp} className="text-base sm:text-lg text-[color:var(--text-secondary)] leading-relaxed">
 Don&apos;t see your question? Call. Real answers from a real
 plumber, no script.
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
 </section>
 );
}

/* ─────────────── FINANCING ─────────────── */
function Financing() {
 return (
  <section className="relative py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden">
   <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent" />
   <div className="relative max-w-5xl mx-auto">
    <motion.div
     initial="hidden"
     whileInView="show"
     viewport={{ once: true, amount: 0.3 }}
     variants={staggerContainer}
     className="text-center mb-10 sm:mb-14"
    >
     <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2">
      <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
      Financing Available
      <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
     </motion.p>
     <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)] mb-4">
      Big jobs don&apos;t have to wait.
     </motion.h2>
     <motion.p variants={fadeUp} className="text-[color:var(--text-secondary)] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
      We know big jobs like re-pipes, water heaters, and slab leaks can add up fast. That&apos;s why we work with two financing partners so you can get it handled now and pay over time.
     </motion.p>
    </motion.div>

    <motion.div
     initial="hidden"
     whileInView="show"
     viewport={{ once: true, amount: 0.2 }}
     variants={staggerContainer}
     className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto"
    >
     {/* Service Finance Company */}
     <motion.div variants={fadeUp} className="card-service p-7 sm:p-8 flex flex-col items-center gap-4 text-center">
      <div className="flex items-center justify-center h-14">
       <svg viewBox="0 0 260 56" className="h-10 w-auto" aria-label="Service Finance Company" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="260" height="56" rx="6" fill="#003087"/>
        <text x="130" y="22" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700" letterSpacing="2" fill="#ffffff" opacity="0.7">SERVICE FINANCE</text>
        <text x="130" y="40" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700" letterSpacing="1" fill="#ffffff">COMPANY</text>
       </svg>
      </div>
      <p className="text-sm text-[color:var(--text-muted)] leading-relaxed">Low fixed rates and flexible terms. A solid option when you need to spread a bigger job out.</p>
     </motion.div>

     {/* Hearth Financial */}
     <motion.div variants={fadeUp} className="card-service p-7 sm:p-8 flex flex-col items-center gap-4 text-center">
      <div className="flex items-center justify-center h-14">
       <Image src="/logo-hearth.svg" alt="Hearth Financial" width={160} height={52} className="h-10 w-auto object-contain" />
      </div>
      <p className="text-sm text-[color:var(--text-muted)] leading-relaxed">See what rate you qualify for in seconds. No hard credit pull, and plenty of lenders to choose from.</p>
     </motion.div>
    </motion.div>

    <motion.div
     initial={{ opacity: 0, y: 16 }}
     whileInView={{ opacity: 1, y: 0 }}
     viewport={{ once: true, amount: 0.5 }}
     transition={{ delay: 0.3 }}
     className="text-center mt-8 sm:mt-10"
    >
     <a
      href={PHONE_HREF}
      className="btn-cta px-7 py-3.5 rounded text-base inline-flex items-center gap-2"
     >
      <PhoneIcon className="w-4 h-4" />
      Ask About Financing
     </a>
    </motion.div>
   </div>
  </section>
 );
}


/* ─────────────── CONTACT ─────────────── */
function Contact() {
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [phone, setPhone] = useState("");
 const [category, setCategory] = useState("");
 const [otherCategory, setOtherCategory] = useState("");
 const [address, setAddress] = useState("");
 const [timing, setTiming] = useState("");
 const [message, setMessage] = useState("");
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
 body: JSON.stringify({
 name,
 email,
 phone,
 category: finalCategory,
 address,
 timing,
 message,
 }),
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
 setPhone("");
 setCategory("");
 setOtherCategory("");
 setAddress("");
 setTiming("");
 setMessage("");
 } catch {
 setStatus("error");
 setErrorMsg("Network hiccup. Try again?");
 }
 }

 return (
 <section
 id="contact"
 className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden border-t border-[var(--border-subtle)]"
 >
 <div
 aria-hidden="true"
 className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-tr from-[color:var(--brand-blue)]/5 to-transparent"
 />
 <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12">
 <motion.div
 initial="hidden"
 whileInView="show"
 viewport={{ once: true, amount: 0.3 }}
 variants={staggerContainer}
 className="lg:col-span-5"
 >
 <motion.p
 variants={fadeUp}
 className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2"
 >
 <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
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
 <motion.p
 variants={fadeUp}
 className="text-[color:var(--text-secondary)] leading-relaxed mb-7 sm:mb-8 text-base sm:text-lg"
 >
 The more you can share, the faster Colton can give you a real
 estimate. For emergencies, just call. Phone is fastest.
 </motion.p>

 <motion.ul variants={staggerContainer} className="space-y-4">
 <motion.li variants={fadeUp}>
 <a
 href={PHONE_HREF}
 className="flex items-center gap-4 group cursor-pointer"
 >
 <PhoneIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] group-hover:scale-110 transition-transform shrink-0" />
 <div>
 <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">
 Phone
 </div>
 <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)] group-hover:text-[color:var(--brand-blue)] transition-colors">
 {PHONE_DISPLAY}
 </div>
 </div>
 </a>
 </motion.li>
 <motion.li variants={fadeUp} className="flex items-center gap-4">
 <MapIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] shrink-0" />
 <div>
 <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">
 Based In
 </div>
 <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)]">
 Blue Mound, TX
 </div>
 <div className="text-xs sm:text-sm text-[color:var(--text-muted)]">
 Serving the entire DFW Metroplex
 </div>
 </div>
 </motion.li>
 <motion.li variants={fadeUp} className="flex items-center gap-4">
 <ClockIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] shrink-0" />
 <div>
 <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">
 Hours
 </div>
 <div className="font-display text-xl sm:text-2xl text-[color:var(--text-primary)]">
 Available 24/7
 </div>
 <div className="text-xs sm:text-sm text-[color:var(--text-muted)]">
 Any day, any hour
 </div>
 </div>
 </motion.li>
 <motion.li variants={fadeUp}>
 <a href="mailto:Coltrstaley@gmail.com" className="flex items-center gap-4 group cursor-pointer">
 <ChatIcon className="w-5 h-5 sm:w-7 sm:h-7 text-[color:var(--brand-blue)] group-hover:scale-110 transition-transform shrink-0" />
 <div>
 <div className="text-[10px] sm:text-xs uppercase tracking-wider text-[color:var(--text-muted)] font-bold">Email</div>
 <div className="font-display text-lg sm:text-xl text-[color:var(--text-primary)] group-hover:text-[color:var(--brand-blue)] transition-colors">
 Coltrstaley@gmail.com
 </div>
 </div>
 </a>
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
 className="card-service p-8 sm:p-10 text-center"
 >
 <CheckCircleIcon className="w-12 h-12 text-[color:var(--brand-blue)] mx-auto mb-4" />
 <h3 className="font-display text-2xl sm:text-3xl uppercase mb-2 text-[color:var(--text-primary)]">
 Message sent.
 </h3>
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
 id="contact-name"
 type="text"
 required
 minLength={2}
 maxLength={100}
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="input-base"
 disabled={status === "loading"}
 autoComplete="name"
 />
 </div>
 <div>
 <label htmlFor="contact-phone" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
 Phone <span className="text-[color:var(--text-muted)] font-normal">(optional)</span>
 </label>
 <input
 id="contact-phone"
 type="tel"
 maxLength={32}
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 placeholder="(817) 555-0123"
 className="input-base"
 disabled={status === "loading"}
 autoComplete="tel"
 inputMode="tel"
 />
 </div>
 </div>
 <div>
 <label htmlFor="contact-email" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
 Email <span className="text-[color:var(--brand-blue)]">*</span>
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
 autoComplete="email"
 inputMode="email"
 />
 </div>
 <div>
 <label htmlFor="contact-category" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
 What kind of job? <span className="text-[color:var(--brand-blue)]">*</span>
 </label>
 <select
 id="contact-category"
 required
 value={category}
 onChange={(e) => setCategory(e.target.value)}
 className="input-base"
 disabled={status === "loading"}
 >
 <option value="" disabled>Pick one…</option>
 {SERVICE_CATEGORIES.map((c) => (
 <option key={c} value={c}>{c}</option>
 ))}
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
 id="contact-other"
 type="text"
 required
 maxLength={140}
 value={otherCategory}
 onChange={(e) => setOtherCategory(e.target.value)}
 placeholder="Describe the type of work"
 className="input-base"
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
 id="contact-address"
 type="text"
 maxLength={200}
 value={address}
 onChange={(e) => setAddress(e.target.value)}
 placeholder="123 Main St, Fort Worth"
 className="input-base"
 disabled={status === "loading"}
 autoComplete="street-address"
 />
 </div>
 <div>
 <label htmlFor="contact-timing" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
 When do you need it?
 </label>
 <select
 id="contact-timing"
 value={timing}
 onChange={(e) => setTiming(e.target.value)}
 className="input-base"
 disabled={status === "loading"}
 >
 <option value="">No preference</option>
 {TIMING_OPTIONS.map((t) => (
 <option key={t} value={t}>{t}</option>
 ))}
 </select>
 </div>
 </div>
 <div>
 <label htmlFor="contact-message" className="block text-sm font-bold mb-1.5 text-[color:var(--text-primary)]">
 Describe the job <span className="text-[color:var(--brand-blue)]">*</span>
 </label>
 <textarea
 id="contact-message"
 required
 minLength={5}
 maxLength={1000}
 rows={4}
 value={message}
 onChange={(e) => setMessage(e.target.value)}
 placeholder="What's going on, when did it start, anything we should know before showing up. The more detail, the better the estimate."
 className="input-base resize-none"
 disabled={status === "loading"}
 />
 </div>
 <motion.button
 type="submit"
 disabled={status === "loading"}
 whileHover={{ scale: 1.02 }}
 whileTap={{ scale: 0.98 }}
 className="btn-cta w-full sm:w-auto px-7 sm:px-8 py-4 text-base inline-flex items-center justify-center gap-3 disabled:opacity-60 disabled:cursor-not-allowed"
 >
 {status === "loading" ? "Sending…" : "Send to Colton"}
 {status !== "loading" && <ArrowRightIcon className="w-4 h-4" />}
 </motion.button>
 {status === "error" && (
 <p className="text-sm text-red-600">{errorMsg}</p>
 )}
 <p className="text-xs text-[color:var(--text-muted)]">
 For emergencies, just call. Phone gets you a faster response.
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
 <footer className="bg-[color:var(--brand-black)] text-white border-t border-white/5 relative overflow-hidden pb-20 md:pb-0">
 <div className="divider-pipe absolute top-0 left-0 right-0" />
 <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 relative">
 <div className="grid md:grid-cols-12 gap-4 sm:gap-7 items-start">
 <div className="md:col-span-5">
 <div className="flex items-center gap-3 mb-4">
 <Image
 src="/logo.webp"
 alt="Bronco Plumbing"
 width={48}
 height={48}
 className="h-12 w-12 object-contain"
 />
 <span className="font-display text-xl tracking-wide">
 <span className="text-chrome">BRONCO </span>
 <span className="text-[color:var(--brand-blue-bright)]">PLUMBING</span>
 </span>
 </div>
 <p className="text-sm text-white/60 leading-relaxed max-w-xs">
 Owner-operated plumbing for the DFW Metroplex. Honest
 pricing, real fixes, Texas-tough work.
 </p>
 </div>

 <div className="md:col-span-3">
 <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">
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
 <li className="text-white/60">Available 24/7</li>
 <li>
 <a
 href="mailto:Coltrstaley@gmail.com"
 className="hover:text-[color:var(--brand-blue-bright)] transition-colors cursor-pointer"
 >
 Coltrstaley@gmail.com
 </a>
 </li>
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
 <div className="text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-white/50 mb-3">
 Services
 </div>
 <ul className="space-y-2 text-sm text-white/70">
 <li>Residential plumbing repair</li>
 <li>Water heaters · tank & tankless</li>
 <li>Drain cleaning · sewer line</li>
 <li>Slab leak detection</li>
 <li>Gas lines · water softeners</li>
 <li>Re-pipes · new construction</li>
 </ul>
 </div>
 </div>

 <div className="border-t border-white/5 mt-8 sm:mt-10 pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 text-xs text-white/40">
 <p>© {new Date().getFullYear()} Bronco Plumbing · Owned & operated by Colton Staley</p>
 <div className="flex items-center gap-4">
 <p>Licensed & insured in Texas</p>
 <a href="/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</a>
 </div>
 </div>
 </div>
 </footer>
 );
}

/* ─────────────── STICKY MOBILE CALL BAR ─────────────── */
function StickyMobileCallBar() {
 return (
 <div className="md:hidden sticky-mobile-call">
 <div className="relative flex items-stretch">
 <a
 href={PHONE_HREF}
 className="flex-1 flex items-center justify-center gap-2 py-3.5 px-3 text-white font-display uppercase tracking-wider text-[13px] cursor-pointer active:opacity-80 transition-opacity"
 aria-label={`Call Bronco Plumbing at ${PHONE_DISPLAY}`}
 >
 <PhoneIcon className="w-4 h-4 shrink-0" />
 <span className="truncate">Call {PHONE_DISPLAY}</span>
 </a>
 <span className="w-px bg-white/20 my-2.5" aria-hidden="true" />
 <a
 href="#contact"
 className="px-5 py-3.5 text-white font-display uppercase tracking-wider text-[13px] flex items-center gap-2 active:opacity-80 transition-opacity"
 >
 <ChatIcon className="w-4 h-4 shrink-0" />
 Quote
 </a>
 </div>
 </div>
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

function ChatIcon({ className = "" }: { className?: string }) {
 return (
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
 <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
 </svg>
 );
}

function StarIcon({ className = "" }: { className?: string }) {
 return (
 <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
 <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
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

function GoogleColorIcon({ className = "" }: { className?: string }) {
 return (
 <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
 <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
 <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
 <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
 <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
 </svg>
 );
}
