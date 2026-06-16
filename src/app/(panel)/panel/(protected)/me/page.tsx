import { redirect } from "next/navigation";
import { requirePanelPermission } from "@/lib/panel/auth";
import { getLinkedDoctorId } from "@/lib/panel/permissions";
import { getDoctorDetailData } from "@/lib/panel/doctor-detail";
import { PanelDoctorDetailView } from "@/components/panel/panel-doctor-detail-view";

export default async function DoctorSelfDashboardPage() {
  const user = await requirePanelPermission("my-dashboard");
  if (user.role !== "doctor") redirect("/panel");

  const doctorId = getLinkedDoctorId(user);
  if (!doctorId) redirect("/panel/login");

  const data = await getDoctorDetailData(doctorId);
  return <PanelDoctorDetailView data={data} isSelf />;
}
