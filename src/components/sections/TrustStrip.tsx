"use client";

import { CheckIcon } from "@/components/icons";

const ITEMS = [
  { label: "Vetted Technicians", sub: "Licensed & background-checked" },
  { label: "Licensed in TX", sub: "Insured & bonded" },
  { label: "DFW Headquartered", sub: "Blue Mound, Texas" },
  { label: "Same-Day Service", sub: "Most DFW calls" },
];

export function TrustStrip() {
  return (
    <div className="bg-[color:var(--brand-black)] py-5 sm:py-6 relative">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle at 30% 50%, rgba(33,150,243,0.4), transparent 60%)" }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {ITEMS.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <CheckIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[color:var(--brand-blue-bright)] shrink-0" />
            <div className="min-w-0">
              <div className="font-display text-sm sm:text-base text-white uppercase leading-tight tracking-wide truncate">
                {item.label}
              </div>
              <div className="text-[11px] sm:text-xs text-white/55 leading-tight mt-0.5">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
