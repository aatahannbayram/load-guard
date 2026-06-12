import { getTranslations } from "next-intl/server";
import { PillButtonLink } from "@/components/ui/pill-button-link";

export async function MobileAppointmentCta() {
  const t = await getTranslations("pages.detail");
  const tCommon = await getTranslations("common");

  return (
    <div className="mt-12 rounded-[1.25rem] border border-cream-300/90 bg-cream-50/95 p-6 shadow-soft lg:hidden">
      <p className="font-display text-h3 font-medium text-ink-950">{t("ctaTitle")}</p>
      <p className="mt-2 text-sm leading-relaxed text-ink-500">{t("ctaSubtitle")}</p>
      <div className="mt-5">
        <PillButtonLink href="/contact#appointment-form-section" magnetic={false}>
          {tCommon("bookAppointment")}
        </PillButtonLink>
      </div>
    </div>
  );
}
