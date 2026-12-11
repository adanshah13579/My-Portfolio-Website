"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "Next.js & React Engineer",
  "React Native Mobile Developer",
];

export default function TypingRole() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState(ROLES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const current = ROLES[roleIdx];
    let delay = deleting ? 42 : 78;

    if (!deleting && text === current) {
      delay = 1900;
    } else if (deleting && text === "") {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text === current) {
          setDeleting(true);
        } else {
          setText(current.slice(0, text.length + 1));
        }
      } else {
        if (text === "") {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % ROLES.length);
        } else {
          setText(current.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, roleIdx]);

  return (
    <span className="inline-flex items-center font-mono text-sm font-medium text-accent sm:text-base">
      <span>{text}</span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-accent"
      />
    </span>
  );
}

