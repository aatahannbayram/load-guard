import { requirePanelUser } from "@/lib/panel/auth";
import { getBlogPanelData } from "@/lib/panel/content-hub";
import { PanelBlogView } from "@/components/panel/panel-blog-view";

export default async function PanelBlogPage() {
  await requirePanelUser();
  const posts = await getBlogPanelData();
  return <PanelBlogView posts={posts} />;
}
