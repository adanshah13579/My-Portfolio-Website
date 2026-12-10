import Link from "next/link";
import { services } from "@/lib/profile";
import { ArrowRight, ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import { glyphs } from "./Services";

/** Compact services grid for the home page; full details live on /services. */
export default function ServicesOverview() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            id="services-title"
            index="02"
            label="What We Do"
            title={
              <>
                Everything you need to <span className="gold-gradient">launch & grow.</span>
              </>
            }
            sub="One team for design, engineering and launch, across web, mobile and internal systems."
          />
          <Reveal>
            <Link href="/services/" className="btn btn-ghost min-h-11 px-5 text-sm">
              All services <ArrowRight width={16} height={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={0.04 * i} className="h-full">
                <Link href={`/services/#service-${s.num}`} className="card card-glow group flex h-full items-start gap-4 p-5 sm:p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line-strong bg-gradient-to-b from-accent/20 to-accent/5 text-accent">
                    <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {glyphs[i % glyphs.length]}
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-mono text-[0.66rem] tracking-wider text-accent uppercase">{s.kicker}</span>
                    <span className="mt-1 block text-lg leading-snug font-semibold tracking-tight">{s.title}</span>
                  </span>
                  <ArrowUpRight width={18} height={18} className="mt-1 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
