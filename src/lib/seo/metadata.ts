import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo/site-url";

export function buildLocaleMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: string;
  path: string;
  title: string;
  description?: string;
}): Metadata {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, absoluteUrl(l, path)]),
  ) as Record<Locale, string>;

  const url = absoluteUrl(locale, path);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "See Well Eye Clinic",
      locale: locale === "tr" ? "tr_TR" : locale === "sq" ? "sq_AL" : "en_US",
      type: "website",
    },
  };
}
