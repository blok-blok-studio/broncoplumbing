/**
 * Blog posts — drives /blog, the sitemap, llms.txt, and BlogPosting
 * structured data. Answer-first, visibly dated content aimed at DFW
 * homeowners searching for plumbing help.
 *
 * Paragraphs support inline markdown links: [text](https://url). They are
 * rendered as real anchors by the /blog/[slug] page. Every factual claim
 * (costs, stats) links to the source it came from.
 */
export type Post = {
  slug: string;
  title: string;
  /** Under 60 characters. */
  seoTitle: string;
  /** Under 160 characters. */
  seoDescription: string;
  /** ISO date — rendered visibly and in schema */
  datePublished: string;
  dateModified?: string;
  excerpt: string;
  /** Direct, self-contained 40-60 word answer rendered first. */
  answerFirst: string;
  sections: { heading: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "water-heater-replacement-cost-dfw",
    title: "How Much Does Water Heater Replacement Cost in DFW in 2026?",
    seoTitle: "Water Heater Replacement Cost in DFW (2026 Guide)",
    seoDescription:
      "What DFW homeowners actually pay to replace a water heater in 2026: tank vs. tankless, labor, permits, and the line items that catch people off guard.",
    datePublished: "2026-08-17",
    excerpt:
      "Tank or tankless, the sticker price is only part of the story. Here is what replacement really costs in 2026, what drives the number up, and how to know when a repair still makes sense.",
    answerFirst:
      "In 2026, a straightforward tank water heater replacement typically runs $881 to $1,826 installed, with a national average around $1,346. Tankless installs run higher, roughly $1,400 to $3,900, because of venting and gas line work. Permits, expansion tanks, and code upgrades can add several hundred dollars on top of the unit itself.",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "Per [HomeAdvisor's 2026 cost data](https://www.homeadvisor.com/cost/plumbing/install-a-water-heater), the national average for a water heater replacement is $1,346, and most homeowners pay between $881 and $1,826. That range covers the most common job we see in DFW: swapping a worn-out 40 or 50 gallon tank for a new one in the same spot.",
          "Those are national figures, not DFW quotes. Your number depends on the unit you pick, where the heater lives (garage, closet, or attic), and what your city's code requires at replacement time. The only way to get a real price for your house is an estimate on the actual job, which is why we put every Bronco estimate in writing before any work starts.",
        ],
      },
      {
        heading: "Tank vs. tankless: the real price gap",
        paragraphs: [
          "By type, [HomeAdvisor](https://www.homeadvisor.com/cost/plumbing/install-a-water-heater) puts a tank-style installation at $600 to $2,500 all-in, while tankless runs $1,400 to $3,900. The gap is mostly labor. A like-for-like tank swap is $150 to $450 in labor, but a tankless install runs $600 to $1,900 because it usually means new venting, a larger gas line, and different wall mounting.",
          "Tankless earns some of that money back over time. [ENERGY STAR](https://www.energystar.gov/products/whole_home_tankless_gas_water_heaters/benefits-savings) estimates a certified gas tankless unit saves a family of four about $95 per year over a gas storage tank, around $1,800 over the unit's life, and notes tankless heaters have a life expectancy of 20 years, much longer than any conventional tank-type heater.",
          "Which one is right for you depends on your family's hot water habits, your gas or electric setup, and your budget. We install both, and we will lay out both options with real numbers and let you decide. No pushing you toward the bigger ticket.",
        ],
      },
      {
        heading: "The line items nobody budgets for",
        paragraphs: [
          "The unit price is not the whole invoice. [HomeAdvisor's breakdown](https://www.homeadvisor.com/cost/plumbing/install-a-water-heater) lists permits at $25 to $300, an expansion tank at $90 to $350, and power venting at $600 to $1,100 where it is needed. If your old heater went in a decade or more ago, code has moved since then, and the inspector will expect the new install to meet today's rules.",
          "Common code items on DFW replacements include a thermal expansion tank, a proper drain pan and drain line (especially for attic and closet installs), seismic-rated strapping where required, and updated venting. None of these are upsells. They are the difference between an install that passes inspection and one that bites you later. When your city requires a permit, we pull it.",
        ],
      },
      {
        heading: "Repair or replace? A quick gut check",
        paragraphs: [
          "A typical tank-style repair runs $100 to $500 per [HomeAdvisor](https://www.homeadvisor.com/cost/plumbing/install-a-water-heater), so a failed thermostat, element, or gas valve on a younger unit is usually worth fixing. We do repair and flush service for exactly that reason.",
          "Replacement is the smarter call when the tank itself is leaking (a leaking tank cannot be repaired), when the unit is past its warranty and repairs are stacking up, or when rusty hot water tells you the tank is corroding from the inside. Putting a $400 repair into a tank on its last legs is money you will spend twice.",
        ],
      },
      {
        heading: "How long does the job take?",
        paragraphs: [
          "A same-spot tank swap is usually done in a few hours: drain the old unit, haul it out, set the new one, make up the water, gas, and vent connections, and fill and test. A tankless conversion is typically a full day because of the venting and gas line changes. Either way you should end the day with hot water.",
        ],
      },
      {
        heading: "What moves the number in DFW specifically",
        paragraphs: [
          "Attic installs are common in North Texas, and they cost more than garage swaps: hauling a full tank down a folding ladder, hauling the new one up, and getting the pan and drain right takes more time and more care.",
          "Hard water matters too. Much of DFW runs hard water, which builds scale inside tanks and on tankless heat exchangers and shortens equipment life. It is the reason we install water softeners and recommend regular flush service. Softer water is cheaper hot water over the life of the unit.",
        ],
      },
      {
        heading: "Get a real number for your house",
        paragraphs: [
          "National averages get you in the ballpark. A written estimate gets you the truth. Bronco Plumbing installs tank and tankless water heaters across the DFW Metroplex, gives free written estimates before any wrench gets turned, and offers financing through Service Finance and Hearth Financial on larger jobs like water heater replacements.",
          "Cold shower this morning? Call (682) 540-5053. Owner answers, and most DFW calls get same-day or next-day service.",
        ],
      },
    ],
  },
  {
    slug: "signs-of-a-slab-leak",
    title: "7 Signs You Have a Slab Leak (and What to Do First)",
    seoTitle: "7 Signs of a Slab Leak in Your DFW Home (2026)",
    seoDescription:
      "Warm floors, spinning meter, rising water bill? The 7 slab leak warning signs DFW homeowners should know, plus the two-hour meter test and what to do first.",
    datePublished: "2026-08-17",
    excerpt:
      "A slab leak hides under your foundation and runs up the damage while you are not looking. Here are the seven warning signs, a two-minute meter test, and the first moves that limit the bill.",
    answerFirst:
      "The most common slab leak signs are an unexplained jump in your water bill, the sound of running water when everything is off, warm spots on the floor, damp flooring or carpet, a drop in water pressure, new cracks in floors or walls, and a water meter that moves with all fixtures off. If you see these, shut off the water and call a licensed plumber.",
    sections: [
      {
        heading: "1. Your water bill jumped for no reason",
        paragraphs: [
          "Same house, same habits, bigger bill. A pressurized line leaking under the slab runs 24 hours a day, and it shows up on the meter long before it shows up on your floor. Leaks are not a small problem nationally: the [EPA estimates household leaks waste nearly 1 trillion gallons of water annually nationwide](https://www.epa.gov/watersense/fix-leak-week), and fixing easily corrected leaks saves homeowners about 10 percent on their water bills.",
        ],
      },
      {
        heading: "2. You hear water running when nothing is on",
        paragraphs: [
          "Stand in a quiet room with every faucet, appliance, and sprinkler off. A faint hiss or rush coming from the floor or a wall is water moving somewhere it should not be. Under-slab leaks often telegraph through the pipe itself, so the sound can seem to come from a bathroom wall even when the break is under the hallway.",
        ],
      },
      {
        heading: "3. Warm spots on the floor",
        paragraphs: [
          "This is the classic hot-side slab leak tell. If a patch of tile or wood floor feels warm underfoot, and it is not sitting in a sunbeam, hot water may be escaping under the slab there. Pets are good detectors: if the dog suddenly has a favorite new spot on a hard floor, pay attention. Hot-side leaks also make your water heater run more than usual.",
        ],
      },
      {
        heading: "4. Damp carpet, cupped wood, or musty smells",
        paragraphs: [
          "Water under the slab eventually finds its way up through cracks and joints. Damp carpet with no spill to explain it, wood planks cupping or buckling, grout lines darkening, or a musty smell that will not leave a room are all signs moisture is coming up from below, not down from above.",
        ],
      },
      {
        heading: "5. Water pressure dropped",
        paragraphs: [
          "A break in a supply line under the slab bleeds off pressure before the water reaches your fixtures. If the shower went weak in the whole house, not just one bathroom, and your city is not doing line work, a leak on your side of the meter is a prime suspect.",
        ],
      },
      {
        heading: "6. New cracks in floors or walls",
        paragraphs: [
          "North Texas clay soil moves with moisture. A slab leak feeds that movement by soaking the soil under one part of your foundation, and the house can shift with it. Hairline cracks in tile, drywall cracks over doorways, and doors that suddenly stick can all follow. Cracks alone do not prove a leak, but cracks plus any other sign on this list mean it is time to test.",
        ],
      },
      {
        heading: "7. The meter test says so",
        paragraphs: [
          "This is the one you can run yourself today, and it is the same method the [EPA recommends for finding leaks](https://www.epa.gov/watersense/fix-leak-week): check your water meter before and after a two-hour window when no water is being used. If the reading changed, water went somewhere. If you also shut off the valves at your toilets and water heater first and the meter still moves, the leak is likely in a supply line, and under-slab lines are on the short list.",
        ],
      },
      {
        heading: "What to do first (and why speed matters)",
        paragraphs: [
          "First, shut off water at the house shutoff valve or at the meter. That stops the leak from feeding the soil under your foundation while you line up a plumber. Second, take photos of any visible damage and note the meter readings from your test. Your insurance company will want documentation, and so will your plumber.",
          "Do not wait it out. Water damage is one of the most common and expensive claims in the country: the [Insurance Information Institute](https://www.iii.org/fact-statistic/facts-statistics-homeowners-and-renters-insurance) reports the average water damage and freezing claim paid out $13,954 between 2018 and 2022, and about 1 in 60 insured homes files a water damage or freezing claim every year. The longer a slab leak runs, the more of that damage is soil movement and foundation trouble instead of just a plumbing repair.",
        ],
      },
      {
        heading: "How Bronco handles a slab leak call",
        paragraphs: [
          "We use electronic leak detection to pinpoint the break before anyone touches concrete, so you are opening one small spot instead of trenching the whole floor. Depending on the pipe and its condition, the fix is a spot repair on the pinhole or a re-route of the line through the wall or attic, and we will lay out both options with a written estimate before work starts. We also document everything for your insurance claim.",
          "Think you have a slab leak in the DFW Metroplex? Call (682) 540-5053. Owner answers, emergencies jump the line, and we serve Fort Worth, Dallas, Arlington, and the surrounding cities. Financing is available through Service Finance and Hearth Financial for bigger repairs.",
        ],
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Posts sorted newest-first. */
export function getPostsChronological(): Post[] {
  return [...posts].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}

/** "2026-08-17" -> "August 17, 2026" (UTC-safe, no timezone drift). */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
