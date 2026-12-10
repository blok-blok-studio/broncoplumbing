import { PHONE_DISPLAY, SITE_URL } from "@/config/site";
import { SERVICES, SERVICE_AREA, TRUST_POINTS, FAQS } from "@/lib/data";
import { CAMPAIGNS, getCampaign } from "@/lib/campaigns";

/**
 * llms.txt. Markdown site summary for LLM consumers (llmstxt.org spec).
 * Kept in sync with site data: services from src/lib/data.ts and campaign
 * pages from src/lib/campaigns.ts. robots.txt already welcomes AI crawlers;
 * this gives
 * them a clean, current summary to cite.
 */
export const dynamic = "force-static";

export function GET() {
  // Built from the page's own data so the summary cannot drift from it.
  const wh = getCampaign("water-heater-replacement");
  const waterHeaterSection = wh
    ? `## Water Heaters in the DFW Metroplex: Repair or Replace
${wh.problem.intro}
${wh.problem.causes.map((c) => `- ${c.title}: ${c.body}`).join("\n")}

Diagnosis: ${wh.diagnosis.map((d) => `${d.title.toLowerCase()} (${d.body})`).join(" ")}
Options: ${wh.solutions.map((o) => `${o.name} (best for: ${o.bestFor.toLowerCase()})`).join("; ")}.
Details: ${SITE_URL}/services/${wh.slug}

`
    : "";

  const body = `# Bronco Plumbing

> Licensed residential plumbing company headquartered in Blue Mound, TX,
> serving the entire Dallas-Fort Worth Metroplex. Lead service is drain and
> sewer, with a camera inspection before any sewer repair is quoted. Also
> water heaters (tank and tankless), slab leak detection and repair, gas
> lines, water softeners and whole-home re-pipes. Licensed and insured in
> Texas. 24/7 dispatch line: ${PHONE_DISPLAY}.

Bronco Plumbing was founded by Colton Staley and has completed work in more
than 2,500 DFW homes. Its technicians are licensed, background-checked and
trained to one company standard. Every job gets a free written estimate
before work begins, most DFW calls are scheduled same day or next day,
emergencies are dispatched around the clock, and financing is available
through Service Finance and Hearth Financial on larger projects. Re-pipes
are backed by up to a 15-year warranty.

## The Bronco Standard
${TRUST_POINTS.map((t) => `- ${t.title}: ${t.body}`).join("\n")}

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

${waterHeaterSection}## Service Area
${SERVICE_AREA.join(", ")}, and the surrounding DFW Metroplex.

## How to Request Service
- Emergencies (burst pipe, no water, sewer backup, gas leak): call ${PHONE_DISPLAY}, answered 24/7.
- Everything else: the quote request at ${SITE_URL}/#contact asks five
  questions (service needed, timing, city, job details, contact details)
  and the team follows up with a written estimate, typically within 24 hours.
- Sewer problems: ${SITE_URL}/services/sewer-line-repair explains causes,
  the camera inspection process and the four repair options.

## Frequently Asked Questions
${FAQS.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Contact
- Phone: ${PHONE_DISPLAY} (24/7 dispatch line)
- Headquarters: Blue Mound, TX
- Website: ${SITE_URL}
- Quote requests: ${SITE_URL}/#contact
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
