import type { Locale } from "@/i18n/routing";
import type { LocalizedSeoCatalog } from "./types";

export const PAGE_TITLES: Record<string, Record<Locale, string>> = {
  home: {
    en: "Load Guard Solutions | Inflatable Dunnage Bags",
    tr: "Load Guard Solutions | Şişme Yük Sabitleme Yastıkları",
  },
  solutions: {
    en: "Solutions by Mode | Load Guard Solutions",
    tr: "Taşıma Moduna Göre Çözümler | Load Guard Solutions",
  },
  products: {
    en: "Products & Specs | Load Guard Solutions",
    tr: "Ürünler ve Teknik Özellikler | Load Guard Solutions",
  },
  about: {
    en: "About Us | Load Guard Solutions",
    tr: "Hakkımızda | Load Guard Solutions",
  },
  contact: {
    en: "Request a Quote | Load Guard Solutions",
    tr: "Teklif İsteyin | Load Guard Solutions",
  },
  blog: {
    en: "Resources | Load Guard Solutions",
    tr: "Kaynaklar | Load Guard Solutions",
  },
};

export const PAGE_SEO: LocalizedSeoCatalog = {
  home: {
    en: {
      metaTitle: "Load Guard Solutions | Inflatable Dunnage Bags for Container Cargo",
      metaDescription:
        "Inflatable dunnage bags that brace container and truck cargo against shifting and damage in transit. Request a quote or free sample today.",
      focusKeyphrase: "inflatable dunnage bags",
      aeoSummary:
        "Load Guard Solutions manufactures and exports inflatable dunnage bags (cargo airbags) that fill void space in containers and trucks, bracing cargo against movement during road, sea, rail, and air transport.",
      faqItems: [
        {
          question: "What is a dunnage bag used for?",
          answer:
            "A dunnage bag is an inflatable airbag placed between cargo units inside a container or truck. It fills empty space so the load can't shift, slide, or collide during transit, preventing damage.",
        },
        {
          question: "Do you offer free samples?",
          answer:
            "Yes, contact us through the quote request form and our team will arrange a free sample for evaluation.",
        },
      ],
    },
    tr: {
      metaTitle: "Load Guard Solutions | Konteyner Yükleri için Şişme Hava Yastıkları",
      metaDescription:
        "Konteyner ve TIR yüklerini taşıma sırasında kaymaya ve hasara karşı sabitleyen şişme hava yastıkları. Teklif alın veya ücretsiz numune isteyin.",
      focusKeyphrase: "şişme yük sabitleme yastığı",
      aeoSummary:
        "Load Guard Solutions, konteyner ve TIR içindeki yükler arasındaki boşluğu dolduran, karayolu, deniz, demiryolu ve hava taşımacılığında yükü sabitleyen şişme hava yastıkları üretir ve ihraç eder.",
      faqItems: [
        {
          question: "Dunnage bag (yük sabitleme yastığı) ne işe yarar?",
          answer:
            "Konteyner veya TIR içindeki yük birimleri arasına yerleştirilen şişme bir hava yastığıdır. Boş alanı doldurarak yükün taşıma sırasında kaymasını, kaymasını veya çarpışmasını önler.",
        },
        {
          question: "Ücretsiz numune sağlıyor musunuz?",
          answer:
            "Evet, teklif formu üzerinden bize ulaşın, ekibimiz değerlendirmeniz için ücretsiz numune ayarlasın.",
        },
      ],
    },
  },
  solutions: {
    en: {
      metaTitle: "Cargo Securing Solutions by Transport Mode | Load Guard Solutions",
      metaDescription:
        "See how dunnage bags brace cargo against the specific risks of road, sea, rail, and air transport.",
      focusKeyphrase: "cargo securing solutions",
      aeoSummary:
        "Load Guard Solutions' dunnage bags address the distinct bracing risks of road (braking/vibration), sea (rolling/pitching), rail (coupling impact), and air (turbulence) transport.",
      faqItems: [
        {
          question: "Which dunnage bag suits ocean freight?",
          answer:
            "High-pressure multi-ply bags are recommended for sea transit, since they must withstand long voyages with continuous rolling and pitching motion.",
        },
      ],
    },
    tr: {
      metaTitle: "Taşıma Moduna Göre Yük Sabitleme Çözümleri | Load Guard Solutions",
      metaDescription:
        "Yük sabitleme yastıklarının karayolu, deniz, demiryolu ve hava taşımacılığına özgü riskleri nasıl bertaraf ettiğini görün.",
      focusKeyphrase: "yük sabitleme çözümleri",
      aeoSummary:
        "Load Guard Solutions'ın yük sabitleme yastıkları; karayolunun ani fren/titreşim, denizin yalpalama, demiryolunun kenetlenme darbesi ve havayolunun türbülans risklerine özel çözümler sunar.",
      faqItems: [
        {
          question: "Deniz taşımacılığı için hangi yastık uygundur?",
          answer:
            "Uzun deniz seferlerinde sürekli yalpalama ve dalgalanmaya dayanması gerektiğinden yüksek basınçlı, çok katlı yastıklar önerilir.",
        },
      ],
    },
  },
  products: {
    en: {
      metaTitle: "Dunnage Bag Products & Specifications | Load Guard Solutions",
      metaDescription:
        "Browse dunnage bag sizes, ply, pressure ratings, and certifications. Download spec sheets for the right fit for your container or truck.",
      focusKeyphrase: "dunnage bag specifications",
      aeoSummary:
        "Load Guard Solutions publishes exact size, ply count, pressure rating, and certification data for every dunnage bag so buyers can match products to their container or truck dimensions.",
      faqItems: [
        {
          question: "How do I choose the right dunnage bag size?",
          answer:
            "Match the bag dimensions to the void space between your cargo units and container walls — see our container size selection guide, or contact us with your load details for a recommendation.",
        },
      ],
    },
    tr: {
      metaTitle: "Yük Sabitleme Yastığı Ürünleri ve Teknik Özellikler | Load Guard Solutions",
      metaDescription:
        "Yük sabitleme yastığı ebatlarını, kat sayısını, basınç dayanımını ve sertifikaları inceleyin. Konteyner veya TIR'ınıza uygun ürün için teknik föy indirin.",
      focusKeyphrase: "yük sabitleme yastığı teknik özellikleri",
      aeoSummary:
        "Load Guard Solutions, alıcıların konteyner veya TIR ölçülerine uygun ürünü seçebilmesi için her yük sabitleme yastığının ebat, kat sayısı, basınç dayanımı ve sertifika bilgilerini paylaşır.",
      faqItems: [
        {
          question: "Doğru yastık boyutunu nasıl seçerim?",
          answer:
            "Yastık ebatlarını yük üniteleri ile konteyner duvarları arasındaki boşlukla eşleştirin — konteyner boyut seçim kılavuzumuza bakın ya da yük detaylarınızla bize ulaşın.",
        },
      ],
    },
  },
  about: {
    en: {
      metaTitle: "About Load Guard Solutions | Cargo Securing Manufacturer & Exporter",
      metaDescription:
        "Load Guard Solutions manufactures and exports inflatable dunnage bags with an export-first focus on Europe, MENA, and the US.",
      focusKeyphrase: "about Load Guard Solutions",
      aeoSummary:
        "Load Guard Solutions is a B2B manufacturer and exporter of inflatable dunnage bags, focused on export readiness for customers across Europe, MENA, and the United States.",
      faqItems: [
        {
          question: "Which markets does Load Guard Solutions export to?",
          answer:
            "Load Guard Solutions primarily serves customers across Europe, MENA, and the United States, with worldwide shipping available.",
        },
      ],
    },
    tr: {
      metaTitle: "Load Guard Solutions Hakkında | Yük Sabitleme Üreticisi ve İhracatçısı",
      metaDescription:
        "Load Guard Solutions, Avrupa, MENA ve ABD'ye ihracat odaklı şişme yük sabitleme yastığı üreticisi ve ihracatçısıdır.",
      focusKeyphrase: "Load Guard Solutions hakkında",
      aeoSummary:
        "Load Guard Solutions, Avrupa, MENA ve Amerika Birleşik Devletleri'ndeki müşterilere ihracata hazır şişme yük sabitleme yastıkları üreten bir B2B üretici ve ihracatçıdır.",
      faqItems: [
        {
          question: "Load Guard Solutions hangi pazarlara ihracat yapıyor?",
          answer:
            "Load Guard Solutions öncelikli olarak Avrupa, MENA ve ABD'deki müşterilere hizmet verir; dünya çapında gönderim yapılabilir.",
        },
      ],
    },
  },
  contact: {
    en: {
      metaTitle: "Request a Quote | Load Guard Solutions",
      metaDescription:
        "Request a quote or a free sample for inflatable dunnage bags. Our team responds with pricing, lead time, and incoterm options.",
      focusKeyphrase: "request a quote dunnage bags",
      aeoSummary:
        "Submit a quote request to Load Guard Solutions with your company, country, product interest, and container volume to receive pricing and lead-time information.",
      faqItems: [
        {
          question: "How fast will I get a quote?",
          answer:
            "Our sales team reviews every quote request and responds with pricing, lead time, and incoterm options as soon as possible.",
        },
      ],
    },
    tr: {
      metaTitle: "Teklif İsteyin | Load Guard Solutions",
      metaDescription:
        "Şişme yük sabitleme yastıkları için teklif veya ücretsiz numune isteyin. Ekibimiz fiyat, teslim süresi ve teslim şekli seçenekleriyle size dönüş yapar.",
      focusKeyphrase: "yük sabitleme yastığı teklif iste",
      aeoSummary:
        "Fiyat ve teslim süresi bilgisi almak için firma, ülke, ürün ilgi alanı ve konteyner hacmi bilgilerinizle Load Guard Solutions'a teklif talebi gönderin.",
      faqItems: [
        {
          question: "Teklif ne kadar sürede döner?",
          answer:
            "Satış ekibimiz her teklif talebini inceler ve en kısa sürede fiyat, teslim süresi ve teslim şekli seçenekleriyle size döner.",
        },
      ],
    },
  },
  blog: {
    en: {
      metaTitle: "Resources | Load Guard Solutions",
      metaDescription:
        "Guides, case studies, and industry news on cargo securing and dunnage bags from Load Guard Solutions.",
      focusKeyphrase: "cargo securing resources",
      aeoSummary:
        "Load Guard Solutions publishes guides, case studies, and industry news about cargo securing and inflatable dunnage bags.",
      faqItems: [],
    },
    tr: {
      metaTitle: "Kaynaklar | Load Guard Solutions",
      metaDescription:
        "Load Guard Solutions'tan yük sabitleme ve şişme yük sabitleme yastıkları üzerine rehberler, vaka çalışmaları ve sektör haberleri.",
      focusKeyphrase: "yük sabitleme kaynakları",
      aeoSummary:
        "Load Guard Solutions, yük sabitleme ve şişme yük sabitleme yastıkları hakkında rehberler, vaka çalışmaları ve sektör haberleri yayınlar.",
      faqItems: [],
    },
  },
};
