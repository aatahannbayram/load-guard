import { getPanelPayloadReq } from "@/lib/panel/auth";
import { getOperationsData } from "@/lib/panel/operations";

import type { RecentRequest } from "@/lib/panel/dashboard";

export type DoctorPanelRow = {
  id: number;
  name: string;
  slug: string;
  specialty?: string | null;
  activeCases: number;
  todayCases: number;
  cases: RecentRequest[];
  publicHref: string;
};

export type BlogPanelRow = {
  id: number;
  title: string;
  slug: string;
  status: string;
  publishedAt?: string | null;
  updatedAt: string;
  adminHref: string;
  publicHref: string;
};

export async function getDoctorsPanelData(): Promise<DoctorPanelRow[]> {
  const { payload, req } = await getPanelPayloadReq();
  const [doctors, operations] = await Promise.all([
    payload.find({
      collection: "doctors",
      req,
      limit: 50,
      depth: 0,
      sort: "order",
      locale: "en",
    }),
    getOperationsData(),
  ]);

  const workloadMap = new Map(
    operations.doctorWorkload.map((w) => [w.doctorId, w]),
  );

  return doctors.docs.map((doc) => {
    const w = workloadMap.get(doc.id);
    return {
      id: doc.id,
      name: doc.name,
      slug: doc.slug,
      specialty: doc.specialty ?? null,
      activeCases: w?.activeCases ?? 0,
      todayCases: w?.todayCases ?? 0,
      cases: w?.cases ?? [],
      publicHref: `/doctors/${doc.slug}`,
    };
  });
}

export async function getBlogPanelData(): Promise<BlogPanelRow[]> {
  const { payload, req } = await getPanelPayloadReq();
  const result = await payload.find({
    collection: "blog-posts",
    req,
    limit: 50,
    depth: 0,
    sort: "-updatedAt",
    locale: "en",
  });

  return result.docs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    slug: doc.slug,
    status: doc._status ?? "draft",
    publishedAt: doc.publishedAt ?? null,
    updatedAt: doc.updatedAt,
    adminHref: `/admin/collections/blog-posts/${doc.id}`,
    publicHref: `/blog/${doc.slug}`,
  }));
}
