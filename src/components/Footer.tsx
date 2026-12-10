import { profile } from "@/lib/profile";
import { GitHub, LinkedIn, Mail, WhatsApp } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-sm text-muted sm:flex-row sm:px-8">
        <p>© 2026 {profile.name}. Built with Next.js & Tailwind.</p>
        <ul className="flex items-center gap-2">
          {[
            { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsApp },
            { href: profile.github, label: "GitHub", Icon: GitHub },
            { href: profile.linkedin, label: "LinkedIn", Icon: LinkedIn },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-line-strong hover:text-ink"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

