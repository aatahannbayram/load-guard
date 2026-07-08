"use client";

import type { ReactNode } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type PillButtonProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "light" | "dark" | "outline";
  size?: "default" | "sm";
  type?: "submit" | "button";
  disabled?: boolean;
  pending?: boolean;
};

export function PillButton({
  children,
  className,
  variant = "primary",
  size = "default",
  type = "button",
  disabled,
  pending,
}: PillButtonProps) {
  const isSm = size === "sm";

  const variantClasses = {
    primary:
      "bg-accent-500 text-ink-950 shadow-glow-brand hover:bg-accent-400 focus-visible:ring-offset-cream-100",
    light:
      "bg-cream-50 text-ink-950 shadow-soft hover:shadow-card border border-cream-300/80",
    dark: "bg-primary-900 text-cream-50 hover:bg-primary-950",
    outline:
      "border border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15",
  };

  const iconClasses = {
    primary: "bg-ink-950/15 text-ink-950",
    light: "bg-primary-950 text-accent-500",
    dark: "bg-accent-500 text-ink-950",
    outline: "bg-white/15 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled || pending}
      className={cn(
        "group inline-flex cursor-pointer items-center rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40 disabled:cursor-not-allowed disabled:opacity-70",
        isSm ? "gap-2 py-1.5 pl-1.5 pr-4 text-xs" : "gap-3 py-2.5 pl-2.5 pr-6 text-sm",
        variantClasses[variant],
        className,
      )}
    >
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-105",
          isSm ? "size-7" : "size-9",
          iconClasses[variant],
        )}
      >
        {pending ? (
          <Loader2 className={cn(isSm ? "size-3.5" : "size-4", "animate-spin")} aria-hidden />
        ) : (
          <ArrowRight className={isSm ? "size-3.5" : "size-4"} aria-hidden />
        )}
      </span>
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
}
