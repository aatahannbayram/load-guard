import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "sq", "tr"],
  defaultLocale: "en",
  // en -> /, sq -> /sq/..., tr -> /tr/...
  // Keeps parity with the existing English WP URLs for clean 301 redirects.
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
