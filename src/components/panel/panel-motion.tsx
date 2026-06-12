"use client";

import { useReducedMotion } from "framer-motion";
import type { Transition, Variants } from "framer-motion";

const easeOut: Transition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };
const springHover: Transition = { type: "spring", stiffness: 380, damping: 28 };

export function usePanelMotion() {
  const reduced = useReducedMotion();

  const container: Variants = reduced
    ? {}
    : {
        hidden: {},
        show: { transition: { staggerChildren: 0.06 } },
      };

  const item: Variants = reduced
    ? {}
    : {
        hidden: { opacity: 0, y: 12 },
        show: { opacity: 1, y: 0, transition: easeOut },
      };

  const cardHover = reduced
    ? {}
    : {
        scale: 1.02,
        boxShadow:
          "0 2px 4px rgb(15 23 42 / 0.06), 0 12px 28px rgb(37 99 235 / 0.12), 0 24px 56px rgb(15 23 42 / 0.06)",
        transition: springHover,
      };

  const fadeIn = reduced
    ? { initial: false, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0, transition: easeOut },
      };

  return { reduced: Boolean(reduced), container, item, cardHover, fadeIn, easeOut };
}
