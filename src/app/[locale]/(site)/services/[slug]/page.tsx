import { setRequestLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { absoluteUrl } from "@/lib/seo/site-url";
import { FaqPageJsonLd, MedicalBusinessJsonLd, WebPageJsonLd } from "@/components/seo/json-ld";
import { routing } from "@/i18n/routing";
import {
  getPayloadClient,
  getRelatedServices,
  getServiceBySlug,
} from "@/lib/payload";
import { SiteShell } from "@/components/layout/site-shell";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { DetailHero } from "@/components/layout/detail-hero";
import { StickyAppointmentCta } from "@/components/content/sticky-appointment-cta";
import { MobileAppointmentCta } from "@/components/content/mobile-appointment-cta";
import { RelatedContent } from "@/components/content/related-content";
import { lexicalToParagraphs } from "@/lib/richtext";
import { getServiceVisual, getServiceVisualAlt } from "@/lib/visual-assets";
import { ServiceArticleVisual } from "@/components/services/service-article-visual";
import { ServiceDetailFacts } from "@/components/services/service-detail-facts";

export async function generateStaticParams() {
  const payload = await getPayloadClient();
  const services = await payload.find({
    collection: "services",
    where: { _status: { equals: "published" } },
    limit: 100,
    depth: 0,
  });

  return routing.locales.flatMap((locale) =>
    services.docs.map((service) => ({
      locale,
      slug: service.slug,
    })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const service = await getServiceBySlug(locale as Locale, slug);
  if (!service) return {};
  const title = service.seo?.metaTitle ?? service.title;
  const description = service.seo?.metaDescription ?? service.excerpt ?? undefined;
  return buildLocaleMetadata({
    locale,
    path: `/services/${slug}`,
    title,
    description,
    image: getServiceVisual(slug, service.category),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const tHome = await getTranslations("home.services");
  const tNav = await getTranslations("nav");

  const service = await getServiceBySlug(locale as Locale, slug);
  if (!service) notFound();

  const related = await getRelatedServices(
    locale as Locale,
    service.category,
    service.id,
  );
  const paragraphs = lexicalToParagraphs(service.content);
  const faqItems =
    service.seo?.faqItems
      ?.filter((f): f is { question: string; answer: string } =>
        Boolean(f.question && f.answer),
      )
      .map((f) => ({ question: f.question!, answer: f.answer! })) ?? [];

  return (
    <SiteShell locale={locale as Locale}>
      <MedicalBusinessJsonLd
        name={`See Well | ${service.title}`}
        url={absoluteUrl(locale, `/services/${service.slug}`)}
        description={service.seo?.aeoSummary ?? service.excerpt ?? service.seo?.metaDescription ?? undefined}
      />
      {service.seo?.aeoSummary ? (
        <WebPageJsonLd
          name={service.title}
          description={service.seo.aeoSummary}
          url={absoluteUrl(locale, `/services/${service.slug}`)}
        />
      ) : null}
      {faqItems.length > 0 ? <FaqPageJsonLd items={faqItems} /> : null}
      <DetailHero
        imageSrc={getServiceVisual(service.slug, service.category)}
        imageAlt={getServiceVisualAlt(service.title, service.category)}
        eyebrow={tHome(`categories.${service.category}`)}
        title={service.title}
        subtitle={service.excerpt ?? undefined}
        priority
      />

      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <Breadcrumbs
          items={[
            { label: tNav("home"), href: "/" },
            { label: tNav("services"), href: "/services" },
            { label: service.title },
          ]}
        />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
          <article className="min-w-0">
            <ServiceArticleVisual
              paragraphs={paragraphs}
              service={service}
              visualSrc={getServiceVisual(service.slug, service.category)}
            />

            <ServiceDetailFacts service={service} />

            <MobileAppointmentCta />

            <RelatedContent
              items={related.map((item) => ({
                href: `/services/${item.slug}`,
                title: item.title,
                excerpt: item.excerpt,
              }))}
              titleKey="relatedServices"
            />
          </article>

          <StickyAppointmentCta />
        </div>
      </div>
    </SiteShell>
  );
}
