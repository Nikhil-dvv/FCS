export type WorkCategory =
  | "Brand Identity"
  | "Logo Design"
  | "Poster Design"
  | "Social Media Ads";

export type Work = {
  slug: string;
  title: string;
  category: WorkCategory;
  client: string;
  industry: string;
  timeline: string;
  services: string[];
  image: string;
  summary: string;
  challenge: string;
  process: string[];
  outcome: string;
  deliverables: string[];
  results: string[];
  accent: string;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Works", href: "/works" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];


export const categories = [
  "All",
  "Brand Identity",
  "Logo Design",
  "Poster Design",
  "Social Media Ads",
] as const;

export const works: Work[] = [
  {
    slug: "velora-atelier",
    title: "Velora Atelier",
    category: "Brand Identity",
    client: "Velora Atelier",
    industry: "Luxury Fashion",
    timeline: "8 weeks",
    services: ["Brand Strategy", "Identity System", "Art Direction"],
    image: "/portfolio/brand-identity.png",
    summary:
      "A restrained identity system for a couture studio built around tactility, silence, and confidence.",
    challenge:
      "Velora needed to move from a beautiful but inconsistent visual language into a brand system that could scale across packaging, editorial campaigns, retail moments, and social launches.",
    process: [
      "Mapped the atelier's positioning around modern restraint, material craft, and quiet recognition.",
      "Built a modular identity with embossed marks, editorial typography, color rules, packaging architecture, and art-direction principles.",
      "Stress-tested the system across lookbooks, garment labels, invitations, and campaign teasers before final delivery.",
    ],
    outcome:
      "The final identity feels collectible without feeling fragile: a minimal mark, tactile print standards, and a campaign-ready visual system.",
    deliverables: [
      "Primary and secondary identity marks",
      "Brand guidelines",
      "Packaging and stationery mockups",
      "Launch art direction kit",
    ],
    results: [
      "42% higher pre-launch waitlist conversion",
      "Consistent campaign system across 5 channels",
      "Retail buyers approved the first presentation deck without revisions",
    ],
    accent: "#c8a45d",
  },
  {
    slug: "aurum-mark",
    title: "Aurum Mark",
    category: "Logo Design",
    client: "Aurum Advisory",
    industry: "Private Finance",
    timeline: "3 weeks",
    services: ["Logo Design", "Mark Exploration", "Usage Rules"],
    image: "/portfolio/logo-design.png",
    summary:
      "A geometric monogram and usage system for a private advisory firm with a high-trust clientele.",
    challenge:
      "The firm needed a symbol that felt established on day one while remaining distinct enough for premium stationery, digital product surfaces, and event collateral.",
    process: [
      "Explored historical monograms, modern financial cues, and abstract geometry before narrowing the mark system.",
      "Refined the chosen concept through construction grids, small-size tests, foil-stamp trials, and dark-mode usage.",
      "Packaged final logo assets with clear spacing, pairing, and finish recommendations.",
    ],
    outcome:
      "A balanced mark with strong recognition at small sizes and a material finish that gives the brand immediate authority.",
    deliverables: [
      "Primary monogram",
      "Responsive logo set",
      "Color and finish rules",
      "Stationery-ready exports",
    ],
    results: [
      "Approved after two refinement rounds",
      "Reduced vendor production questions by 60%",
      "Used across the firm's investor event within 10 days",
    ],
    accent: "#d2b36a",
  },
  {
    slug: "nocturne-series",
    title: "Nocturne Series",
    category: "Poster Design",
    client: "Nocturne Arts",
    industry: "Culture",
    timeline: "4 weeks",
    services: ["Poster Design", "Campaign System", "Print Direction"],
    image: "/portfolio/poster-design.png",
    summary:
      "A dramatic poster campaign for a cultural series that needed to feel cinematic, collectible, and sharp in public space.",
    challenge:
      "The campaign had to announce a multi-event program without becoming visually crowded or losing impact across street posters, gallery walls, and digital crops.",
    process: [
      "Created a flexible layout language using scale, negative space, image fragments, and material print effects.",
      "Designed a hero poster and supporting variants with consistent hierarchy and crop-safe motion formats.",
      "Prepared press-ready files with finishing notes for coated stock and subtle gloss details.",
    ],
    outcome:
      "A poster suite with a strong visual rhythm that feels premium up close and instantly recognizable at distance.",
    deliverables: [
      "Hero poster",
      "Series poster templates",
      "Digital campaign crops",
      "Print production spec",
    ],
    results: [
      "31% lift in ticket-page visits",
      "Sold-out opening weekend",
      "Campaign assets reused for sponsor deck and venue signage",
    ],
    accent: "#8d2639",
  },
  {
    slug: "sera-social-launch",
    title: "Sera Launch Suite",
    category: "Social Media Ads",
    client: "Sera Objects",
    industry: "Beauty and Lifestyle",
    timeline: "5 weeks",
    services: ["Social Media Creatives", "Ad Concepts", "Launch Campaign"],
    image: "/portfolio/social-campaign.png",
    summary:
      "A luxury social launch system built for product desire, fast testing, and premium consistency across formats.",
    challenge:
      "Sera needed launch creatives that could perform as paid social ads while still feeling elevated enough for a premium product ecosystem.",
    process: [
      "Defined a visual testing matrix across product hero, texture, value proposition, and editorial lifestyle angles.",
      "Designed modular templates for stories, reels covers, static ads, carousel frames, and retargeting visuals.",
      "Built a concise asset library so the internal team could keep the campaign fresh after launch week.",
    ],
    outcome:
      "A clean, cinematic ad system that gave paid media enough variation without diluting the brand's luxury tone.",
    deliverables: [
      "Static ad suite",
      "Story and reel templates",
      "Campaign art direction",
      "Testing matrix",
    ],
    results: [
      "2.4x stronger thumb-stop rate than prior creative",
      "18% lower blended cost per lead",
      "Three creative angles became evergreen acquisition assets",
    ],
    accent: "#385f77",
  },
];

export const featuredWorks = works.slice(0, 4);

export const services = [
  {
    title: "Logo Design",
    description:
      "Distinctive marks, responsive lockups, usage rules, and export-ready files for premium applications.",
    price: "From $1,500",
  },
  {
    title: "Brand Identity",
    description:
      "Complete visual systems with typography, color, art direction, guidelines, and brand-world assets.",
    price: "From $3,000",
  },
  {
    title: "Poster Design",
    description:
      "Editorial poster systems for events, launches, campaigns, culture, and premium print production.",
    price: "From $800",
  },
  {
    title: "Social Media Creatives",
    description:
      "High-end static, carousel, story, and launch assets built for consistency and paid performance.",
    price: "From $900",
  },
  {
    title: "Marketing Campaign Creatives",
    description:
      "Campaign concepts, rollout kits, ad variants, landing visuals, and cohesive digital collateral.",
    price: "From $1,200",
  },
  {
    title: "Complete Brand Package",
    description:
      "Strategy, identity, launch creative, campaign templates, guidelines, and delivery support in one system.",
    price: "From $5,000",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    text: "Clarify audience, ambition, constraints, competitors, and the emotional territory the brand should own.",
  },
  {
    step: "02",
    title: "Strategy",
    text: "Define positioning, visual principles, references, narrative angles, and success criteria before design starts.",
  },
  {
    step: "03",
    title: "Design",
    text: "Explore, refine, and test the visual system across real surfaces so the concept has practical range.",
  },
  {
    step: "04",
    title: "Delivery",
    text: "Package the final assets, usage guidance, production notes, and launch support with clean handoff.",
  },
];

export const testimonials = [
  {
    quote:
      "The work gave our brand a level of confidence we could feel immediately. Every asset finally looked like it belonged to the same world.",
    name: "Mira Shah",
    role: "Founder, Velora Atelier",
  },
  {
    quote:
      "We needed luxury without noise. The identity, campaign system, and final handoff were precise, calm, and genuinely useful.",
    name: "Adrian Cole",
    role: "Managing Partner, Aurum Advisory",
  },
  {
    quote:
      "The campaign looked editorial, but it also performed. That combination is rare, and it changed how we brief creative.",
    name: "Leena Rao",
    role: "Growth Lead, Sera Objects",
  },
];

export const metrics = [
  { value: "120+", label: "Projects delivered" },
  { value: "50+", label: "Brands shaped" },
  { value: "8", label: "Launch systems built this year" },
];

export const tools = [
  "Figma",
  "Illustrator",
  "Photoshop",
  "After Effects",
  "InDesign",
  "Spline",
  "Notion",
  "Framer",
];

export const contactServices = services.map((service) => ({
  value: service.title,
  label: service.title,
}));

export const budgetOptions = [
  { value: "under-1000", label: "Under $1,000" },
  { value: "1000-3000", label: "$1,000 - $3,000" },
  { value: "3000-7500", label: "$3,000 - $7,500" },
  { value: "7500-plus", label: "$7,500+" },
];
