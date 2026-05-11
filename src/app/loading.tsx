export default function Loading() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-[color:var(--brand-black)]"
      aria-label="Loading"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative w-14 h-14">
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          <div className="absolute inset-0 rounded-full border-2 border-t-[color:var(--brand-blue-bright)] border-r-transparent border-b-transparent border-l-transparent animate-spin" />
        </div>
        <span className="font-display text-sm uppercase tracking-[0.25em] text-white/40">
          Bronco Plumbing
        </span>
      </div>
    </div>
  );
}
