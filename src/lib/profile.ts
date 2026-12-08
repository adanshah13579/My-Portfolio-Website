export const WA_NUMBER = "923158260527";
export const wa = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const profile = {
  name: "Shah Software Agency",
  short: "Shah Software",
  badge: "SS",
  role: "Software Agency",
  location: "Delivering worldwide",
  email: "samsshah77@gmail.com",
  phone: "0315 8260527",
  whatsapp: wa("Hi Shah Software Agency, I'd like to discuss a software project!"),
  intro:
    "We design, build and launch high-speed web platforms, React Native mobile apps, multi-vendor marketplaces and custom enterprise ERPs — engineered end-to-end from requirements to production.",
  stats: [
    { value: "20+", label: "Commercial builds" },
    { value: "6", label: "Live on stores & web" },
    { value: "Full-Stack", label: "Web, Mobile & ERP" },
  ],
};

export const categories = [
  { id: "all", label: "All" },
  { id: "live", label: "Live links" },
  { id: "marketplace", label: "Marketplaces" },
  { id: "mobile", label: "Mobile apps" },
  { id: "web", label: "Web & SaaS" },
  { id: "admin", label: "ERP & Admin" },
] as const;

export type Service = {
  num: string;
  kicker: string;
  title: string;
  body: string;
  deliverables: string[];
  tags: string[];
  ctaText: string;
};

export const services: Service[] = [
  {
    num: "01",
    kicker: "Full-Stack Web Engineering",
    title: "Web Apps & SaaS Platforms",
    body: "Custom, high-speed web applications engineered for reliability, SEO, and effortless scaling from MVP to enterprise.",
    deliverables: [
      "Next.js & React dashboards, portals, and SaaS apps",
      "Dynamic PDF reporting, analytics & headless CMS",
      "Type-safe Node.js, Fastify & PostgreSQL / MongoDB APIs",
    ],
    tags: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"],
    ctaText: "Hi Shah Software Agency, I'd like to discuss building a Web App / SaaS platform.",
  },
  {
    num: "02",
    kicker: "App Store & Google Play",
    title: "iOS & Android Mobile Apps",
    body: "Native-feel cross-platform mobile apps engineered from UI prototype all the way to App Store and Google Play launch.",
    deliverables: [
      "Single-codebase React Native & Expo SDK 54 apps",
      "Live GPS maps, push alerts, Apple/Google Sign-In & offline sync",
      "Full store submission, optimization & post-launch updates",
    ],
    tags: ["React Native", "Expo", "Google Maps", "Firebase", "Android"],
    ctaText: "Hi Shah Software Agency, I want to build an iOS & Android mobile app.",
  },
  {
    num: "03",
    kicker: "Commerce, Bidding & Bookings",
    title: "Multi-Vendor Marketplaces",
    body: "End-to-end two-sided platforms where buyers, sellers, and service providers transact securely in real time.",
    deliverables: [
      "Live auctions, service bookings & multi-vendor storefronts",
      "Stripe subscriptions, escrow payments & vendor payouts",
      "Real-time WebSocket / Socket.io chat & KYC admin suites",
    ],
    tags: ["Stripe", "Socket.io", "MongoDB", "Redux", "Next.js"],
    ctaText: "Hi Shah Software Agency, I'm interested in building a Marketplace / Booking platform.",
  },
  {
    num: "04",
    kicker: "Enterprise Operations",
    title: "Custom ERP, POS & Admin Systems",
    body: "Bespoke internal software modeled directly around your real factory, retail, or company workflows.",
    deliverables: [
      "Manufacturing ERP, inventory, POS & automated payroll engines",
      "Granular multi-tier RBAC permissions & immutable audit logs",
      "Executive telemetry dashboards & automated reporting",
    ],
    tags: ["PostgreSQL", "Prisma", "TypeScript", "Zod", "Tailwind CSS"],
    ctaText: "Hi Shah Software Agency, we need a custom ERP / POS or internal operations system.",
  },
  {
    num: "05",
    kicker: "High-Conversion Websites",
    title: "Business & Brand Websites",
    body: "Fast, luxury-grade company websites, hospitality booking sites, and e-commerce storefronts built to convert leads.",
    deliverables: [
      "Hospitality, cafe/restaurant, real estate & brand websites",
      "Pixel-perfect Figma-to-code delivery with smooth animations",
      "Sub-second load speeds tuned for SEO & Core Web Vitals",
    ],
    tags: ["Next.js", "Tailwind CSS", "Figma", "Strapi", "Netlify"],
    ctaText: "Hi Shah Software Agency, I need a professional business / brand website.",
  },
  {
    num: "06",
    kicker: "Architecture & Retainers",
    title: "Backend APIs & Dedicated Team",
    body: "Scalable cloud infrastructure, third-party integrations, and dedicated engineering support to accelerate your roadmap.",
    deliverables: [
      "High-throughput REST & WebSocket APIs with Redis caching",
      "Cloudinary media, Mux video, SendGrid & payment integrations",
      "Ongoing dedicated engineering partner for new features & fixes",
    ],
    tags: ["Fastify", "Express", "Supabase", "Cloudinary", "Node.js"],
    ctaText: "Hi Shah Software Agency, I'd like to discuss Backend APIs or a dedicated engineering retainer.",
  },
];

/** Rolling strip under the hero */
export const marqueeTech = [
  "nextjs", "react", "typescript", "nodejs", "postgresql", "mongodb", "expo", "tailwind", "stripe", "prisma",
  "supabase", "socketio", "redux", "reactquery", "fastify", "express", "figma", "firebase", "zod", "strapi",
  "mui", "shadcn", "googlemaps", "cloudinary", "netlify", "android", "apple",
] as const;

export const skills = [
  {
    group: "Frontend & Web",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "shadcn/ui", "Material UI"],
  },
  {
    group: "Mobile Engineering",
    items: ["React Native", "Expo SDK 54", "Expo Router", "Google Maps & GPS", "Push Notifications", "Apple & Google Auth", "Offline Sync"],
  },
  {
    group: "Backend & Databases",
    items: ["Node.js", "Fastify", "Express.js", "PostgreSQL", "Prisma ORM", "MongoDB", "Supabase", "WebSockets / Socket.io", "Zod"],
  },
  {
    group: "Cloud, Payments & Delivery",
    items: ["Stripe", "JWT & RBAC Security", "Strapi Headless CMS", "AWS S3", "Mux Video", "Netlify / Cloud Deploy", "Figma to Production"],
  },
];

/* ---------- How we work ---------- */
export const steps = [
  { step: "01", title: "Discovery call", body: "We map your goals, users and must-have features, then send a clear scope and timeline." },
  { step: "02", title: "Design & architecture", body: "Screens in Figma and a database and API plan you can review before any code is written." },
  { step: "03", title: "Build in sprints", body: "Weekly demos on a live preview link, so you see progress and steer as we go." },
  { step: "04", title: "Launch & support", body: "We deploy to the web, App Store and Google Play, then stay on for fixes and new features." },
];

/* ---------- Client reviews ---------- */
export type Review = {
  name: string;
  country?: string;
  flag?: string;
  platform: "Fiverr" | "Freelancer" | "Direct";
  rating: number;
  text?: string;
  project?: string;
  duration?: string;
  note?: string;
};

export const reviews: Review[] = [
  {
    name: "Sanjoy Kumar",
    platform: "Direct",
    rating: 4.8,
    text: "I had the pleasure of working with the team, and it was a great experience. They consistently demonstrated strong technical skills across both frontend and backend development, delivering high-quality, scalable, and well-structured solutions.",
    project: "Web Development & Mobile Apps",
    note: "Senior ML Engineer at ZEISS Group",
  },
  {
    name: "Repeat client",
    platform: "Fiverr",
    rating: 5,
    text: "Third time working with this team, and the service was excellent again. Professional team, great communication.",
    duration: "5 days",
    note: "3rd order",
  },
  {
    name: "hsn_rza0",
    country: "United States",
    flag: "🇺🇸",
    platform: "Fiverr",
    rating: 5,
    text: "Excellent collaboration with a professional team, clear communication, and a smooth workflow. It was a pleasure working together.",
    duration: "3 days",
  },
  {
    name: "Surendra Narayan",
    country: "India",
    flag: "🇮🇳",
    platform: "Freelancer",
    rating: 5,
    text: "Excellent work. Wish all the best.",
    project: "React Native app development for my school",
  },
  {
    name: "Surendra Narayan",
    country: "India",
    flag: "🇮🇳",
    platform: "Freelancer",
    rating: 5,
    text: "A very knowledgeable development team. Wish them all the best.",
    project: "YouTube player in React and React Native",
  },
];
