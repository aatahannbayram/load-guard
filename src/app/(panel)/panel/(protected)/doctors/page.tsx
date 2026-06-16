import { redirect } from "next/navigation";
import { requirePanelUser } from "@/lib/panel/auth";
import { getDoctorsPanelData } from "@/lib/panel/content-hub";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import { PanelDoctorsView } from "@/components/panel/panel-doctors-view";

export default async function PanelDoctorsPage() {
  const user = await requirePanelUser();
  if (user.role === "reception") redirect("/panel");

  const [doctors, formOptions] = await Promise.all([
    getDoctorsPanelData(),
    getPanelFormOptions(),
  ]);
  return <PanelDoctorsView doctors={doctors} formDoctors={formOptions.doctors} />;
}
