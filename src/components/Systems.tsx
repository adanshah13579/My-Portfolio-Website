import { systems, wa } from "@/lib/profile";
import { Lock, WhatsApp } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import TechLogo, { iconFor } from "./TechLogo";

export default function Systems() {
  return (
    <section aria-labelledby="systems-title" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          id="systems-title"
          index="05"
          label="Under the hood"
          title={
            <>
              Systems I architected <span className="serif text-accent italic">end to end.</span>
            </>
          }
          sub="Source code lives in private client repositories under NDA. Here is what I built and how. Ask for a private walkthrough."
        />

        <div className="mt-14 space-y-5">
          {systems.map((s, i) => (
            <Reveal key={s.name} delay={0.04 * i}>
              <article className="card grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.9fr_1.1fr]">
                <div>
                  <p className="flex items-center gap-2 font-mono text-xs text-accent">
                    <Lock width={13} height={13} /> {s.tag}
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech stack">
                    {s.stack.map((t) => {
                      const k = iconFor(t);
                      return (
                        <li key={t} className="chip gap-1.5">
                          {k && <TechLogo k={k} size={13} />}
                          {t}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <ul className="space-y-3 self-center">
                  {s.points.map((p, j) => (
                    <li key={p} className="flex gap-4 rounded-2xl border border-line bg-bg/40 p-4">
                      <span className="font-mono text-xs text-accent">{String(j + 1).padStart(2, "0")}</span>
                      <span className="leading-relaxed">{p}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-line-strong p-6">
          <p className="text-muted">Want the schema diagrams and a code walkthrough for any of these?</p>
          <a href={wa("Hi Adan, I'd like a private walkthrough of one of your enterprise systems.")} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <WhatsApp /> Request a walkthrough
          </a>
        </Reveal>
      </div>
    </section>
  );
}

