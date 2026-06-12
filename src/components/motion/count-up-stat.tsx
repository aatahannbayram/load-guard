"use client";

import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

function AnimatedCount({
  prefix,
  numeric,
  suffix,
}: {
  prefix: string;
  numeric: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const controls = animate(0, numeric, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${Math.round(v)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [numeric, prefix, suffix]);

  return (
    <span ref={ref}>
      {prefix}0{suffix}
    </span>
  );
}

export function CountUpStat({ value }: { value: string }) {
  const reduced = useReducedMotion();
  const match = value.match(/^(\D*)(\d+)(\D*)$/);
  const prefix = match?.[1] ?? "";
  const numeric = match ? Number.parseInt(match[2], 10) : null;
  const suffix = match?.[3] ?? "";

  if (reduced || numeric === null) {
    return <>{value}</>;
  }

  return <AnimatedCount prefix={prefix} numeric={numeric} suffix={suffix} />;
}
