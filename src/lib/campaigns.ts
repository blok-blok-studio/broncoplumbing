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
  /** Fixed service category submitted with the form. Must match SERVICE_CATEGORIES. */
  formCategory: string;
  /** Reviews whose text contains any of these (lower case) are shown first. */
  reviewKeywords: string[];
  /** Hint text in the form's details box. Omit to use the form's default (drain wording). */
  formPlaceholder?: string;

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
  symptomsHeading: { lead: string; accent: string };
  symptoms: { title: string; body: string }[];

  /** How the problem gets identified before anyone quotes a price. */
  diagnosisHeading: { line1: string; accent: string };
  diagnosis: { step: string; title: string; body: string }[];

  /** THE SOLUTIONS. What actually fixes it, and when each one applies. */
  solutionsHeading: { line1: string; accent: string };
  solutions: {
    name: string;
    bestFor: string;
    body: string;
    /** Optional pill shown next to the option name, e.g. "No digging". */
    badge?: string;
  }[];

  /** Accent line under "Questions we get". */
  faqAccent: string;
  faqs: { q: string; a: string }[];
};

export const CAMPAIGNS: Campaign[] = [
  {
    slug: "sewer-line-repair",
    name: "Sewer Line Repair",
    metaTitle: "Sewer Line Repair & Replacement | Dallas & Fort Worth",
    metaDescription:
      "Cracked, bellied, or root-blocked sewer line in DFW? Camera inspection first, then a written price. Trenchless lining, bursting, or full replacement.",
    formCategory: "Drain or sewer line",
    reviewKeywords: ["sewer", "drain", "repipe", "re-pipe"],

    hero: {
      eyebrow: "Sewer Line Repair · DFW Metroplex",
      headline: "Sewer line failing?",
      headlineAccent: "We look before we quote.",
      sub: "Every sewer call starts with a camera down the line. You see the crack, the belly, or the roots on screen before anyone talks price. No trenching a yard to find out what is wrong.",
      bullets: [
        "Camera inspection before any quote",
        "Free written estimate before work starts",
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

    symptomsHeading: { lead: "Signs it is the", accent: "main line." },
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

    diagnosisHeading: { line1: "No price", accent: "before the camera." },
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

    solutionsHeading: { line1: "Four ways to fix it.", accent: "The line picks which." },
    solutions: [
      {
        name: "Spot repair",
        bestFor: "One failed section, rest of the line sound",
        body: "We excavate only over the fault and replace that section. The cheapest fix by a wide margin, and the camera inspection is what tells us it is enough.",
      },
      {
        name: "Trenchless pipe lining",
        bestFor: "Cracks and root intrusion, pipe still in alignment",
        body: "A resin liner is pulled through the existing pipe and cured in place, forming a new pipe inside the old one. Done through the cleanout, so the yard, driveway, and landscaping stay where they are.",
        badge: "No digging",
      },
      {
        name: "Pipe bursting",
        bestFor: "Collapsed or badly deteriorated line, path still usable",
        body: "A bursting head is pulled through the old pipe, breaking it outward while drawing new pipe in behind it. Full replacement without trenching the whole run.",
        badge: "No digging",
      },
      {
        name: "Full replacement",
        bestFor: "Bellied line, or cast iron past saving",
        body: "A belly has to be re-graded, which means getting to the pipe. Same for cast iron that has corroded along its length. More disruptive, and sometimes the only honest answer.",
      },
    ],

    faqAccent: "on every sewer call.",
    faqs: [
      {
        q: "How much does sewer line repair cost in DFW?",
        a: "It depends entirely on what the camera finds. A spot repair on one failed section and a full replacement under a driveway are different jobs at very different prices, and depth, length, and whether the line can be re-lined all move the number. We inspect first, then hand you a written price. The estimate is free. Anyone quoting a sewer line over the phone is guessing.",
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
        q: "How quickly can a technician arrive?",
        a: "Most DFW sewer calls are scheduled same day or next day, and an active backup into the house is prioritized. Call our dispatch line for a confirmed arrival window.",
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
  {
    slug: "water-heater-replacement",
    name: "Water Heater Replacement",
    metaTitle: "Water Heater Replacement & Repair | Fort Worth & DFW",
    metaDescription:
      "No hot water or a leaking tank in DFW? Tank and tankless, gas and electric. Written price before work starts, installed to code, financing available.",
    formCategory: "Water heater (tank or tankless)",
    reviewKeywords: ["water heater", "hot water", "tankless"],
    formPlaceholder:
      "Gas or electric, tank or tankless, roughly how old, and what it is doing (no hot water, leaking, noises).",

    hero: {
      eyebrow: "Water Heaters · DFW Metroplex",
      headline: "No hot water?",
      headlineAccent: "We'll tell you if it's repair or replace.",
      sub: "Plenty of water heater calls come down to one failed part, not a new unit. Our technician checks the heater first, then gives you a written price for the repair and for a replacement, so the choice is yours.",
      bullets: [
        "Written price before work starts",
        "Tank and tankless, gas and electric",
        "Installed to code, permits where required",
        "Financing available on replacements",
      ],
    },

    problem: {
      eyebrow: "The Problem",
      headline: "It's not just age.",
      headlineAccent: "It's what North Texas water does to a tank.",
      intro:
        "DFW water is hard. Every time the tank heats, minerals drop out and settle as sediment in the bottom. That layer makes the unit work harder, run louder and wear out sooner than it would on softer water.",
      causes: [
        {
          title: "Hard water sediment",
          body: "Minerals build up on the bottom of the tank and sit between the burner or element and the water. The heater runs longer to reach temperature, and you hear it as popping or rumbling.",
        },
        {
          title: "Corroded tank lining and anode",
          body: "The anode rod corrodes on purpose so the tank does not. Once it is spent, the tank itself starts to corrode, and that is what leads to leaks at the base.",
        },
        {
          title: "Units past their service life",
          body: "Tank water heaters commonly last around 8 to 12 years. Past that point, repairs get harder to justify and a leak becomes more likely.",
        },
        {
          title: "Undersized for the household",
          body: "A tank that was sized for fewer people or fewer bathrooms runs out of hot water before the last shower. The unit is working, it is just too small for the home.",
        },
        {
          title: "Failed gas or electric components",
          body: "Burners, thermocouples, heating elements and thermostats all wear out. When the tank itself is sound, replacing the failed part is often all it takes.",
        },
      ],
    },

    symptomsHeading: { lead: "Signs it is the", accent: "water heater." },
    symptoms: [
      {
        title: "No hot water at all",
        body: "Usually a failed part on the gas or electric side, such as a pilot, thermocouple, element or thermostat. Often repairable.",
      },
      {
        title: "Hot water runs out fast",
        body: "Sediment taking up room in the tank, a failed lower element, or a unit that is too small for the household.",
      },
      {
        title: "Water pooling around the base",
        body: "Sometimes a loose fitting or relief valve. If the tank itself is leaking, it cannot be repaired and should be replaced before it lets go.",
      },
      {
        title: "Rusty or discolored hot water",
        body: "Often a sign the anode is spent and the inside of the tank is corroding.",
      },
      {
        title: "Popping or rumbling from the tank",
        body: "Hard water sediment on the bottom of the tank. A flush can help on a healthy unit.",
      },
      {
        title: "Pilot won't stay lit or breaker keeps tripping",
        body: "A gas or electrical fault on the heater. Worth having a technician look at rather than relighting or resetting it repeatedly.",
      },
    ],

    diagnosisHeading: { line1: "No guessing.", accent: "We check before we quote." },
    diagnosis: [
      {
        step: "01",
        title: "Check the unit",
        body: "Our technician looks at the age, model, tank condition, venting, and the gas or electric supply before anything is priced.",
      },
      {
        step: "02",
        title: "Find the actual fault",
        body: "A failed part and a failed tank are very different jobs. If a repair will do, we say so.",
      },
      {
        step: "03",
        title: "Price both options in writing",
        body: "Repair against replacement, tank against tankless, sized to the household. You see what each costs, then you choose.",
      },
      {
        step: "04",
        title: "Install, permit, test",
        body: "We install to code, pull the permit where the city requires it, and test the temperature and pressure relief valve before we leave.",
      },
    ],

    solutionsHeading: { line1: "Repair or replace.", accent: "The unit decides." },
    solutions: [
      {
        name: "Repair",
        bestFor: "Unit under about 8 years old with a failed part",
        body: "When the tank is sound, replacing the failed burner part, thermocouple, element or thermostat gets the hot water back without paying for a new unit.",
      },
      {
        name: "Tank replacement",
        bestFor: "Leaking tank or a unit at the end of its life",
        body: "A leaking tank cannot be patched. We replace it with a correctly sized gas or electric unit, installed to code.",
      },
      {
        name: "Tankless upgrade",
        bestFor: "Households that run out of hot water, or want the space back",
        body: "A tankless unit heats water as it is used instead of storing it, so it does not run out mid-shower and it frees up the space a tank takes. It costs more to install than a tank.",
        badge: "Endless hot water",
      },
      {
        name: "Flush & maintenance",
        bestFor: "Sediment and noise on a healthy unit",
        body: "Draining the sediment out of the tank and checking the anode and relief valve helps a unit that is still in good shape run quieter and more efficiently.",
      },
    ],

    faqAccent: "on every water heater call.",
    faqs: [
      {
        q: "How much does a water heater replacement cost in DFW?",
        a: "It depends on tank or tankless, gas or electric, the size the household needs, and what the venting and connections require. Our technician looks at the unit first and then gives you a written price. We do not quote a replacement over the phone, because the number depends on what is actually there.",
      },
      {
        q: "Should I repair or replace my water heater?",
        a: "Age and the type of failure decide it. If the tank itself is leaking, it needs replacing. If a part has failed on a younger unit, a repair is often the better value. Our technician prices both so you can compare.",
      },
      {
        q: "Tank water heater or tankless? Which is right for me?",
        a: "It depends on your household's hot water demand, your gas or electric supply, and your budget. Tankless units save space and energy over time but cost more to install. Tank units cost less up front and are simpler to service. Your technician will price both options so you can compare.",
      },
      {
        q: "Do you offer financing?",
        a: "Yes. Financing is available through Service Finance and Hearth Financial for larger projects such as re-pipes, water heater replacements and slab leak repairs. Ask your technician or our office when you receive your estimate.",
      },
      {
        q: "How quickly can a technician arrive?",
        a: "Most DFW service calls are scheduled same day or next day, and emergencies are prioritized. For a confirmed arrival window, call our dispatch line.",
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
