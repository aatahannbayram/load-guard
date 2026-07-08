import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "tr"],
  defaultLocale: "en",
  // en -> /, tr -> /tr/...
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
