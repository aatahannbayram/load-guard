import type { Locale } from "@/i18n/routing";
import { getPublishedProducts, getSettings } from "@/lib/payload";

export async function getHomepageData(locale: Locale) {
  const [products, settings] = await Promise.all([
    getPublishedProducts(locale),
    getSettings(locale),
  ]);

  return {
    products: products.docs,
    settings,
  };
}
