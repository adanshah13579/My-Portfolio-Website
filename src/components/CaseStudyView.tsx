"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { profile, wa, WA_NUMBER } from "@/lib/profile";
import { inferLinkLabel, IS_DEV } from "@/lib/studio-client";
import type { Project } from "@/lib/types";
import Gallery from "./Gallery";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Edit,
  Figma,
  LinkIcon,
  Phone,
  Upload,
  WhatsApp,
} from "./Icons";
import Pic from "./Pic";
import ProjectEditorModal from "./ProjectEditorModal";
import Reveal from "./Reveal";

export default function CaseStudyView({
  initialProject,
  nextProject,
}: {
  initialProject: Project;
  nextProject: Project;
}) {
  const router = useRouter();
  const [p, setP] = useState<Project>(initialProject);
  const [editing, setEditing] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const cover = p.cover ?? p.gallery?.[0] ?? null;
  const tall = cover ? cover.h > cover.w : false;
  const extraScreens = (p.gallery ?? []).filter((g) => g.src !== cover?.src);
  const linkText = inferLinkLabel(p.link, p.linkLabel);

  return (
    <>
      <article className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/work/"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
            >
              <ArrowLeft width={16} height={16} /> All projects
            </Link>

            {IS_DEV && (
              <div className="flex flex-wrap items-center gap-2">
                {savedNotice && (
                  <span className="font-mono text-xs text-accent">
                    Saved to project files ✓
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="btn btn-ghost min-h-10 px-4 text-xs"
                >
                  <Edit width={14} height={14} /> Upload Image / Edit Link
                </button>
              </div>
            )}
          </div>

          <p className="label mt-10">{p.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-6">
            <h1 className="text-[clamp(2.2rem,5.5vw,4.2rem)] leading-[1.1] font-bold tracking-[-0.02em]">
              {p.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  Open {linkText} <ArrowUpRight />
                </a>
              ) : null}
              {p.figmaUrl ? (
                <a
                  href={p.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Figma width={16} height={16} /> Figma Design <ArrowUpRight />
                </a>
              ) : null}
              {!p.link && !p.figmaUrl && IS_DEV ? (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="btn btn-ghost"
                >
                  <LinkIcon width={16} height={16} /> + Add Live Link
                </button>
              ) : null}
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">
            {p.summary}
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              { k: "Delivery", v: p.kind },
              { k: "Status", v: p.status },
              {
                k: "Access",
                v: p.link ? linkText : "Private / Demo on request",
              },
            ].map((r) => (
              <div key={r.k} className="bg-bg p-5">
                <dt className="label">{r.k}</dt>
                <dd className="mt-2 font-medium">{r.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Cover preview OR Dev 1-click Upload Box */}
        {cover ? (
          <Reveal delay={0.12}>
            <div
              className={`card mt-6 overflow-hidden p-2 ${
                tall ? "flex justify-center bg-surface-2" : ""
              }`}
            >
              <Pic
                img={cover}
                alt={`${p.title} main screen`}
                priority
                sizes="(min-width: 1152px) 1100px, 100vw"
                className={
                  tall
                    ? "max-h-[70vh] w-auto rounded-xl"
                    : "w-full rounded-[18px]"
                }
              />
            </div>
          </Reveal>
        ) : IS_DEV ? (
          <Reveal delay={0.12}>
            <button
              type="button"
              onClick={() => setEditing(true)}
              className="mt-6 flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-line-strong bg-surface/60 px-6 py-14 text-center transition-colors hover:border-accent hover:bg-surface"
            >
              <Upload width={26} height={26} className="text-accent" />
              <span className="text-lg font-semibold">
                Upload cover screenshot for {p.title} (Cloudinary)
              </span>
              <span className="text-sm text-muted">
                Direct Cloudinary CDN upload · zero local image bloat
              </span>
            </button>
          </Reveal>
        ) : null}

        <div className="mt-16 grid gap-14 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 className="label">Overview</h2>
            <div className="mt-5 space-y-5 text-[1.06rem] leading-[1.75] text-ink/85">
              {p.overview.map((o, idx) => (
                <p key={idx}>{o}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="label">Key Engineering</h2>
            <ul className="mt-5 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed">
                  <span
                    aria-hidden
                    className="mt-2.5 h-px w-3 shrink-0 bg-accent"
                  />
                  {f}
                </li>
              ))}
            </ul>
            <h2 className="label mt-10">Technology Stack</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <li key={s} className="chip text-ink">
                  {s}
                </li>
              ))}
            </ul>
            {(p.link || p.figmaUrl) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    Visit {linkText} <ArrowUpRight />
                  </a>
                )}
                {p.figmaUrl && (
                  <a
                    href={p.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <Figma width={16} height={16} /> Figma Design <ArrowUpRight />
                  </a>
                )}
              </div>
            )}
          </Reveal>
        </div>

        {p.video && (
          <Reveal className="mt-16">
            <h2 className="label">Product Walkthrough (loads only on play)</h2>
            <div className="card mt-5 overflow-hidden p-2">
              <video
                src={p.video}
                poster={cover?.sm || cover?.src}
                controls
                muted
                playsInline
                preload="none"
                className="aspect-video w-full rounded-[18px] bg-black object-contain"
              />
            </div>
          </Reveal>
        )}

        {extraScreens.length > 0 && (
          <section className="mt-16" aria-labelledby="gallery-title">
            <h2 id="gallery-title" className="label">
              Additional Preview · {extraScreens.length}{" "}
              {extraScreens.length === 1 ? "screen" : "screens"}
            </h2>
            <div className="mt-5">
              <Gallery images={extraScreens} title={p.title} />
            </div>
          </section>
        )}

        <Reveal className="mt-20 grid gap-5 md:grid-cols-2">
          <div className="card flex flex-col justify-between gap-6 p-8">
            <div>
              <p className="text-2xl font-semibold tracking-tight">
                Want to see a full live demo of {p.title}?
              </p>
              <p className="mt-2 text-sm text-muted">
                Message on WhatsApp or call us directly to see the full converted website or app in action.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={wa(
                  `Hi Shah Software Agency, we saw ${p.title} and want to see a full live demo.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent"
              >
                <WhatsApp /> Message
              </a>
              <a
                href={`tel:+${WA_NUMBER}`}
                className="btn btn-ghost"
              >
                <Phone width={16} height={16} /> Call {profile.phone}
              </a>
            </div>
          </div>
          <Link
            href={`/work/${nextProject.slug}/`}
            className="group card flex flex-col justify-between gap-6 p-8 transition-colors hover:border-line-strong"
          >
            <p className="label">Next project</p>
            <p className="flex items-center justify-between text-2xl font-semibold tracking-tight">
              {nextProject.title}
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </p>
          </Link>
        </Reveal>
      </article>

      {IS_DEV && editing && (
        <ProjectEditorModal
          project={p}
          onClose={() => setEditing(false)}
          onSaved={(saved) => {
            setP(saved);
            setEditing(false);
            setSavedNotice(true);
            window.setTimeout(() => setSavedNotice(false), 3200);
          }}
          onDeleted={() => {
            setEditing(false);
            router.push("/work/");
          }}
        />
      )}
    </>
  );
}

