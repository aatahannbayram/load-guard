import { redirect } from "next/navigation";
import { requirePanelUser } from "@/lib/panel/auth";
import { getBlogPanelData } from "@/lib/panel/content-hub";
import { PanelBlogView } from "@/components/panel/panel-blog-view";

export default async function PanelBlogPage() {
  const user = await requirePanelUser();
  if (user.role === "reception") redirect("/panel");

  const posts = await getBlogPanelData();
  return <PanelBlogView posts={posts} />;
}
