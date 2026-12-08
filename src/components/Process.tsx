import { steps } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          id="process-title"
          index="04"
          label="How we work"
          title={
            <>
              From idea to launch, <span className="gold-gradient">step by step.</span>
            </>
          }
          sub="A simple, transparent process with a working preview link from the first week."
        />
        <div role="list" className="relative mt-14 grid gap-5 md:grid-cols-4">
          <div aria-hidden className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 md:block" />
          {steps.map((p, i) => (
            <Reveal key={p.step} delay={0.07 * i} className="relative">
              <div role="listitem" className="card card-glow h-full p-6">
                <span className="relative grid h-14 w-14 place-items-center rounded-full border border-line-strong bg-bg font-mono text-lg font-semibold text-accent shadow-[0_0_0_6px_var(--bg)]">
                  {p.step}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
