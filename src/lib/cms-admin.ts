import type { StaticLabel } from "payload";

/** Bilingual admin label (Payload admin UI language: en | tr). */
export function adminLabel(en: string, tr: string): Record<string, string> {
  return { en, tr };
}

/** Payload admin sidebar group labels. */
export const CMS_GROUPS = {
  content: adminLabel("Content", "İçerik"),
  crm: adminLabel("CRM", "CRM"),
  system: adminLabel("System", "Sistem"),
} as const satisfies Record<string, Record<string, string>>;

export const COLLECTION_LABELS = {
  products: {
    singular: adminLabel("Product", "Ürün"),
    plural: adminLabel("Products", "Ürünler"),
  },
  blogPosts: {
    singular: adminLabel("Resource", "Kaynak"),
    plural: adminLabel("Resources", "Kaynaklar"),
  },
  pages: {
    singular: adminLabel("Page", "Sayfa"),
    plural: adminLabel("Pages", "Sayfalar"),
  },
  media: {
    singular: adminLabel("Media", "Medya"),
    plural: adminLabel("Media", "Medya"),
  },
  documents: {
    singular: adminLabel("Document", "Belge"),
    plural: adminLabel("Documents", "Belgeler"),
  },
  companies: {
    singular: adminLabel("Company", "Firma"),
    plural: adminLabel("Companies", "Firmalar"),
  },
  contacts: {
    singular: adminLabel("Contact", "Kişi"),
    plural: adminLabel("Contacts", "Kişiler"),
  },
  deals: {
    singular: adminLabel("Deal", "Fırsat"),
    plural: adminLabel("Deals", "Fırsatlar"),
  },
  quotes: {
    singular: adminLabel("Quote", "Teklif"),
    plural: adminLabel("Quotes", "Teklifler"),
  },
  activities: {
    singular: adminLabel("Activity", "Aktivite"),
    plural: adminLabel("Activities", "Aktiviteler"),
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
    backToPanel: "← Back to CRM panel",
    dashboardEyebrow: "Content hub",
    dashboardTitle: "Manage website content here",
    dashboardDesc:
      "Products, resources, and pages are edited in Payload CMS, separate from the CRM panel. For leads and deals, go to the",
    dashboardDescLink: "CRM panel",
    quickBlog: "Resources",
    quickServices: "Products",
    quickMedia: "Media library",
    quickPanel: "CRM panel",
  },
  tr: {
    brandSubtitle: "İçerik yönetimi",
    backToPanel: "← CRM paneline dön",
    dashboardEyebrow: "İçerik merkezi",
    dashboardTitle: "Web sitesi içeriğini buradan yönetin",
    dashboardDesc:
      "Ürünler, kaynaklar ve sayfalar panelden bağımsız Payload CMS üzerinde düzenlenir. Lead ve fırsat işlemleri için",
    dashboardDescLink: "CRM paneline",
    quickBlog: "Kaynaklar",
    quickServices: "Ürünler",
    quickMedia: "Medya kütüphanesi",
    quickPanel: "CRM paneli",
  },
} as const;

export type AdminUiLanguage = keyof typeof ADMIN_UI_COPY;

export function pickAdminCopy(language: string | undefined) {
  return language === "tr" ? ADMIN_UI_COPY.tr : ADMIN_UI_COPY.en;
}

/** Field / group descriptions that should follow admin UI language. */
export const ADMIN_DESCRIPTIONS = {
  slug: adminLabel(
    "URL segment, e.g. “container-dunnage-bag”. Same for all languages.",
    "URL parçası, örn. “container-dunnage-bag”. Tüm dillerde aynı.",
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
