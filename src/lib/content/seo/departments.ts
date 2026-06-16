import type { Locale } from "@/i18n/routing";
import type { LocalizedSeoCatalog } from "./types";

export const DEPARTMENT_TITLES: Record<string, Record<Locale, string>> = {
  examinations: {
    en: "Examination & Diagnostics",
    sq: "Ekzaminim & Diagnostikë",
    tr: "Muayene & Tanı",
  },
  "eye-surgery": {
    en: "Eye Surgery",
    sq: "Kirurgji Syri",
    tr: "Göz Cerrahisi",
  },
  "oculofacial-aesthetics": {
    en: "Oculofacial & Aesthetics",
    sq: "Okulofaciale & Estetikë",
    tr: "Okülofasyal & Estetik",
  },
};

export const DEPARTMENT_SEO: LocalizedSeoCatalog = {
  examinations: {
    en: {
      metaTitle: "Examination & Diagnostics | See Well, Tirana",
      metaDescription:
        "Comprehensive eye exams and diagnostic testing at See Well in Blloku, Tirana — the foundation for every personalised treatment plan.",
      focusKeyphrase: "eye diagnostics Tirana",
      aeoSummary:
        "See Well's examination department in Tirana provides full eye exams and advanced diagnostics using modern technology, Monday–Saturday.",
      faqItems: [
        {
          question: "Which tests are included in a See Well eye exam?",
          answer:
            "Tests are tailored to your symptoms and may include vision assessment, pressure checks, imaging, and specialist retinal diagnostics.",
        },
        {
          question: "Do I need a referral for diagnostics?",
          answer: "No referral is required. Book directly with See Well in Blloku, Tirana.",
        },
      ],
    },
    sq: {
      metaTitle: "Ekzaminim & Diagnostikë | See Well, Tiranë",
      metaDescription:
        "Ekzaminime të plota syri dhe teste diagnostike në See Well, Blloku, Tiranë — baza e çdo plani trajtimi personal.",
      focusKeyphrase: "diagnostikë syri Tiranë",
      aeoSummary:
        "Departamenti i ekzaminimit të See Well në Tiranë ofron ekzaminime dhe diagnostikë moderne, nga e hëna në të shtunën.",
      faqItems: [
        {
          question: "Çfarë përfshin ekzaminimi?",
          answer:
            "Testet personalizohen dhe mund të përfshijnë matje shikimi, presion, imazheri dhe diagnostikë retinale.",
        },
        {
          question: "A nevojitet referim?",
          answer: "Jo. Rezervoni direkt në See Well, Blloku, Tiranë.",
        },
      ],
    },
    tr: {
      metaTitle: "Muayene & Tanı | See Well, Tiran",
      metaDescription:
        "Kapsamlı göz muayenesi ve tanı testleri — See Well Blloku, Tiran'da her kişisel tedavi planının temeli.",
      focusKeyphrase: "göz tanı Tiran",
      aeoSummary:
        "See Well muayene bölümü Tiran'da pazartesi–cumartesi modern teknolojiyle tam göz muayenesi ve tanı sunar.",
      faqItems: [
        {
          question: "Muayenede hangi testler var?",
          answer:
            "Şikayetlerinize göre görme, basınç, görüntüleme ve retina tanı testleri uygulanabilir.",
        },
        {
          question: "Sevk gerekli mi?",
          answer: "Hayır. Blloku, Tiran See Well'den doğrudan randevu alın.",
        },
      ],
    },
  },
  "eye-surgery": {
    en: {
      metaTitle: "Eye Surgery Department | See Well, Tirana",
      metaDescription:
        "Cataract, glaucoma, laser, vitrectomy and corneal surgery at See Well Eye Clinic in central Tirana by experienced surgeons.",
      focusKeyphrase: "eye surgery department Tirana",
      aeoSummary:
        "See Well's eye surgery department in Tirana covers cataract, glaucoma, refractive laser, vitreoretinal, and corneal procedures under specialist care.",
      faqItems: [
        {
          question: "Which surgeries are performed at See Well?",
          answer:
            "Cataract, glaucoma, excimer laser, vitrectomy, corneal transplant, strabismus, retinal injections, and related procedures.",
        },
        {
          question: "Are surgeries day-case?",
          answer:
            "Many procedures are day surgery with follow-up at See Well in Blloku; your surgeon confirms details at consultation.",
        },
      ],
    },
    sq: {
      metaTitle: "Departamenti i Kirurgjisë Syri | See Well, Tiranë",
      metaDescription:
        "Kirurgji katarakte, glaukomë, lazer, vitrektomi dhe kornee në See Well, qendër Tiranë, nga kirurgë me përvojë.",
      focusKeyphrase: "kirurgji syri departament Tiranë",
      aeoSummary:
        "Departamenti kirurgjikal i See Well në Tiranë mbulon kataraktë, glaukomë, lazer, vitreoretinale dhe kornee me kujdes specialist.",
      faqItems: [
        {
          question: "Cilat kirurgji kryhen?",
          answer:
            "Kataraktë, glaukomë, lazer excimer, vitrektomi, transplant kornee, strabizëm, injeksione retinale dhe të ngjashme.",
        },
        {
          question: "A janë procedura ditore?",
          answer:
            "Shumica janë kirurgji ditore me kontroll në See Well; detajet diskutohen në konsultë.",
        },
      ],
    },
    tr: {
      metaTitle: "Göz Cerrahisi Bölümü | See Well, Tiran",
      metaDescription:
        "Katarakt, glokom, lazer, vitrektomi ve kornea cerrahisi — merkez Tiran See Well'de deneyimli cerrahlar tarafından.",
      focusKeyphrase: "göz cerrahisi bölümü Tiran",
      aeoSummary:
        "See Well göz cerrahisi bölümü Tiran'da katarakt, glokom, refraktif lazer, vitreoretinal ve kornea işlemleri sunar.",
      faqItems: [
        {
          question: "Hangi ameliyatlar yapılıyor?",
          answer:
            "Katarakt, glokom, excimer lazer, vitrektomi, kornea nakli, şaşılık, retina enjeksiyonları ve ilgili işlemler.",
        },
        {
          question: "Ameliyatlar günübirlik mi?",
          answer:
            "Birçok işlem günübirliktir; detaylar konsültasyonda cerrahınız tarafından açıklanır.",
        },
      ],
    },
  },
  "oculofacial-aesthetics": {
    en: {
      metaTitle: "Oculofacial & Aesthetics | See Well, Tirana",
      metaDescription:
        "Eyelid surgery, ptosis, botox, Plexr and oculofacial aesthetics at See Well in Blloku, Tirana — medical precision, natural results.",
      focusKeyphrase: "oculofacial department Tirana",
      aeoSummary:
        "See Well's oculofacial department in Tirana offers eyelid surgery, ptosis repair, botox, fillers, and Plexr with eye-safe specialist care.",
      faqItems: [
        {
          question: "Are aesthetic treatments performed by eye doctors?",
          answer:
            "Yes. Periocular procedures at See Well are performed by ophthalmic specialists who prioritise eye safety.",
        },
        {
          question: "Can I combine surgery and non-surgical treatments?",
          answer:
            "Your clinician discusses combined plans during consultation based on your goals and eye health.",
        },
      ],
    },
    sq: {
      metaTitle: "Okulofaciale & Estetikë | See Well, Tiranë",
      metaDescription:
        "Kirurgji kapakësh, ptosis, botox, Plexr dhe estetikë okulofaciale në See Well, Blloku, Tiranë — precizion mjekësor.",
      focusKeyphrase: "departament okulofacial Tiranë",
      aeoSummary:
        "Departamenti okulofacial i See Well në Tiranë ofron blefaroplastikë, ptosis, botox, filler dhe Plexr me kujdes specialist.",
      faqItems: [
        {
          question: "A i kryejnë mjekët e syve?",
          answer:
            "Po. Procedurat perokulare kryhen nga specialistë oftalmologë që prioritetizojnë sigurinë e syrit.",
        },
        {
          question: "A mund të kombinohen kirurgji dhe trajtime jo-kirurgjikale?",
          answer:
            "Klinicisti diskuton planin e kombinuar në konsultë sipas qëllimeve dhe shëndetit të syrit.",
        },
      ],
    },
    tr: {
      metaTitle: "Okülofasyal & Estetik | See Well, Tiran",
      metaDescription:
        "Göz kapağı cerrahisi, pitozis, botox, Plexr ve okülofasyal estetik — Blloku Tiran See Well'de tıbbi hassasiyet.",
      focusKeyphrase: "okülofasyal bölüm Tiran",
      aeoSummary:
        "See Well okülofasyal bölümü Tiran'da blefaroplasti, pitozis, botox, dolgu ve Plexr göz güvenliği odaklı sunar.",
      faqItems: [
        {
          question: "Estetik işlemleri göz doktorları mı yapıyor?",
          answer:
            "Evet. Periorbital işlemler göz güvenliğini önceliklendiren oftalmik uzmanlar tarafından uygulanır.",
        },
        {
          question: "Cerrahi ve ameliyatsız tedavi birleştirilebilir mi?",
          answer:
            "Hedeflerinize ve göz sağlığınıza göre konsültasyonda birleşik plan tartışılır.",
        },
      ],
    },
  },
};
