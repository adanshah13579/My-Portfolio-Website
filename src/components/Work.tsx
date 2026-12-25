"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { categories, profile, wa, WA_NUMBER } from "@/lib/profile";
import { projects as initialProjects } from "@/lib/projects";
import { inferLinkLabel, IS_DEV, STUDIO_API } from "@/lib/studio-client";
import type { Project } from "@/lib/types";
import { ArrowRight, ArrowUpRight, Edit, Figma, LinkIcon, Lock, Phone, Plus, Upload, WhatsApp } from "./Icons";
import ProjectEditorModal from "./ProjectEditorModal";
import SectionHead from "./SectionHead";

type Filter = (typeof categories)[number]["id"];

export default function Work({ heading = true }: { heading?: boolean }) {
  const [items, setItems] = useState<Project[]>(initialProjects);
  const [filter, setFilter] = useState<Filter>("all");
  const [editing, setEditing] = useState<Project | null | undefined>(undefined);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!IS_DEV) return;
    fetch(`${STUDIO_API}/api/projects`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.ok && Array.isArray(d.projects)) {
          setItems(d.projects);
        }
      })
      .catch(() => {
        // Studio helper not running; fallback to static JSON
      });
  }, []);

  function notify(msg: string) {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3200);
  }

  const filterList = (f: Filter) => {
    if (f === "all") return items;
    if (f === "live") return items.filter((p) => Boolean(p.link));
    return items.filter((p) => p.category === f);
  };

  const list = filterList(filter);

  return (
    <section id="work" aria-labelledby={heading ? "work-title" : undefined} aria-label={heading ? undefined : "All projects"} className={`scroll-mt-20 ${heading ? "py-20 sm:py-28" : "pt-6 pb-20 sm:pb-28"}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            {heading && <SectionHead
              id="work-title"
              index="02"
              label="Delivered Projects"
              title={
                <>
                  Shipped work & <span className="gold-gradient">direct links.</span>
                </>
              }
              sub="Lightweight previews and direct store or live web links — built to load fast without heavy image galleries."
            />}

            {IS_DEV && (
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="btn btn-accent min-h-11 px-5 text-sm"
              >
                <Plus width={16} height={16} /> New Project
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {categories.map((c) => {
              const n = filterList(c.id).length;
              const on = filter === c.id;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setFilter(c.id)}
                  className={`relative min-h-10 shrink-0 cursor-pointer rounded-full px-4 text-sm transition-colors ${
                    on ? "text-accent-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {on && (
                    <motion.span
                      layoutId="work-pill"
                      className="absolute inset-0 rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="relative font-medium">
                    {c.label} <span className="opacity-65">{n}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line-strong bg-surface/80 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-sm font-medium text-ink">
              Want to see a full live demo of any converted website or app?
            </p>
            <p className="mt-1 text-xs text-muted">
              Message on WhatsApp or call us directly — we&apos;ll walk you through the live build.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={wa("Hi Shah Software Agency, I want to see a full live demo of one of your converted websites/apps.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent min-h-10 px-4 text-xs"
            >
              <WhatsApp width={15} height={15} /> Message
            </a>
            <a
              href={`tel:+${WA_NUMBER}`}
              className="btn btn-ghost min-h-10 px-4 text-xs"
            >
              <Phone width={14} height={14} /> Call {profile.phone}
            </a>
          </div>
        </div>

        <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <Card key={p.slug} p={p} i={i} onEdit={() => setEditing(p)} />
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {IS_DEV && editing !== undefined && (
        <ProjectEditorModal
          project={editing}
          onClose={() => setEditing(undefined)}
          onSaved={(saved, all) => {
            setItems(all);
            setEditing(undefined);
            notify(`Saved "${saved.title}" to project files ✓`);
          }}
          onDeleted={(all) => {
            setItems(all);
            setEditing(undefined);
            notify("Project removed from project files ✓");
          }}
        />
      )}

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed right-5 bottom-5 z-[95] rounded-full border border-accent/50 bg-surface px-5 py-2.5 text-sm font-medium text-accent shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Card({
  p,
  i,
  onEdit,
}: {
  p: Project;
  i: number;
  onEdit: () => void;
}) {
  const cover = p.cover ?? p.gallery?.[0] ?? null;
  const tall = cover ? cover.h > cover.w : false;
  const linkText = inferLinkLabel(p.link, p.linkLabel);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      viewport={{ once: true, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.4, delay: (i % 3) * 0.04 }}
    >
      <article className="group card flex h-full flex-col overflow-hidden transition-colors hover:border-line-strong">
        {/* Lightweight preview slot: uses ONLY small thumbnail (-sm.webp) or zero-image banner */}
        <div
          className={`relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2 ${
            tall ? "flex justify-center" : ""
          }`}
        >
          {cover ? (
            <Link
              href={`/work/${p.slug}/`}
              aria-label={`View ${p.title} details`}
              className={`block h-full w-full ${tall ? "flex justify-center" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cover.sm || cover.src}
                alt={`${p.title} preview`}
                width={Math.min(640, cover.w)}
                height={Math.round((Math.min(640, cover.w) / cover.w) * cover.h)}
                loading="lazy"
                decoding="async"
                className={`transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
                  tall
                    ? "h-full w-auto object-contain py-2.5"
                    : "h-full w-full object-cover object-left-top"
                }`}
              />
            </Link>
          ) : (
            <div className="relative flex h-full w-full flex-col justify-between p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/shah-logo.png"
                alt=""
                aria-hidden
                className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 object-contain opacity-[0.08] select-none"
              />
              <div className="relative flex items-center justify-between gap-2">
                <span className="rounded-full border border-line bg-bg/70 px-2.5 py-1 font-mono text-[0.68rem] uppercase text-silver">
                  {p.category}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[0.7rem] text-muted">
                  {p.link ? (
                    <span className="live-dot" aria-hidden />
                  ) : (
                    <Lock width={12} height={12} />
                  )}
                  {p.status}
                </span>
              </div>

              <div className="relative flex items-end justify-between gap-3">
                <Link href={`/work/${p.slug}/`} className="group/title">
                  <span className="gold-gradient text-2xl font-bold tracking-tight">
                    {p.title}
                  </span>
                </Link>

                {IS_DEV && (
                  <button
                    type="button"
                    onClick={onEdit}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-accent/50 bg-accent/10 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink"
                  >
                    <Upload width={13} height={13} /> Upload Image
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Status badge on image cards */}
          {cover && (
            <span className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-bg/85 px-2.5 py-1 font-mono text-[0.68rem] text-ink backdrop-blur">
              {p.link ? <span className="live-dot" aria-hidden /> : null}
              {p.status}
            </span>
          )}

          {/* Dev quick edit icon on cards that already have a cover */}
          {IS_DEV && cover && (
            <button
              type="button"
              onClick={onEdit}
              title="Upload image or edit link"
              className="absolute top-3 right-3 inline-flex cursor-pointer items-center gap-1 rounded-full border border-line-strong bg-bg/90 px-2.5 py-1 text-xs font-medium text-ink backdrop-blur transition-colors hover:border-accent hover:text-accent"
            >
              <Edit width={12} height={12} /> Edit
            </button>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-xs text-muted">{p.subtitle}</p>
          <h3 className="mt-1 text-xl font-semibold tracking-tight">
            <Link href={`/work/${p.slug}/`} className="hover:text-accent">
              {p.title}
            </Link>
          </h3>
          <p className="mt-2 line-clamp-2 text-[0.92rem] leading-relaxed text-muted">
            {p.summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {p.stack.slice(0, 3).map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
            {p.stack.length > 3 && (
              <li className="chip">+{p.stack.length - 3}</li>
            )}
          </ul>

          {/* Card Footer: Direct Live Link + Details + Dev Add Link */}
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4 mt-5">
            <div className="flex flex-wrap items-center gap-2">
              {p.link ? (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink transition-colors hover:bg-[#f3d278]"
                >
                  {linkText} <ArrowUpRight width={13} height={13} />
                </a>
              ) : null}

              {p.figmaUrl ? (
                <a
                  href={p.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Figma width={12} height={12} /> Figma
                </a>
              ) : null}

              {!p.link && !p.figmaUrl && (
                IS_DEV ? (
                  <button
                    type="button"
                    onClick={onEdit}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-dashed border-line-strong px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <LinkIcon width={12} height={12} /> + Add Link
                  </button>
                ) : (
                  <span className="font-mono text-xs text-muted">{p.kind}</span>
                )
              )}
            </div>

            <Link
              href={`/work/${p.slug}/`}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              Details <ArrowRight width={13} height={13} />
            </Link>
          </div>
        </div>
      </article>
    </motion.li>
  );
}
