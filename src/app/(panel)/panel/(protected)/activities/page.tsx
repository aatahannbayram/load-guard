import { getAllActivities, getAllCompanies } from "@/lib/panel/crm-data";
import { PanelActivitiesView } from "@/components/panel/panel-activities-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelActivitiesPage() {
  await requirePanelPermission("activities");
  const [activities, companies] = await Promise.all([getAllActivities(), getAllCompanies()]);

  return <PanelActivitiesView activities={activities} companies={companies} />;
}
