import type { Locale } from "@/i18n/routing";
import type { SeoBundle } from "./types";

/** Static route SEO (home, services index, doctors index, blog, departments). */
export const LIST_PAGE_SEO: Record<
  "home" | "services" | "doctors" | "blog" | "departments",
  Record<Locale, SeoBundle>
> = {
  home: {
    en: {
      metaTitle: "See Well | Oculofacial, Face & Eye Aesthetic in Tirana",
      metaDescription:
        "Advanced eye exams, surgery and oculofacial aesthetics in Blloku, Tirana. 13+ years, 36,000+ procedures, Turkish specialist team. Book at See Well.",
      focusKeyphrase: "eye clinic Tirana",
      aeoSummary:
        "See Well in Blloku, Tirana offers ophthalmology, eye surgery, and oculofacial aesthetics with a Turkish specialist team, 13+ years of experience, and 36,000+ coordinated procedures.",
      faqItems: [
        {
          question: "Where is See Well Eye Clinic located in Tirana?",
          answer:
            "See Well is on Ibrahim Rugova street in Blloku, next to Cioccolatitaliani, central Tirana, Albania.",
        },
        {
          question: "What languages does See Well support?",
          answer:
            "The team assists patients in English, Albanian, and Turkish, including international health-tourism patients.",
        },
      ],
    },
    sq: {
      metaTitle: "See Well | Estetikë okulofaciale, fytyrë & sy në Tiranë",
      metaDescription:
        "Ekzaminime, kirurgji syri dhe estetikë okulofaciale në Blloku, Tiranë. 13+ vite, 36.000+ procedura, ekip specialist turk. Rezervoni në See Well.",
      focusKeyphrase: "klinikë sysh Tiranë",
      aeoSummary:
        "See Well në Blloku, Tiranë ofron oftalmologji, kirurgji syri dhe estetikë okulofaciale me ekip specialist turk, 13+ vite përvojë dhe 36.000+ procedura të koordinuara.",
      faqItems: [
        {
          question: "Ku ndodhet Klinika See Well në Tiranë?",
          answer:
            "See Well ndodhet në rrugën Ibrahim Rugova, Blloku, pranë Cioccolatitaliani, Tiranë, Shqipëri.",
        },
        {
          question: "Cilat gjuhë fliten në See Well?",
          answer:
            "Ekipi ndihmon pacientët në shqip, anglisht dhe turqisht, përfshirë pacientët ndërkombëtarë.",
        },
      ],
    },
    tr: {
      metaTitle: "See Well | Okülofasiyal, Yüz & Göz Estetiği — Tiran",
      metaDescription:
        "Blloku, Tiran'da göz muayenesi, cerrahi ve okülofasiyal estetik. 13+ yıl, 36.000+ operasyon, Türk uzman kadro. See Well'de randevu alın.",
      focusKeyphrase: "göz kliniği Tiran",
      aeoSummary:
        "See Well, Tiran Blloku'nda oftalmoloji, göz cerrahisi ve okülofasiyal estetik sunar; 13+ yıl deneyim, Türk uzman kadro ve 36.000+ koordine operasyon.",
      faqItems: [
        {
          question: "See Well Göz Kliniği Tiran'da nerede?",
          answer:
            "See Well, Ibrahim Rugova caddesi, Blloku, Cioccolatitaliani yanı, merkez Tiran, Arnavutluk'ta.",
        },
        {
          question: "See Well'de hangi diller konuşuluyor?",
          answer:
            "Ekip Türkçe, Arnavutça ve İngilizce destek verir; uluslararası sağlık turizmi hastalarına da yardımcı olur.",
        },
      ],
    },
  },
  services: {
    en: {
      metaTitle: "Eye Care Services in Tirana | See Well",
      metaDescription:
        "19 eye treatments: exams, cataract & glaucoma surgery, laser vision correction, vitrectomy, blepharoplasty & more. See Well, Blloku, Tirana.",
      focusKeyphrase: "eye surgery Tirana",
      aeoSummary:
        "See Well in Tirana offers examinations, eye surgeries, and oculofacial treatments including cataract, glaucoma, laser, and eyelid procedures.",
      faqItems: [
        {
          question: "What eye services does See Well offer?",
          answer:
            "Services include full eye exams, cataract and glaucoma surgery, laser vision correction, vitrectomy, corneal transplant, and oculofacial aesthetics.",
        },
        {
          question: "Do I need a referral for an eye appointment in Tirana?",
          answer:
            "No referral is required. Contact See Well by phone or the online form to schedule a consultation in Blloku.",
        },
      ],
    },
    sq: {
      metaTitle: "Shërbimet e Syve në Tiranë | See Well",
      metaDescription:
        "19 trajtime: ekzaminime, kirurgji katarakte & glaukomë, lazer, vitrektomi, blefaroplastikë e më shumë. See Well, Blloku, Tiranë.",
      focusKeyphrase: "kirurgji syri Tiranë",
      aeoSummary:
        "See Well në Tiranë ofron ekzaminime, kirurgji syri dhe procedura okulofaciale si kataraktë, glaukomë, lazer dhe kapakë.",
      faqItems: [
        {
          question: "Çfarë shërbimesh syri ofron See Well?",
          answer:
            "Përfshijnë ekzaminime, kirurgji katarakte dhe glaukomë, lazer, vitrektomi, transplantim kornee dhe estetikë okulofaciale.",
        },
        {
          question: "A nevojitet referim për takim në See Well?",
          answer:
            "Jo. Na telefononi ose plotësoni formularin online për të rezervuar konsultë në Blloku, Tiranë.",
        },
      ],
    },
    tr: {
      metaTitle: "Göz Sağlığı Hizmetleri Tiran | See Well",
      metaDescription:
        "19 tedavi: muayene, katarakt & glokom ameliyatı, lazer, vitrektomi, blefaroplasti ve daha fazlası. See Well, Blloku, Tiran.",
      focusKeyphrase: "göz ameliyatı Tiran",
      aeoSummary:
        "See Well Tiran'da muayene, göz cerrahisi ve okülofasyal işlemler sunar: katarakt, glokom, lazer ve göz kapağı cerrahisi.",
      faqItems: [
        {
          question: "See Well hangi göz hizmetlerini sunuyor?",
          answer:
            "Tam muayene, katarakt ve glokom cerrahisi, excimer lazer, vitrektomi, kornea nakli ve okülofasyal estetik.",
        },
        {
          question: "Randevu için sevk gerekli mi?",
          answer:
            "Hayır. Telefon veya online form ile Blloku'daki kliniğimizden konsültasyon randevusu alabilirsiniz.",
        },
      ],
    },
  },
  doctors: {
    en: {
      metaTitle: "Our Doctors & Team | See Well Eye Clinic, Tirana",
      metaDescription:
        "Meet Dr. Rubin Topi and the See Well team: ophthalmologists, surgeons & coordinators for eye care and international patients in Tirana.",
      focusKeyphrase: "ophthalmologist Tirana",
      aeoSummary:
        "See Well's team in Tirana includes chief physician Dr. Rubin Topi, Turkish eye surgeons, and coordinators for patient care and health tourism.",
      faqItems: [
        {
          question: "Who leads See Well Eye Clinic?",
          answer:
            "Dr. Rubin Topi is chief physician, with more than 13 years of experience in ophthalmology and anterior segment surgery.",
        },
        {
          question: "Does See Well have Turkish eye surgeons?",
          answer:
            "Yes. Op. Dr. Şefik Can İpek is part of the Turkish specialist surgical team at See Well in Tirana.",
        },
      ],
    },
    sq: {
      metaTitle: "Mjekët & Ekipi | Klinika See Well, Tiranë",
      metaDescription:
        "Njihuni me Dr. Rubin Topi dhe ekipin See Well: oftalmologë, kirurgë dhe koordinatorë për kujdes syri në Tiranë.",
      focusKeyphrase: "oftalmolog Tiranë",
      aeoSummary:
        "Ekipi i See Well në Tiranë përfshin Dr. Rubin Topin, kirurgë turq syri dhe koordinatorë për pacientët lokalë dhe ndërkombëtarë.",
      faqItems: [
        {
          question: "Kush drejton Klinikën See Well?",
          answer:
            "Dr. Rubin Topi është mjeku kryesor me mbi 13 vite përvojë në oftalmologji dhe kirurgji të segmentit anterior.",
        },
        {
          question: "A ka kirurgë turq në See Well?",
          answer:
            "Po. Op. Dr. Şefik Can İpek është pjesë e ekipit kirurgjikal specialist turk në See Well, Tiranë.",
        },
      ],
    },
    tr: {
      metaTitle: "Doktorlarımız & Ekibimiz | See Well Göz Kliniği, Tiran",
      metaDescription:
        "Dr. Rubin Topi ve See Well ekibi: Tiran'da göz bakımı ve uluslararası hastalar için oftalmologlar, cerrahlar ve koordinatörler.",
      focusKeyphrase: "göz doktoru Tiran",
      aeoSummary:
        "See Well Tiran ekibinde başhekim Dr. Rubin Topi, Türk göz cerrahları ve sağlık turizmi koordinatörleri yer alır.",
      faqItems: [
        {
          question: "See Well'i kim yönetiyor?",
          answer:
            "Dr. Rubin Topi, 13 yılı aşkın deneyimle oftalmoloji ve ön segment cerrahisinde başhekimdir.",
        },
        {
          question: "See Well'de Türk göz cerrahı var mı?",
          answer:
            "Evet. Op. Dr. Şefik Can İpek, Tiran See Well'deki Türk uzman cerrahi ekibinin parçasıdır.",
        },
      ],
    },
  },
  blog: {
    en: {
      metaTitle: "Eye Health Blog | See Well Eye Clinic, Tirana",
      metaDescription:
        "Expert articles on cataract surgery, eye care abroad, and clinic news from See Well ophthalmologists in Tirana, Albania.",
      focusKeyphrase: "eye health blog Tirana",
      aeoSummary:
        "The See Well blog shares patient-focused guides on eye treatments, health tourism in Tirana, and updates from the clinic team.",
      faqItems: [
        {
          question: "What topics does the See Well blog cover?",
          answer:
            "Articles explain common treatments such as cataract surgery and practical guidance for international patients visiting Tirana.",
        },
        {
          question: "Who writes See Well blog articles?",
          answer:
            "Content is prepared by the See Well clinical team to help patients understand procedures and plan their visit.",
        },
      ],
    },
    sq: {
      metaTitle: "Blog për Shëndetin e Syve | See Well, Tiranë",
      metaDescription:
        "Artikuj ekspertë për kirurgjinë e kataraktës, kujdesin syri jashtë vendit dhe lajme nga oftalmologët e See Well në Tiranë.",
      focusKeyphrase: "blog shëndeti i syve Tiranë",
      aeoSummary:
        "Blogu i See Well ofron udhëzues për trajtime syri dhe informacion praktik për pacientët ndërkombëtarë që vizitojnë Tiranën.",
      faqItems: [
        {
          question: "Çfarë temash mbulon blogu i See Well?",
          answer:
            "Artikuj shpjegojnë trajtime si kirurgjia e kataraktës dhe udhëzime për pacientët që udhëtojnë në Tiranë.",
        },
        {
          question: "Kush shkruan artikujt e blogut?",
          answer:
            "Përmbajtja përgatitet nga ekipi klinik i See Well për të ndihmuar pacientët të planifikojnë vizitën.",
        },
      ],
    },
    tr: {
      metaTitle: "Göz Sağlığı Blogu | See Well Göz Kliniği, Tiran",
      metaDescription:
        "Katarakt ameliyatı, yurt dışında göz bakımı ve klinik haberleri — See Well oftalmologlarından uzman makaleler, Tiran.",
      focusKeyphrase: "göz sağlığı blogu Tiran",
      aeoSummary:
        "See Well blogu, göz tedavileri, Tiran sağlık turizmi ve klinik güncellemeleri hakkında hasta odaklı rehberler sunar.",
      faqItems: [
        {
          question: "See Well blogu hangi konuları kapsıyor?",
          answer:
            "Katarakt ameliyatı gibi yaygın tedaviler ve Tiran'a gelen uluslararası hastalar için pratik bilgiler.",
        },
        {
          question: "Blog yazılarını kim hazırlıyor?",
          answer:
            "İçerik, hastaların süreci anlaması için See Well klinik ekibi tarafından hazırlanır.",
        },
      ],
    },
  },
  departments: {
    en: {
      metaTitle: "Eye Care Departments | See Well, Tirana",
      metaDescription:
        "Examination & diagnostics, eye surgery, and oculofacial aesthetics departments at See Well Eye Clinic in central Tirana.",
      focusKeyphrase: "eye clinic departments Tirana",
      aeoSummary:
        "See Well organizes care into examination and diagnostics, eye surgery, and oculofacial aesthetics departments under one Tirana clinic.",
      faqItems: [
        {
          question: "How is care organized at See Well?",
          answer:
            "Patients are guided through examination, surgical, or oculofacial pathways depending on their diagnosis and treatment plan.",
        },
        {
          question: "Can one clinic handle both surgery and aesthetics?",
          answer:
            "Yes. See Well combines medical eye surgery with oculofacial aesthetic procedures for coordinated specialist care.",
        },
      ],
    },
    sq: {
      metaTitle: "Departamentet e Kujdesit për Sy | See Well, Tiranë",
      metaDescription:
        "Departamentet e ekzaminimit, kirurgjisë syri dhe estetikës okulofaciale në Klinikën See Well, qendër Tiranë.",
      focusKeyphrase: "departament oftalmologji Tiranë",
      aeoSummary:
        "See Well organizon kujdesin në departamente ekzaminimi, kirurgjie syri dhe estetike okulofaciale në një klinikë në Tiranë.",
      faqItems: [
        {
          question: "Si organizohet kujdesi në See Well?",
          answer:
            "Pacientët ndjekin rrugë ekzaminimi, kirurgjikale ose okulofaciale sipas diagnozës dhe planit të trajtimit.",
        },
        {
          question: "A ofron e njëjta klinikë kirurgji dhe estetikë?",
          answer:
            "Po. See Well kombinon kirurgjinë mjekësore syri me procedura estetike okulofaciale.",
        },
      ],
    },
    tr: {
      metaTitle: "Göz Bakımı Bölümleri | See Well, Tiran",
      metaDescription:
        "Muayene ve tanı, göz cerrahisi ve okülofasyal estetik bölümleri — See Well Göz Kliniği, merkez Tiran.",
      focusKeyphrase: "göz kliniği bölümleri Tiran",
      aeoSummary:
        "See Well, Tiran'da muayene, göz cerrahisi ve okülofasyal estetik bölümleriyle koordineli bakım sunar.",
      faqItems: [
        {
          question: "See Well'de bakım nasıl organize edilir?",
          answer:
            "Hastalar tanı ve tedavi planına göre muayene, cerrahi veya okülofasyal süreçlerden geçer.",
        },
        {
          question: "Cerrahi ve estetik aynı klinikte mi?",
          answer:
            "Evet. See Well tıbbi göz cerrahisi ile okülofasyal estetik işlemleri bir arada sunar.",
        },
      ],
    },
  },
};
