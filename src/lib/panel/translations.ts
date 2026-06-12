import { createTranslator } from "next-intl";
import { getPanelMessages, resolvePanelLocale } from "@/lib/panel/locale";

export async function getPanelTranslator(namespace?: string) {
  const locale = await resolvePanelLocale();
  const messages = await getPanelMessages(locale);

  return createTranslator({ locale, messages, namespace });
}
