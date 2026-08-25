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
  const total = allReviews.length;

  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir);
    setCurrent((idx + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total === 0 || prefersReducedMotion || !inView) return;
    const t = setInterval(() => goTo(current + CARDS_DESKTOP, 1), 5000);
    return () => clearInterval(t);
  }, [current, paused, total, goTo, prefersReducedMotion, inView]);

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
      ref={sectionRef}
      className="relative py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent" />
      <div aria-hidden="true" className="absolute -top-20 left-1/3 w-[300px] h-[300px] rounded-full bg-[color:var(--brand-blue)]/5 blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 sm:mb-4 inline-flex items-center gap-2">
            <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
            What Folks Are Saying
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)] mb-4 sm:mb-5">
            Real DFW homeowners.
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Real receipts.
            </span>
          </motion.h2>
          {overallRating !== null && totalReviews !== null && totalReviews > 0 && (
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 mt-2 px-4 py-2 rounded-full bg-[color:var(--brand-blue)]/8 border border-[color:var(--brand-blue)]/20"
              aria-label={`${overallRating.toFixed(1)} out of 5 stars from ${totalReviews} Google reviews`}
            >
              <span className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className={`w-4 h-4 ${i < Math.round(overallRating) ? "text-[color:var(--brand-blue)]" : "text-[color:var(--border-subtle)]"}`} fill="currentColor">
                    <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" />
                  </svg>
                ))}
              </span>
              <span className="text-sm font-bold text-[color:var(--text-primary)]">
                {overallRating.toFixed(1)} <span className="text-[color:var(--text-muted)] font-normal">· {totalReviews} Google reviews</span>
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Desktop: 4-up sliding carousel */}
        <div
          className="carousel-container hidden md:block overflow-hidden h-[430px]"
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
          className="carousel-container md:hidden overflow-hidden h-[400px]"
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
                  aria-label={`Go to reviews ${pageStart + 1} to ${Math.min(pageStart + CARDS_DESKTOP, total)}`}
                  className="inline-flex items-center justify-center min-w-[24px] min-h-[24px] cursor-pointer"
                >
                  <span className={`rounded-full block transition-all ${active ? "w-5 h-2 bg-[color:var(--brand-blue)]" : "w-2 h-2 bg-[var(--border-subtle)]"}`} />
                </button>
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
