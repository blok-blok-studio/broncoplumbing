"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden bg-radial-blue text-white">
      <div className="relative text-center max-w-lg">
        <p className="text-[color:var(--brand-blue-bright)] text-xs font-bold uppercase tracking-[0.3em] mb-4">
          Something went wrong
        </p>
        <h1 className="font-display text-6xl md:text-7xl uppercase leading-[0.95]">
          Unexpected
          <br />
          <span className="text-chrome">Error.</span>
        </h1>
        <p className="text-white/70 mt-6 leading-relaxed">
          Something went wrong on our end. Please refresh the page. If the problem
          continues, call our team.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={reset}
            className="btn-cta px-8 py-4 rounded font-display tracking-widest"
          >
            Try again
          </button>
          <a
            href="tel:+16825405053"
            className="btn-ghost px-8 py-4 rounded inline-flex items-center justify-center gap-2"
          >
            Call (682) 540-5053
          </a>
        </div>
      </div>
    </div>
  );
}
