import { redirect, notFound } from "next/navigation";
import { requirePanelUser } from "@/lib/panel/auth";
import { getLinkedDoctorId } from "@/lib/panel/permissions";
import { getDoctorDetailData } from "@/lib/panel/doctor-detail";
import { PanelDoctorDetailView } from "@/components/panel/panel-doctor-detail-view";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function PanelDoctorDetailPage({ params }: PageProps) {
  const user = await requirePanelUser();
  if (user.role === "reception") redirect("/panel");

  const { id } = await params;
  const doctorId = Number(id);
  if (!Number.isFinite(doctorId) || doctorId <= 0) notFound();

  if (user.role === "doctor") {
    const ownId = getLinkedDoctorId(user);
    if (!ownId || ownId !== doctorId) redirect("/panel/me");
  }

  const data = await getDoctorDetailData(doctorId);
  return <PanelDoctorDetailView data={data} isSelf={user.role === "doctor"} />;
}
