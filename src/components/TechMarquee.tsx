import { marqueeTech } from "@/lib/profile";
import { tech } from "@/lib/tech-icons";
import TechLogo from "./TechLogo";

/** Two rows of technology logos scrolling in opposite directions (pauses on hover). */
export default function TechMarquee() {
  const half = Math.ceil(marqueeTech.length / 2);
  const rows = [marqueeTech.slice(0, half), marqueeTech.slice(half)];
  return (
    <section aria-label="Technologies we use" className="pause-hover border-y border-line bg-surface/40 py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className={`overflow-hidden ${r ? "mt-4" : ""}`}>
          <ul className={`flex w-max gap-3 ${r ? "marquee-rev" : "marquee"}`} style={{ ["--dur" as string]: "48s" } as React.CSSProperties}>
            {[...row, ...row].map((k, i) => (
              <li key={i} aria-hidden={i >= row.length} className="flex items-center gap-2.5 rounded-full border border-line bg-bg/60 py-2 pr-4 pl-2.5 text-sm whitespace-nowrap text-silver">
                <TechLogo k={k} size={20} />
                {tech[k].name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
