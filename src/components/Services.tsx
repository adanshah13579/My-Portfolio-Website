import { services, wa } from "@/lib/profile";
import { ArrowUpRight, WhatsApp } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TechLogo, { iconFor } from "./TechLogo";

export const glyphs = [
  // 01 Web & SaaS
  <path key="w" d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-13ZM3 9h18M9 13l-2 2 2 2M15 13l2 2-2 2M13 12l-2 6" />,
  // 02 Mobile
  <path key="m" d="M7.5 2.5h9A1.5 1.5 0 0 1 18 4v16a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V4a1.5 1.5 0 0 1 1.5-1.5ZM10.5 18.5h3M9 6h6v8H9z" />,
  // 03 Marketplace
  <path key="k" d="M4 9.5 5.5 4h13L20 9.5M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5 11.5V20h14v-8.5M10 20v-5h4v5" />,
  // 04 ERP & POS
  <path key="e" d="M4 20V10M10 20V4M16 20v-7M22 20H2M4 10l6-6 6 9 5-5" />,
  // 05 Brand & Business Websites
  <path key="b" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />,
  // 06 APIs & Dedicated Team
  <path key="a" d="M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7Zm0 10a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v0a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v0ZM8 8h.01M8 17h.01" />,
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHead
            id="services-title"
            index="01"
            label="Agency Services"
            title={
              <>
                What we <span className="gold-gradient">design, build & ship.</span>
              </>
            }
            sub="Full-cycle software engineering under one roof — from product scoping and UI design to production web, mobile, and ERP systems."
          />
          <Reveal>
            <a
              href={wa("Hi Shah Software Agency, I'd like to discuss a custom software project and get a quote.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost min-h-11 px-5 text-sm"
            >
              <WhatsApp width={16} height={16} /> Get a free quote
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal
              key={s.num}
              id={`service-${s.num}`}
              delay={0.04 * i}
              className="card card-glow group relative flex h-full scroll-mt-24 flex-col overflow-hidden p-6 sm:p-7"
            >
              {/* Subtle top gold hover sheen */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-accent/0 blur-3xl transition-colors duration-500 group-hover:bg-accent/15"
              />

              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line-strong bg-gradient-to-b from-accent/20 to-accent/5 text-accent">
                  <svg
                    width="23"
                    height="23"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.65"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {glyphs[i % glyphs.length]}
                  </svg>
                </span>
                <span className="rounded-full border border-line bg-bg/60 px-2.5 py-1 font-mono text-[0.68rem] text-silver">
                  {s.num}
                </span>
              </div>

              <p className="mt-5 font-mono text-[0.7rem] tracking-wider uppercase text-accent">
                {s.kicker}
              </p>
              <h3 className="mt-1.5 text-xl font-bold tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted">
                {s.body}
              </p>

              {/* Deliverables checklist */}
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[0.87rem] text-ink/90">
                {s.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 leading-snug">
                    <span
                      aria-hidden
                      className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/15 text-[0.65rem] font-bold text-accent"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="min-h-5 flex-1" />

              {/* Stack pills */}
              <ul className="mt-5 flex flex-wrap gap-1.5">
                {s.tags.map((t) => {
                  const k = iconFor(t);
                  return (
                    <li key={t} className="chip gap-1.5 text-[0.72rem]">
                      {k && <TechLogo k={k} size={12} />}
                      {t}
                    </li>
                  );
                })}
              </ul>

              {/* Per-service CTA */}
              <div className="mt-5 border-t border-line pt-4">
                <a
                  href={wa(s.ctaText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:text-ink"
                >
                  Request quote for this service
                  <ArrowUpRight width={15} height={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Agency engagement banner */}
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-line-strong bg-gradient-to-r from-surface via-surface-2/80 to-surface p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-xs tracking-wider uppercase text-accent">
              Flexible Engagement Models
            </p>
            <p className="mt-1.5 text-lg font-semibold text-ink sm:text-xl">
              Fixed-price MVP builds, full product launches, or dedicated monthly engineering teams.
            </p>
            <p className="mt-1 text-sm text-muted">
              Tell us what you want to build — we&apos;ll share a clear scope, timeline, and estimate within 24 hours.
            </p>
          </div>
          <a
            href={wa("Hi Shah Software Agency, I'd like to book a quick scoping call for my project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent shrink-0"
          >
            <WhatsApp width={17} height={17} /> Book Free Scoping Call
          </a>
        </Reveal>
      </div>
    </section>
  );
}
