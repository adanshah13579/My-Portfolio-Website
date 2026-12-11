import { experience, skills } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TechLogo, { iconFor, techColor } from "./TechLogo";

export default function Experience() {
  return (
    <>
      <section id="experience" aria-labelledby="exp-title" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              id="exp-title"
              index="03"
              label="Experience"
              title={
                <>
                  Where I&apos;ve <span className="serif text-accent italic">shipped.</span>
                </>
              }
              sub="Remote teams in the US and Europe, a factory floor in Pakistan, and my own startup."
            />
          </div>
          <ol className="relative border-l border-line">
            {experience.map((e, i) => (
              <li key={e.org + e.role} className="relative pb-12 pl-8 last:pb-0">
                <span aria-hidden className={`absolute top-1.5 -left-[5px] h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-accent" : "border border-line-strong bg-bg"}`} />
                <Reveal delay={0.03 * i}>
                  <p className="font-mono text-xs text-muted">{e.when}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">{e.role}</h3>
                  <p className="text-muted">
                    {e.org} · {e.where}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3 leading-relaxed text-ink/85">
                        <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHead
            id="skills-title"
            index="04"
            label="Toolkit"
            title={
              <>
                The stack I <span className="serif text-accent italic">reach for.</span>
              </>
            }
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={0.04 * i} className="card p-6 sm:p-7">
                <h3 className="label">{g.group}</h3>
                <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {g.items.map((s) => {
                    const k = iconFor(s);
                    const color = k ? techColor(k) : "#c5f82a";
                    return (
                      <li
                        key={s}
                        className="group flex items-center gap-2.5 rounded-2xl border border-line bg-bg/60 px-3 py-2.5 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:bg-surface-2"
                        style={{ ["--glow" as string]: color }}
                      >
                        {k ? (
                          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white/[0.04]">
                            <TechLogo k={k} size={17} />
                          </span>
                        ) : (
                          <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent/10 font-mono text-[0.65rem] font-bold text-accent">
                            {s.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                        <span className="truncate font-medium text-ink/90 group-hover:text-ink">
                          {s}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
