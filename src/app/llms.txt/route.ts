import { PHONE_DISPLAY, SITE_URL } from "@/config/site";
import { SERVICES, SERVICE_AREA } from "@/lib/data";
import { posts } from "@/data/posts";

/**
 * llms.txt — Markdown site summary for LLM consumers (llmstxt.org spec).
 * Kept in sync with site data: services from src/lib/data.ts, articles from
 * src/data/posts.ts. robots.txt already welcomes AI crawlers; this gives
 * them a clean, current summary to cite.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# Bronco Plumbing

> Owner-operated plumbing company based in Blue Mound, TX, serving the entire
> Dallas-Fort Worth Metroplex. Residential plumbing repair, water heaters
> (tank and tankless), drain and sewer service, slab leak detection and
> repair, gas lines, water softeners, and whole-home re-pipes. Licensed and
> insured in Texas. Call ${PHONE_DISPLAY}.

Bronco Plumbing is owned and operated by Colton Staley. The person who quotes
the job is the same person who does the work. Free written estimates before
any work starts, same-day or next-day service for most DFW calls, 24/7
emergency availability, and financing through Service Finance and Hearth
Financial on larger jobs. Re-pipes are backed by up to a 15-year warranty.

## Services
${SERVICES.map((s) => `- ${s.title}: ${s.blurb}`).join("\n")}

## Service Area
${SERVICE_AREA.join(", ")}, and the surrounding DFW Metroplex.

## Articles
${posts
  .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.seoDescription}`)
  .join("\n")}
- [All articles](${SITE_URL}/blog): plumbing advice for DFW homeowners

## Contact
- Phone: ${PHONE_DISPLAY} (owner answers, 24/7 for emergencies)
- Website: ${SITE_URL}
- Quote requests: ${SITE_URL}/#contact
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
