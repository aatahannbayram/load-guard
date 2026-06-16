import { getOperationsData } from "@/lib/panel/operations";
import { PanelOperationsView } from "@/components/panel/panel-operations-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelOperationsPage() {
  await requirePanelPermission("operations");
  const data = await getOperationsData();

  return (
    <PanelOperationsView
      doctorWorkload={data.doctorWorkload}
      patientCycles={data.patientCycles}
      todaySchedule={data.todaySchedule}
      unassigned={data.unassigned}
      doctors={data.formOptions.doctors}
    />
  );
}
