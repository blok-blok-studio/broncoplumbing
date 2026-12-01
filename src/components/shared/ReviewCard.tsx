import { StarIcon } from "@/components/icons";

export type Review = {
  quote: string;
  name: string;
  city: string;
  service: string;
  rating: number;
};

export function ReviewCard({ t }: { t: Review }) {
  return (
    <article className="card-service p-6 sm:p-7 relative overflow-hidden flex flex-col h-full">
      <div aria-hidden="true" className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[radial-gradient(circle,rgba(30,136,229,0.12)_0%,transparent_70%)]" />
      <div className="relative flex flex-col flex-1">
        <div role="img" className="flex items-center gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, idx) => (
            <StarIcon key={idx} className={`w-4 h-4 ${idx < t.rating ? "text-[color:var(--brand-blue-bright)]" : "text-[color:var(--border-subtle)]"}`} />
          ))}
        </div>
        <span aria-hidden="true" className="font-display text-5xl text-[color:var(--brand-blue)]/20 leading-none block -mb-3">&ldquo;</span>
        <div className="relative mb-5 flex-1 min-h-0">
          <p className="text-[color:var(--text-primary)] leading-relaxed text-base sm:text-[17px] italic line-clamp-5">{t.quote}</p>
        </div>
        <div className="pt-4 border-t border-[var(--border-subtle)] mt-auto">
          <div className="font-display text-base text-[color:var(--text-primary)] uppercase tracking-wide leading-tight">{t.name}</div>
          <div className="text-xs text-[color:var(--text-muted)] mt-0.5">{[t.city, t.service].filter(Boolean).join(" · ")}</div>
        </div>
      </div>
    </article>
  );
}
