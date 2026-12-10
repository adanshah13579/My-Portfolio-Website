import { skills } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TechLogo, { iconFor, techColor } from "./TechLogo";

/** Tech stack: each technology as a tile with its brand logo; the tile glows in the brand colour on hover. */
export default function Experience() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          id="skills-title"
          index="03"
          label="Tech Stack"
          title={
            <>
              Modern stack, <span className="gold-gradient">battle-tested.</span>
            </>
          }
          sub="Proven, maintainable technologies that keep load times low and products easy to grow."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={0.05 * i} className="card p-6 sm:p-7">
              <h3 className="label">{g.group}</h3>
              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {g.items.map((s) => {
                  const k = iconFor(s);
                  const c = k ? techColor(k) : "var(--accent)";
                  return (
                    <li
                      key={s}
                      style={{ ["--c" as string]: c } as React.CSSProperties}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-bg/50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--c)_55%,transparent)] hover:shadow-[0_12px_30px_-16px_var(--c)]"
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[color-mix(in_srgb,var(--c)_12%,transparent)]">
                        {k ? (
                          <TechLogo k={k} size={22} />
                        ) : (
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--c)" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                            <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
                          </svg>
                        )}
                      </span>
                      <span className="text-[0.88rem] leading-tight text-silver group-hover:text-ink">{s}</span>
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
