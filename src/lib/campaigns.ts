/**
 * Paid-campaign landing pages.
 *
 * One entry per Google Ads campaign. Each becomes /services/<slug> and is the
 * destination URL for that campaign's ads.
 *
 * The page is deliberately shaped as one problem followed by its solutions,
 * not as a general plumbing pitch. Someone who typed "sewer line repair fort
 * worth" into Google has one problem and wants to know what is wrong, what it
 * costs to fix, and who to call. Anything on the page that is not answering
 * one of those three questions is costing conversions.
 */

export type Campaign = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  /** Fixed service category submitted with the form. */
  formCategory: string;

  hero: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    sub: string;
    bullets: string[];
  };

  /** THE PROBLEM. Why this specific failure happens to DFW homes. */
  problem: {
    eyebrow: string;
    headline: string;
    headlineAccent: string;
    intro: string;
    causes: { title: string; body: string }[];
  };

  /** Symptoms, so the visitor can self-identify before calling. */
  symptoms: { title: string; body: string }[];

  /** How the problem gets identified before anyone quotes a price. */
  diagnosis: { step: string; title: string; body: string }[];

  /** THE SOLUTIONS. What actually fixes it, and when each one applies. */
  solutions: {
    name: string;
    bestFor: string;
    body: string;
    range: string;
    trenchless: boolean;
  }[];

  /** Honest framing on pricing. Ranges only, since the line decides the job. */
  costNote: string;

  faqs: { q: string; a: string }[];
};

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "sewer-repair",
    name: "Sewer Line Repair",
    metaTitle: "Sewer Line Repair DFW | Camera Inspection Before Any Quote",
    metaDescription:
      "Cracked, bellied, or root-blocked sewer line in Dallas or Fort Worth? We camera the line first, show you the footage, then price the fix. Trenchless options where the pipe allows.",
    formCategory: "Drain or sewer line",

    hero: {
      eyebrow: "Sewer Line Repair · DFW Metroplex",
      headline: "Sewer line failing?",
      headlineAccent: "We look before we quote.",
      sub: "Every sewer call starts with a camera down the line. You see the crack, the belly, or the roots on screen before anyone talks price. No trenching a yard to find out what is wrong.",
      bullets: [
        "Camera inspection before any quote",
        "Written price before work starts",
        "Trenchless options where the line allows",
        "Licensed and insured in Texas",
      ],
    },

    problem: {
      eyebrow: "The Problem",
      headline: "It is not the pipe.",
      headlineAccent: "It is the ground it sits in.",
      intro:
        "North Texas sits on expansive clay. It swells when it rains and shrinks in a drought, so the soil under your house is never still. Rigid pipe does not bend with it. That is why sewer failures here follow a pattern you do not see in other parts of the country.",
      causes: [
        {
          title: "Clay soil that never stops moving",
          body: "Wet season the clay swells, dry season it pulls back. Each cycle drags the buried line out of alignment a little further. Over years that becomes a separated joint or a cracked wall.",
        },
        {
          title: "Bellies in the line",
          body: "When soil settles unevenly, a section of pipe sags into a low spot. Waste stops draining through it and starts collecting. Expansive clay is the leading cause of bellied sewer lines across DFW, and no amount of snaking fixes one.",
        },
        {
          title: "Cast iron at the end of its life",
          body: "Homes built here between the 1960s and the 1980s were plumbed with cast iron under the slab. It is rated for 50 to 60 years, and in this soil it rarely gets there. Corrosion thins the walls from the inside until the pipe gives.",
        },
        {
          title: "Roots following the water",
          body: "Mature trees in older neighborhoods send roots toward the moisture leaking from a hairline crack. They get in, then grow until the line is packed solid.",
        },
        {
          title: "It shows up in the house, not the yard",
          body: "A failing line under a slab saturates the soil beneath the foundation. Sticking doors, new cracks, and a slab that has started to move can all trace back to a broken sewer line nobody has looked at yet.",
        },
      ],
    },

    symptoms: [
      {
        title: "Several drains backing up at once",
        body: "One slow sink is a local clog. Tubs, toilets, and the washer backing up together means the problem is downstream in the main line.",
      },
      {
        title: "Gurgling toilets",
        body: "Air pushing back through the trap means the line is partly blocked. It gets worse, not better, and it is cheaper to catch before it backs up into the house.",
      },
      {
        title: "Sewage smell inside or in the yard",
        body: "A cracked or separated line leaks waste into the soil. The smell arrives well before the sinkhole does.",
      },
      {
        title: "A wet patch that never dries",
        body: "A soft spot or unusually green stripe in the lawn during a dry stretch usually means the line underneath is leaking.",
      },
      {
        title: "The same clog every few months",
        body: "If a line clears and blocks again within a season, snaking is treating a symptom. Something structural is holding the debris.",
      },
      {
        title: "Foundation moving with plumbing trouble",
        body: "Doors sticking or fresh cracks alongside drain problems is worth a camera inspection before you call a foundation company.",
      },
    ],

    diagnosis: [
      {
        step: "01",
        title: "Camera the line",
        body: "We run a sewer camera from the cleanout and locate the fault, including how deep it sits and how far out from the house. You watch the screen with us.",
      },
      {
        step: "02",
        title: "Show you what is there",
        body: "You see the crack, the roots, the belly, or the separation before anyone talks price. If the line is sound, we say so and you are not paying for a repair you do not need.",
      },
      {
        step: "03",
        title: "Price the options in writing",
        body: "Usually more than one repair will work, at very different prices. We lay out what each costs, how long it takes, and how long it lasts, then you choose.",
      },
      {
        step: "04",
        title: "Permit, repair, verify",
        body: "We pull city permits where the job requires them, do the work, and camera the line again afterward so you can see it clear end to end.",
      },
    ],

    solutions: [
      {
        name: "Spot repair",
        bestFor: "One failed section, rest of the line sound",
        body: "We excavate only over the fault and replace that section. The cheapest fix by a wide margin, and the camera inspection is what tells us it is enough.",
        range: "Typically $3,000 and up",
        trenchless: false,
      },
      {
        name: "Trenchless pipe lining",
        bestFor: "Cracks and root intrusion, pipe still in alignment",
        body: "A resin liner is pulled through the existing pipe and cured in place, forming a new pipe inside the old one. Done through the cleanout, so the yard, driveway, and landscaping stay where they are.",
        range: "Roughly $150 to $200 per foot",
        trenchless: true,
      },
      {
        name: "Pipe bursting",
        bestFor: "Collapsed or badly deteriorated line, path still usable",
        body: "A bursting head is pulled through the old pipe, breaking it outward while drawing new pipe in behind it. Full replacement without trenching the whole run.",
        range: "Roughly $150 to $200 per foot",
        trenchless: true,
      },
      {
        name: "Full replacement",
        bestFor: "Bellied line, or cast iron past saving",
        body: "A belly has to be re-graded, which means getting to the pipe. Same for cast iron that has corroded along its length. More disruptive, and sometimes the only honest answer.",
        range: "Commonly $8,000 to $30,000",
        trenchless: false,
      },
    ],

    costNote:
      "Sewer work in DFW runs anywhere from about $7,000 to $48,000 depending on depth, length, and what is above the line. That spread is why we will not quote a number over the phone. Where a line can be repaired trenchless, it usually lands 10 to 25 percent under open-trench work and saves most homeowners a few thousand dollars, but the camera decides that, not the estimate.",

    faqs: [
      {
        q: "How much does sewer line repair cost in DFW?",
        a: "Anywhere from roughly $3,000 for a spot repair to $30,000 or more for a full replacement under a driveway. Depth, length, and whether the line can be re-lined instead of dug up are what move the number. We camera the line first and hand you a written price rather than guessing on the phone.",
      },
      {
        q: "Do I have to dig up my whole yard?",
        a: "Often no. If the existing pipe still holds its alignment, lining or bursting repairs it from the inside through the cleanout and the yard stays intact. A bellied or collapsed line usually cannot be repaired that way. The camera inspection tells us which situation you are in before you commit to anything.",
      },
      {
        q: "Why do sewer lines fail so often around here?",
        a: "Expansive clay. It swells with rain and shrinks in drought, so the ground under the pipe is always moving. Rigid cast iron and clay pipe do not flex with it, which is what produces the separated joints, bellies, and cracks we see across the Metroplex.",
      },
      {
        q: "My house is from the 1970s. Should I be worried about cast iron?",
        a: "Worth knowing about. Homes built here from the 1960s through the 1980s were typically plumbed with cast iron under the slab, rated for 50 to 60 years and often failing sooner in this soil. If you are seeing repeat clogs or slow drains, a camera inspection will tell you where the pipe actually stands.",
      },
      {
        q: "How fast can someone get out here?",
        a: "Most DFW sewer calls get a same-day or next-day appointment. An active back-up into the house jumps the line. Calling is the fastest way to get a real arrival window.",
      },
      {
        q: "Will homeowners insurance cover this?",
        a: "Sometimes, more often for sudden damage than for gradual wear. We document the inspection and the repair with footage and photos so you have something to file. We cannot promise what a carrier will approve.",
      },
      {
        q: "Do you pull the city permit?",
        a: "Yes. Where the municipality requires a permit for the repair, we pull it. We do not skip permits to save a day on the schedule.",
      },
      {
        q: "What areas do you cover?",
        a: "The DFW Metroplex, including Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, North Richland Hills, Roanoke, Southlake, and Grapevine.",
      },
    ],
  },
];

export function getCampaign(slug: string): Campaign | undefined {
  return CAMPAIGNS.find((c) => c.slug === slug);
}
