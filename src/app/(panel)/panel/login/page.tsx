import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getPanelTranslator } from "@/lib/panel/translations";
import { getPanelUser } from "@/lib/panel/auth";
import { PanelLoginLayout } from "@/components/panel/panel-login-layout";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getPanelTranslator("panel.login");
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function PanelLoginPage() {
  const user = await getPanelUser();
  if (user) redirect("/panel");

  return <PanelLoginLayout />;
}
