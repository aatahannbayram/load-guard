import type { Locale } from "@/i18n/routing";
import {
  getDoctors,
  getPublishedServices,
  getSettings,
} from "@/lib/payload";

export async function buildClinicContext(locale: Locale): Promise<string> {
  const [settings, services, doctors] = await Promise.all([
    getSettings(locale),
    getPublishedServices(locale),
    getDoctors(locale),
  ]);

  const lines: string[] = [
    "See Well Eye Clinic, Eye Clinic & Oculoplastic Surgery, Blloku, Tirana, Albania.",
    "Address: Rruga Ibrahim Rugova, Bllok (next to Cioccolatitaliani), 1019 Tirana.",
    "Phone: +355 42 337777 · Mobile: +355 67 600 8778 · Email: info@seewell.com.al",
    "Hours: Mon–Fri 09:00–19:30, Sat 09:00–15:00.",
    "Team: Turkish & Albanian ophthalmology specialists, 13+ years experience.",
    "Lead surgeon: Dr. Rubin Topi (Ophthalmologist).",
  ];

  if (settings?.contact?.address) {
    lines.push(`Address (CMS): ${settings.contact.address}`);
  }
  if (settings?.workingHours?.weekdays) {
    lines.push(`Weekday hours: ${settings.workingHours.weekdays}`);
  }
  if (settings?.workingHours?.saturday) {
    lines.push(`Saturday hours: ${settings.workingHours.saturday}`);
  }

  if (services.docs.length) {
    lines.push("\nServices:");
    for (const service of services.docs.slice(0, 24)) {
      lines.push(
        `- [${service.category}] ${service.title}${service.excerpt ? `: ${service.excerpt}` : ""}`,
      );
    }
  }

  if (doctors.docs.length) {
    lines.push("\nDoctors & team:");
    for (const doctor of doctors.docs) {
      lines.push(
        `- ${doctor.name}, ${doctor.title}${doctor.specialty ? ` (${doctor.specialty})` : ""}`,
      );
    }
  }

  lines.push(
    "\nPages: /services, /doctors, /health-tourism, /contact, /blog, /about",
  );

  return lines.join("\n");
}
