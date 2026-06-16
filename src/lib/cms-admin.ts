import type { StaticLabel } from "payload";

/** Bilingual admin label (Payload admin UI language: en | tr). */
export function adminLabel(en: string, tr: string): Record<string, string> {
  return { en, tr };
}

/** Payload admin sidebar group labels. */
export const CMS_GROUPS = {
  content: adminLabel("Content", "İçerik"),
  requests: adminLabel("Patients & Requests", "Hasta ve Talepler"),
  system: adminLabel("System", "Sistem"),
} as const satisfies Record<string, Record<string, string>>;

export const COLLECTION_LABELS = {
  services: {
    singular: adminLabel("Service", "Hizmet"),
    plural: adminLabel("Services", "Hizmetler"),
  },
  doctors: {
    singular: adminLabel("Doctor", "Doktor"),
    plural: adminLabel("Doctors", "Doktorlar"),
  },
  departments: {
    singular: adminLabel("Department", "Bölüm"),
    plural: adminLabel("Departments", "Bölümler"),
  },
  blogPosts: {
    singular: adminLabel("Blog post", "Blog yazısı"),
    plural: adminLabel("Blog posts", "Blog yazıları"),
  },
  pages: {
    singular: adminLabel("Page", "Sayfa"),
    plural: adminLabel("Pages", "Sayfalar"),
  },
  gallery: {
    singular: adminLabel("Gallery item", "Galeri öğesi"),
    plural: adminLabel("Gallery", "Galeri"),
  },
  media: {
    singular: adminLabel("Media", "Medya"),
    plural: adminLabel("Media", "Medya"),
  },
  teamSchedule: {
    singular: adminLabel("Team schedule", "Ekip programı"),
    plural: adminLabel("Team schedules", "Ekip programları"),
  },
  appointments: {
    singular: adminLabel("Appointment", "Randevu"),
    plural: adminLabel("Appointments", "Randevular"),
  },
  healthTourismRequests: {
    singular: adminLabel("Health tourism request", "Sağlık turizmi talebi"),
    plural: adminLabel("Health tourism requests", "Sağlık turizmi talepleri"),
  },
  users: {
    singular: adminLabel("User", "Kullanıcı"),
    plural: adminLabel("Users", "Kullanıcılar"),
  },
  auditLogs: {
    singular: adminLabel("Audit log", "Denetim kaydı"),
    plural: adminLabel("Audit logs", "Denetim kayıtları"),
  },
} as const;

export const GLOBAL_LABELS = {
  settings: adminLabel("Site settings", "Site ayarları"),
} as const;

/** Copy for custom admin React components (not resolved via StaticLabel). */
export const ADMIN_UI_COPY = {
  en: {
    brandSubtitle: "Content management",
    backToPanel: "← Back to clinic panel",
    dashboardEyebrow: "Content hub",
    dashboardTitle: "Manage website content here",
    dashboardDesc:
      "Doctor profiles, blog, services, and pages are edited in Payload CMS, separate from the clinic panel. For appointments and leads, go to the",
    dashboardDescLink: "clinic panel",
    quickDoctors: "Doctors",
    quickBlog: "Blog posts",
    quickServices: "Services",
    quickMedia: "Media library",
    quickPanel: "Clinic panel",
  },
  tr: {
    brandSubtitle: "İçerik yönetimi",
    backToPanel: "← Klinik paneline dön",
    dashboardEyebrow: "İçerik merkezi",
    dashboardTitle: "Web sitesi içeriğini buradan yönetin",
    dashboardDesc:
      "Doktor profilleri, blog, hizmetler ve sayfalar panelden bağımsız Payload CMS üzerinde düzenlenir. Randevu ve lead işlemleri için",
    dashboardDescLink: "klinik paneline",
    quickDoctors: "Doktorlar",
    quickBlog: "Blog yazıları",
    quickServices: "Hizmetler",
    quickMedia: "Medya kütüphanesi",
    quickPanel: "Klinik paneli",
  },
} as const;

export type AdminUiLanguage = keyof typeof ADMIN_UI_COPY;

export function pickAdminCopy(language: string | undefined) {
  return language === "tr" ? ADMIN_UI_COPY.tr : ADMIN_UI_COPY.en;
}

/** Field / group descriptions that should follow admin UI language. */
export const ADMIN_DESCRIPTIONS = {
  healthTourismPrivacy: adminLabel(
    "Patient data; access is logged under GDPR/KVKK.",
    "Hasta verisi, KVKK/GDPR kapsamında erişim kayıt altına alınır.",
  ),
  slug: adminLabel(
    "URL segment, e.g. “cataract-surgery”. Same for all languages.",
    "URL parçası, örn. “cataract-surgery”. Tüm dillerde aynı.",
  ),
  seoGroup: adminLabel(
    "Search engine settings. Leave empty to fall back to the document title/excerpt.",
    "Arama motoru ayarları. Boş bırakılırsa başlık/özet kullanılır.",
  ),
  aeoSummary: adminLabel(
    "AEO: Short, clear answer for AI search (2–3 sentences). Write like a page summary.",
    "AEO: AI arama motorları için kısa, net cevap (2–3 cümle). Sayfa özeti gibi yazın.",
  ),
  faqItems: adminLabel(
    "Q&A pairs for FAQ schema and AI answers.",
    "SSS, FAQ schema ve AI yanıtları için soru-cevap çiftleri.",
  ),
} as const satisfies Record<string, StaticLabel>;
