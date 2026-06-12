"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PanelPeriod } from "@/lib/panel/filters";

const periods: { value: PanelPeriod; label: string }[] = [
  { value: "today", label: "Günlük" },
  { value: "week", label: "Haftalık" },
  { value: "month", label: "Aylık" },
];

export function PanelTopBar({
  period,
  search,
  basePath = "/panel",
  compact = false,
}: {
  period: PanelPeriod;
  search: string;
  basePath?: string;
  compact?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setPeriod = (next: PanelPeriod) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("period", next);
    router.push(`${pathname}?${params.toString()}`);
  };

  const onSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const q = new FormData(form).get("q")?.toString() ?? "";
    const params = new URLSearchParams(searchParams.toString());
    if (q) params.set("q", q);
    else params.delete("q");
    if (!params.get("period")) params.set("period", period);
    router.push(`${basePath}?${params.toString()}`);
  };

  const segment = (
    <div
      className="inline-flex rounded-xl border border-panel-border bg-panel-surface p-1 shadow-panel"
      role="group"
      aria-label="Zaman aralığı"
    >
      {periods.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setPeriod(value)}
          className={cn(
            "cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/40 sm:px-4 sm:text-sm",
            period === value
              ? "bg-panel-600 text-white shadow-sm"
              : "text-panel-muted hover:bg-panel-50 hover:text-panel-ink",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );

  if (compact) return segment;

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <form onSubmit={onSearch} className="relative min-w-0 flex-1 sm:max-w-md">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-panel-muted"
          aria-hidden
        />
        <input
          type="search"
          name="q"
          defaultValue={search}
          placeholder="Ad, telefon veya hizmet ara…"
          className="w-full rounded-xl border border-panel-border bg-panel-surface py-2.5 pl-10 pr-4 text-sm text-panel-ink placeholder:text-panel-muted focus-visible:border-panel-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-panel-500/20"
        />
      </form>
      {segment}
    </div>
  );
}
