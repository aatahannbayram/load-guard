"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionAtmosphereProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Show subtle grain overlay */
  grain?: boolean;
};

export function SectionAtmosphere({
  children,
  className,
  id,
  grain = true,
}: SectionAtmosphereProps) {
  return (
    <section id={id} className={cn("relative", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-32 top-0 h-[min(480px,60vw)] w-[min(480px,60vw)] rounded-full bg-primary-200/20 blur-3xl" />
        <div className="absolute -right-24 top-1/4 h-[min(360px,50vw)] w-[min(360px,50vw)] rounded-full bg-accent-200/12 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cream-300/25 blur-3xl" />
        {grain ? <div className="site-grain absolute inset-0 opacity-[0.035]" /> : null}
      </div>
      <div className="relative">{children}</div>
    </section>
  );
}
