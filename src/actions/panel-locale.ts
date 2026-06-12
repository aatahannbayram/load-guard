"use server";

import { cookies } from "next/headers";
import { routing, type Locale } from "@/i18n/routing";
import { PANEL_LOCALE_COOKIE } from "@/lib/panel/locale";

export async function setPanelLocale(locale: Locale) {
  if (!routing.locales.includes(locale)) return;

  const cookieStore = await cookies();
  cookieStore.set(PANEL_LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
