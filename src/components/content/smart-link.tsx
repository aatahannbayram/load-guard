import type { ReactNode, ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { isExternalHref, toAppHref } from "@/config/navigation";

type SmartLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

export function SmartLink({ href, className, children }: SmartLinkProps) {
  if (isExternalHref(href)) {
    return (
      <a
        href={href}
        className={className}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={toAppHref(href) as ComponentProps<typeof Link>["href"]}
      className={className}
    >
      {children}
    </Link>
  );
}
