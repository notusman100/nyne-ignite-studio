import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import {
  EMAIL,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/site";
import logo from "@/assets/nyne-logo.png";

export function Footer() {
  return (
    <footer className="relative border-t border-border px-6 py-16 lg:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="Nyne Inc"
              width={40}
              height={40}
              loading="lazy"
              className="size-9 object-contain"
            />
            <span className="font-display text-lg font-bold tracking-[0.18em]">NYNE</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            A full-stack content and growth partner — editing, design, strategy and
            automation for brands hiring direct and agencies scaling white-label.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide">Pages</h3>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-lilac"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold tracking-wide">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-lilac"
              >
                <MessageCircle className="size-4" /> {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-lilac"
              >
                <Mail className="size-4" /> {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-lilac"
              >
                <Instagram className="size-4" /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 flex w-full max-w-6xl flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Nyne Inc. All rights reserved.</p>
        <p>Pricing is scoped per engagement — contact us for a custom quote.</p>
      </div>
    </footer>
  );
}
