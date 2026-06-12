"use client";

import { useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { formatEyebrow } from "@/lib/text";

type EyebrowLabelClientProps = {
  children: string;
  className?: string;
  as?: "p" | "span";
};

export function EyebrowLabelClient({
  children,
  className,
  as: Tag = "span",
}: EyebrowLabelClientProps) {
  const locale = useLocale();

  return (
    <Tag
      className={cn("font-medium tracking-wide", className)}
      lang={locale}
    >
      {formatEyebrow(children, locale)}
    </Tag>
  );
}
