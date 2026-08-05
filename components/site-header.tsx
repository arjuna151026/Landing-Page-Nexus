"use client";

import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import LanguageSwitcher from "@/components/language-switcher";
import type { Dictionary } from "@/lib/dictionary";

interface SiteHeaderProps {
  nav: Dictionary["nav"];
  locale: string;
}

export default function SiteHeader({ nav, locale }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Toggle a slightly denser glass background once the user scrolls past the hero
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer whenever a nav link is used
  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-6">
      <div
        className={`mx-auto flex max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
          scrolled
            ? "glass-panel-light shadow-card"
            : "border border-white/40 bg-white/30"
        }`}
      >
        {/* Logo & brand */}
        <a
          href="#top"
          className="flex items-center gap-2 font-extrabold tracking-tight text-ink"
          onClick={handleLinkClick}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
            <Sparkles className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <span className="text-sm sm:text-base">{nav.brand}</span>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.links.map((link: { label: string; href: string }) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA + language switcher */}
        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher locale={locale} />
          <a
            href="#kontak"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            {nav.cta}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full text-ink md:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-label="Buka menu navigasi"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="glass-panel-light mx-auto mt-2 max-w-5xl rounded-3xl p-5 shadow-card md:hidden">
          <nav className="flex flex-col gap-1">
            {nav.links.map((link: { label: string; href: string }) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
            <LanguageSwitcher locale={locale} />
            <a
              href="#kontak"
              onClick={handleLinkClick}
              className="flex-1 rounded-full bg-primary px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              {nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
