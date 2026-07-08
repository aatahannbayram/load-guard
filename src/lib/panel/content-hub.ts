import { getPanelPayloadReq } from "@/lib/panel/auth";

export type BlogPanelRow = {
  id: number;
  title: string;
  status: string;
  updatedAt: string;
  adminHref: string;
  publicHref: string;
};

export async function getBlogPanelData(): Promise<BlogPanelRow[]> {
  const { payload, req } = await getPanelPayloadReq();
  const result = await payload.find({
    collection: "blog-posts",
    req,
    limit: 100,
    sort: "-updatedAt",
    depth: 0,
  });

  return result.docs.map((post) => ({
    id: post.id,
    title: post.title,
    status: post._status ?? "draft",
    updatedAt: post.updatedAt,
    adminHref: `/admin/collections/blog-posts/${post.id}`,
    publicHref: `/blog/${post.slug}`,
  }));
}
