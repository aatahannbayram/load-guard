import { getPanelPayloadReq } from "@/lib/panel/auth";
import { doctorAssignedWhere } from "@/lib/panel/query-scope";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import type { RecentRequest, CarePhase } from "@/lib/panel/dashboard";
import { extractCrm, extractFinancial } from "@/lib/panel/finance";
import { phaseLabels } from "@/lib/panel/clinical-cycle";

export type PatientRow = RecentRequest & {
  carePhaseLabel: string;
  email?: string | null;
};

async function findAll() {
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
        depth: 1,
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

function mapPatient(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
): PatientRow {
  const assignedDoctor = doc.assignedDoctor;
  const doctorName =
    assignedDoctor && typeof assignedDoctor !== "number" ? assignedDoctor.name : undefined;
  const assignedDoctorId =
    typeof assignedDoctor === "number"
      ? assignedDoctor
      : assignedDoctor
        ? assignedDoctor.id
        : null;
  const phase = (doc.carePhase as CarePhase | undefined) ?? "intake";
  const service =
    doc.service && typeof doc.service !== "number" ? doc.service.title : undefined;

  return {
    id: `${type}-${doc.id}`,
    collectionId: doc.id,
    type,
    name: `${doc.firstName} ${doc.lastName}`,
    phone: doc.phone,
    email: doc.email ?? null,
    status: doc.status,
    source: doc.source ?? undefined,
    createdAt: doc.createdAt,
    preferredDate: doc.preferredDate,
    country: type === "health-tourism" ? (doc as HealthTourismRequest).country : undefined,
    serviceTitle: service,
    doctorName,
    assignedDoctorId,
    scheduledTime: doc.scheduledTime ?? null,
    carePhase: phase,
    carePhaseLabel: phaseLabels[phase],
    operationReason: doc.operationReason ?? null,
    allergies: doc.allergies ?? null,
    clinicalOutcome: doc.clinicalOutcome ?? null,
    clinicalNotes:
      doc.clinicalNotes ??
      ("panelNotes" in doc ? doc.panelNotes : null) ??
      ("internalNotes" in doc ? doc.internalNotes : null) ??
      null,
    ...extractFinancial(doc),
    ...extractCrm(doc),
  };
}

export async function getPatientsList(search = "") {
  const [{ appointments, healthTourism }, formOptions] = await Promise.all([
    findAll(),
    getPanelFormOptions(),
  ]);

  let patients: PatientRow[] = [
    ...appointments.map((d) => mapPatient(d, "appointment")),
    ...healthTourism.map((d) => mapPatient(d, "health-tourism")),
  ].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  if (search.trim()) {
    const q = search.toLowerCase();
    patients = patients.filter((p) =>
      [p.name, p.phone, p.email ?? "", p.country ?? "", p.serviceTitle ?? "", p.doctorName ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }

  const active = patients.filter((p) => p.status !== "cancelled" && p.carePhase !== "completed");

  return {
    patients,
    stats: {
      total: patients.length,
      active: active.length,
      healthTourism: patients.filter((p) => p.type === "health-tourism").length,
    },
    formOptions,
  };
}
