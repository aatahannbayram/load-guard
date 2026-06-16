import type { CollectionConfig } from "payload";
import { anyone, isAdminOrEditor, isAdmin } from "@/access/roles";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Media: CollectionConfig = {
  slug: "media",
  labels: COLLECTION_LABELS.media,
  admin: {
    group: CMS_GROUPS.content,
  },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  upload: {
    staticDir: "media",
    mimeTypes: ["image/*"],
    // Every derivative is converted to WebP automatically
    formatOptions: {
      format: "webp",
      options: { quality: 82 },
    },
    imageSizes: [
      {
        name: "thumbnail",
        width: 480,
        formatOptions: { format: "webp", options: { quality: 78 } },
      },
      {
        name: "card",
        width: 900,
        formatOptions: { format: "webp", options: { quality: 80 } },
      },
      {
        name: "hero",
        width: 1600,
        formatOptions: { format: "webp", options: { quality: 82 } },
      },
      {
        name: "og",
        width: 1200,
        height: 630,
        crop: "center",
        formatOptions: { format: "webp", options: { quality: 80 } },
      },
    ],
    focalPoint: true,
    crop: true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      localized: true,
      admin: {
        description: "Required for accessibility and SEO.",
      },
    },
    {
      name: "replaceNote",
      type: "checkbox",
      label: "Low-resolution placeholder, replace with a high-res photo",
      defaultValue: false,
      admin: { position: "sidebar" },
    },
  ],
};
