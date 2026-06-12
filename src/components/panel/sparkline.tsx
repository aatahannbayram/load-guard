"use client";

import { cn } from "@/lib/utils";

export function Sparkline({
  data,
  className,
  stroke = "#0E5B5B",
}: {
  data: number[];
  className?: string;
  stroke?: string;
}) {
  if (!data.length) return null;

  const max = Math.max(...data, 1);
  const width = 72;
  const height = 28;
  const step = width / Math.max(data.length - 1, 1);

  const points = data
    .map((value, index) => {
      const x = index * step;
      const y = height - (value / max) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("h-7 w-[4.5rem]", className)}
      aria-hidden
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        opacity={0.85}
      />
    </svg>
  );
}
