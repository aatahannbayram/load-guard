import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getSettings } from "@/lib/payload";
import { getPageSeo } from "@/lib/content/seo";
import { buildLocaleMetadata } from "@/lib/seo/metadata";
import { SiteShell } from "@/components/layout/site-shell";
import { PageHero } from "@/components/layout/page-hero";
import { QuoteRequestForm } from "@/components/forms/quote-request-form";
import { Reveal } from "@/components/ui/reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const seo = getPageSeo("contact", locale as Locale);
  return buildLocaleMetadata({
    locale,
    path: "/contact",
    title: seo?.metaTitle,
    description: seo?.metaDescription,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "pages.contact" });
  const settings = await getSettings(locale as Locale);

  const rows = [
    settings?.contact?.address
      ? { icon: MapPin, value: settings.contact.address, href: undefined }
      : null,
    settings?.contact?.phone
      ? {
          icon: Phone,
          value: settings.contact.phone,
          href: `tel:${settings.contact.phone.replace(/\s/g, "")}`,
        }
      : null,
    settings?.contact?.email
      ? { icon: Mail, value: settings.contact.email, href: `mailto:${settings.contact.email}` }
      : null,
  ].filter((row): row is { icon: typeof MapPin; value: string; href?: string } => row !== null);

  return (
    <SiteShell locale={locale as Locale}>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:py-24">
        <Reveal>
          <div className="rounded-[1.5rem] border border-cream-300 bg-cream-50 p-6 shadow-soft sm:p-8">
            <QuoteRequestForm />
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="rounded-[1.5rem] bg-primary-900 p-6 text-white shadow-lift sm:p-8">
            <p className="font-display text-h3 font-semibold">{t("directTitle")}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{t("directSubtitle")}</p>
            {rows.length > 0 ? (
              <ul className="mt-6 flex flex-col gap-3">
                {rows.map((row) => (
                  <li key={row.value} className="flex items-center gap-2.5 text-sm text-white/90">
                    <row.icon className="size-4 shrink-0 text-accent-500" aria-hidden />
                    {row.href ? (
                      <a href={row.href} className="hover:text-white">
                        {row.value}
                      </a>
                    ) : (
                      <span>{row.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
            {settings?.workingHours?.weekdays || settings?.workingHours?.saturday ? (
              <div className="mt-6 border-t border-white/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">
                  {t("hoursTitle")}
                </p>
                <ul className="mt-2 space-y-1 text-sm text-white/85">
                  {settings.workingHours.weekdays ? <li>{settings.workingHours.weekdays}</li> : null}
                  {settings.workingHours.saturday ? <li>{settings.workingHours.saturday}</li> : null}
                </ul>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </SiteShell>
  );
}
