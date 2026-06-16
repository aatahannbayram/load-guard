import type { Locale } from "@/i18n/routing";
import type { BlogPost, Department, Doctor, Page, Service } from "@/payload-types";
import { richText } from "@/lib/content/rich-text-seed";
import { SERVICE_ENRICHMENT_EN } from "@/lib/content/service-enrichment";
import { SERVICE_LOCALES_SQ } from "@/lib/content/service-locales-sq";
import { SERVICE_LOCALES_TR } from "@/lib/content/service-locales-tr";
import type { ServiceLocaleBundle } from "@/lib/content/service-locale-types";
import {
  getBlogSeo,
  getDepartmentSeo,
  getDoctorSeo,
  getPageSeo,
  getServiceSeo,
} from "@/lib/content/seo";
import { getPageLocaleBundle } from "@/lib/content/page-locales";
import { mergeSeoGroup } from "@/lib/content/seo/types";

const SERVICE_LOCALES = {
  sq: SERVICE_LOCALES_SQ,
  tr: SERVICE_LOCALES_TR,
} as const;

function getServiceBundle(locale: Locale, slug: string): ServiceLocaleBundle | null {
  if (locale === "en") return null;
  return SERVICE_LOCALES[locale]?.[slug] ?? null;
}

function applyEnrichment(service: Service, slug: string): Service {
  const fromCms =
    service.procedureDuration || service.recoveryTime || service.candidacy;
  if (fromCms) return service;

  const enrichment = SERVICE_ENRICHMENT_EN[slug];
  if (!enrichment) return service;

  return {
    ...service,
    procedureDuration: enrichment.procedureDuration,
    recoveryTime: enrichment.recoveryTime,
    candidacy: enrichment.candidacy,
  };
}

export function mergeServiceLocale(
  service: Service,
  locale: Locale,
): Service {
  const slug = service.slug;
  let merged = applyEnrichment(service, slug);

  const bundle = getServiceBundle(locale, slug);
  if (!bundle) {
    return mergeSeoGroup<Service>(merged, getServiceSeo(slug, locale));
  }

  const withContent: Service = {
    ...merged,
    title: bundle.title,
    excerpt: bundle.excerpt,
    content: richText(...bundle.content),
    procedureDuration: bundle.procedureDuration,
    recoveryTime: bundle.recoveryTime,
    candidacy: bundle.candidacy,
  };

  return mergeSeoGroup<Service>(withContent, getServiceSeo(slug, locale));
}

export function mergePageLocale(page: Page, locale: Locale): Page {
  let merged = page;
  if (locale !== "en") {
    const bundle = getPageLocaleBundle(page.slug, locale);
    if (bundle) {
      merged = {
        ...page,
        title: bundle.title,
        layout: bundle.layout,
      };
    }
  }
  return mergeSeoGroup<Page>(merged, getPageSeo(page.slug, locale));
}

export function mergeDepartmentLocale(
  department: Department,
  locale: Locale,
): Department {
  return mergeSeoGroup<Department>(
    department,
    getDepartmentSeo(department.slug, locale),
  );
}

export function mergeBlogLocale(post: BlogPost, locale: Locale): BlogPost {
  return mergeSeoGroup<BlogPost>(post, getBlogSeo(post.slug, locale));
}

export type DoctorLocaleBundle = {
  title: string;
  specialty: string;
  bio: string[];
};

const DOCTOR_LOCALES: Record<"sq" | "tr", Record<string, DoctorLocaleBundle>> = {
  sq: {
    "dr-rubin-topi": {
      title: "Oftalmolog, mjek kryesor",
      specialty: "Oftalmologji e përgjithshme, kataraktë dhe segmenti anterior",
      bio: [
        "Dr. Rubin Topi drejton klinikën See Well në qendër të Tiranës (Blloku), duke mirëpritur pacientët në një ambient modern. Me mbi 13 vjet përvojë, ofron kujdes diagnostik dhe kirurgjikal në çdo fushë të oftalmologjisë.",
        "Dr. Topi pranon pacientë për ekzaminim nga e hëna në të shtunën.",
      ],
    },
    "op-dr-sefik-can-ipek": {
      title: "Oftalmolog",
      specialty: "Kirurgji syri",
      bio: [
        "Op. Dr. Şefik Can İpek është pjesë e ekipit specialist turk në See Well dhe ofron kujdes kirurgjikal okular për pacientët në Tiranë.",
      ],
    },
    "sibel-vatansever": {
      title: "Asistente",
      specialty: "Kujdes ndaj pacientit",
      bio: [
        "Sibel Vatansever mbështet ekipin mjekësor dhe ndihmon pacientët gjatë ekzaminimeve dhe trajtimeve në See Well.",
      ],
    },
    "kristiana-pasho": {
      title: "Asistente",
      specialty: "Kujdes ndaj pacientit",
      bio: [
        "Kristiana Pasho mbështet ekipin mjekësor dhe ndihmon pacientët gjatë ekzaminimeve dhe trajtimeve në See Well.",
      ],
    },
    "duygu-donmez": {
      title: "Koordinatore",
      specialty: "Koordinim pacientësh ndërkombëtarë",
      bio: [
        "Duygu Dönmez koordinon shërbimet për pacientët në See Well, përfshirë mbështetjen për pacientë ndërkombëtarë dhe turizmin shëndetësor.",
      ],
    },
  },
  tr: {
    "dr-rubin-topi": {
      title: "Göz hastalıkları uzmanı, başhekim",
      specialty: "Genel oftalmoloji, katarakt ve ön segment cerrahisi",
      bio: [
        "Dr. Rubin Topi, Tiran merkezindeki (Blloku) See Well kliniğine liderlik eder; modern bir ortamda sıcak bir karşılama sunar. 13 yılı aşkın deneyimle oftalmolojinin her alanında tanı ve cerrahi bakım sağlar.",
        "Dr. Topi pazartesiden cumartesiye muayene kabul eder.",
      ],
    },
    "op-dr-sefik-can-ipek": {
      title: "Göz hastalıkları uzmanı",
      specialty: "Göz cerrahisi",
      bio: [
        "Op. Dr. Şefik Can İpek, See Well'deki Türk uzman ekibin parçasıdır ve Tiran'daki hastalara cerrahi göz bakımı sunar.",
      ],
    },
    "sibel-vatansever": {
      title: "Asistan",
      specialty: "Hasta bakımı",
      bio: [
        "Sibel Vatansever, See Well'de tıbbi ekibe destek verir ve hastalara muayene ve tedavi sürecinde yardımcı olur.",
      ],
    },
    "kristiana-pasho": {
      title: "Asistan",
      specialty: "Hasta bakımı",
      bio: [
        "Kristiana Pasho, See Well'de tıbbi ekibe destek verir ve hastalara muayene ve tedavi sürecinde yardımcı olur.",
      ],
    },
    "duygu-donmez": {
      title: "Koordinatör",
      specialty: "Uluslararası hasta koordinasyonu",
      bio: [
        "Duygu Dönmez, uluslararası ve sağlık turizmi hastaları dahil See Well'de hasta hizmetlerini koordine eder.",
      ],
    },
  },
};

export function mergeDoctorLocale(doctor: Doctor, locale: Locale): Doctor {
  let merged = doctor;
  if (locale !== "en") {
    const bundle = DOCTOR_LOCALES[locale]?.[doctor.slug];
    if (bundle) {
      merged = {
        ...doctor,
        title: bundle.title,
        specialty: bundle.specialty,
        bio: richText(...bundle.bio),
      };
    }
  }
  return mergeSeoGroup<Doctor>(merged, getDoctorSeo(doctor.slug, locale));
}
