"use client";

import { CheckIcon } from "@/components/icons";

const ITEMS = [
  { label: "Vetted Technicians", sub: "Licensed & background-checked" },
  { label: "Licensed in TX", sub: "Insured & bonded" },
  { label: "DFW Headquartered", sub: "Blue Mound, Texas" },
  { label: "Same-Day Service", sub: "Most DFW calls" },
];

/**
 * Credentials row under the hero. A rounded glass card on the page canvas
 * rather than a full-width bar, so there is no hard-edged band between the
 * hero's blue glow and the reviews section.
 */
export function TrustStrip() {
  return (
    <div className="relative px-4 sm:px-6">
      <div className="relative max-w-7xl mx-auto rounded-2xl sm:rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_20px_60px_-30px_rgba(30,136,229,0.45)] px-5 sm:px-8 py-5 sm:py-6 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-4 xs:gap-y-5 sm:gap-6">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-3 min-w-0">
            <span className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[color:var(--brand-blue)]/15 border border-[color:var(--brand-blue)]/30 shrink-0">
              <CheckIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[color:var(--brand-blue-bright)]" />
            </span>
            <div className="min-w-0">
              <div className="font-display text-sm sm:text-base text-white uppercase leading-tight tracking-wide">
                {item.label}
              </div>
              <div className="text-[11px] sm:text-xs text-white/60 leading-tight mt-0.5">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
