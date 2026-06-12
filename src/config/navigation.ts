import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type AppHref = ComponentProps<typeof Link>["href"];

export const mainNavItems = [
  { href: "/about" as const, key: "about" as const },
  { href: "/services" as const, key: "services" as const },
  { href: "/doctors" as const, key: "doctors" as const },
  { href: "/health-tourism" as const, key: "healthTourism" as const },
  { href: "/blog" as const, key: "blog" as const },
  { href: "/contact" as const, key: "contact" as const },
] as const;

/** Reserved top-level segments handled by dedicated routes, not CMS pages. */
export const reservedSlugs = new Set([
  "services",
  "doctors",
  "blog",
  "departments",
  "admin",
  "api",
]);

export function isExternalHref(href: string) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export function toAppHref(href: string): AppHref {
  if (href.startsWith("#")) return { pathname: "/", hash: href.slice(1) } as AppHref;
  return href as AppHref;
}
