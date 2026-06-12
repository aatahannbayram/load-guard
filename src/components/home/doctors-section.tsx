import { getTranslations } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/ui/reveal";
import { SectionIntro } from "@/components/home/section-intro";
import { DoctorCard } from "@/components/home/doctor-card";

import type { Doctor } from "@/payload-types";

type DoctorsSectionProps = {
  doctors: Doctor[];
};

export async function DoctorsSection({ doctors }: DoctorsSectionProps) {
  const t = await getTranslations("home.doctors");
  const tHome = await getTranslations("home");

  return (
    <section
      id="doctors"
      className="scroll-mt-24 border-t border-cream-300/80 bg-cream-50/80 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex-1">
            <SectionIntro
              eyebrow={t("eyebrow")}
              title={
                <>
                  {t("title")}{" "}
                  <em className="text-accent-500 italic">{t("titleAccent")}</em>
                </>
              }
              subtitle={t("subtitle")}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/doctors"
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-cream-300 bg-cream-50 px-4 py-2 text-sm font-medium text-primary-700 transition-colors duration-200 hover:border-primary-200 hover:bg-primary-50 hover:text-accent-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600/40"
            >
              {t("viewAll")}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.slice(0, 5).map((doctor, i) => (
            <Reveal key={doctor.id} delay={i * 0.07}>
              <DoctorCard
                doctor={doctor}
                viewProfileLabel={t("viewProfile")}
                placeholderNote={tHome("photoPlaceholder")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
