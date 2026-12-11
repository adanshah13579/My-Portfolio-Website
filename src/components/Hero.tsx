import { profile } from "@/lib/profile";
import { ArrowRight, Pin, WhatsApp } from "./Icons";
import Reveal from "./Reveal";
import TypingRole from "./TypingRole";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pr-4 pl-3 text-sm text-muted">
                <span className="live-dot" aria-hidden /> Available for full-time & freelance
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5">
                <TypingRole />
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-7 text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] font-semibold tracking-[-0.035em]">
              I build web & mobile products{" "}
              <span className="serif text-accent italic">people actually use.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
              <span className="text-ink">{profile.name}</span>, {profile.role.toLowerCase()}. {profile.intro}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-accent">
                See my work <ArrowRight />
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <WhatsApp /> {profile.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-7">
              {profile.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mx-auto w-full max-w-sm lg:max-w-none">
          <figure className="card relative overflow-hidden p-2.5">
            {profile.photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                width={536}
                height={536}
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-[18px] object-cover object-top"
              />
            ) : (
              <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-[18px] bg-gradient-to-b from-surface-2 to-bg p-6 text-center">
                <span className="grid h-24 w-24 place-items-center rounded-3xl border border-line-strong bg-accent/10 font-mono text-3xl font-bold text-accent">
                  AS
                </span>
                <p className="mt-5 font-mono text-xs text-muted">
                  Full-Stack · Mobile · ERP
                </p>
              </div>
            )}
            <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-line bg-bg/70 px-4 py-3 backdrop-blur-md">
              <span>
                <span className="block text-sm font-semibold">{profile.short}</span>
                <span className="flex items-center gap-1 text-xs text-muted">
                  <Pin width={12} height={12} /> Karachi · Remote
                </span>
              </span>
              <span className="font-mono text-xs text-accent">React · Next · RN</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

