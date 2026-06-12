import { getPayloadClient } from "@/lib/payload";

export type SeoAuditItem = {
  collection: string;
  label: string;
  slug: string;
  issues: string[];
  score: number;
};

export type SeoAuditReport = {
  totalPages: number;
  averageScore: number;
  missingMetaTitle: number;
  missingMetaDescription: number;
  missingAeoSummary: number;
  missingFaq: number;
  items: SeoAuditItem[];
  recommendations: string[];
};

type DocWithSeo = {
  id: number;
  slug?: string;
  title?: string;
  name?: string;
  seo?: {
    metaTitle?: string | null;
    metaDescription?: string | null;
    focusKeyphrase?: string | null;
    aeoSummary?: string | null;
    faqItems?: { question?: string | null; answer?: string | null }[] | null;
  } | null;
};

function auditDoc(collection: string, doc: DocWithSeo): SeoAuditItem {
  const label = doc.title ?? doc.name ?? doc.slug ?? String(doc.id);
  const slug = doc.slug ?? String(doc.id);
  const issues: string[] = [];
  let score = 100;

  const seo = doc.seo;
  if (!seo?.metaTitle?.trim()) {
    issues.push("Meta başlık eksik");
    score -= 25;
  } else if (seo.metaTitle.length > 70) {
    issues.push("Meta başlık 70 karakteri aşıyor");
    score -= 5;
  }

  if (!seo?.metaDescription?.trim()) {
    issues.push("Meta açıklama eksik");
    score -= 25;
  } else if (seo.metaDescription.length > 160) {
    issues.push("Meta açıklama 160 karakteri aşıyor");
    score -= 5;
  }

  if (!seo?.focusKeyphrase?.trim()) {
    issues.push("Odak anahtar kelime yok");
    score -= 10;
  }

  if (!seo?.aeoSummary?.trim()) {
    issues.push("AEO özeti yok (AI arama için)");
    score -= 20;
  }

  const faqCount = seo?.faqItems?.filter((f) => f.question && f.answer)?.length ?? 0;
  if (faqCount === 0) {
    issues.push("SSS / FAQ yok");
    score -= 15;
  }

  return {
    collection,
    label,
    slug,
    issues,
    score: Math.max(score, 0),
  };
}

export async function getSeoAuditReport(): Promise<SeoAuditReport> {
  const payload = await getPayloadClient();
  const locale = "en" as const;

  const [services, doctors, departments, pages, posts] = await Promise.all([
    payload.find({
      collection: "services",
      locale,
      where: { _status: { equals: "published" } },
      limit: 200,
      depth: 0,
    }),
    payload.find({ collection: "doctors", locale, limit: 50, depth: 0 }),
    payload.find({ collection: "departments", locale, limit: 50, depth: 0 }),
    payload.find({
      collection: "pages",
      locale,
      where: { _status: { equals: "published" } },
      limit: 100,
      depth: 0,
    }),
    payload.find({
      collection: "blog-posts",
      locale,
      where: { _status: { equals: "published" } },
      limit: 200,
      depth: 0,
    }),
  ]);

  const buckets: [string, DocWithSeo[]][] = [
    ["services", services.docs as DocWithSeo[]],
    ["doctors", doctors.docs as DocWithSeo[]],
    ["departments", departments.docs as DocWithSeo[]],
    ["pages", pages.docs as DocWithSeo[]],
    ["blog-posts", posts.docs as DocWithSeo[]],
  ];

  const items = buckets.flatMap(([collection, docs]) =>
    docs.map((doc) => auditDoc(collection, doc)),
  );

  items.sort((a, b) => a.score - b.score);

  const totalPages = items.length;
  const averageScore =
    totalPages > 0
      ? Math.round(items.reduce((s, i) => s + i.score, 0) / totalPages)
      : 0;

  const missingMetaTitle = items.filter((i) => i.issues.some((x) => x.includes("Meta başlık eksik"))).length;
  const missingMetaDescription = items.filter((i) =>
    i.issues.some((x) => x.includes("Meta açıklama eksik")),
  ).length;
  const missingAeoSummary = items.filter((i) =>
    i.issues.some((x) => x.includes("AEO")),
  ).length;
  const missingFaq = items.filter((i) => i.issues.some((x) => x.includes("FAQ"))).length;

  const recommendations: string[] = [];
  if (missingMetaDescription > 0) {
    recommendations.push(
      `${missingMetaDescription} sayfada meta açıklama eksik, CMS SEO alanını doldurun.`,
    );
  }
  if (missingAeoSummary > 0) {
    recommendations.push(
      `${missingAeoSummary} sayfada AEO özeti yok, her hizmet için 2–3 cümlelik net cevap ekleyin.`,
    );
  }
  if (missingFaq > 0) {
    recommendations.push(
      "SSS alanları FAQ schema üretir; AI arama sonuçlarında görünürlüğü artırır.",
    );
  }
  recommendations.push("Sitemap: /sitemap.xml · Robots: /robots.txt aktif.");
  recommendations.push("Odak anahtar kelime: Tirana göz kliniği, sağlık turizmi göz ameliyatı vb.");

  return {
    totalPages,
    averageScore,
    missingMetaTitle,
    missingMetaDescription,
    missingAeoSummary,
    missingFaq,
    items: items.slice(0, 30),
    recommendations: recommendations.slice(0, 6),
  };
}
