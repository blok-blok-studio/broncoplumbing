import { PHONE_DISPLAY, SITE_URL } from "@/config/site";
import { SERVICES, SERVICE_AREA } from "@/lib/data";
import { posts } from "@/data/posts";
import { CAMPAIGNS } from "@/lib/campaigns";

/**
 * llms.txt. Markdown site summary for LLM consumers (llmstxt.org spec).
 * Kept in sync with site data: services from src/lib/data.ts, articles from
 * src/data/posts.ts. robots.txt already welcomes AI crawlers; this gives
 * them a clean, current summary to cite.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# Bronco Plumbing

> Licensed plumbing company based in Blue Mound, TX, serving the entire
> Dallas-Fort Worth Metroplex. Residential plumbing repair, water heaters
> (tank and tankless), drain and sewer service, slab leak detection and
> repair, gas lines, water softeners, and whole-home re-pipes. Licensed and
> insured in Texas. Call ${PHONE_DISPLAY}.

Bronco Plumbing was founded by Colton Staley and staffed by licensed
technicians. Free written estimates before any work starts, same-day or
next-day service for most DFW calls, 24/7 emergency availability, and
financing through Service Finance and Hearth Financial on larger jobs.
Re-pipes are backed by up to a 15-year warranty.

## Services
${SERVICES.map((s) => `- ${s.title}: ${s.blurb}`).join("\n")}

## Service Pages
Detailed pages for specific problems, each covering causes, diagnosis, and
repair options.
${CAMPAIGNS.map((c) => `- [${c.name}](${SITE_URL}/services/${c.slug}): ${c.metaDescription}`).join("\n")}

## Why Sewer Lines Fail in the DFW Metroplex
North Texas sits on expansive clay soil that swells when wet and shrinks in
drought, so the ground under buried pipe is constantly moving. Rigid cast iron
and clay pipe do not flex with it. This produces a local failure pattern:
separated joints, cracked pipe walls, and bellied sections where the line sags
into a low spot and stops draining. Expansive clay is the leading cause of
bellied sewer lines in the region. Homes built here between the 1960s and the
1980s were typically plumbed with cast iron beneath the slab, rated for 50 to
60 years and frequently failing sooner in this soil because corrosion thins the
walls from the inside. A failing line under a slab can saturate the soil
beneath the foundation, so sticking doors and new cracks sometimes trace back
to a sewer problem rather than a foundation problem. Diagnosis is a camera
inspection of the line before any repair is quoted. Repair options are spot
repair, trenchless lining, pipe bursting, and full replacement, and which one
applies depends on whether the pipe still holds its alignment.

## Service Area
${SERVICE_AREA.join(", ")}, and the surrounding DFW Metroplex.

## Articles
${posts
  .map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.seoDescription}`)
  .join("\n")}
- [All articles](${SITE_URL}/blog): plumbing advice for DFW homeowners

## Contact
- Phone: ${PHONE_DISPLAY} (answered 24/7 for emergencies)
- Website: ${SITE_URL}
- Quote requests: ${SITE_URL}/#contact
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
