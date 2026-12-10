import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function SectionHead({ index, label, title, sub, id }: { index: string; label: string; title: ReactNode; sub?: string; id: string }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="label">
        <span className="text-accent">{index}</span> / {label}
      </p>
      <h2 id={id} className="mt-3 text-[clamp(1.85rem,4vw,3rem)] leading-[1.15] font-bold tracking-[-0.02em]">
        {title}
      </h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-muted">{sub}</p>}
    </Reveal>
  );
}
