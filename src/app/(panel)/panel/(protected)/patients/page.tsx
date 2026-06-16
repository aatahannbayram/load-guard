import { getPatientsList } from "@/lib/panel/patients";
import { PanelPatientsView } from "@/components/panel/panel-patients-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelPatientsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  await requirePanelPermission("patients");
  const params = await searchParams;
  const search = params.q ?? "";
  const { patients, stats, formOptions } = await getPatientsList(search);

  return (
    <PanelPatientsView
      patients={patients}
      stats={stats}
      doctors={formOptions.doctors}
      services={formOptions.services}
      initialSearch={search}
    />
  );
}
