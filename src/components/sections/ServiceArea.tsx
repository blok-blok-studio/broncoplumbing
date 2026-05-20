"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { SERVICE_AREA } from "@/lib/data";
import { PHONE_DISPLAY, PHONE_HREF } from "@/config/site";
import { PhoneIcon } from "@/components/icons";

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d435000!2d-97.064!3d32.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sus!4v1";

export function ServiceArea() {
  const prefersReducedMotion = useReducedMotion();
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapSrc, setMapSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    const el = mapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapSrc(MAP_SRC);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const stats = [
    { value: `${SERVICE_AREA.length}+`, label: "Cities Served" },
    { value: "DFW", label: "Metroplex-Wide" },
    { value: "24/7", label: "Emergency Line" },
  ];

  return (
    <section className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[color:var(--brand-black)] text-white overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div aria-hidden="true" className="desktop-only-blob absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[color:var(--brand-blue-deep)] opacity-20 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="desktop-only-blob absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[color:var(--brand-blue)] opacity-10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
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

            <motion.div variants={fadeUp} className="grid grid-cols-3 gap-3 mb-8 sm:mb-10">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <div className="font-display text-2xl sm:text-3xl text-[color:var(--brand-blue-bright)] mb-1">{s.value}</div>
                  <div className="text-[10px] sm:text-xs uppercase tracking-wider text-white/50 font-bold">{s.label}</div>
                </div>
              ))}
            </motion.div>

            <motion.ul variants={staggerContainer} className="flex flex-wrap gap-2 mb-8">
              {SERVICE_AREA.map((city) => (
                <motion.li
                  key={city}
                  variants={{
                    hidden: { opacity: 0, scale: 0.85 },
                    show: { opacity: 1, scale: 1, transition: { duration: 0.35 } },
                  }}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.08, backgroundColor: "var(--brand-blue)", borderColor: "var(--brand-blue)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm text-white/80 cursor-default"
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

          <div className="lg:col-span-7 relative">
            <div aria-hidden="true" className="absolute -inset-3 rounded-2xl bg-[color:var(--brand-blue)]/15 blur-2xl" />
            <div className="mb-3">
              <span className="px-3 py-1.5 rounded-full bg-white/5 border border-[color:var(--brand-blue)]/30 text-[11px] font-bold uppercase tracking-[0.2em] text-[color:var(--brand-blue-bright)] whitespace-nowrap">
                Home Base · Blue Mound, TX
              </span>
            </div>

            <div ref={mapRef} className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_0_1px_rgba(33,150,243,0.2),0_32px_64px_rgba(0,0,0,0.6)]" style={{ height: "clamp(260px, 55vw, 480px)" }}>
              {mapSrc && (
                <iframe
                  src={mapSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(92%) hue-rotate(180deg) saturate(0.9) brightness(0.85)", pointerEvents: "none" }}
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Map of Bronco Plumbing DFW service area"
                  aria-hidden="true"
                  tabIndex={-1}
                />
              )}
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[color:var(--brand-black)] to-transparent pointer-events-none z-10" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[color:var(--brand-black)] to-transparent pointer-events-none z-10" />
              <div aria-hidden="true" className="absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[color:var(--brand-black)] to-transparent pointer-events-none z-10" />
              <div aria-hidden="true" className="absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[color:var(--brand-black)] to-transparent pointer-events-none z-10" />
              <div className="absolute z-20 pointer-events-none flex items-center justify-center w-16 h-16" style={{ left: "36%", top: "47%", transform: "translate(-50%, -50%)" }}>
                <span aria-hidden="true" className="absolute w-16 h-16 rounded-full bg-[color:var(--brand-blue)] opacity-20 animate-ping" />
                <span aria-hidden="true" className="absolute w-10 h-10 rounded-full bg-[color:var(--brand-blue)] opacity-30 animate-ping" style={{ animationDelay: "0.4s" }} />
                <span className="relative w-4 h-4 rounded-full bg-[color:var(--brand-blue-bright)] border-2 border-white shadow-[0_0_12px_rgba(33,150,243,0.8)]" />
              </div>
              <span aria-hidden="true" className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
              <span aria-hidden="true" className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
              <span aria-hidden="true" className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
              <span aria-hidden="true" className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[color:var(--brand-blue-bright)]/60 z-20" />
            </div>
            <p className="mt-3 text-center text-xs text-white/30 tracking-wider uppercase">
              Blue Mound, TX · Serving the entire DFW Metroplex
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
