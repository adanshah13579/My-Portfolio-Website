"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import type { Img } from "@/lib/types";
import { ArrowLeft, ArrowRight, Close } from "./Icons";
import Pic from "./Pic";

export default function Gallery({ images, title }: { images: Img[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const mobile = images.filter((i) => i.h > i.w).length > images.length / 2;

  const go = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + images.length) % images.length)), [images.length]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open, go]);

  return (
    <>
      <ul className={`gap-4 ${mobile ? "columns-2 sm:columns-3 lg:columns-4" : "columns-1 sm:columns-2"}`}>
        {images.map((img, i) => (
          <li key={img.src} className="mb-4 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open screenshot ${i + 1} of ${images.length}`}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-line-strong"
            >
              <Pic
                img={img}
                alt={`${title} screenshot ${i + 1}`}
                sizes={mobile ? "(min-width: 1024px) 280px, 50vw" : "(min-width: 640px) 50vw, 100vw"}
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot ${open + 1} of ${images.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-bg/95 backdrop-blur-sm"
            onClick={() => setOpen(null)}
          >
            <div className="flex items-center justify-between px-5 py-4">
              <span className="font-mono text-sm text-muted">
                {open + 1} / {images.length}
              </span>
              <button type="button" aria-label="Close" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line">
                <Close />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20" onClick={(e) => e.stopPropagation()}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={images[open].src} src={images[open].src} alt={`${title} screenshot ${open + 1}`} className="max-h-full max-w-full rounded-xl object-contain" />
              <button type="button" onClick={() => go(-1)} aria-label="Previous" className="absolute left-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-bg/80 sm:left-5">
                <ArrowLeft />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next" className="absolute right-2 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-bg/80 sm:right-5">
                <ArrowRight />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
