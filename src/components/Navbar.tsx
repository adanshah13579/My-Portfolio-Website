"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/profile";
import { IS_DEV } from "@/lib/studio-client";
import { Close, Menu, WhatsApp } from "./Icons";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/services/", label: "Services" },
  { href: "/services/#process", label: "Process" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname() ?? "/";
  const active = (href: string) => !href.includes("#") && path.startsWith(href.replace(/\/$/, ""));

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-b border-line bg-bg/85 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Main"
          className="mx-auto flex h-17 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <Link
            href="/#top"
            className="group flex items-center gap-3 font-semibold tracking-tight"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/shah-logo.png"
              alt="Shah Software Agency logo"
              width={40}
              height={40}
              className="h-10 w-10 object-contain drop-shadow-[0_0_12px_rgba(226,185,75,0.28)] transition-transform duration-300 group-hover:scale-105"
            />
            <span className="text-[0.95rem] font-semibold tracking-normal whitespace-nowrap sm:text-[1.05rem]">
              <span className="gold-gradient font-bold">Shah</span>{" "}
              <span className="text-ink">
                Software<span className="max-[380px]:hidden"> Agency</span>
              </span>
            </span>
            {IS_DEV && (
              <span className="hidden rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[0.65rem] text-accent lg:inline">
                Local Studio
              </span>
            )}
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active(l.href) ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors hover:text-accent ${active(l.href) ? "bg-surface-2 text-ink" : "text-muted"}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent min-h-10 px-3 text-sm sm:px-4"
            >
              <WhatsApp width={16} height={16} /> <span className="max-sm:sr-only">Start a project</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line md:hidden"
            >
              <Menu />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-bg px-6 pt-4 pb-10 md:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <span className="flex items-center gap-2.5 font-semibold">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/shah-logo.png"
                  alt="Shah Software Agency logo"
                  width={34}
                  height={34}
                  className="h-8.5 w-8.5 object-contain"
                />
                <span>
                  <span className="gold-gradient font-bold">Shah</span> Software Agency
                </span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line"
              >
                <Close />
              </button>
            </div>
            <ul className="mt-10 space-y-1">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 text-3xl font-semibold tracking-tight hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent mt-auto"
            >
              <WhatsApp /> WhatsApp {profile.phone}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
