import { profile } from "@/lib/profile";
import { Mail, WhatsApp } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-10 text-sm text-muted sm:flex-row sm:px-8">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/shah-logo.png"
            alt="Shah Software Agency"
            width={30}
            height={30}
            className="h-7.5 w-7.5 object-contain"
          />
          <p>
            © 2026 <span className="text-silver">{profile.name}</span>. All rights reserved.
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {[
            { href: profile.whatsapp, label: "WhatsApp", Icon: WhatsApp },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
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
