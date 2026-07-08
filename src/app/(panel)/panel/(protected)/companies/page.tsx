import {
  getAllActivities,
  getAllCompanies,
  getAllContacts,
  getAllDeals,
  getAllQuotes,
} from "@/lib/panel/crm-data";
import { PanelCompaniesView } from "@/components/panel/panel-companies-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelCompaniesPage() {
  await requirePanelPermission("companies");
  const [companies, contacts, deals, activities, quotes] = await Promise.all([
    getAllCompanies(),
    getAllContacts(),
    getAllDeals(),
    getAllActivities(),
    getAllQuotes(),
  ]);

  return (
    <PanelCompaniesView
      companies={companies}
      contacts={contacts}
      deals={deals}
      activities={activities}
      quotes={quotes}
    />
  );
}
