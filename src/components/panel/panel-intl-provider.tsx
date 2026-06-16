"use client";

import { NextIntlClientProvider, type AbstractIntlMessages } from "next-intl";
import type { Locale } from "@/i18n/routing";

type PanelIntlProviderProps = {
  locale: Locale;
  messages: AbstractIntlMessages;
  children: React.ReactNode;
};

/** Client boundary so panel hooks (useTranslations) always have intl context. */
export function PanelIntlProvider({ locale, messages, children }: PanelIntlProviderProps) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages} timeZone="Europe/Tirane">
      {children}
    </NextIntlClientProvider>
  );
}
