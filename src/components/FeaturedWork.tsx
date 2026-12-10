import Link from "next/link";
import { projects } from "@/lib/projects";
import { inferLinkLabel } from "@/lib/studio-client";
import { ArrowRight, ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TechLogo, { iconFor } from "./TechLogo";

/** Hand-picked projects for the home page. Change the slugs to feature different work. */
const FEATURED = ["deals-off-market", "tovopro", "savanna-lodge"];

const categoryLabel: Record<string, string> = {
  marketplace: "Marketplace",
  mobile: "Mobile App",
  web: "Web Platform",
  admin: "ERP & Admin",
};

export default function FeaturedWork() {
  const picks = FEATURED.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            id="work-title"
            index="01"
            label="Featured Work"
            title={
              <>
                Selected projects, <span className="gold-gradient">live today.</span>
              </>
            }
            sub={`A few highlights from ${projects.length}+ products we've designed, built and launched.`}
          />
          <Reveal>
            <Link href="/work/" className="btn btn-ghost min-h-11 px-5 text-sm">
              View all projects <ArrowRight width={16} height={16} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:grid-rows-2">
          {picks.map((p, i) => {
            const big = i === 0;
            const cover = p.cover ?? p.gallery?.[0] ?? null;
            const icons = [...new Set(p.stack.map(iconFor).filter((k) => k !== null))].slice(0, big ? 6 : 4);
            return (
              <Reveal key={p.slug} delay={0.06 * i} className={big ? "lg:row-span-2" : ""}>
                <article className="card card-glow group relative flex h-full flex-col overflow-hidden">
                  {/* visual */}
                  <Link
                    href={`/work/${p.slug}/`}
                    aria-label={`${p.title} case study`}
                    className={`relative block overflow-hidden border-b border-line ${big ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[16/7]"}`}
                  >
                    {cover ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={cover.sm || cover.src} alt={`${p.title} preview`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]" />
                    ) : (
                      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_0%_0%,rgb(231_189_82/0.22),transparent_55%),radial-gradient(90%_80%_at_100%_100%,rgb(91_124_250/0.25),transparent_60%)]">
                        <div aria-hidden className="grid-bg absolute inset-0 opacity-70" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/shah-logo.png" alt="" aria-hidden className="absolute -right-8 -bottom-8 h-48 w-48 object-contain opacity-[0.07] transition-transform duration-700 group-hover:scale-110" />
                        {big && (
                          <ul className="absolute top-16 right-6 left-6 hidden space-y-2.5 sm:block sm:right-8 sm:left-8">
                            {p.features.slice(0, 3).map((f) => (
                              <li key={f} className="flex items-start gap-2.5 text-[0.95rem] leading-snug text-silver">
                                <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-[0.7rem] font-bold text-accent">✓</span>
                                <span className="line-clamp-2">{f}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                          <span className={`gold-gradient font-bold tracking-[-0.03em] ${big ? "text-[clamp(2.4rem,5vw,4rem)]" : "text-4xl"}`}>{p.title}</span>
                          <ul className="mt-4 flex flex-wrap gap-2">
                            {icons.map((k) => (
                              <li key={k} className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-bg/70 backdrop-blur">
                                <TechLogo k={k} size={20} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                    <span className="absolute top-4 left-4 flex items-center gap-1.5 rounded-full border border-line bg-bg/80 px-3 py-1 font-mono text-[0.7rem] text-silver backdrop-blur">
                      {p.link && <span className="live-dot" aria-hidden />}
                      {categoryLabel[p.category] ?? p.category}
                    </span>
                  </Link>

                  {/* text */}
                  <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-xl font-semibold tracking-tight">
                        <Link href={`/work/${p.slug}/`} className="hover:text-accent">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-[0.92rem] leading-relaxed text-muted">{p.summary}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-2 text-xs font-semibold text-accent-ink transition-colors hover:bg-accent-bright">
                          {inferLinkLabel(p.link, p.linkLabel)} <ArrowUpRight width={13} height={13} />
                        </a>
                      )}
                      <Link href={`/work/${p.slug}/`} className="inline-flex items-center gap-1 rounded-full border border-line px-3.5 py-2 text-xs font-medium text-silver transition-colors hover:border-accent/60 hover:text-accent">
                        Case study <ArrowRight width={13} height={13} />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
