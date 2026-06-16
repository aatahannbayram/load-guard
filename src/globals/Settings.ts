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
        { name: "phone", type: "text", defaultValue: "+355 42 337777" },
        { name: "mobile", type: "text", defaultValue: "+355 67 600 8778" },
        { name: "whatsapp", type: "text" },
        { name: "email", type: "email", defaultValue: "info@seewell.com.al" },
        {
          name: "address",
          type: "textarea",
          localized: true,
          defaultValue:
            "Rruga Ibrahim Rugova, Bllok (next to Cioccolatitaliani), 1019 Tirana, Albania",
        },
        { name: "googleMapsUrl", type: "text" },
      ],
    },
    {
      name: "social",
      type: "group",
      fields: [
        {
          name: "facebook",
          type: "text",
          defaultValue: "https://www.facebook.com/seewell.eyeclinic",
        },
        {
          name: "instagram",
          type: "text",
          defaultValue: "https://www.instagram.com/seewell_eyeclinic",
        },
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
          defaultValue: "Monday – Friday: 09:00 – 19:30",
        },
        {
          name: "saturday",
          type: "text",
          localized: true,
          defaultValue: "Saturday: 09:00 – 15:00",
        },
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
