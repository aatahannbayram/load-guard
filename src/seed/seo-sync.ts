import type { Payload } from "payload";
import type { Locale } from "@/i18n/routing";
import { SERVICE_LOCALES_SQ } from "@/lib/content/service-locales-sq";
import { SERVICE_LOCALES_TR } from "@/lib/content/service-locales-tr";
import {
  BLOG_SEO,
} from "@/lib/content/seo/blog";
import {
  DEPARTMENT_SEO,
} from "@/lib/content/seo/departments";
import { DOCTOR_SEO } from "@/lib/content/seo/doctors";
import {
  PAGE_SEO,
  PAGE_TITLES,
} from "@/lib/content/seo/pages";
import { SERVICE_SEO } from "@/lib/content/seo/services";
import { BLOG_TITLES } from "@/lib/content/seo/blog";
import { DEPARTMENT_TITLES } from "@/lib/content/seo/departments";
import type { LocalizedSeoCatalog, SeoBundle } from "@/lib/content/seo/types";

const LOCALES: Locale[] = ["en", "sq", "tr"];

const DOCTOR_TITLES: Record<string, Record<Locale, string>> = {
  "dr-rubin-topi": {
    en: "Ophthalmologist, Chief Physician",
    sq: "Oftalmolog, mjek kryesor",
    tr: "Göz hastalıkları uzmanı, başhekim",
  },
  "op-dr-sefik-can-ipek": {
    en: "Ophthalmologist",
    sq: "Oftalmolog",
    tr: "Göz hastalıkları uzmanı",
  },
  "sibel-vatansever": {
    en: "Assistant",
    sq: "Asistente",
    tr: "Asistan",
  },
  "kristiana-pasho": {
    en: "Assistant",
    sq: "Asistente",
    tr: "Asistan",
  },
  "duygu-donmez": {
    en: "Coordinator",
    sq: "Koordinatore",
    tr: "Koordinatör",
  },
};

function seoPayload(bundle: SeoBundle) {
  return {
    metaTitle: bundle.metaTitle,
    metaDescription: bundle.metaDescription,
    focusKeyphrase: bundle.focusKeyphrase,
    aeoSummary: bundle.aeoSummary,
    faqItems: bundle.faqItems,
  };
}

function localeTitleFields(
  collection: "services" | "pages" | "departments" | "doctors" | "blog-posts",
  slug: string,
  locale: Locale,
): Record<string, string> {
  if (locale === "en") return {};

  switch (collection) {
    case "services": {
      const bundle =
        locale === "sq" ? SERVICE_LOCALES_SQ[slug] : SERVICE_LOCALES_TR[slug];
      return bundle?.title ? { title: bundle.title } : {};
    }
    case "pages": {
      const title = PAGE_TITLES[slug]?.[locale];
      return title ? { title } : {};
    }
    case "departments": {
      const title = DEPARTMENT_TITLES[slug]?.[locale];
      return title ? { title } : {};
    }
    case "doctors": {
      const title = DOCTOR_TITLES[slug]?.[locale];
      return title ? { title } : {};
    }
    case "blog-posts": {
      const title = BLOG_TITLES[slug]?.[locale];
      return title ? { title } : {};
    }
    default:
      return {};
  }
}

async function syncCatalog(
  payload: Payload,
  collection: "services" | "pages" | "departments" | "doctors" | "blog-posts",
  catalog: LocalizedSeoCatalog,
) {
  const docs = await payload.find({
    collection,
    limit: 200,
    depth: 0,
  });

  for (const doc of docs.docs) {
    const slug = doc.slug as string;
    const entry = catalog[slug];
    if (!entry) continue;

    for (const locale of LOCALES) {
      const bundle = entry[locale];
      if (!bundle) continue;

      await payload.update({
        collection,
        id: doc.id,
        locale,
        data: {
          ...localeTitleFields(collection, slug, locale),
          seo: seoPayload(bundle),
        },
      });
      console.log(`↻ SEO ${collection} [${locale}]: ${slug}`);
    }
  }
}

export async function syncAllSeo(payload: Payload) {
  console.log("Syncing SEO fields for all content…");
  await syncCatalog(payload, "services", SERVICE_SEO);
  await syncCatalog(payload, "pages", PAGE_SEO);
  await syncCatalog(payload, "departments", DEPARTMENT_SEO);
  await syncCatalog(payload, "doctors", DOCTOR_SEO);
  await syncCatalog(payload, "blog-posts", BLOG_SEO);
  console.log("SEO sync complete.");
}

const run = async () => {
  const { getPayload } = await import("payload");
  const { default: config } = await import("../payload.config");
  const payload = await getPayload({ config });
  await syncAllSeo(payload);
  process.exit(0);
};

try {
  await run();
} catch (err) {
  console.error(err);
  process.exit(1);
}

export {};
