import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl, getSiteUrl } from "@/lib/seo/site-url";

export const DEFAULT_OG_IMAGE = "/assets/clinic-reception-banner.jpg";

export function buildLocaleMetadata({
  locale,
  path,
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  type = "website",
}: {
  locale: string;
  path: string;
  title: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(l, path)]),
  ) as Record<Locale, string> & { "x-default": string };
  languages["x-default"] = absoluteUrl("en", path);

  const url = absoluteUrl(locale, path);
  const imageUrl = image.startsWith("http") ? image : `${getSiteUrl()}${image}`;

  const openGraphLocale =
    locale === "tr" ? "tr_TR" : locale === "sq" ? "sq_AL" : "en_US";

  return {
    title,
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
      title,
      description,
      url,
      siteName: "See Well Eye Clinic",
      locale: openGraphLocale,
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
