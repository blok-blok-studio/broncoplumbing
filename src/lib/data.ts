export const SERVICES: {
  title: string;
  blurb: string;
  items: string[];
  href?: string;
  /** Button text for the link to the dedicated page. */
  linkLabel?: string;
  /**
   * Rendered as a dark highlight card above the rest. Each one gets its own
   * swatch so two highlighted services do not read as the same thing.
   */
  featured?: { badge: string; tagline: string; swatch: "blue" | "heat" };
}[] = [
  {
    title: "Drain & Sewer",
    blurb:
      "Slow drains, sewer backups and root intrusion, diagnosed with an in-line camera before any price is given. You see the footage, you get the options in writing, and the repair is backed by our warranty.",
    items: [
      "Drain cleaning",
      "Hydro-jetting",
      "Sewer camera inspection",
      "Sewer line repair",
      "Trenchless pipe lining",
      "Full line replacement",
    ],
    // Services with a dedicated page link to it from the card.
    href: "/services/sewer-line-repair",
    linkLabel: "Sewer & drain details",
    featured: { badge: "Most requested", tagline: "Camera inspection first", swatch: "blue" },
  },
  {
    title: "Residential Repair",
    blurb:
      "Leaks, running toilets, failed disposals and fixture repairs, handled by a licensed technician and fixed correctly the first time.",
    items: ["Faucet & fixture repair", "Toilet repair / replace", "Garbage disposals", "Leak detection"],
  },
  {
    title: "Water Heaters",
    blurb:
      "Tank or tankless, gas or electric. Repair or full replacement, sized correctly for the household and installed to code.",
    items: ["Tank water heaters", "Tankless installs", "Repair & flush service", "Gas & electric"],
    href: "/services/water-heater-replacement",
    linkLabel: "See water heater options",
    featured: { badge: "No hot water?", tagline: "Repair priced next to replace", swatch: "heat" },
  },
  {
    title: "Slab Leaks",
    blurb:
      "Hidden leaks under the foundation raise water bills and damage the home from below. We locate them electronically, repair them, and document the work for insurance.",
    items: ["Electronic leak detection", "Pinhole pipe repair", "Re-route options", "Insurance docs"],
  },
  {
    title: "Gas Lines",
    blurb:
      "Code-compliant gas line installation, repair and pressure testing, permitted where required.",
    items: ["Gas line installs", "Gas line repair", "Pressure testing", "Appliance hookups"],
  },
  {
    title: "Water Softeners & Filtration",
    blurb:
      "North Texas water is hard. Softeners and whole-home filtration protect the pipes, the appliances and the people using them.",
    items: ["Water softeners", "Whole-home filters", "RO drinking systems", "Maintenance plans"],
  },
  {
    title: "Re-Pipes",
    blurb:
      "Galvanized and polybutylene replacement through to full whole-home re-pipes. Code-compliant work backed by up to a 15-year warranty.",
    items: ["Whole-home re-pipes", "Polybutylene swap", "Sewer re-lines", "Pressure regulators"],
  },
  {
    title: "Emergency Service",
    blurb:
      "Burst pipes, no water, or a sewer backup after hours. Call and a licensed technician is dispatched, day or night.",
    items: ["Burst pipes", "No-water calls", "Sewer backups", "After-hours availability"],
  },
];

export const TRUST_POINTS = [
  {
    title: "One Standard",
    body: "Every technician who works on your home is held to the same standard, so the job you get does not depend on who we send.",
  },
  {
    title: "Licensed & Insured",
    body: "Fully licensed and insured in Texas, with permits pulled whenever the job requires them and every repair completed to code.",
  },
  {
    title: "Upfront Pricing",
    body: "A written estimate before any work starts, and nothing added to the invoice without your approval.",
  },
  {
    title: "Fast Response",
    body: "DFW-wide dispatch with same-day availability for most calls. Burst pipes and no-water emergencies are prioritized.",
  },
];

export const SERVICE_AREA = [
  "Fort Worth",
  "Dallas",
  "Arlington",
  "Blue Mound",
  "Saginaw",
  "Haslet",
  "Keller",
  "Watauga",
  "North Richland Hills",
  "Roanoke",
  "Southlake",
  "Grapevine",
];

export const MARQUEE_TAGS = [
  "Same-Day Service",
  "Vetted Technicians",
  "Licensed & Insured",
  "Upfront Pricing",
  "DFW-Wide Coverage",
  "DFW Wide",
  "24/7 Emergency",
  "Up to 15-Year Warranty",
];

export const TESTIMONIALS: {
  quote: string;
  name: string;
  city: string;
  service: string;
  rating: number;
}[] = [
  { quote: "Reliable 10/10!", name: "Angie Perez", city: "", service: "Google Review", rating: 5 },
  {
    quote:
      "I had a problem with the ole toilet on Friday night Colton answered the phone quickly and treated me with the upmost respect, was at my house and fixed the problem within 3 hours very very experienced and very respectful HIGHLY RECOMMEND",
    name: "Shane Shivers",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote:
      "Great experience from the first introduction and initial consultation, to the multiple bids and options available, to the install and final cleanup. Colton did an awesome job!!!",
    name: "Stuart Morrison",
    city: "Blue Mound",
    service: "Google Review",
    rating: 5,
  },
  {
    quote:
      "Colton came out today to fix my water heater. It was leaking everywhere but he was able to swap it out very quickly. Cannot recommend them enough!",
    name: "Denyce Venegas",
    city: "Arlington",
    service: "Google Review",
    rating: 5,
  },
  {
    quote:
      "I can't recommend Bronco Plumbing enough. From the first call they were professional and responsive. The tech arrived on time, was super respectful of my home, and diagnosed the problem quickly. He walked me through options, gave me an honest price, and had it fixed the same day. No surprise fees, no mess left behind, just great work. If you need a plumber you can trust, this is the team.",
    name: "Ivonne Fernandez",
    city: "Saginaw",
    service: "Google Review",
    rating: 5,
  },
  {
    quote: "5 stars! Colton showed up on-time, went over the scope of work, completed job on schedule and on budget. Definitely recommend!",
    name: "Jeff Welch",
    city: "Fort Worth",
    service: "Google Review",
    rating: 5,
  },
  {
    quote:
      "I had Bronco Plumbing out for a leak in my shower. Colton came out and was very informative and efficient. He explained very thoroughly what was going on and how to fix it. I highly recommend Bronco Plumbing.",
    name: "Julie Staley",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  { quote: "Very professional and affordable. Highly recommend them!", name: "AlpineStar94", city: "", service: "Google Review", rating: 5 },
  {
    quote: "Had a couple problems with my drains at my rental property, came out and fixed em quick. 10/10 would recommend",
    name: "Chris Williston",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  { quote: "Colton came out and did an amazing job", name: "Rylan McKinnie", city: "", service: "Google Review", rating: 5 },
  {
    quote: "Great quality work with great service too, couldn't recommend Bronco Plumbing enough",
    name: "Jimmy Wallen",
    city: "",
    service: "Google Review",
    rating: 5,
  },
  {
    quote:
      "Full repipe and my system is working amazing. I don't know where I'd be if it weren't for them being able to work so efficiently, as well as great customer service. 10/10 would go with them again!",
    name: "Samuel Friedrich",
    city: "",
    service: "Google Review",
    rating: 5,
  },
];

export const SERVICE_CATEGORIES = [
  "Drain or sewer line",
  "Residential repair",
  "Water heater (tank or tankless)",
  "Slab leak",
  "Gas line",
  "Water softener or filtration",
  "Re-pipe",
  "Emergency / no water / burst pipe",
  "Not sure, just need some advice",
  "Other (specify below)",
];

export const TIMING_OPTIONS = [
  "ASAP / Emergency",
  "Today if possible",
  "Within 24 hours",
  "This week",
  "Specific date (note in description)",
  "Flexible",
];

export const FAQS = [
  {
    q: "What areas of DFW do you serve?",
    a: "Bronco Plumbing serves the entire Dallas-Fort Worth Metroplex, including Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga and the surrounding cities. If you are unsure whether your address is covered, call our team and we will confirm.",
  },
  {
    q: "Do you give free estimates?",
    a: "Yes. A technician assesses the job on site, explains what is causing the problem, and provides a written estimate before any work begins. There is no obligation to book.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Yes. Bronco Plumbing is fully licensed and insured in Texas. We pull permits wherever the city requires them, and every job is completed to code.",
  },
  {
    q: "Do you handle emergencies?",
    a: "Yes. Burst pipes, loss of hot water, sewer backups and gas leaks are handled around the clock. Call (682) 540-5053 at any hour and a licensed technician is dispatched.",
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
];

export const GALLERY = [
  {
    src: "/work-water-heater-diagnostic.webp",
    alt: "Bronco Plumbing technician inspecting a water heater connection in DFW",
    label: "Water Heater Diagnostic",
  },
  {
    src: "/work-water-heater-install.webp",
    alt: "A.O. Smith water heater installation completed by Bronco Plumbing in Fort Worth TX",
    label: "Water Heater Install",
  },
  {
    src: "/work-sewer-camera.webp",
    alt: "Sewer camera inspection by Bronco Plumbing at a Fort Worth home",
    label: "Sewer Camera Inspection",
  },
  {
    src: "/work-slab-leak.webp",
    alt: "Bronco Plumbing technician performing slab leak repair at a DFW residence",
    label: "Slab Leak Repair",
  },
];
