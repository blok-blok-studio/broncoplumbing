export const SERVICES: {
  title: string;
  blurb: string;
  items: string[];
  href?: string;
  /** Rendered as the dark lead card at the top of the services section. */
  featured?: boolean;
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
    featured: true,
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
    body: "Fully licensed and insured in Texas. Permits pulled when the job calls for them. No corner-cutting.",
  },
  {
    title: "Upfront Pricing",
    body: 'Written estimates before any work starts. No surprise charges, no “we found something” line on the invoice.',
  },
  {
    title: "Fast Response",
    body: "DFW-wide dispatch with same-day availability for most calls. Burst pipes and no-water emergencies jump the line.",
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
  "Texas Tough",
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
    a: "The whole Metroplex. Fort Worth, Dallas, Arlington, Blue Mound, Saginaw, Haslet, Keller, Watauga, and most of the towns in between. Not sure if you're in our area? Call. If we can't help, we'll point you to someone who can.",
  },
  {
    q: "Do you give free estimates?",
    a: "Yes. We come look at the actual job, walk you through what's going on, and hand you a written estimate before any wrench gets turned. No pressure to book on the spot.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Fully licensed and insured in the state of Texas. We pull permits when the city requires them, and we don't bend code to save a few bucks.",
  },
  {
    q: "Do you handle emergencies?",
    a: "Yes. Burst pipes, no hot water, sewer back-ups, gas leaks. Call (682) 540-5053 day or night and we get a truck rolling fast.",
  },
  {
    q: "Tank water heater or tankless? Which is right for me?",
    a: "Depends on your family's hot-water habits, your gas/electric setup, and your budget. Tankless saves space and energy long-term but costs more up front. Tanks are cheaper to install and a known quantity. We'll lay both options out and let you decide.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. We offer financing through Service Finance and Hearth Financial for larger jobs like re-pipes, water heater replacements, and slab leak repairs. Ask us for details when we're on the job or when you get your estimate.",
  },
  {
    q: "How fast can you get out here?",
    a: "Most DFW calls get same-day or next-day service. Emergencies jump the line. The fastest way to get a real ETA is to pick up the phone.",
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
