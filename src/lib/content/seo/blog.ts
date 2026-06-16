import type { Locale } from "@/i18n/routing";
import type { LocalizedSeoCatalog } from "./types";

export const BLOG_TITLES: Record<string, Record<Locale, string>> = {
  "understanding-cataract-surgery": {
    en: "Understanding cataract surgery: what to expect",
    sq: "Kuptimi i kirurgjisë së kataraktës: çfarë të prisni",
    tr: "Katarakt ameliyatını anlamak: neler beklemeli",
  },
  "eye-care-for-international-patients": {
    en: "Eye care in Tirana: a guide for international patients",
    sq: "Kujdes syri në Tiranë: udhëzues për pacientë ndërkombëtarë",
    tr: "Tiran'da göz bakımı: uluslararası hastalar için rehber",
  },
};

export const BLOG_SEO: LocalizedSeoCatalog = {
  "understanding-cataract-surgery": {
    en: {
      metaTitle: "Understanding Cataract Surgery | See Well Blog",
      metaDescription:
        "What to expect before, during and after cataract surgery at See Well in Tirana — steps, recovery, and follow-up explained by our clinical team.",
      focusKeyphrase: "cataract surgery guide",
      aeoSummary:
        "This See Well article explains cataract surgery steps, pre-operative exams, recovery timeline, and follow-up care for patients in Tirana.",
      faqItems: [
        {
          question: "Is cataract surgery painful?",
          answer:
            "The procedure uses local anaesthesia and is generally well tolerated; your surgeon explains comfort measures beforehand.",
        },
        {
          question: "How soon can I travel after cataract surgery?",
          answer:
            "Travel timing depends on your case; See Well advises international patients during pre-operative planning.",
        },
      ],
    },
    sq: {
      metaTitle: "Kuptimi i kirurgjisë së kataraktës | Blog See Well",
      metaDescription:
        "Çfarë të prisni para, gjatë dhe pas kirurgjisë së kataraktës në See Well, Tiranë — hapat, rikuperimi dhe kontrollet.",
      focusKeyphrase: "udhëzues kirurgji katarakte",
      aeoSummary:
        "Ky artikull shpjegon hapat e kirurgjisë së kataraktës, ekzaminimet paraprake, rikuperimin dhe kujdesin pasues në See Well, Tiranë.",
      faqItems: [
        {
          question: "A është e dhimbshme kirurgjia e kataraktës?",
          answer:
            "Përdoret anestezi lokale dhe zakonisht tolerohet mirë; kirurgu shpjegon masat e rehatisë paraprakisht.",
        },
        {
          question: "Kur mund të udhëtoj pas operacionit?",
          answer:
            "Varion sipas rastit; See Well këshillon pacientët ndërkombëtarë gjatë planifikimit paraprak.",
        },
      ],
    },
    tr: {
      metaTitle: "Katarakt Ameliyatını Anlamak | See Well Blog",
      metaDescription:
        "Tiran See Well'de katarakt ameliyatı öncesi, sırası ve sonrası — adımlar, iyileşme ve kontroller klinik ekibimizden.",
      focusKeyphrase: "katarakt ameliyatı rehberi",
      aeoSummary:
        "Bu See Well makalesi katarakt ameliyatı adımlarını, ön muayeneleri, iyileşme sürecini ve Tiran'daki takip bakımını açıklar.",
      faqItems: [
        {
          question: "Katarakt ameliyatı ağrılı mı?",
          answer:
            "Lokal anestezi kullanılır ve genellikle iyi tolere edilir; cerrahınız önceden konfor önlemlerini açıklar.",
        },
        {
          question: "Ameliyat sonrası ne zaman seyahat edebilirim?",
          answer:
            "Seyahat zamanı vakaya bağlıdır; See Well uluslararası hastalara ön planlamada rehberlik eder.",
        },
      ],
    },
  },
  "eye-care-for-international-patients": {
    en: {
      metaTitle: "Eye Care for International Patients in Tirana | See Well Blog",
      metaDescription:
        "Planning eye treatment in Albania? A practical guide to consultations, travel, accommodation in Blloku, and follow-up at See Well, Tirana.",
      focusKeyphrase: "international eye care Tirana",
      aeoSummary:
        "See Well's guide helps international patients plan eye care in Tirana with remote enquiries, central Blloku access, and post-procedure follow-up advice.",
      faqItems: [
        {
          question: "How do I start treatment planning from abroad?",
          answer:
            "Contact See Well with your questions or records for an initial assessment and suggested visit timeline.",
        },
        {
          question: "Is Tirana easy to reach for medical visits?",
          answer:
            "Tirana International Airport connects to Europe; Blloku is central for clinic visits and recovery stays.",
        },
      ],
    },
    sq: {
      metaTitle: "Kujdes syri për pacientë ndërkombëtarë në Tiranë | See Well",
      metaDescription:
        "Po planifikoni trajtim syri në Shqipëri? Udhëzues praktik për konsultë, udhëtim, qëndrim në Blloku dhe kontroll në See Well.",
      focusKeyphrase: "kujdes syri ndërkombëtar Tiranë",
      aeoSummary:
        "Udhëzuesi i See Well ndihmon pacientët ndërkombëtarë të planifikojnë kujdes syri në Tiranë me kërkesa në distancë dhe akses në Blloku.",
      faqItems: [
        {
          question: "Si të filloj planifikimin nga jashtë?",
          answer:
            "Kontaktoni See Well me pyetjet ose dokumentet për vlerësim fillestar dhe afat vizite.",
        },
        {
          question: "A është Tiranë e arritshme?",
          answer:
            "Aeroporti ndërkombëtar lidhet me Evropën; Blloku është qendror për vizita dhe rikuperim.",
        },
      ],
    },
    tr: {
      metaTitle: "Tiran'da Uluslararası Hastalar İçin Göz Bakımı | See Well",
      metaDescription:
        "Arnavutluk'ta göz tedavisi mi planlıyorsunuz? Konsültasyon, seyahat, Blloku konaklama ve See Well takibi için pratik rehber.",
      focusKeyphrase: "uluslararası göz bakımı Tiran",
      aeoSummary:
        "See Well rehberi, uluslararası hastaların Tiran'da göz bakımını uzaktan başvuru, merkezi Blloku erişimi ve takip önerileriyle planlamasına yardımcı olur.",
      faqItems: [
        {
          question: "Yurt dışından planlamaya nasıl başlarım?",
          answer:
            "İlk değerlendirme ve ziyaret zaman çizelgesi için sorularınız veya kayıtlarınızla See Well'e ulaşın.",
        },
        {
          question: "Tiran ulaşımı kolay mı?",
          answer:
            "Tiran Uluslararası Havalimanı Avrupa'ya bağlıdır; Blloku klinik ziyaretleri için merkezdedir.",
        },
      ],
    },
  },
};
