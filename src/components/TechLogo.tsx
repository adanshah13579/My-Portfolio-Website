import { tech, type TechKey } from "@/lib/tech-icons";

/** Brand colours that are too dark to see on our navy background are drawn in light ink instead. */
const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255,
    g = (n >> 8) & 255,
    b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
};

export function techColor(k: TechKey) {
  const hex = tech[k].hex;
  return isDark(hex) ? "#eef1f7" : hex;
}

export default function TechLogo({ k, size = 24, className, mono }: { k: TechKey; size?: number; className?: string; mono?: boolean }) {
  const t = tech[k];
  return (
    <svg role="img" aria-label={t.name} width={size} height={size} viewBox="0 0 24 24" className={className} fill={mono ? "currentColor" : techColor(k)}>
      <path d={t.path} />
    </svg>
  );
}

/** Map a free-text stack name (e.g. "Expo SDK 54", "Prisma ORM") to an icon, if we have one. */
const aliases: [RegExp, TechKey][] = [
  [/react native|^react$|react\b/i, "react"],
  [/next/i, "nextjs"],
  [/typescript/i, "typescript"],
  [/javascript/i, "javascript"],
  [/tailwind/i, "tailwind"],
  [/node/i, "nodejs"],
  [/fastify/i, "fastify"],
  [/express/i, "express"],
  [/postgres/i, "postgresql"],
  [/prisma/i, "prisma"],
  [/mongo/i, "mongodb"],
  [/supabase/i, "supabase"],
  [/socket|websocket/i, "socketio"],
  [/stripe/i, "stripe"],
  [/expo/i, "expo"],
  [/redux/i, "redux"],
  [/tanstack|react query/i, "reactquery"],
  [/shadcn/i, "shadcn"],
  [/material ui|\bmui\b/i, "mui"],
  [/\bzod\b/i, "zod"],
  [/strapi/i, "strapi"],
  [/netlify/i, "netlify"],
  [/figma/i, "figma"],
  [/google maps|maps & gps/i, "googlemaps"],
  [/firebase/i, "firebase"],
  [/jwt/i, "jwt"],
  [/cloudinary/i, "cloudinary"],
  [/apple/i, "apple"],
  [/android|play store/i, "android"],
];

export function iconFor(name: string): TechKey | null {
  // "React Native" should not match Next.js etc.; first matching alias wins
  for (const [re, k] of aliases) if (re.test(name)) return k;
  return null;
}
