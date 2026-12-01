"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion, useInView } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { TESTIMONIALS } from "@/lib/data";
import { ReviewCard, type Review } from "@/components/shared/ReviewCard";

export function Testimonials() {
  const [liveReviews, setLiveReviews] = useState<Review[]>([]);
  const [overallRating, setOverallRating] = useState<number | null>(null);
  const [totalReviews, setTotalReviews] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.2 });

  useEffect(() => {
    let cancelled = false;
    async function fetchReviews() {
      try {
        const res = await fetch("/api/reviews");
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled) return;
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setLiveReviews(data.reviews);
        }
        if (typeof data.overallRating === "number") setOverallRating(data.overallRating);
        if (typeof data.totalReviews === "number") setTotalReviews(data.totalReviews);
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
  // How far one press moves: a full page of four on desktop, one card on
  // phones and tablets where only one is visible. Must match the lg breakpoint
  // the two carousels switch on.
  const [step, setStep] = useState(CARDS_DESKTOP);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setStep(mq.matches ? CARDS_DESKTOP : 1);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const total = allReviews.length;

  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent((idx + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total === 0 || prefersReducedMotion || !inView) return;
    const t = setInterval(() => goTo(current + step, 1), 5000);
    return () => clearInterval(t);
  }, [current, paused, total, goTo, prefersReducedMotion, inView, step]);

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
    <section id="testimonials" ref={sectionRef} className="section-open">
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="max-w-3xl mx-auto text-center mb-10 sm:mb-14"
        >
          <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-bright)] mb-3 sm:mb-4 inline-flex items-center gap-2">
            Customer Reviews
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl text-white mb-4 sm:mb-5">
            2,500+ DFW homes served.
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Here is what they say.
            </span>
          </motion.h2>
          {overallRating !== null && totalReviews !== null && totalReviews > 0 && (
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 mt-3 pl-4 pr-5 py-2.5 rounded-full bg-white shadow-[0_10px_40px_-10px_rgba(30,136,229,0.6)] ring-1 ring-white/20"
              aria-label={`${overallRating.toFixed(1)} out of 5 stars from ${totalReviews} Google reviews`}
            >
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className={`w-5 h-5 ${i < Math.round(overallRating) ? "text-[color:var(--star-gold)]" : "text-[color:var(--border-subtle)]"}`} fill="currentColor">
                    <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
                  </svg>
                ))}
              </span>
              <span aria-hidden="true" className="font-display text-xl leading-none text-[color:var(--text-primary)]">
                {overallRating.toFixed(1)}
              </span>
              <span aria-hidden="true" className="w-px h-5 bg-[color:var(--border-subtle)]" />
              <span aria-hidden="true" className="text-sm font-bold text-[color:var(--text-primary)]">
                {totalReviews} Google reviews
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Desktop (lg and up): 4-up sliding carousel. Tablets use the 1-up view,
            since four cards at iPad width leave three words per line. */}
        <div
          className="carousel-container hidden lg:block overflow-hidden h-[430px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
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
          className="carousel-container lg:hidden overflow-hidden h-[400px]"
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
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
            onClick={() => goTo(current - step, -1)}
            aria-label="Previous reviews"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:border-[color:var(--brand-blue-bright)] hover:text-[color:var(--brand-blue-bright)] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <div className="flex gap-2">
            {Array.from({ length: Math.ceil(total / step) }).map((_, i) => {
              const pageStart = i * step;
              const active = current >= pageStart && current < pageStart + step;
              return (
                <button
                  key={i}
                  onClick={() => goTo(pageStart, pageStart > current ? 1 : -1)}
                  aria-label={step === 1 ? `Go to review ${pageStart + 1}` : `Go to reviews ${pageStart + 1} to ${Math.min(pageStart + step, total)}`}
                  className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] cursor-pointer"
                >
                  <span className={`rounded-full block transition-all ${active ? "w-5 h-2 bg-[color:var(--brand-blue-bright)]" : "w-2 h-2 bg-white/20"}`} />
                </button>
              );
            })}
          </div>
          <button
            onClick={() => goTo(current + step, 1)}
            aria-label="Next reviews"
            className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:border-[color:var(--brand-blue-bright)] hover:text-[color:var(--brand-blue-bright)] transition-colors cursor-pointer"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
