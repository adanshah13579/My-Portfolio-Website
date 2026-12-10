import Link from "next/link";
import { profile } from "@/lib/profile";
import type { TechKey } from "@/lib/tech-icons";
import { ArrowRight, WhatsApp } from "./Icons";
import Reveal from "./Reveal";
import TechLogo from "./TechLogo";

const inner: TechKey[] = ["react", "nextjs", "nodejs", "typescript", "postgresql", "expo"];
const outer: TechKey[] = ["tailwind", "mongodb", "stripe", "prisma", "supabase", "socketio", "figma", "redux"];

/** One ring of icons that slowly orbits the logo; each icon counter-rotates so it stays upright. */
function Ring({ items, radius, dur, reverse }: { items: TechKey[]; radius: number; dur: number; reverse?: boolean }) {
  const style = { ["--dur" as string]: `${dur}s` } as React.CSSProperties;
  return (
    <div aria-hidden className={`absolute inset-0 ${reverse ? "orbit-rev" : "orbit"}`} style={style}>
      <div className="absolute top-1/2 left-1/2 rounded-full border border-dashed border-line" style={{ width: radius * 2, height: radius * 2, marginLeft: -radius, marginTop: -radius }} />
      {items.map((k, i) => {
        const a = (i / items.length) * Math.PI * 2;
        return (
          <div key={k} className="absolute top-1/2 left-1/2" style={{ transform: `translate(${Math.cos(a) * radius}px, ${Math.sin(a) * radius}px)` }}>
            <div className={reverse ? "orbit" : "orbit-rev"} style={style}>
              <div className="-mt-6 -ml-6 grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface/90 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.8)] backdrop-blur">
                <TechLogo k={k} size={24} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-surface/80 py-1.5 pr-4 pl-3 text-sm text-silver">
              <span className="live-dot" aria-hidden /> Software Agency
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-7 text-[clamp(2.4rem,5.6vw,4.6rem)] leading-[1.05] font-bold tracking-[-0.035em]">
              We build software that <span className="gold-gradient">grows your business.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                <WhatsApp /> Start your project
              </a>
              <Link href="/work/" className="btn btn-ghost">
                See our work <ArrowRight />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-7">
              <a href="#reviews" className="group flex items-center gap-3">
                <span className="flex text-accent" aria-hidden>
                  {"★★★★★"}
                </span>
                <span className="text-sm text-muted group-hover:text-ink">
                  Top-rated by global clients on <span className="font-semibold text-ink">Fiverr, Freelancer & Direct</span>
                </span>
              </a>
              <dl className="flex gap-8">
                {profile.stats.slice(0, 2).map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="gold-gradient text-2xl leading-none font-bold">{s.value}</dd>
                    <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        {/* logo with orbiting technologies */}
        <Reveal delay={0.1} className="flex h-[330px] items-center justify-center sm:h-[470px]">
          <div className="relative h-[460px] w-[460px] shrink-0 scale-[0.7] sm:scale-100">
            <div aria-hidden className="absolute inset-[18%] rounded-full bg-accent/15 blur-[70px]" />
            <div aria-hidden className="absolute inset-[30%] rounded-full bg-blue/20 blur-[60px]" />
            <Ring items={outer} radius={205} dur={70} />
            <Ring items={inner} radius={128} dur={46} reverse />
            <div className="absolute top-1/2 left-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-line-strong bg-gradient-to-b from-surface-2 to-bg shadow-[0_30px_80px_-30px_rgb(231_189_82/0.5)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/shah-logo.png" alt="Shah Software Agency" width={96} height={96} className="h-24 w-24 object-contain" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
