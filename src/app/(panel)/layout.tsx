import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import { PanelIntlProvider } from "@/components/panel/panel-intl-provider";
import { getPanelIntl, resolvePanelLocale } from "@/lib/panel/locale";
import { getPanelTranslator } from "@/lib/panel/translations";
import "../globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin", "latin-ext"],
  variable: "--font-newsreader",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPanelTranslator("panel.shell");
  return {
    title: t("mobileTitle"),
    description: t("clinicManagement"),
  };
}

export default async function PanelRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { locale, messages } = await getPanelIntl();

  return (
    <html lang={locale} className={`${inter.variable} ${newsreader.variable}`}>
      <body className="panel-app min-h-screen bg-panel-bg font-sans antialiased">
        <PanelIntlProvider locale={locale} messages={messages}>
          {children}
        </PanelIntlProvider>
      </body>
    </html>
  );
}
