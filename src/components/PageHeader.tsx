import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";

/** Intro block at the top of inner pages (/work, /services). */
export default function PageHeader({ crumb, title, sub, children }: { crumb: string; title: ReactNode; sub: string; children?: ReactNode }) {
  return (
    <header className="relative overflow-hidden pt-32 pb-6 sm:pt-40">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <nav aria-label="Breadcrumb" className="font-mono text-xs text-muted">
            <Link href="/" className="hover:text-accent">
              Home
            </Link>{" "}
            / <span className="text-accent">{crumb}</span>
          </nav>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.4rem,5.4vw,4.4rem)] leading-[1.05] font-bold tracking-[-0.035em]">{title}</h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{sub}</p>
        </Reveal>
        {children}
      </div>
    </header>
  );
}
