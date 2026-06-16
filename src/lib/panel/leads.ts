import { getPanelPayloadReq } from "@/lib/panel/auth";
import { doctorAssignedWhere } from "@/lib/panel/query-scope";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import type { RecentRequest } from "@/lib/panel/dashboard";
import {
  extractCrm,
  extractFinancial,
  leadStageOrder,
  type LeadStage,
} from "@/lib/panel/finance";
import type { LeadCard, LeadsPipeline } from "@/lib/panel/lead-pipeline";

export type { LeadCard, LeadsPipeline } from "@/lib/panel/lead-pipeline";

function mapLead(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
): LeadCard {
  const assignedDoctor = doc.assignedDoctor;
  const doctorName =
    assignedDoctor && typeof assignedDoctor !== "number" ? assignedDoctor.name : undefined;
  const service = doc.service;
  const serviceTitle =
    service && typeof service !== "number" ? service.title : undefined;

  return {
    id: `${type}-${doc.id}`,
    collectionId: doc.id,
    type,
    name: `${doc.firstName} ${doc.lastName}`,
    phone: doc.phone,
    status: doc.status,
    source: doc.source ?? undefined,
    createdAt: doc.createdAt,
    preferredDate: doc.preferredDate,
    country: type === "health-tourism" ? (doc as HealthTourismRequest).country : undefined,
    serviceTitle,
    doctorName,
    assignedDoctorId:
      typeof assignedDoctor === "number"
        ? assignedDoctor
        : assignedDoctor
          ? assignedDoctor.id
          : null,
    ...extractFinancial(doc),
    ...extractCrm(doc),
  };
}

async function findAll<T>(
  collection: "appointments" | "health-tourism-requests",
) {
  const { payload, req, user } = await getPanelPayloadReq();
  const scopeWhere = doctorAssignedWhere(user);
  const docs: T[] = [];
  let page = 1;
  let hasNextPage = true;
  while (hasNextPage) {
    const result = await payload.find({
      collection,
      req,
      ...(scopeWhere ? { where: scopeWhere } : {}),
      limit: 100,
      page,
      depth: 1,
      sort: "-createdAt",
    });
    docs.push(...(result.docs as T[]));
    hasNextPage = result.hasNextPage;
    page += 1;
  }
  return docs;
}

export async function getLeadsPipeline(): Promise<LeadsPipeline> {
  const [appointments, healthTourism] = await Promise.all([
    findAll<Appointment>("appointments"),
    findAll<HealthTourismRequest>("health-tourism-requests"),
  ]);

  const all: LeadCard[] = [
    ...appointments.map((d) => mapLead(d, "appointment")),
    ...healthTourism.map((d) => mapLead(d, "health-tourism")),
  ].filter((l) => l.status !== "cancelled" && l.leadStage !== "lost");

  const stages = leadStageOrder.reduce(
    (acc, stage) => {
      acc[stage] = all
        .filter((l) => l.leadStage === stage)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      return acc;
    },
    {} as Record<LeadStage, LeadCard[]>,
  );

  const today = new Date().toISOString().slice(0, 10);
  const overdueFollowUps = all.filter(
    (l) => l.followUpDate && l.followUpDate.slice(0, 10) < today && l.leadStage !== "won",
  );
  const highPriority = all.filter((l) => l.leadPriority === "high" && l.leadStage !== "won");

  return {
    stages,
    overdueFollowUps,
    highPriority,
    totalActive: all.length,
  };
}
