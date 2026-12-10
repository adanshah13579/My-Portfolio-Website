import { profile, wa } from "@/lib/profile";
import { ArrowUpRight, GitHub, LinkedIn, Mail, WhatsApp } from "./Icons";
import Reveal from "./Reveal";

const presets = [
  { title: "Hire me full-time or contract", note: "Frontend / full-stack roles", text: "Hi Adan, I'd like to discuss a Frontend / Full-Stack role with you." },
  { title: "Build a mobile app", note: "React Native · iOS & Android", text: "Hi Adan, I want to build a mobile app using React Native Expo." },
  { title: "Build a web app or SaaS", note: "Next.js · Node.js · databases", text: "Hi Adan, I need a custom web application / SaaS built." },
  { title: "Architecture & code review", note: "Technical consultation", text: "Hi Adan, I'd like to consult on an engineering architecture." },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="card relative overflow-hidden p-8 sm:p-14">
          <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-accent/10 blur-[100px]" />
          <p className="label">
            <span className="text-accent">06</span> / Contact
          </p>
          <h2 id="contact-title" className="mt-4 max-w-3xl text-[clamp(2.2rem,5.5vw,4.4rem)] leading-[1] font-semibold tracking-[-0.035em]">
            Have a product in mind? <span className="serif text-accent italic">Let&apos;s talk.</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">WhatsApp is the fastest way to reach me. I usually reply within minutes.</p>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-accent min-h-14 px-7 text-base">
                <WhatsApp /> WhatsApp {profile.phone}
              </a>
              <ul className="mt-8 space-y-3 text-[0.95rem]">
                <li>
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-3 text-muted hover:text-ink">
                    <Mail /> {profile.email}
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted hover:text-ink">
                    <LinkedIn /> LinkedIn
                  </a>
                </li>
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted hover:text-ink">
                    <GitHub /> GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="label">Or start with a ready message</p>
              <ul className="mt-4 grid gap-2.5">
                {presets.map((p) => (
                  <li key={p.title}>
                    <a href={wa(p.text)} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg/40 px-5 py-4 transition-colors hover:border-accent/60">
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

