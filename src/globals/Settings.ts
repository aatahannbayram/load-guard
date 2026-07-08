import type { GlobalConfig } from "payload";
import { anyone, isAdmin } from "@/access/roles";
import { CMS_GROUPS, GLOBAL_LABELS } from "@/lib/cms-admin";

export const Settings: GlobalConfig = {
  slug: "settings",
  label: GLOBAL_LABELS.settings,
  admin: {
    group: CMS_GROUPS.system,
  },
  access: {
    read: anyone,
    update: isAdmin,
  },
  fields: [
    {
      name: "contact",
      type: "group",
      fields: [
        { name: "phone", type: "text" },
        { name: "mobile", type: "text" },
        { name: "whatsapp", type: "text" },
        { name: "email", type: "email" },
        {
          name: "address",
          type: "textarea",
          localized: true,
        },
        { name: "googleMapsUrl", type: "text" },
      ],
    },
    {
      name: "social",
      type: "group",
      fields: [
        { name: "facebook", type: "text" },
        { name: "instagram", type: "text" },
        { name: "linkedin", type: "text" },
      ],
    },
    {
      name: "workingHours",
      type: "group",
      fields: [
        {
          name: "weekdays",
          type: "text",
          localized: true,
        },
        {
          name: "saturday",
          type: "text",
          localized: true,
        },
      ],
    },
    {
      name: "exportInfo",
      type: "group",
      label: "Export info",
      admin: {
        description:
          "Real production/export facts only — leave a field blank rather than estimate. Rendered on the public site only when filled in.",
      },
      fields: [
        { name: "productionCapacity", type: "text", localized: true },
        { name: "moq", type: "text", localized: true, label: "MOQ" },
        { name: "leadTime", type: "text", localized: true },
        {
          name: "incoterms",
          type: "select",
          hasMany: true,
          options: ["EXW", "FOB", "CIF", "CFR", "DAP", "DDP"],
        },
        {
          name: "certifications",
          type: "array",
          admin: { description: "Only list certifications actually held." },
          fields: [{ name: "name", type: "text", required: true }],
        },
        { name: "catalog", type: "relationship", relationTo: "documents" },
      ],
    },
    {
      name: "analytics",
      type: "group",
      label: "Web analitik entegrasyonları",
      admin: {
        description:
          "GA4, GTM, Meta Pixel ve Google Ads kimlikleri. API anahtarları .env dosyasında tutulur.",
      },
      fields: [
        {
          name: "ga4MeasurementId",
          type: "text",
          label: "GA4 Measurement ID",
          admin: { placeholder: "G-XXXXXXXXXX" },
        },
        {
          name: "gtmContainerId",
          type: "text",
          label: "Google Tag Manager Container ID",
          admin: { placeholder: "GTM-XXXXXXX" },
        },
        {
          name: "googleAdsCustomerId",
          type: "text",
          label: "Google Ads Customer ID",
          admin: { placeholder: "123-456-7890" },
        },
        {
          name: "metaPixelId",
          type: "text",
          label: "Meta Pixel ID",
          admin: { placeholder: "123456789012345" },
        },
        {
          name: "searchConsoleProperty",
          type: "text",
          label: "Search Console property",
          admin: { placeholder: "https://seewell.com.al/" },
        },
      ],
    },
  ],
};
