import { getLocale } from "next-intl/server";
import { cn } from "@/lib/utils";
import { formatEyebrow } from "@/lib/text";

type EyebrowLabelProps = {
  children: string;
  className?: string;
  as?: "p" | "span";
};

export async function EyebrowLabel({
  children,
  className,
  as: Tag = "p",
}: EyebrowLabelProps) {
  const locale = await getLocale();

  return (
    <Tag
      className={cn("text-sm font-medium tracking-wide", className)}
      lang={locale}
    >
      {formatEyebrow(children, locale)}
    </Tag>
  );
}
