import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";

type AppHref = ComponentProps<typeof Link>["href"];

export const mainNavItems = [
  { href: "/solutions" as const, key: "solutions" as const },
  { href: "/products" as const, key: "products" as const },
  { href: "/about" as const, key: "about" as const },
  { href: "/blog" as const, key: "resources" as const },
  { href: "/contact" as const, key: "contact" as const },
] as const;

/** Reserved top-level segments handled by dedicated routes, not CMS pages. */
export const reservedSlugs = new Set([
  "solutions",
  "products",
  "about",
  "contact",
  "blog",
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
