import type { Field } from "payload";

/** Reusable SEO group, attached to every public-facing collection. */
export const seoField: Field = {
  name: "seo",
  label: "SEO",
  type: "group",
  admin: {
    description:
      "Search engine settings. Leave empty to fall back to the document title/excerpt.",
  },
  fields: [
    {
      name: "metaTitle",
      type: "text",
      localized: true,
      maxLength: 70,
      admin: { description: "Max 70 characters." },
    },
    {
      name: "metaDescription",
      type: "textarea",
      localized: true,
      maxLength: 160,
      admin: { description: "Max 160 characters." },
    },
    {
      name: "ogImage",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "focusKeyphrase",
      type: "text",
      localized: true,
    },
    {
      name: "aeoSummary",
      type: "textarea",
      localized: true,
      maxLength: 320,
      admin: {
        description:
          "AEO: AI arama motorları için kısa, net cevap (2–3 cümle). Sayfa özeti gibi yazın.",
      },
    },
    {
      name: "faqItems",
      type: "array",
      localized: true,
      admin: {
        description: "SSS, FAQ schema ve AI yanıtları için soru-cevap çiftleri.",
      },
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};

/** Reusable slug field (shared across locales for stable URLs). */
export const slugField: Field = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: {
    position: "sidebar",
    description: "URL segment, e.g. “cataract-surgery”. Same for all languages.",
  },
};
