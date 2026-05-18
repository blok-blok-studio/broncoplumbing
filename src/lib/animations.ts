import type { Variants } from "framer-motion";

/**
 * Hidden state uses opacity 0.35 (not 0) and y: 32 so that if JS hydration
 * is delayed on mobile, content still renders visibly — just slightly
 * faded and shifted. When the IntersectionObserver fires, the animation
 * snaps to the show state. No "flash of invisible content."
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0.35, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
