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
  photo: "", // Upload your portrait to Cloudinary and paste URL here if desired
  github: "https://github.com/adanshah13579",
  linkedin: "https://www.linkedin.com/in/syed-adan-murad-shah-16925a279",
  whatsapp: wa("Hi Adan, I'm reaching out about a project!"),
  intro:
    "I build fast, production-grade web apps, React Native mobile apps and the backends behind them — from on-site requirement gathering to schema design, UI and deployment.",
  stats: [
    { value: "2+", label: "Years commercial" },
    { value: "15+", label: "Web & mobile products" },
    { value: "6", label: "Live in production" },
  ],
};

export const categories = [
  { id: "all", label: "All" },
  { id: "web", label: "Web apps" },
  { id: "marketplace", label: "Marketplaces" },
  { id: "mobile", label: "Mobile" },
  { id: "admin", label: "Dashboards" },
] as const;

/** Products that are live right now — the strongest proof on the page. */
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
    stack: "Expo · MongoDB · Socket.io · Maps · i18n",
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
    stack: "Next.js · Express · MongoDB · SendGrid",
  },
  {
    name: "Sara Textile ERP",
    what: "Plant operations ERP in daily use",
    role: "Full-stack developer, on-site",
    where: "Private (NDA)",
    href: null,
    stack: "Next.js · Prisma · PostgreSQL · RBAC",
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
    role: "Frontend Engineer",
    org: "SkySol Technologies",
    where: "Remote",
    when: "May 2025 — Present",
    points: [
      "Core features for live client platforms including Savanna Lodge and Deals Off Market",
      "Pixel-perfect Figma-to-React delivery with international teams, plus code reviews",
      "Rendering, routing and asset-loading work for better Core Web Vitals",
    ],
  },
  {
    role: "Frontend Developer",
    org: "Ayzenn Technologies",
    where: "Pakistan",
    when: "Jan 2025 — Jun 2025",
    points: [
      "Production MERN apps with Material UI",
      "Video player integration, categorised feeds and responsive streaming UIs",
      "Type-safe wiring between UI and REST endpoints",
    ],
  },
  {
    role: "Full-Stack Developer",
    org: "Movmi LLC",
    where: "Texas, USA · Remote",
    when: "Oct 2024 — Dec 2024",
    points: [
      "PERN-stack digital products marketplace with Tailwind, shadcn/ui and Redux Toolkit",
      "Faceted search, free-tier filters and secure download tokens",
      "Cart lifecycle, checkout validation and creator analytics",
    ],
  },
  {
    role: "Founder & Lead Engineer",
    org: "Ghar Se",
    where: "Own startup",
    when: "2024 — Present",
    points: [
      "Designed, built and shipped the app, backend and ops dashboard end-to-end",
      "Live on Google Play",
    ],
  },
  {
    role: "BS Software Engineering",
    org: "COMSATS University Islamabad",
    where: "Abbottabad Campus",
    when: "2020 — 2024",
    points: ["Software architecture, databases, distributed computing, algorithms and OOSE"],
  },
];

export const skills = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux Toolkit", "TanStack Query", "Material UI", "shadcn/ui", "Framer Motion"] },
  { group: "Mobile", items: ["React Native", "Expo SDK 54", "Expo Router", "Push notifications", "Maps & GPS", "Apple / Google sign-in", "Offline sync"] },
  { group: "Backend & data", items: ["Node.js", "Express", "Fastify", "PostgreSQL", "Prisma", "MongoDB", "Supabase", "Zod", "WebSockets", "Socket.io"] },
  { group: "Product & delivery", items: ["Stripe", "JWT / RBAC", "Strapi CMS", "AWS S3", "Git & GitHub", "Figma to code", "Remote teams"] },
];

