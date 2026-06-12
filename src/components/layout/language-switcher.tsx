"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<Locale, string> = {
  en: "EN",
  sq: "SQ",
  tr: "TR",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const t = useTranslations("languageSwitcher");

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-cream-300 bg-cream-50 p-1 text-xs font-medium",
        className,
      )}
      role="group"
      aria-label={t("label")}
    >
      {routing.locales.map((l) => (
        <Link
          key={l}
          href={pathname}
          locale={l}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            l === locale
              ? "bg-accent-600 text-white"
              : "text-ink-500 hover:text-ink-950",
          )}
        >
          {labels[l]}
        </Link>
      ))}
    </div>
  );
}
