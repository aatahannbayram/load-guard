import type { Service } from "@/payload-types";

type ServiceCategory = Service["category"];

/** Static visuals from seewell.com.al, replace via Payload media when high-res photos are ready. */
export const PHOTO_REPLACE_NOTE =
  "Replace with a high-resolution clinical photo in admin (Media library).";

const CATEGORY_IMAGES: Record<ServiceCategory, string> = {
  examination: "/assets/services/examination.jpg",
  surgery: "/assets/services/surgery.jpg",
  oculofacial: "/assets/services/oculofacial.jpg",
};

export const CLINIC_BANNERS = {
  /** See Well reception, hero & location */
  reception: "/assets/clinic-reception-banner.jpg",
  /** Dr Topi + HUVITZ examination */
  examHuvitz: "/assets/clinic-exam-huvitz.jpg",
  /** Corneal topographer examination */
  examTopographer: "/assets/clinic-exam-topographer.jpg",
  /** Slit-lamp examination */
  examSlitLamp: "/assets/clinic-exam-slitlamp.jpg",
  /** OCT / advanced diagnostics screen */
  octDiagnostic: "/assets/clinic-oct-diagnostic.jpg",
} as const;

const CLINIC_ROTATION = [
  CLINIC_BANNERS.examHuvitz,
  CLINIC_BANNERS.reception,
  CLINIC_BANNERS.octDiagnostic,
  CLINIC_BANNERS.examTopographer,
  CLINIC_BANNERS.examSlitLamp,
  "/assets/clinic-team.jpg",
] as const;

const SERVICE_SLUG_IMAGES: Record<string, string> = {
  "examination-and-tests": "/assets/services/examination.jpg",
  "cataract-surgery": "/assets/clinic-exam.jpg",
  "glaucoma-treatment": "/assets/clinic-2.jpg",
  "corneal-transplantation": "/assets/clinic-1.jpg",
  "refractive-surgery-excimer-laser": "/assets/clinic-exam.jpg",
  "oculofacial-aesthetics": "/assets/services/oculofacial.jpg",
  plexr: "/assets/services/oculofacial.jpg",
  "botox-and-filler": "/assets/services/oculofacial.jpg",
};

const DOCTOR_PORTRAITS: Record<string, string> = {
  "dr-rubin-topi": "/assets/doctors/clinic-portrait.jpg",
  "rubin-topi": "/assets/doctors/clinic-portrait.jpg",
  "op-dr-sefik-can-ipek": "/assets/clinic-team.jpg",
  "sefik-can-ipek": "/assets/clinic-team.jpg",
  "sibel-vatansever": "/assets/doctors/sibel-vatansever.jpg",
  "kristiana-pasho": "/assets/clinic-2.jpg",
  "duygu-donmez": CLINIC_BANNERS.examTopographer,
};

export function getServiceVisual(slug: string, category: ServiceCategory): string {
  return SERVICE_SLUG_IMAGES[slug] ?? CATEGORY_IMAGES[category];
}

export function getServiceVisualAlt(title: string, category: ServiceCategory): string {
  const labels: Record<ServiceCategory, string> = {
    examination: "Eye examination at See Well clinic",
    surgery: "Ophthalmic surgery at See Well",
    oculofacial: "Oculofacial aesthetics at See Well",
  };
  return `${title}, ${labels[category]}`;
}

export function getDoctorPortrait(slug: string): string | null {
  return DOCTOR_PORTRAITS[slug] ?? null;
}

export function getClinicImageByIndex(index: number): string {
  return CLINIC_ROTATION[index % CLINIC_ROTATION.length];
}

export const HEALTH_TOURISM_IMAGES = {
  hero: CLINIC_BANNERS.examHuvitz,
  tirana: CLINIC_BANNERS.reception,
  partner: CLINIC_BANNERS.examTopographer,
  journey: CLINIC_BANNERS.octDiagnostic,
  exterior: CLINIC_BANNERS.reception,
} as const;

export const CONTACT_IMAGES = {
  exterior: CLINIC_BANNERS.reception,
  interior: CLINIC_BANNERS.examTopographer,
  exam: CLINIC_BANNERS.examHuvitz,
} as const;

export const CLINIC_GALLERY_STRIP = [
  {
    src: CLINIC_BANNERS.examHuvitz,
    alt: "Patient eye examination at See Well clinic",
    className: "col-span-3 row-span-2",
  },
  {
    src: CLINIC_BANNERS.reception,
    alt: "See Well reception and waiting area in Blloku, Tirana",
    className: "col-span-2 row-span-1",
  },
  {
    src: CLINIC_BANNERS.octDiagnostic,
    alt: "Advanced HUVITZ diagnostic imaging at See Well",
    className: "col-span-2 row-span-1",
  },
] as const;

export const CLINIC_VIDEO = {
  youtubeId: "LfE0VsaM-xY",
  poster: CLINIC_BANNERS.examSlitLamp,
} as const;

export const CLINIC_MAP_EMBED =
  "https://maps.google.com/maps?q=See+Well+Eye+Clinic+Ibrahim+Rugova+Tirana+Albania&z=16&output=embed";

const PAGE_HERO_FALLBACKS: Record<string, string> = {
  "health-tourism": HEALTH_TOURISM_IMAGES.hero,
  contact: CONTACT_IMAGES.exterior,
  about: "/assets/clinic-team.jpg",
};

export function getPageHeroFallback(slug?: string): string | null {
  if (!slug) return null;
  return PAGE_HERO_FALLBACKS[slug] ?? null;
}
