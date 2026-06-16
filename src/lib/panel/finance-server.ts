import { getPanelPayloadReq } from "@/lib/panel/auth";
import { doctorAssignedWhere } from "@/lib/panel/query-scope";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import {
  extractFinancial,
  summarizeFinance,
  type FinanceRecord,
  type FinanceSummary,
} from "@/lib/panel/finance";

async function findAllFinancialDocs() {
  const { payload, req, user } = await getPanelPayloadReq();
  const scopeWhere = doctorAssignedWhere(user);
  const appointments: Appointment[] = [];
  const healthTourism: HealthTourismRequest[] = [];

  for (const collection of ["appointments", "health-tourism-requests"] as const) {
    let page = 1;
    let hasNext = true;
    while (hasNext) {
      const result = await payload.find({
        collection,
        req,
        ...(scopeWhere ? { where: scopeWhere } : {}),
        limit: 100,
        page,
        depth: 0,
        sort: "-updatedAt",
      });
      if (collection === "appointments") {
        appointments.push(...(result.docs as Appointment[]));
      } else {
        healthTourism.push(...(result.docs as HealthTourismRequest[]));
      }
      hasNext = result.hasNextPage;
      page += 1;
    }
  }

  return { appointments, healthTourism };
}

export async function getFinanceRecords(): Promise<FinanceRecord[]> {
  const { appointments, healthTourism } = await findAllFinancialDocs();

  return [
    ...appointments.map((d) => ({
      id: `appointment-${d.id}`,
      name: `${d.firstName} ${d.lastName}`,
      type: "appointment" as const,
      status: d.status,
      ...extractFinancial(d),
    })),
    ...healthTourism.map((d) => ({
      id: `health-tourism-${d.id}`,
      name: `${d.firstName} ${d.lastName}`,
      type: "health-tourism" as const,
      status: d.status,
      ...extractFinancial(d),
    })),
  ];
}

export async function getFinanceSummaryFromDb(): Promise<FinanceSummary> {
  const records = await getFinanceRecords();
  return summarizeFinance(records);
}
