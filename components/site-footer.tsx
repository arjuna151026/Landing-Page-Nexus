import { Sparkles } from "lucide-react";
import type { Dictionary } from "@/lib/dictionary";

export default function SiteFooter({ dict }: { dict: Dictionary }) {
  const { footer } = dict;

  return (
    <footer className="bg-ink text-white/70">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          {/* Brand column */}
          <div className="max-w-xs">
            <a href="#top" className="flex items-center gap-2 font-extrabold text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                <Sparkles className="h-4 w-4" strokeWidth={2.5} />
              </span>
              {footer.brand}
            </a>
            <p className="mt-3 text-sm leading-relaxed">{footer.tagline}</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
              {footer.quickLinksTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {footer.quickLinks.map((link: { label: string; href: string }) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact recap */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
              {dict.contact.info.emailLabel}
            </p>
            <p className="mt-4 text-sm">{dict.contact.info.email}</p>
            <p className="mt-2 max-w-[220px] text-sm">{dict.contact.info.address}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p className="text-white/40">{footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
