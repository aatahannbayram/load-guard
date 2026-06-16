import type { CollectionConfig } from "payload";
import { anyone, isAdmin, isAdminOrEditor } from "@/access/roles";
import { seoField, slugField } from "@/fields/seo";
import { CMS_GROUPS, COLLECTION_LABELS } from "@/lib/cms-admin";

export const Pages: CollectionConfig = {
  slug: "pages",
  labels: COLLECTION_LABELS.pages,
  admin: {
    useAsTitle: "title",
    group: CMS_GROUPS.content,
  },
  versions: { drafts: true },
  access: {
    read: anyone,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdmin,
  },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField,
    {
      name: "layout",
      type: "blocks",
      localized: true,
      blocks: [
        {
          slug: "hero",
          fields: [
            { name: "heading", type: "text", required: true },
            { name: "accentWord", type: "text" },
            { name: "subheading", type: "textarea" },
            { name: "image", type: "upload", relationTo: "media" },
            { name: "ctaLabel", type: "text" },
            { name: "ctaHref", type: "text" },
          ],
        },
        {
          slug: "richText",
          fields: [{ name: "content", type: "richText", required: true }],
        },
        {
          slug: "imageWithText",
          fields: [
            { name: "image", type: "upload", relationTo: "media", required: true },
            { name: "content", type: "richText" },
            {
              name: "imagePosition",
              type: "select",
              defaultValue: "left",
              options: ["left", "right"],
            },
          ],
        },
        {
          slug: "ctaBand",
          fields: [
            { name: "heading", type: "text", required: true },
            { name: "buttonLabel", type: "text", required: true },
            { name: "buttonHref", type: "text", required: true },
          ],
        },
        {
          slug: "stats",
          fields: [
            {
              name: "items",
              type: "array",
              fields: [
                { name: "value", type: "text", required: true },
                { name: "label", type: "text", required: true },
              ],
            },
          ],
        },
      ],
    },
    seoField,
  ],
};
