import type { Locale } from "@/i18n/routing";
import { getPublishedServices } from "@/lib/payload";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { HealthTourismForm } from "@/components/forms/health-tourism-form";

export async function PageFormExtras({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const { docs: services } = await getPublishedServices(locale);
  const serviceOptions = services.map((service) => ({
    id: service.id,
    title: service.title,
  }));

  if (slug === "contact") {
    return <AppointmentForm services={serviceOptions} />;
  }

  if (slug === "health-tourism") {
    return <HealthTourismForm services={serviceOptions} />;
  }

  return null;
}
