import type { PayloadRequest, Where } from "payload";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import { doctorAssignedWhere } from "@/lib/panel/query-scope";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import type { RecentRequest, CarePhase } from "@/lib/panel/dashboard";
import { extractCrm, extractFinancial } from "@/lib/panel/finance";
import {
  buildCycleSteps,
  phaseLabels,
  phaseOrder,
  type DoctorWorkload,
  type PatientCycle,
} from "@/lib/panel/clinical-cycle";

export type { DoctorWorkload, PatientCycle, PatientCycleStep } from "@/lib/panel/clinical-cycle";
export { phaseLabels, phaseOrder };

function internalNotes(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
) {
  if (doc.clinicalNotes) return doc.clinicalNotes;
  if (type === "appointment") return (doc as Appointment).panelNotes ?? null;
  return (doc as HealthTourismRequest).internalNotes ?? null;
}

function mapClinical(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
  base: RecentRequest,
): PatientCycle {
  const phase = (doc.carePhase as CarePhase | undefined) ?? "intake";

  return {
    ...base,
    carePhase: phase,
    scheduledTime: doc.scheduledTime ?? null,
    operationReason: doc.operationReason ?? null,
    allergies: doc.allergies ?? null,
    clinicalOutcome: doc.clinicalOutcome ?? null,
    clinicalNotes: internalNotes(doc, type),
    cycleSteps: buildCycleSteps(phase, doc.updatedAt),
  };
}

async function findAll<T>(
  payload: Awaited<ReturnType<typeof getPanelPayloadReq>>["payload"],
  req: PayloadRequest,
  collection: "appointments" | "health-tourism-requests",
  where?: Where,
) {
  const docs: T[] = [];
  let page = 1;
  let hasNextPage = true;
  while (hasNextPage) {
    const result = await payload.find({
      collection,
      req,
      ...(where ? { where } : {}),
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

function serviceTitle(service: Appointment["service"]) {
  if (!service || typeof service === "number") return undefined;
  return service.title;
}

function toRecent(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
): RecentRequest {
  const assignedDoctor = doc.assignedDoctor;
  const doctorName =
    assignedDoctor && typeof assignedDoctor !== "number" ? assignedDoctor.name : undefined;
  const assignedDoctorId =
    typeof assignedDoctor === "number"
      ? assignedDoctor
      : assignedDoctor
        ? assignedDoctor.id
        : null;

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
    serviceTitle: serviceTitle(doc.service),
    doctorName,
    assignedDoctorId,
    scheduledTime: doc.scheduledTime ?? null,
    carePhase: (doc.carePhase as CarePhase | undefined) ?? "intake",
    operationReason: doc.operationReason ?? null,
    allergies: doc.allergies ?? null,
    clinicalOutcome: doc.clinicalOutcome ?? null,
    clinicalNotes: internalNotes(doc, type),
    ...extractFinancial(doc),
    ...extractCrm(doc),
    patientSatisfaction: (doc as Appointment).patientSatisfaction ?? null,
    patientFeedback: (doc as Appointment).patientFeedback ?? null,
  };
}

export async function getOperationsData() {
  const { payload, req, user } = await getPanelPayloadReq();
  const scopeWhere = doctorAssignedWhere(user);
  const [appointments, healthTourism, formOptions] = await Promise.all([
    findAll<Appointment>(payload, req, "appointments", scopeWhere),
    findAll<HealthTourismRequest>(payload, req, "health-tourism-requests", scopeWhere),
    getPanelFormOptions(),
  ]);

  const today = new Date().toISOString().slice(0, 10);

  const allMapped = [
    ...appointments.map((d) => toRecent(d, "appointment")),
    ...healthTourism.map((d) => toRecent(d, "health-tourism")),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const patientCycles: PatientCycle[] = [
    ...appointments.map((d) => mapClinical(d, "appointment", toRecent(d, "appointment"))),
    ...healthTourism.map((d) =>
      mapClinical(d, "health-tourism", toRecent(d, "health-tourism")),
    ),
  ]
    .filter((p) => p.status !== "cancelled")
    .sort((a, b) => {
      const da = a.preferredDate ?? a.createdAt;
      const db = b.preferredDate ?? b.createdAt;
      return da.localeCompare(db);
    });

  const todaySchedule = patientCycles.filter(
    (p) => p.preferredDate?.slice(0, 10) === today,
  );

  const doctorWorkload: DoctorWorkload[] = formOptions.doctors.map((doctor) => {
    const cases = allMapped.filter(
      (r) =>
        r.assignedDoctorId === doctor.id &&
        r.status !== "cancelled" &&
        r.carePhase !== "completed",
    );
    const todayCases = cases.filter((c) => c.preferredDate?.slice(0, 10) === today);
    return {
      doctorId: doctor.id,
      doctorName: doctor.label,
      activeCases: cases.length,
      todayCases: todayCases.length,
      cases: cases,
    };
  });

  const unassigned = allMapped.filter(
    (r) => !r.assignedDoctorId && r.status === "new",
  );

  return {
    doctorWorkload,
    patientCycles: patientCycles.slice(0, 50),
    todaySchedule,
    unassigned: unassigned.slice(0, 20),
    formOptions,
  };
}
