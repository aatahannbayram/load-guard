import type { Payload } from "payload";
import { richText } from "@/lib/content/rich-text-seed";
import { SERVICE_ENRICHMENT_EN } from "@/lib/content/service-enrichment";
import { SERVICE_LOCALES_SQ } from "@/lib/content/service-locales-sq";
import { SERVICE_LOCALES_TR } from "@/lib/content/service-locales-tr";

export async function syncServiceLocales(payload: Payload) {
  const services = await payload.find({
    collection: "services",
    limit: 100,
    depth: 0,
  });

  for (const service of services.docs) {
    const slug = service.slug;
    const enrichment = SERVICE_ENRICHMENT_EN[slug];

    if (enrichment) {
      await payload.update({
        collection: "services",
        id: service.id,
        locale: "en",
        data: {
          procedureDuration: enrichment.procedureDuration,
          recoveryTime: enrichment.recoveryTime,
          candidacy: enrichment.candidacy,
        },
      });
    }

    for (const locale of ["sq", "tr"] as const) {
      const bundle =
        locale === "sq" ? SERVICE_LOCALES_SQ[slug] : SERVICE_LOCALES_TR[slug];
      if (!bundle) continue;

      await payload.update({
        collection: "services",
        id: service.id,
        locale,
        data: {
          title: bundle.title,
          excerpt: bundle.excerpt,
          content: richText(...bundle.content),
          procedureDuration: bundle.procedureDuration,
          recoveryTime: bundle.recoveryTime,
          candidacy: bundle.candidacy,
        },
      });
      console.log(`↻ Service locale ${locale}: ${slug}`);
    }
  }
}
