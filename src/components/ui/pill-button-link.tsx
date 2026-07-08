"use client";

import { useRef, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type PillButtonLinkProps = {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  className?: string;
  variant?: "primary" | "light" | "dark" | "outline";
  size?: "default" | "sm";
  magnetic?: boolean;
  onClick?: () => void;
};

export function PillButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "default",
  magnetic = true,
  onClick,
}: PillButtonLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 340, damping: 24 });
  const springY = useSpring(y, { stiffness: 340, damping: 24 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.06);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.06);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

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
    <motion.span
      style={reduced || !magnetic ? undefined : { x: springX, y: springY }}
      className="inline-flex"
    >
      <Link
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn(
          "group inline-flex cursor-pointer items-center rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500/40",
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
          <ArrowRight className={isSm ? "size-3.5" : "size-4"} aria-hidden />
        </span>
        <span className="whitespace-nowrap">{children}</span>
      </Link>
    </motion.span>
  );
}
