"use client";

import { useTranslations } from "next-intl";
import { PillButtonLink } from "@/components/ui/pill-button-link";
import { CalendarCheck } from "lucide-react";

export function StickyAppointmentCta() {
  const t = useTranslations("pages.detail");
  const tCommon = useTranslations("common");

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 rounded-[1.25rem] border border-cream-300/90 bg-cream-50/95 p-6 shadow-soft">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary-100 text-primary-700">
          <CalendarCheck className="size-5" aria-hidden />
        </div>
        <p className="mt-4 font-display text-h3 font-medium text-ink-950">
          {t("ctaTitle")}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{t("ctaSubtitle")}</p>
        <div className="mt-5">
          <PillButtonLink href="/contact#appointment-form-section" magnetic={false}>
            {tCommon("bookAppointment")}
          </PillButtonLink>
        </div>
      </div>
    </aside>
  );
}
