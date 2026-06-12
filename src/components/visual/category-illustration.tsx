import type { Service } from "@/payload-types";
import { cn } from "@/lib/utils";

type ServiceCategory = Service["category"];

const paths: Record<ServiceCategory, string> = {
  examination: "M12 4.5c-3.5 0-6 2.8-6 6.2 0 3.2 2.4 5.8 5.4 6.1.2 0 .4.2.4.5v.9c0 .3.3.5.6.4 2.9-.9 5-3.6 5-6.9C17.4 7.3 14.9 4.5 12 4.5z",
  surgery:
    "M12 3l1.8 3.5L17 7.2l-2.8 2.1 1 3.4L12 11.2 8.8 12.7l1-3.4L7 7.2l3.2-.7L12 3z",
  oculofacial:
    "M6 12c1.2-2.2 3.4-3.5 6-3.5s4.8 1.3 6 3.5M8.5 14.5h7",
};

export function CategoryIllustration({
  category,
  className,
  dark = false,
}: {
  category: ServiceCategory;
  className?: string;
  dark?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn(
        "pointer-events-none size-16 opacity-[0.35]",
        dark ? "text-cream-50" : "text-primary-700",
        className,
      )}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[category]} />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}
