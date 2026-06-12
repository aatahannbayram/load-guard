import type { Locale } from "@/i18n/routing";
import { getTranslations } from "next-intl/server";
import { getSettings } from "@/lib/payload";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ClinicChatbot } from "@/components/chat/clinic-chatbot";
import { PageTransition } from "@/components/motion/page-transition";
import type { ReactNode } from "react";

export async function SiteShell({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const settings = await getSettings(locale);
  const t = await getTranslations({ locale, namespace: "a11y" });

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader />
      <main id="main-content" className="min-w-0 overflow-x-hidden">
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter settings={settings} />
      <ClinicChatbot />
    </>
  );
}
