"use client";

import { useRef, useState, useEffect } from "react";
import { animate, useInView, useMotionValue, useReducedMotion } from "framer-motion";

export function CountUp({
  to,
  className = "",
  format = (n: number) => String(n),
  duration = 1.2,
  "aria-hidden": ariaHidden,
}: {
  to: number;
  className?: string;
  format?: (n: number) => string;
  duration?: number;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(prefersReducedMotion ? to : 0);
  const count = useMotionValue(prefersReducedMotion ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setVal(to);
      return;
    }
    const controls = animate(count, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, count, prefersReducedMotion]);

  return (
    <span ref={ref} className={className} aria-hidden={ariaHidden}>
      {format(val)}
    </span>
  );
}
