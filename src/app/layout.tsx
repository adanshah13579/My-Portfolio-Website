import "@fontsource-variable/geist";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import type { Metadata, Viewport } from "next";
import { profile } from "@/lib/profile";

const SITE = "https://portfolio-adan-shah.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s · ${profile.short}`,
  },
  description: profile.intro,
  keywords: [
    "Adan Shah",
    "Frontend Engineer",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "React Native",
    "Karachi",
    "Remote",
  ],
  openGraph: {
    type: "website",
    url: SITE,
    title: `${profile.name} — ${profile.role}`,
    description: profile.intro,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-accent px-4 py-2 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}

