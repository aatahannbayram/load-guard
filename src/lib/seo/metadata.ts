import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, getSiteUrl } from "@/lib/seo/site-url";

export function buildLocaleMetadata({
  locale,
  path,
  title,
  description,
  image,
  type = "website",
  titleMode = "absolute",
}: {
  locale: string;
  path: string;
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
  /**
   * "absolute" (default) — title already carries the full brand suffix (the
   * static-page SEO catalog does this), so bypass the root layout's
   * "%s | Load Guard Solutions" template to avoid duplicating it.
   * "template" — title is raw editor/CMS content with no brand suffix, let the
   * root layout template add it once.
   */
  titleMode?: "absolute" | "template";
}): Metadata {
  const resolvedTitle = title ?? "Load Guard Solutions";
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(l, path)]),
  ) as Record<Locale, string> & { "x-default": string };
  languages["x-default"] = absoluteUrl("en", path);

  const url = absoluteUrl(locale, path);
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${getSiteUrl()}${image}`
    : undefined;

  const openGraphLocale = locale === "tr" ? "tr_TR" : "en_US";

  return {
    title: titleMode === "absolute" ? { absolute: resolvedTitle } : resolvedTitle,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url,
      siteName: "Load Guard Solutions",
      locale: openGraphLocale,
      type,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630, alt: resolvedTitle }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: imageUrl ? [imageUrl] : undefined,
    },
  };
}
