"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const LOCALES = [
  { code: "id", label: "ID" },
  { code: "en", label: "EN" },
];

/**
 * Small pill switcher that swaps the [locale] segment of the current path
 * while keeping the rest of the URL (and scroll anchors) intact.
 */
export default function LanguageSwitcher({ locale }: { locale: string }) {
  const pathname = usePathname() ?? "/id";
  const rest = pathname.split("/").slice(2).join("/");

  return (
    <div className="flex items-center gap-1 rounded-full border border-ink/10 bg-white/60 p-1 text-xs font-semibold">
      {LOCALES.map((l) => (
        <Link
          key={l.code}
          href={`/${l.code}${rest ? `/${rest}` : ""}`}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            locale === l.code
              ? "bg-primary text-white"
              : "text-ink/50 hover:text-ink"
          }`}
          aria-current={locale === l.code ? "true" : undefined}
        >
          {l.label}
        </Link>
      ))}
    </div>
  );
}
