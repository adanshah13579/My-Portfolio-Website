import { live } from "@/lib/profile";
import { ArrowUpRight, Lock } from "./Icons";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

export default function LiveApps() {
  return (
    <section id="live" aria-labelledby="live-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          id="live-title"
          index="01"
          label="In production"
          title={
            <>
              Shipped and <span className="serif text-accent italic">live</span> today.
            </>
          }
          sub="Real products with real users. Open them in the store or the browser."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {live.map((a, i) => {
            const inner = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <span className="flex items-center gap-2 font-mono text-xs text-muted">
                    {a.href ? <span className="live-dot" aria-hidden /> : <Lock width={13} height={13} />}
                    {a.where}
                  </span>
                  {a.href && <ArrowUpRight className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />}
                </div>
                <h3 className="mt-8 text-2xl font-semibold tracking-tight">{a.name}</h3>
                <p className="mt-1.5 text-muted">{a.what}</p>
                <p className="mt-6 text-sm text-ink/80">{a.role}</p>
                <p className="mt-1 font-mono text-xs text-muted">{a.stack}</p>
              </>
            );
            return (
              <li key={a.name} className="bg-bg">
                <Reveal delay={0.04 * i} className="h-full">
                  {a.href ? (
                    <a href={a.href} target="_blank" rel="noopener noreferrer" className="group block h-full p-7 transition-colors hover:bg-surface sm:p-8">
                      {inner}
                    </a>
                  ) : (
                    <div className="h-full p-7 sm:p-8">{inner}</div>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

