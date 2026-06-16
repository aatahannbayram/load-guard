import type { Field } from "payload";
import { ADMIN_DESCRIPTIONS } from "@/lib/cms-admin";

/** Reusable SEO group, attached to every public-facing collection. */
export const seoField: Field = {
  name: "seo",
  label: "SEO",
  type: "group",
  admin: {
    description: ADMIN_DESCRIPTIONS.seoGroup,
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
        description: ADMIN_DESCRIPTIONS.aeoSummary,
      },
    },
    {
      name: "faqItems",
      type: "array",
      localized: true,
      admin: {
        description: ADMIN_DESCRIPTIONS.faqItems,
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
    description: ADMIN_DESCRIPTIONS.slug,
  },
};
