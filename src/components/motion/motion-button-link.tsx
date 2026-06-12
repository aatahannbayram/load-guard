"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-700 text-cream-50 shadow-soft hover:bg-primary-800 hover:shadow-card",
  secondary:
    "border border-ink-950/15 bg-transparent text-ink-950 hover:bg-cream-200 hover:border-accent-400/40",
  ghost: "text-primary-700 hover:text-accent-600",
};

type MotionButtonLinkProps = {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  magnetic?: boolean;
};

export function MotionButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon,
  magnetic = true,
}: MotionButtonLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22 });
  const springY = useSpring(y, { stiffness: 320, damping: 22 });

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !magnetic || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.08);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.08);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      style={reduced || !magnetic ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      <Link
        ref={ref}
        href={href}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-100",
          variants[variant],
          className,
        )}
      >
        {children}
        {icon}
      </Link>
    </motion.span>
  );
}
