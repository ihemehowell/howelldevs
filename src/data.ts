// All site content lives here — edit this file to update the portfolio.

/** Resolves a file in public/ against the deploy base path (e.g. /howelldevs/ on GitHub Pages). */
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const profile = {
  name: "Iheme Uchenna Howell",
  short: "Howell",
  brand: "Howelldevs",
  role: "Full-stack web developer",
  location: "Nigeria · Remote worldwide",
  companyName: "Bitvoratech",
  companyLegalName: "Bitvora Technologies Limited",
  email: "infobitvoratech@gmail.com",
  avatar: asset("avatar.jpg"),
  socials: {
    github: "https://github.com/ihemehowell",
    x: "https://x.com/IAmKelvin16",
    npm: "https://www.npmjs.com/~ihemehowell",
    company: "https://www.bitvoratech.com",
  },
};

export const stats = [
  { value: "6", label: "Production apps & packages" },
  { value: "2", label: "Libraries published on npm" },
  { value: "65+", label: "Public repositories" },
  { value: "2018", label: "Writing code since" },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  image?: string;
  live?: string;
  /** Label for the primary link (defaults to "Live site") */
  liveLabel?: string;
  /** Extra links shown beside the primary one, e.g. a marketing site */
  links?: { label: string; href: string }[];
  code?: string;
  /** Background tint used behind the screenshot frame */
  tint: string;
};

// Only shipped, publicly reachable work is listed here.
// REPLACE-ME values below must be swapped for real URLs before you deploy.
export const projects: Project[] = [
  {
    slug: "bitvora-stores",
    title: "Bitvora Stores",
    kind: "SaaS product · Live",
    year: "2026",
    summary:
      "A storefront builder made for how Nigerians sell: Naira pricing, WhatsApp ordering with pre-filled carts, bank transfer or pay on delivery, and delivery fees merchants set for their own areas. Every store carries its own brand colours.",
    highlights: [
      "WhatsApp-native ordering",
      "Multi-tenant stores with their own branding and verified-seller badge",
      "Merchant dashboard for products, orders and payment proofs",
    ],
    stack: ["Next.js 16", "React 19", "Supabase", "Cloudinary", "Zustand", "pnpm monorepo"],
    image: asset("projects/bitvora-stores.webp"),
    live: "https://stores.bitvoratech.com",
    liveLabel: "Main site",
    links: [
      { label: "Demo: Aura Gadgets", href: "https://shop.bitvoratech.com/auragadgets" },
      { label: "Demo: Veloura", href: "https://shop.bitvoratech.com/veloura" },
      { label: "Demo: Blackburn", href: "https://shop.bitvoratech.com/blackburn" },
    ],
    code: "https://github.com/ihemehowell/bitvora-storefront-1",
    tint: "#c9d2ff",
  },
  {
    slug: "bitvora-tech",
    title: "Bitvoratech",
    kind: "Agency website",
    year: "2026",
    summary:
      "The site for my web development studio, built to help Nigerian and West African businesses turn ideas into fast, maintainable software, with real case studies.",
    highlights: [],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    image: asset("projects/bitvora-tech.webp"),
    live: "https://www.bitvoratech.com",
    liveLabel: "Main site",
    tint: "#cfd8ff",
  },
  {
    slug: "encounter-ground",
    title: "Encounter Ground",
    kind: "Client product · Ministry platform",
    year: "2026",
    summary:
      "The home of a prophetic ministry, built for its members and visitors: accounts, conference registration, school enrolment, a media hub that surfaces new YouTube teachings, plus a books library and blog.",
    highlights: ["Conference registration", "School enrolment", "Media hub with live and recorded teachings"],
    stack: ["Next.js", "Accounts", "Event registration", "Enrolment"],
    image: asset("projects/encounter-ground.webp"),
    live: "https://www.encounterground.org",
    tint: "#d8c28a",
  },
  {
    slug: "smeos",
    title: "SMEOS",
    kind: "Multi-tenant SaaS",
    year: "2026",
    summary:
      "An operating system for small businesses: org-scoped APIs, JWT auth and a typed data layer behind a Next.js frontend, in a monorepo.",
    highlights: [],
    stack: ["Next.js", "Express", "Prisma 7", "PostgreSQL", "Supabase", "JWT"],
    image: asset("projects/smeos.webp"),
    live: "https://REPLACE-ME-smeos.example",
    tint: "#d6e8d4",
  },
  {
    slug: "greenwork",
    title: "GreenWork",
    kind: "Jobs marketplace · AI",
    year: "2026",
    summary:
      "A green jobs marketplace for Nigeria and West Africa, with AI-assisted resume review powered by the Anthropic API.",
    highlights: [],
    stack: ["Next.js 14", "Supabase", "TanStack Query", "Anthropic API"],
    image: asset("projects/greenwork.webp"),
    live: "https://REPLACE-ME-greenwork.example",
    tint: "#bfe3cf",
  },
  {
    slug: "meetric",
    title: "Meetric",
    kind: "AI product",
    year: "2026",
    summary:
      "An AI meeting-intelligence app: paste a transcript or upload a voice note and get a summary, action items with owners and deadlines, decisions and a live task board, with human approval before anything is executed.",
    highlights: ["Transcripts and voice notes", "Human-in-the-loop approval", "Live task board"],
    stack: ["Next.js", "Qwen AI", "AI agents"],
    image: asset("projects/meetric.webp"),
    live: "https://meetric.vercel.app",
    liveLabel: "Live demo",
    code: "https://github.com/howelldevs/Meetric",
    tint: "#d9d2ff",
  },
  {
    slug: "mshd-portal",
    title: "MSHD Student Portal",
    kind: "Client product · Education",
    year: "2026",
    summary:
      "A calm student portal for the MIV School of Healing & Deliverance: sessions, course materials, assignments and progress reports for each cohort.",
    highlights: [],
    stack: ["Next.js 16", "React 19", "TypeScript", "Switch Icons"],
    image: asset("projects/ministry.webp"),
    live: "https://ministry-tau.vercel.app",
    code: "https://github.com/ihemehowell/ministry",
    tint: "#c9a88a",
  },
];

export const packages = [
  {
    name: "switch-icons",
    install: "npm i switch-icons",
    description:
      "React icon library with a consistent 24×24 grid, currentColor, forwardRef and per-icon tree-shaking — plus the fintech icons Africa's products actually need.",
    usedIn: "MSHD Portal · Switch Icons docs",
    npm: "https://www.npmjs.com/package/switch-icons",
    code: "https://github.com/ihemehowell/switchicons",
    snippet: [
      ["k", "import"],
      ["p", " {"],
      ["v", "\n  Naira, BankTransfer, Waybill\n"],
      ["p", "} "],
      ["k", "from"],
      ["s", ' "switch-icons"'],
      ["p", ";"],
    ],
  },
  {
    name: "@ihemehowell/react-utils",
    install: "npm i @ihemehowell/react-utils",
    description:
      "A lean, fully-typed toolkit: 10 production hooks, SSR-safe DOM helpers and formatters for Naira/USD currency, relative time and file sizes. Dual ESM/CJS with CI.",
    usedIn: "Jochenna Thrift",
    npm: "https://www.npmjs.com/package/@ihemehowell/react-utils",
    code: "https://github.com/ihemehowell/react-utils",
    snippet: [
      ["k", "import"],
      ["p", " {"],
      ["v", "\n  useDebounce, formatCurrency\n"],
      ["p", "} "],
      ["k", "from"],
      ["s", ' "@ihemehowell/react-utils"'],
      ["p", ";"],
    ],
  },
] as const;

export const stack = [
  "TypeScript",
  "React 19",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Three.js",
  "Zustand",
  "Framer Motion",
  "Vite",
  "Docker",
  "Vercel",
  "LangChain",
];

export const services = [
  {
    title: "Product frontends",
    body: "Fast, accessible interfaces in React and Next.js — from marketing sites to dashboards that people use every day.",
    tags: ["Next.js", "React", "Tailwind"],
  },
  {
    title: "Full-stack apps",
    body: "APIs, auth and data modelling with Express, Prisma, PostgreSQL and MongoDB — shipped and containerised.",
    tags: ["Node", "Prisma", "Postgres"],
  },
  {
    title: "Design systems & libraries",
    body: "Typed, tree-shakeable component and icon libraries your whole team can build on. Published, versioned, documented.",
    tags: ["npm", "TypeScript", "Docs"],
  },
  {
    title: "Commerce",
    body: "Storefronts with filtering, wishlist, cart and checkout flows tuned for conversion and mobile-first shoppers.",
    tags: ["Checkout", "State", "SEO"],
  },
  {
    title: "AI & interactive",
    body: "LLM-powered features with retrieval, plus real-time 3D and data-viz experiences that make products memorable.",
    tags: ["RAG", "Three.js", "D3"],
  },
];

export const process = [
  { step: "01", title: "Discover", body: "We map goals, users and constraints. You get a clear scope, timeline and fixed milestones." },
  { step: "02", title: "Design", body: "Wireframes to high-fidelity UI, validated early so we build the right thing once." },
  { step: "03", title: "Build", body: "Typed, tested code with weekly preview deploys — you see progress, not promises." },
  { step: "04", title: "Launch & grow", body: "Performance, SEO and analytics checked before launch, then support as you scale." },
];