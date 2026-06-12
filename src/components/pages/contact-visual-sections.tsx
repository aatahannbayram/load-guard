import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { ClinicLocationPanel } from "@/components/visual/clinic-location-panel";
import { CLINIC_BANNERS } from "@/lib/visual-assets";
import { getSettings } from "@/lib/payload";
import type { Locale } from "@/i18n/routing";

const EXTERIOR_FALLBACK = CLINIC_BANNERS.reception;

export async function ContactVisualSections({ locale }: { locale: Locale }) {
  const t = await getTranslations("pages.contactVisual");
  const tFooter = await getTranslations("footer");
  const settings = await getSettings(locale);

  const address = settings?.contact?.address ?? tFooter("address");
  const phone = settings?.contact?.phone ?? tFooter("phone");
  const mobile = settings?.contact?.mobile ?? tFooter("mobile");
  const email = settings?.contact?.email ?? tFooter("email");
  const weekdays = settings?.workingHours?.weekdays ?? tFooter("hoursWeekdays");
  const saturday = settings?.workingHours?.saturday ?? tFooter("hoursSaturday");
  const mapsUrl =
    settings?.contact?.googleMapsUrl ??
    "https://maps.google.com/?q=See+Well+Eye+Clinic+Tirana";

  return (
    <section className="border-t border-cream-300/80 bg-cream-50/40 py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-600">
            {t("map.eyebrow")}
          </p>
          <h2 className="mt-2 max-w-2xl text-h2 font-semibold tracking-tight text-ink-950">
            {t("map.title")}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-600">{t("map.subtitle")}</p>
        </Reveal>

        <ClinicLocationPanel
          address={address}
          phone={phone}
          mobile={mobile}
          email={email}
          weekdays={weekdays}
          saturday={saturday}
          mapsUrl={mapsUrl}
          exteriorImageSrc={EXTERIOR_FALLBACK}
          labels={{
            iframeTitle: t("map.iframeTitle"),
            openMaps: t("map.openMaps"),
            hoursTitle: t("hours.title"),
            contactTitle: t("contact.title"),
            exteriorAlt: t("photos.exteriorAlt"),
          }}
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-5">
          <Reveal delay={0.05}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.15rem] border border-cream-300/70 shadow-soft">
              <Image
                src={CLINIC_BANNERS.examTopographer}
                alt={t("photos.interiorAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.15rem] border border-cream-300/70 shadow-soft">
              <Image
                src={CLINIC_BANNERS.examHuvitz}
                alt={t("photos.examAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
