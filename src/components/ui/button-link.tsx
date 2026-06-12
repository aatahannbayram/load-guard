import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary-700 text-cream-50 shadow-soft hover:bg-primary-800",
  secondary:
    "border border-ink-950/15 bg-transparent text-ink-950 hover:bg-cream-200",
  ghost: "text-primary-700 hover:text-primary-900",
};

type ButtonLinkProps = {
  href: ComponentProps<typeof Link>["href"];
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-medium transition-colors",
        variants[variant],
        className,
      )}
    >
      {children}
      {icon}
    </Link>
  );
}
