"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type ImageRevealProps = {
  children: ReactNode;
  className?: string;
  /** Hero / above-fold: animate on mount for LCP-friendly reveal */
  priority?: boolean;
  delay?: number;
};

export function ImageReveal({
  children,
  className,
  priority = false,
  delay = 0,
}: ImageRevealProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  const motionProps = priority
    ? {
        initial: { clipPath: "inset(0 0 12% 0 round 24px)", opacity: 0.92 },
        animate: { clipPath: "inset(0 0 0% 0 round 24px)", opacity: 1 },
        transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] as const },
      }
    : {
        initial: { clipPath: "inset(0 0 100% 0 round 16px)", opacity: 0.9 },
        whileInView: { clipPath: "inset(0 0 0% 0 round 16px)", opacity: 1 },
        viewport: { once: true, margin: "-80px 0px" },
        transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <motion.div className={cn("overflow-hidden", className)} {...motionProps}>
      {children}
    </motion.div>
  );
}
