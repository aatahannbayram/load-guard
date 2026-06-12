import type { Locale } from "@/i18n/routing";
import { getDoctors, getPublishedServices, getSettings } from "@/lib/payload";

export async function getHomepageData(locale: Locale) {
  const [services, doctors, settings] = await Promise.all([
    getPublishedServices(locale),
    getDoctors(locale),
    getSettings(locale),
  ]);

  const leadDoctor =
    doctors.docs.find((d) => d.slug === "dr-rubin-topi") ?? doctors.docs[0];

  return {
    services: services.docs,
    doctors: doctors.docs,
    settings,
    leadDoctor,
    serviceCount: services.totalDocs,
    doctorCount: doctors.totalDocs,
  };
}
