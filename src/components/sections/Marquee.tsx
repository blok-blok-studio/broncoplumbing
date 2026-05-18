"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MARQUEE_TAGS } from "@/lib/data";

export function Marquee() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="bg-[color:var(--brand-blue)] text-white overflow-hidden py-3 sm:py-4 relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(135deg, transparent 25%, rgba(255,255,255,0.2) 25%, rgba(255,255,255,0.2) 50%, transparent 50%, transparent 75%, rgba(255,255,255,0.2) 75%)",
          backgroundSize: "20px 20px",
        }}
      />
      <motion.div
        className="flex gap-12 whitespace-nowrap relative gpu-layer"
        animate={prefersReducedMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={prefersReducedMotion ? undefined : { duration: 35, repeat: Infinity, ease: "linear" }}
      >
        {[...MARQUEE_TAGS, ...MARQUEE_TAGS].map((tag, i) => (
          <span key={i} className="font-display text-base sm:text-xl tracking-[0.2em] uppercase flex items-center gap-12">
            {tag}
            <span className="w-2 h-2 rounded-full bg-white/60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
