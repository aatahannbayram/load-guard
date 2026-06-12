"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";
import { setPanelLocale } from "@/actions/panel-locale";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

const labels: Record<Locale, string> = {
  en: "EN",
  sq: "SQ",
  tr: "TR",
};

export function PanelLanguageSwitcher({
  className,
  label,
}: {
  className?: string;
  label: string;
}) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const onSelect = (next: Locale) => {
    if (next === locale || pending) return;
    startTransition(async () => {
      await setPanelLocale(next);
      router.refresh();
    });
  };

  return (
    <div
      className={cn(
        "flex items-center gap-0.5 rounded-full border border-panel-border/80 bg-cream-50/80 p-1 text-xs font-medium",
        className,
      )}
      role="group"
      aria-label={label}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          disabled={pending}
          onClick={() => onSelect(l)}
          className={cn(
            "rounded-full px-2.5 py-1 transition-colors",
            l === locale
              ? "bg-accent-600 text-white"
              : "text-panel-muted hover:text-panel-ink",
          )}
        >
          {labels[l]}
        </button>
      ))}
    </div>
  );
}
