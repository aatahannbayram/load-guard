import type { GlobalConfig } from "payload";
import { anyone, isAdmin } from "@/access/roles";

export const Settings: GlobalConfig = {
  slug: "settings",
  admin: {
    group: "System",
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
  ],
};
