export const WA_NUMBER = "923255246937";
export const wa = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const profile = {
  name: "Syed Adan Murad Shah",
  short: "Adan Shah",
  role: "Senior Frontend & Full-Stack Engineer",
  location: "Karachi, Pakistan · Remote worldwide",
  email: "adanshah13579@gmail.com",
  phone: "0325 5246937",
  photo: "/adan.jpg",
  github: "https://github.com/adanshah13579",
  linkedin: "https://www.linkedin.com/in/syed-adan-murad-shah-16925a279",
  whatsapp: wa("Hi Adan, I'm reaching out about a project!"),
  intro:
    "I build fast, production-grade web apps, React Native mobile apps and the backends behind them — from on-site requirement gathering to schema design, UI and deployment.",
  stats: [
    { value: "3+", label: "Years commercial" },
    { value: "20+", label: "Web & mobile products" },
    { value: "15+", label: "Live in production" },
  ],
};

export const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web apps" },
  { id: "marketplace", label: "Marketplaces" },
  { id: "mobile", label: "Mobile" },
  { id: "admin", label: "Dashboards" },
] as const;

/** Products that are live in production — the strongest proof on the page. */
export const live = [
  {
    name: "Ghar Se",
    what: "Marketplace for home-based women entrepreneurs",
    role: "Founder & lead engineer",
    where: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.gharse.marketplace",
    stack: "Expo 54 · Fastify · PostgreSQL · WebSockets",
  },
  {
    name: "Tovopro",
    what: "Local services booking marketplace",
    role: "Full-stack engineer",
    where: "App Store",
    href: "https://apps.apple.com/us/app/tovopro/id6757845220",
    stack: "React Native · Express · Stripe · Socket.io",
  },
  {
    name: "MarketShaft",
    what: "Location-based multi-vendor marketplace",
    role: "Full-stack engineer",
    where: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.marketshaft.app&hl=en",
    stack: "Expo · Prisma · Socket.io · Maps · i18n",
  },
  {
    name: "Savanna Lodge",
    what: "Luxury safari lodge booking website",
    role: "Full-stack engineer",
    where: "savannalodge.com",
    href: "https://savannalodge.com/",
    stack: "Next.js SSR · Strapi · AWS S3 · Mux",
  },
  {
    name: "Deals Off Market",
    what: "Off-market real estate investment platform",
    role: "Full-stack engineer",
    where: "dealsoffmarket.com",
    href: "https://dealsoffmarket.com/",
    stack: "Next.js · Express · MongoDB · Redis · SendGrid",
  },
  {
    name: "HouseMade",
    what: "Real estate & on-demand home services ecosystem",
    role: "Full-stack engineer",
    where: "housemade.netlify.app",
    href: "https://housemade.netlify.app/",
    stack: "React Native Expo · Express · Prisma · Socket.io",
  },
  {
    name: "DriveBids & AutoBidss",
    what: "Real-time car auction web, mobile & admin suite",
    role: "Full-stack developer",
    where: "car-bidding-platform.netlify.app",
    href: "https://car-bidding-platform.netlify.app/",
    stack: "React · Expo · Node.js · MongoDB · WebSockets",
  },
  {
    name: "Movmi",
    what: "PERN-stack digital creator marketplace",
    role: "Full-stack developer (USA)",
    where: "Live showcase",
    href: "https://lnkd.in/dKS-7Czr",
    stack: "PostgreSQL · Express · React · Redux · shadcn/ui",
  },
  {
    name: "JoinHPM",
    what: "Web platform & client onboarding portal",
    role: "Frontend engineer",
    where: "joinhpm.netlify.app",
    href: "https://joinhpm.netlify.app/",
    stack: "React · TypeScript · Tailwind CSS",
  },
  {
    name: "Luxevia",
    what: "Modern luxury brand & e-commerce storefront",
    role: "Frontend engineer",
    where: "luxevia-372.netlify.app",
    href: "https://luxevia-372.netlify.app/",
    stack: "React · Tailwind CSS · E-Commerce UI",
  },
  {
    name: "Coffee Shop & Bakery",
    what: "Cafe menu, ordering & hospitality website",
    role: "Full-stack developer",
    where: "coffee-shop-bakery.netlify.app",
    href: "https://coffee-shop-bakery.netlify.app/",
    stack: "React · Tailwind CSS · Responsive Web",
  },
  {
    name: "Sara Textile ERP",
    what: "Plant operations ERP in daily factory use",
    role: "Full-stack ERP architect, on-site",
    where: "Live Plant (NDA)",
    href: null,
    stack: "Next.js · Prisma · PostgreSQL · RBAC",
  },
  {
    name: "NetizensChoice",
    what: "Community & verified sentiment voting platform",
    role: "Full-stack engineer",
    where: "Production (NDA)",
    href: null,
    stack: "Expo · React Vite · Express · Prisma · Zod",
  },
  {
    name: "Thinkerth",
    what: "AI-driven educational assessment SaaS",
    role: "Full-stack engineer",
    where: "Production (NDA)",
    href: null,
    stack: "Next.js · TypeScript · React PDF · Recharts",
  },
  {
    name: "CramQuest",
    what: "60fps gamified mobile EdTech platform",
    role: "Mobile engineer",
    where: "Production (NDA)",
    href: null,
    stack: "Expo · FlashList · Reanimated · Firebase",
  },
];

/** Deep-dive systems from the technical dossier, code under NDA. */
export const systems = [
  {
    name: "Sara Textile Industrial ERP",
    tag: "Live ERP · on-site requirements",
    body: "Manufacturing ERP for a working textile plant. I gathered requirements on the factory floor daily for a month, then modelled looms, warp beams and yarn movements.",
    points: [
      "Multi-tier RBAC matrix with immutable permission audit log and login throttling",
      "Same-day dual quality runs with backdated edits, so supervisors log output without stopping a shift",
      "Monthly payroll engine for attendance, advance loans and floor deductions",
    ],
    stack: ["Next.js App Router", "TypeScript", "Prisma", "PostgreSQL", "Zod", "Radix UI"],
  },
  {
    name: "Ghar Se Marketplace",
    tag: "Founder · live on Google Play",
    body: "Hyperlocal marketplace that lets women running home food and craft businesses open a digital storefront and sell to neighbours.",
    points: [
      "Expo SDK 54 app with Expo Router and TanStack Query caching",
      "Fastify backend with repository pattern, Zod-typed routes and Swagger docs",
      "Native WebSocket layer for live order status and buyer–seller chat",
      "React + Vite ops dashboard for KYC, disputes and orders",
    ],
    stack: ["React Native", "Fastify", "PostgreSQL", "Supabase", "WebSockets"],
  },
  {
    name: "Tovopro Field Services",
    tag: "SkySol Technologies · App Store",
    body: "Service marketplace where customers book cleaning, repairs and renovation, and providers manage leads, chats and subscriptions.",
    points: [
      "Stripe subscription plans and payments for providers",
      "Live technician GPS tracking and dispatch over Socket.io",
      "Apple, Google and OTP phone sign-in",
      "Google Places autocomplete and react-native-maps",
    ],
    stack: ["React Native", "Express", "MongoDB", "Stripe", "Socket.io"],
  },
];

export const experience = [
  {
    role: "Senior Frontend & Full-Stack Engineer",
    org: "SkySol Technologies",
    where: "Remote",
    when: "May 2025 — Present",
    points: [
      "Core engineering across live client platforms including Savanna Lodge (Next.js SSR, Strapi, AWS S3, Mux), Deals Off Market (Next.js, Express, Redis, PDF reports, SendGrid), Tovopro (App Store), and MarketShaft (Google Play)",
      "Built cross-platform mobile and web ecosystems including HouseMade, NetizensChoice, and CramQuest (60fps FlashList + Reanimated)",
      "Led pixel-perfect Figma-to-React/Next.js delivery, PR code reviews, and Core Web Vitals optimization across international teams",
    ],
  },
  {
    role: "Full-Stack ERP Architect (Freelance)",
    org: "Sara Textile Manufacturing Plant",
    where: "On-site & Remote · Pakistan",
    when: "2024 — Present",
    points: [
      "Gathered requirements directly on the weaving factory floor daily for a month to model looms, warp beams, and yarn movements accurately",
      "Engineered a live Next.js App Router + PostgreSQL + Prisma ERP with granular multi-tier RBAC, immutable PermissionAuditLog, and LoginThrottle",
      "Built same-day dual-shift quality runs and an automated monthly payroll engine for attendance, advances, and floor deductions",
    ],
  },
  {
    role: "MERN & Full-Stack Developer",
    org: "Ayzenn Technologies",
    where: "On-site · Pakistan",
    when: "Jan 2025 — Jun 2025",
    points: [
      "Engineered DriveBids & AutoBidss — a real-time WebSocket car auction ecosystem spanning web, Expo mobile app, and operations admin panel",
      "Delivered Dare Me live streaming UI, Sound Admin (Recharts listener telemetry & catalog CMS), and EMS Arabic (Google Maps GPS dispatch)",
      "Built responsive Material UI interfaces and type-safe REST & WebSocket integrations",
    ],
  },
  {
    role: "Full-Stack Developer",
    org: "Movmi LLC",
    where: "Texas, USA · Remote",
    when: "Oct 2024 — Dec 2024",
    points: [
      "Engineered a PERN-stack digital creator marketplace with PostgreSQL, Express, React, Node.js, Redux Toolkit, Tailwind CSS, and shadcn/ui",
      "Built faceted sub-category search, free-tier filters, popularity rankings, and token-protected digital downloads",
      "Implemented complete cart lifecycle, checkout validation, and creator payout analytics",
    ],
  },
  {
    role: "Founder & Lead Full-Stack Engineer",
    org: "Ghar Se",
    where: "Own Startup · Live on Google Play",
    when: "2024 — Present",
    points: [
      "Architected, built, and published the hyperlocal marketplace app for home-based entrepreneurs using Expo SDK 54, Expo Router, and TanStack Query",
      "Built the Fastify + PostgreSQL backend (Repository Pattern, Zod validation, Swagger docs) with a native WebSocket layer for live orders & chat",
      "Created the React + Vite operations console for seller KYC onboarding, disputes, and order tracking",
    ],
  },
  {
    role: "Independent Full-Stack Consultant",
    org: "Global Client Deliveries (Fiverr, Freelancer & Direct)",
    where: "US, Europe & Asia · Remote",
    when: "2024 — Present",
    points: [
      "Delivered Soft Market (real estate marketplace), Zuzi (Hebrew RTL resale store), Camper Dollar (RV fleet rental & digital handover), and Thinkerth (Next.js assessment SaaS with dynamic PDF reports)",
      "Shipped ptflash (Angular + Ionic Capacitor offline medical study app) and Color-Full (Next.js + Sanity CMS design tool)",
      "Maintained 4.8–5.0★ client ratings with repeat engagements across web, mobile, and backend engineering",
    ],
  },
  {
    role: "BS Software Engineering",
    org: "COMSATS University Islamabad",
    where: "Abbottabad Campus",
    when: "2020 — 2024",
    points: [
      "Core coursework in software architecture, relational databases, distributed computing, algorithms, and object-oriented software engineering",
    ],
  },
];

export const marqueeTech = [
  "nextjs", "react", "typescript", "nodejs", "postgresql", "mongodb", "expo", "tailwind", "stripe", "prisma",
  "supabase", "socketio", "redux", "reactquery", "fastify", "express", "figma", "firebase", "zod", "strapi",
  "mui", "shadcn", "googlemaps", "cloudinary", "netlify", "android", "apple",
] as const;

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
    text: "I had the pleasure of working with Syed Adan, and it was a great experience. He consistently demonstrated strong technical skills across both frontend and backend development, delivering high-quality, scalable, and well-structured solutions.",
    project: "Web Development & Mobile Apps",
    note: "Senior ML Engineer at ZEISS Group",
  },
  {
    name: "Repeat client",
    platform: "Fiverr",
    rating: 5,
    text: "Third time working with this seller, and the service was excellent again. Professional team, great communication.",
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
    text: "Syed is a knowledgeable developer. I wish him all the best.",
    project: "YouTube player in React and React Native",
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "Material UI", "shadcn/ui", "Framer Motion"] },
  { group: "Mobile", items: ["React Native", "Expo SDK 54", "Expo Router", "Push notifications", "Maps & GPS", "Apple / Google sign-in", "Offline sync"] },
  { group: "Backend & data", items: ["Node.js", "Express", "Fastify", "PostgreSQL", "Prisma", "MongoDB", "Supabase", "Zod", "WebSockets", "Socket.io"] },
  { group: "Product & delivery", items: ["Stripe", "JWT / RBAC", "Strapi CMS", "AWS S3", "Git & GitHub", "Figma to code", "Remote teams"] },
];

