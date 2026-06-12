import { getTranslations } from "next-intl/server";
import type { Setting } from "@/payload-types";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { ClinicLocationPanel } from "@/components/visual/clinic-location-panel";
import { CLINIC_BANNERS } from "@/lib/visual-assets";

type LocationSectionProps = {
  settings: Setting | null;
};

const EXTERIOR_IMAGE = CLINIC_BANNERS.reception;

export async function LocationSection({ settings }: LocationSectionProps) {
  const t = await getTranslations("home.location");
  const tFooter = await getTranslations("footer");
  const tContact = await getTranslations("pages.contactVisual");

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
    <section id="location" className="scroll-mt-24 border-t border-cream-300/80 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <SectionIntro eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        </Reveal>

        <ClinicLocationPanel
          address={address}
          phone={phone}
          mobile={mobile}
          email={email}
          weekdays={weekdays}
          saturday={saturday}
          mapsUrl={mapsUrl}
          exteriorImageSrc={EXTERIOR_IMAGE}
          labels={{
            iframeTitle: tContact("map.iframeTitle"),
            openMaps: tContact("map.openMaps"),
            hoursTitle: tContact("hours.title"),
            contactTitle: tContact("contact.title"),
            exteriorAlt: tContact("photos.exteriorAlt"),
            directions: t("directions"),
          }}
        />
      </div>
    </section>
  );
}
