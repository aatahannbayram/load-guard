import { EyebrowLabel } from "@/components/ui/eyebrow-label";
import { cn } from "@/lib/utils";

type SectionIntroProps = {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionIntro({
  eyebrow,
  title,
  subtitle,
  className,
  align = "left",
}: SectionIntroProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <EyebrowLabel
        className={cn(
          "inline-flex rounded-full border border-cream-300 bg-cream-100 px-3.5 py-1 text-xs font-semibold text-ink-700",
          align === "center" && "mx-auto",
        )}
      >
        {eyebrow}
      </EyebrowLabel>
      <h2 className="mt-4 text-h1 font-semibold tracking-tight text-ink-950">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-5 max-w-xl text-lead leading-relaxed text-ink-600">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
