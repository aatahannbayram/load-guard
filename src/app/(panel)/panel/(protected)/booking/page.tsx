import { getDashboardData } from "@/lib/panel/dashboard";
import { PanelBookingView } from "@/components/panel/panel-booking-view";
import { requirePanelPermission } from "@/lib/panel/auth";

export default async function PanelBookingPage() {
  await requirePanelPermission("booking");
  const data = await getDashboardData({ period: "30d", search: "" });

  return (
    <PanelBookingView
      days={data.calendarDays}
      month={data.calendarMonth.month}
      year={data.calendarMonth.year}
      requestsByPreferredDate={data.requestsByPreferredDate}
      doctors={data.formOptions.doctors}
      services={data.formOptions.services}
    />
  );
}
