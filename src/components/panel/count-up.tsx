"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

function AnimatedCount({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const controls = animate(0, value, {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = Math.round(v).toLocaleString("en-US");
      },
    });

    return () => controls.stop();
  }, [value]);

  return <span ref={ref}>0</span>;
}

export function CountUp({ value }: { value: number }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{value.toLocaleString("en-US")}</>;
  }

  return <AnimatedCount value={value} />;
}
