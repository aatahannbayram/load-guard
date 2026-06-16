import type { Locale } from "@/i18n/routing";
import type { LocalizedSeoCatalog, SeoBundle } from "./types";

export const PAGE_TITLES: Record<string, Record<Locale, string>> = {
  about: {
    en: "About See Well",
    sq: "Rreth See Well",
    tr: "See Well Hakkında",
  },
  "health-tourism": {
    en: "Health Tourism",
    sq: "Turizëm Shëndetësor",
    tr: "Sağlık Turizmi",
  },
  contact: {
    en: "Contact",
    sq: "Kontakt",
    tr: "İletişim",
  },
  "privacy-policy": {
    en: "Privacy Policy",
    sq: "Politika e Privatësisë",
    tr: "Gizlilik Politikası",
  },
};

export const PAGE_SEO: LocalizedSeoCatalog = {
  about: {
    en: {
      metaTitle: "About See Well Eye Clinic, Tirana",
      metaDescription:
        "13+ years of eye care and oculoplastic surgery in Blloku, Tirana. Meet our Turkish specialist team, modern diagnostics and patient-first approach.",
      focusKeyphrase: "about See Well eye clinic",
      aeoSummary:
        "See Well is a Blloku, Tirana eye clinic offering ophthalmology, surgery, and oculofacial aesthetics with 13+ years of experience and a Turkish specialist team.",
      faqItems: [
        {
          question: "How long has See Well been operating in Tirana?",
          answer:
            "See Well has provided eye care in central Tirana for more than 13 years from its Blloku location.",
        },
        {
          question: "What makes See Well different?",
          answer:
            "The clinic combines medical eye surgery with oculofacial aesthetics, modern diagnostics, and coordinated international patient support.",
        },
      ],
    },
    sq: {
      metaTitle: "Rreth Klinikës See Well, Tiranë",
      metaDescription:
        "13+ vite kujdes syri dhe kirurgji okuloplastike në Blloku, Tiranë. Ekip specialist turk, diagnostikë moderne dhe qasje e fokusuar te pacienti.",
      focusKeyphrase: "rreth klinikës See Well",
      aeoSummary:
        "See Well është klinikë syri në Blloku, Tiranë, me oftalmologji, kirurgji dhe estetikë okulofaciale, 13+ vite përvojë dhe ekip specialist turk.",
      faqItems: [
        {
          question: "Sa kohë operon See Well në Tiranë?",
          answer:
            "See Well ofron kujdes syri në qendër të Tiranës (Blloku) prej më shumë se 13 vitesh.",
        },
        {
          question: "Çfarë e dallon See Well?",
          answer:
            "Kombinon kirurgjinë mjekësore syri me estetikë okulofaciale, diagnostikë moderne dhe mbështetje për pacientë ndërkombëtarë.",
        },
      ],
    },
    tr: {
      metaTitle: "See Well Göz Kliniği Hakkında, Tiran",
      metaDescription:
        "Blloku, Tiran'da 13+ yıl göz bakımı ve oküloplastik cerrahi. Türk uzman kadro, modern tanı ve hasta odaklı yaklaşım.",
      focusKeyphrase: "See Well göz kliniği hakkında",
      aeoSummary:
        "See Well, Blloku Tiran'da oftalmoloji, cerrahi ve okülofasyal estetik sunan, 13+ yıllık deneyimli Türk uzman kadrolu bir göz kliniğidir.",
      faqItems: [
        {
          question: "See Well Tiran'da ne kadar süredir hizmet veriyor?",
          answer:
            "See Well, Blloku'daki merkezinde 13 yılı aşkın süredir göz bakımı sunmaktadır.",
        },
        {
          question: "See Well'i farklı kılan nedir?",
          answer:
            "Tıbbi göz cerrahisi ile okülofasyal estetiği, modern tanı ve uluslararası hasta koordinasyonunu bir arada sunar.",
        },
      ],
    },
  },
  "health-tourism": {
    en: {
      metaTitle: "Health Tourism | Medical Care in Tirana | See Well",
      metaDescription:
        "Plan treatment in Tirana. See Well supports international patients with ophthalmology, plastic surgery, consultations and coordinators in Blloku.",
      focusKeyphrase: "health tourism Tirana",
      aeoSummary:
        "See Well welcomes international patients to Tirana for ophthalmology, plastic surgery and partner specialties with pre-visit coordination and central Blloku access.",
      faqItems: [
        {
          question: "Can I start with a remote consultation?",
          answer:
            "Yes. Contact See Well with your records or questions so the team can advise on suitable treatments before you travel.",
        },
        {
          question: "Where should I stay in Tirana for eye treatment?",
          answer:
            "Blloku is central and walkable; many patients stay nearby for pre-op tests and post-procedure follow-up.",
        },
      ],
    },
    sq: {
      metaTitle: "Turizëm Shëndetësor | Kujdes Shëndetësor në Tiranë | See Well",
      metaDescription:
        "Planifikoni trajtim në Tiranë. See Well mbështet pacientët ndërkombëtarë me oftalmologji, kirurgji plastike, konsultë dhe koordinatorë në Blloku.",
      focusKeyphrase: "turizëm shëndetësor Tiranë",
      aeoSummary:
        "See Well mirëpret pacientë ndërkombëtarë në Tiranë për oftalmologji, kirurgji plastike dhe shërbime partner me koordinim para udhëtimit.",
      faqItems: [
        {
          question: "A mund të filloj me konsultë në distancë?",
          answer:
            "Po. Kontaktoni See Well me pyetjet ose dokumentet tuaja për rekomandime para udhëtimit.",
        },
        {
          question: "Ku të qëndroj në Tiranë?",
          answer:
            "Blloku është qendror; shumë pacientë qëndrojnë afër për teste para operacionit dhe kontrolle pasues.",
        },
      ],
    },
    tr: {
      metaTitle: "Sağlık Turizmi | Tiran | See Well",
      metaDescription:
        "Tiran'da sağlık turizmi: oftalmoloji, plastik cerrahi ve partner branşlar. Konsültasyon, randevu ve Blloku'da koordinasyon desteği.",
      focusKeyphrase: "sağlık turizmi Tiran",
      aeoSummary:
        "See Well, uluslararası hastaları Tiran'da oftalmoloji, plastik cerrahi ve partner tedaviler için seyahat öncesi koordinasyonla ağırlar.",
      faqItems: [
        {
          question: "Uzaktan konsültasyon mümkün mü?",
          answer:
            "Evet. Seyahat öncesi uygun tedaviler için See Well'e sorularınız veya kayıtlarınızla ulaşabilirsiniz.",
        },
        {
          question: "Tiran'da nerede kalınmalı?",
          answer:
            "Blloku merkezi bir bölgedir; birçok hasta ameliyat öncesi testler ve sonrası kontroller için yakında konaklar.",
        },
      ],
    },
  },
  contact: {
    en: {
      metaTitle: "Contact See Well Eye Clinic, Tirana",
      metaDescription:
        "Call +355 42 337777, email or visit See Well in Blloku, Tirana. Opening hours, directions and appointment requests.",
      focusKeyphrase: "contact See Well Tirana",
      aeoSummary:
        "Contact See Well Eye Clinic on Ibrahim Rugova street, Blloku, Tirana by phone, email, or visit for appointments Monday–Saturday.",
      faqItems: [
        {
          question: "What is See Well's phone number?",
          answer: "Call +355 42 337777 for appointments and enquiries.",
        },
        {
          question: "What are See Well's opening hours?",
          answer:
            "The clinic is open Monday–Friday 09:00–19:30 and Saturday 09:00–15:00. Hours may vary on public holidays.",
        },
      ],
    },
    sq: {
      metaTitle: "Kontakt See Well, Tiranë",
      metaDescription:
        "Telefon +355 42 337777, email ose vizitë në Blloku, Tiranë. Orari, drejtimet dhe kërkesa për takime.",
      focusKeyphrase: "kontakt See Well Tiranë",
      aeoSummary:
        "Kontaktoni Klinikën See Well në rrugën Ibrahim Rugova, Blloku, Tiranë me telefon, email ose vizitë për takime nga e hëna në të shtunën.",
      faqItems: [
        {
          question: "Cili është numri i telefonit?",
          answer: "Telefononi +355 42 337777 për takime dhe informacion.",
        },
        {
          question: "Cili është orari?",
          answer:
            "Hënë–Premte 09:00–19:30, Shtunë 09:00–15:00. Orari mund të ndryshojë në festa zyrtare.",
        },
      ],
    },
    tr: {
      metaTitle: "See Well İletişim, Tiran",
      metaDescription:
        "+355 42 337777 arayın, e-posta gönderin veya Blloku, Tiran'daki kliniğimizi ziyaret edin. Çalışma saatleri ve yol tarifi.",
      focusKeyphrase: "See Well iletişim Tiran",
      aeoSummary:
        "See Well Göz Kliniği'ne Ibrahim Rugova caddesi, Blloku, Tiran'da telefon, e-posta veya ziyaretle pazartesi–cumartesi ulaşın.",
      faqItems: [
        {
          question: "Telefon numarası nedir?",
          answer: "Randevu ve bilgi için +355 42 337777 numarasını arayın.",
        },
        {
          question: "Çalışma saatleri?",
          answer:
            "Pazartesi–Cuma 09:00–19:30, Cumartesi 09:00–15:00. Resmi tatillerde saatler değişebilir.",
        },
      ],
    },
  },
  "privacy-policy": {
    en: {
      metaTitle: "Privacy Policy | See Well Eye Clinic",
      metaDescription:
        "How See Well collects, uses and protects personal data for appointments and health tourism requests (KVKK / GDPR).",
      focusKeyphrase: "See Well privacy policy",
      aeoSummary:
        "See Well's privacy policy explains how appointment and contact data is collected, stored securely, and used only to respond to patient requests.",
      faqItems: [
        {
          question: "What data does See Well collect?",
          answer:
            "Data you submit via appointment forms, health tourism enquiries, or direct contact such as name, phone, and email.",
        },
        {
          question: "How can I request deletion of my data?",
          answer:
            "Email info@seewell.com.al to request access, correction, or deletion of your personal data.",
        },
      ],
    },
    sq: {
      metaTitle: "Politika e Privatësisë | See Well",
      metaDescription:
        "Si See Well mbledh, përdor dhe mbron të dhënat personale për takime dhe kërkesa turizmi shëndetësor (KVKK / GDPR).",
      focusKeyphrase: "politika privatësisë See Well",
      aeoSummary:
        "Politika e privatësisë së See Well shpjegon si ruhen dhe përdoren të dhënat e formularëve të takimit dhe kontaktit.",
      faqItems: [
        {
          question: "Çfarë të dhënash mblidhen?",
          answer:
            "Të dhënat që jepni në formularë takimi, turizmi shëndetësor ose kontakt direkt si emër, telefon dhe email.",
        },
        {
          question: "Si të kërkoj fshirjen e të dhënave?",
          answer:
            "Dërgoni email në info@seewell.com.al për akses, korrigjim ose fshirje të të dhënave personale.",
        },
      ],
    },
    tr: {
      metaTitle: "Gizlilik Politikası | See Well",
      metaDescription:
        "See Well randevu ve sağlık turizmi taleplerinde kişisel verileri nasıl toplar, kullanır ve korur (KVKK / GDPR).",
      focusKeyphrase: "See Well gizlilik politikası",
      aeoSummary:
        "See Well gizlilik politikası, randevu ve iletişim verilerinin güvenli saklanmasını ve yalnızca taleplere yanıt için kullanılmasını açıklar.",
      faqItems: [
        {
          question: "Hangi veriler toplanır?",
          answer:
            "Randevu formları, sağlık turizmi talepleri veya doğrudan iletişimde verdiğiniz ad, telefon ve e-posta gibi bilgiler.",
        },
        {
          question: "Verilerimi nasıl silebilirim?",
          answer:
            "info@seewell.com.al adresine erişim, düzeltme veya silme talebi gönderebilirsiniz.",
        },
      ],
    },
  },
};
