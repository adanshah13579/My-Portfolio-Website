import { profile, wa } from "@/lib/profile";
import { ArrowUpRight, Mail, WhatsApp } from "./Icons";
import Reveal from "./Reveal";

const presets = [
  {
    title: "Build a web app or SaaS",
    note: "Next.js · Node.js · PostgreSQL",
    text: "Hi Shah Software Agency, we need a custom web platform / SaaS built.",
  },
  {
    title: "Launch an iOS & Android app",
    note: "React Native · Expo · App Store & Play Store",
    text: "Hi Shah Software Agency, we want to build a cross-platform mobile app.",
  },
  {
    title: "Custom ERP or admin portal",
    note: "Operations, inventory, RBAC & payroll",
    text: "Hi Shah Software Agency, we want to build a custom ERP / operations dashboard.",
  },
  {
    title: "Dedicated engineering partner",
    note: "Ongoing product & feature delivery",
    text: "Hi Shah Software Agency, we're looking for a dedicated software engineering partner.",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="card relative overflow-hidden p-8 sm:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-[100px]"
          />
          <p className="label">
            <span className="text-accent">06</span> / Start a Project
          </p>
          <h2
            id="contact-title"
            className="mt-4 max-w-3xl text-[clamp(1.95rem,4.5vw,3.6rem)] leading-[1.12] font-bold tracking-[-0.02em]"
          >
            Ready to ship your product?{" "}
            <span className="gold-gradient">Let&apos;s build it.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Reach out directly to {profile.name} on WhatsApp or email — fast scoping, clear milestones and direct engineering communication.
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-accent min-h-14 px-7 text-base"
              >
                <WhatsApp /> WhatsApp {profile.phone}
              </a>
              <ul className="mt-8 space-y-3 text-[0.95rem]">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 text-muted hover:text-ink"
                  >
                    <Mail /> {profile.email}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="label">Quick project inquiry</p>
              <ul className="mt-4 grid gap-2.5">
                {presets.map((p) => (
                  <li key={p.title}>
                    <a
                      href={wa(p.text)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg/40 px-5 py-4 transition-colors hover:border-accent/60"
                    >
                      <span>
                        <span className="block font-medium">{p.title}</span>
                        <span className="text-sm text-muted">{p.note}</span>
                      </span>
                      <ArrowUpRight className="shrink-0 text-muted transition-colors group-hover:text-accent" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
