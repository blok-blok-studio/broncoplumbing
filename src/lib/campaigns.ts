/**
 * Paid-campaign landing pages.
 *
 * One entry per Google Ads campaign. Each becomes /services/<slug> and is the
 * destination URL for that campaign's ads. The copy here is deliberately
 * problem-specific: the visitor typed a problem into Google, so the page opens
 * on that problem rather than on a general plumbing pitch.
 */

export type Campaign = {
  slug: string;
  /** Ad-facing service name, used in H1 and metadata. */
  name: string;
  metaTitle: string;
  metaDescription: string;
  /** Pre-selects the matching option in the quote form. */
  formCategory: string;
  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    sub: string;
    bullets: string[];
  };
  /** Symptoms the visitor may be searching. Mirrors ad-group keywords. */
  symptoms: { title: string; body: string }[];
  /** What actually happens on the job. Sets expectations, reduces call friction. */
  process: { step: string; title: string; body: string }[];
  /** Objection handling, and the source for this page's FAQPage schema. */
  faqs: { q: string; a: string }[];
  /** Related services, kept as plain copy until those pages exist. */
  alsoHandles: string[];
};

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "sewer-repair",
    name: "Sewer Line Repair",
    metaTitle: "Sewer Line Repair in DFW | Camera Inspection First",
    metaDescription:
      "Sewer line repair across Dallas and Fort Worth. We camera the line before we quote, show you the footage, and give you a written price. Same-day appointments available.",
    formCategory: "Drain or sewer line",
    hero: {
      eyebrow: "Sewer Line Repair · DFW Metroplex",
      headline: "Sewer trouble?",
      headlineAccent: "We look before we quote.",
      sub: "Every sewer call starts with a camera down the line. You see the same footage we do, then you get a written price. No guessing, no digging up a yard to find out what is wrong.",
      bullets: [
        "Camera inspection before any quote",
        "Written price before work starts",
        "Trenchless options where the line allows",
        "Licensed and insured in Texas",
      ],
    },
    symptoms: [
      {
        title: "Multiple drains backing up at once",
        body: "One slow sink is usually a local clog. When the tubs, toilets, and washer all back up together, the problem is downstream in the main line.",
      },
      {
        title: "Gurgling toilets",
        body: "Air pushing back through the trap means the line is partly blocked. It tends to get worse, not better, and it is worth catching before it backs up into the house.",
      },
      {
        title: "Sewage smell in the yard or house",
        body: "A cracked or separated line leaks waste into the soil. The smell shows up before the sinkhole does.",
      },
      {
        title: "Wet patches or unusually green grass",
        body: "A soft spot in the lawn that never dries out during a dry stretch usually means the line underneath is leaking.",
      },
      {
        title: "Roots in the line",
        body: "Older DFW neighborhoods with mature trees see this constantly. Roots find a hairline crack, then grow until the line is packed solid.",
      },
      {
        title: "Repeat clogs in the same spot",
        body: "If a line clears and clogs again within a few months, snaking is treating the symptom. Something structural is holding debris.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Camera the line",
        body: "We run a sewer camera from the cleanout and locate the problem, including how deep it sits and how far out from the house. You watch the screen with us.",
      },
      {
        step: "02",
        title: "Show you the footage",
        body: "You see the crack, the root intrusion, the belly, or the separation before anyone talks price. If the line is fine, we tell you that and you owe nothing for a repair you do not need.",
      },
      {
        step: "03",
        title: "Written estimate, with options",
        body: "Spot repair, trenchless re-line, or full replacement. We lay out what each one costs, how long it takes, and how long it lasts, then you pick.",
      },
      {
        step: "04",
        title: "Permits and the repair",
        body: "We pull city permits where required, do the work, and camera the line again afterward so you can see it clear end to end.",
      },
    ],
    faqs: [
      {
        q: "How much does sewer line repair cost in DFW?",
        a: "It depends on depth, length, and whether the line can be re-lined or has to be replaced. A spot repair is a very different job from a full replacement under a driveway. That is exactly why we camera the line first and give you a written number instead of a range over the phone.",
      },
      {
        q: "Do I have to dig up my whole yard?",
        a: "Often no. Where the existing line can carry a liner, trenchless re-lining repairs it from the inside through the cleanout. Some lines are too collapsed or out of alignment for that, and the camera inspection tells us which situation you are in.",
      },
      {
        q: "How fast can someone get out here?",
        a: "Most DFW sewer calls get a same-day or next-day appointment. An active back-up into the house jumps the line. Calling is the fastest way to get a real arrival window.",
      },
      {
        q: "Will homeowners insurance cover this?",
        a: "Sometimes, particularly for sudden damage rather than gradual wear. We document the inspection and the repair with footage and photos so you have something to file with. We cannot promise what a carrier will approve.",
      },
      {
        q: "Do you handle the city permit?",
        a: "Yes. When the municipality requires a permit for the repair, we pull it. We do not skip permits to shave a day off the schedule.",
      },
      {
        q: "What areas do you cover?",
        a: "The DFW Metroplex, including Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, North Richland Hills, Roanoke, Southlake, and Grapevine.",
      },
    ],
    alsoHandles: [
      "Drain cleaning and hydro-jetting",
      "Sewer camera inspection",
      "Root removal",
      "Cleanout installation",
      "Sewer re-lines",
      "Main line replacement",
    ],
  },
];

export function getCampaign(slug: string): Campaign | undefined {
  return CAMPAIGNS.find((c) => c.slug === slug);
}
