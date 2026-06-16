import type { Page } from "@/payload-types";
import { richText } from "@/lib/content/rich-text-seed";

type PageLayout = NonNullable<Page["layout"]>;

export type PageLocaleBundle = {
  title: string;
  layout: PageLayout;
};

const healthTourismTr: PageLocaleBundle = {
  title: "Sağlık Turizmi",
  layout: [
    {
      blockType: "hero",
      id: "page-ht-hero-tr",
      heading: "Tiran'da sağlık hizmetleri",
      accentWord: "uluslararası hastalar için",
      subheading:
        "Yurt dışından tedavi mi planlıyorsunuz? Ekibimiz konsültasyon, randevu ve takip sürecini koordine eder — İngilizce konuşan ekip, Blloku'da merkezi konum.",
      ctaLabel: "Ekibimizle iletişime geçin",
      ctaHref: "/contact",
    },
    {
      blockType: "richText",
      id: "page-ht-body-tr",
      content: richText(
        "Arnavutluk, kaliteli sağlık hizmetlerinin ulaşılabilirlik ve konforla buluştuğu giderek tercih edilen bir destinasyon. See Well; oftalmoloji, plastik cerrahi ve partner branşlarda Avrupa, Türkiye ve ötesinden gelen hastaları ağırlar.",
        "Ziyaretiniz, süreç takvimi ve seyahat öncesi hazırlık hakkında net bilgi sunarız. Koordinatörlerimiz randevu planlaması ile ameliyat öncesi ve sonrası iletişimde yanınızdadır.",
      ),
    },
    {
      blockType: "ctaBand",
      id: "page-ht-cta-tr",
      heading: "Ziyaretinizi planlamaya hazır mısınız?",
      buttonLabel: "Konsültasyon talep edin",
      buttonHref: "/health-tourism#health-tourism-form",
    },
  ],
};

const healthTourismSq: PageLocaleBundle = {
  title: "Turizëm Shëndetësor",
  layout: [
    {
      blockType: "hero",
      id: "page-ht-hero-sq",
      heading: "Shërbime shëndetësore në Tiranë",
      accentWord: "për pacientë ndërkombëtarë",
      subheading:
        "Po planifikoni trajtim jashtë vendit? Ekipi ynë koordinon konsultat, oraret dhe ndjekjen — staf që flet anglisht dhe vendodhje qendrore në Blloku.",
      ctaLabel: "Kontaktoni ekipin tonë",
      ctaHref: "/contact",
    },
    {
      blockType: "richText",
      id: "page-ht-body-sq",
      content: richText(
        "Shqipëria po bëhet gjithnjë e më shumë një destinacion për kujdes shëndetësor cilësor, të arritshëm dhe komod. See Well mirëpret pacientë nga Evropa, Turqia dhe më gjerë për oftalmologji, kirurgji plastike dhe shërbime partner.",
        "Ofrojmë informacion të qartë për vizitën, afatet e pritshme dhe përgatitjen para udhëtimit. Koordinatorët tanë ndihmojnë me planifikimin e takimeve dhe komunikimin para dhe pas procedurës.",
      ),
    },
    {
      blockType: "ctaBand",
      id: "page-ht-cta-sq",
      heading: "Gati të planifikoni vizitën?",
      buttonLabel: "Kërko konsultë",
      buttonHref: "/health-tourism#health-tourism-form",
    },
  ],
};

export const PAGE_LOCALES: Record<"sq" | "tr", Record<string, PageLocaleBundle>> = {
  tr: {
    "health-tourism": healthTourismTr,
  },
  sq: {
    "health-tourism": healthTourismSq,
  },
};

export function getPageLocaleBundle(
  slug: string,
  locale: "sq" | "tr",
): PageLocaleBundle | null {
  return PAGE_LOCALES[locale][slug] ?? null;
}
