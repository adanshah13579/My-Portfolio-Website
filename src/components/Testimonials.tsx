import { reviews, type Review } from "@/lib/profile";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";

const platformStyle: Record<Review["platform"], string> = {
  Fiverr: "text-[#1dbf73] border-[#1dbf73]/40 bg-[#1dbf73]/10",
  Freelancer: "text-[#29b2fe] border-[#29b2fe]/40 bg-[#29b2fe]/10",
  Direct: "text-accent border-accent/40 bg-accent/10",
};

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1.5" aria-label={`${rating} out of 5 stars`}>
      <span className="relative text-lg leading-none tracking-[0.1em]" aria-hidden>
        <span className="text-line">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden text-accent" style={{ width: `${(rating / 5) * 100}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="text-sm font-semibold text-ink">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHead
            id="reviews-title"
            index="02"
            label="Client reviews"
            title={
              <>
                What clients <span className="serif text-accent italic">say.</span>
              </>
            }
            sub="Verified feedback from international clients across web, mobile and full-stack deliveries."
          />
          <Reveal className="flex flex-wrap gap-2">
            {(["Direct", "Fiverr", "Freelancer"] as const).map((p) => (
              <span key={p} className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold ${platformStyle[p]}`}>
                {p}
              </span>
            ))}
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={0.05 * i} className="h-full">
              <figure className="card card-glow relative flex h-full flex-col p-6">
                <svg aria-hidden width="38" height="38" viewBox="0 0 24 24" className="absolute top-5 right-5 text-accent/15" fill="currentColor">
                  <path d="M4 17.5V12c0-3.6 1.8-6 5.3-7l.7 1.6C8 7.4 7.2 8.8 7.1 10.5H10v7H4Zm10 0V12c0-3.6 1.8-6 5.3-7l.7 1.6c-2 .8-2.8 2.2-2.9 3.9H20v7h-6Z" />
                </svg>
                <Stars rating={r.rating} />
                {r.text && (
                  <blockquote className="mt-4 text-[0.98rem] leading-relaxed text-ink">&ldquo;{r.text}&rdquo;</blockquote>
                )}
                {r.project && <p className="mt-3 text-sm text-muted">Project: {r.project}</p>}
                <div className="min-h-5 flex-1" />
                {(r.duration || r.note) && (
                  <ul className="mt-4 mb-5 flex flex-wrap gap-1.5">
                    {r.duration && <li className="chip">{r.duration}</li>}
                    {r.note && <li className="chip border-accent/40 text-accent">{r.note}</li>}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-b from-accent/25 to-accent/5 font-semibold text-accent">
                      {r.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{r.name}</p>
                      <p className="truncate text-xs text-muted">
                        {r.flag && <span aria-hidden>{r.flag} </span>}
                        {r.country ?? "Verified client"}
                      </p>
                    </div>
                  </div>
                  <span className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold ${platformStyle[r.platform]}`}>
                    {r.platform}
                  </span>
                </div>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

