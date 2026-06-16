import { notFound } from "next/navigation";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import type { CarePhase, RecentRequest } from "@/lib/panel/dashboard";
import type { ClinicCurrency } from "@/lib/panel/finance";
import { computeClinicRevenue } from "@/lib/panel/finance";
import type {
  DoctorCurrencyBreakdown,
  DoctorDetailData,
  DoctorSatisfactionEntry,
} from "@/lib/panel/doctor-detail.types";
import type { Appointment, Doctor, HealthTourismRequest } from "@/payload-types";
import { getMediaUrl } from "@/lib/media";
import { getDoctorPortrait } from "@/lib/visual-assets";

export type {
  DoctorDetailData,
  DoctorDetailMetrics,
  DoctorCurrencyBreakdown,
  DoctorSatisfactionEntry,
} from "@/lib/panel/doctor-detail.types";

function serviceTitle(service: Appointment["service"]) {
  if (!service || typeof service === "number") return undefined;
  return service.title;
}

function mapPatient(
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

  const quotedPrice = doc.quotedPrice ?? null;
  const doctorPayout = doc.doctorPayout ?? null;
  const otherCosts = doc.otherCosts ?? null;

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
    serviceTitle: serviceTitle(doc.service),
    doctorName,
    assignedDoctorId,
    scheduledTime: doc.scheduledTime ?? null,
    carePhase: (doc.carePhase as CarePhase | undefined) ?? "intake",
    operationReason: doc.operationReason ?? null,
    allergies: doc.allergies ?? null,
    clinicalOutcome: doc.clinicalOutcome ?? null,
    clinicalNotes:
      doc.clinicalNotes ??
      ("panelNotes" in doc ? doc.panelNotes : null) ??
      ("internalNotes" in doc ? doc.internalNotes : null) ??
      null,
    quotedPrice,
    doctorPayout,
    otherCosts,
    currency: (doc.currency as ClinicCurrency | undefined) ?? "eur",
    paymentStatus: doc.paymentStatus ?? "unpaid",
    clinicRevenue: computeClinicRevenue(quotedPrice, doctorPayout, otherCosts),
    leadStage: doc.leadStage ?? null,
    leadPriority: doc.leadPriority ?? null,
    followUpDate: doc.followUpDate ?? null,
    crmNotes: doc.crmNotes ?? null,
    patientSatisfaction:
      "patientSatisfaction" in doc ? (doc.patientSatisfaction ?? null) : null,
    patientFeedback: "patientFeedback" in doc ? (doc.patientFeedback ?? null) : null,
  };
}

async function findByDoctor(
  payload: Awaited<ReturnType<typeof getPanelPayloadReq>>["payload"],
  req: Awaited<ReturnType<typeof getPanelPayloadReq>>["req"],
  collection: "appointments" | "health-tourism-requests",
  doctorId: number,
) {
  const docs: (Appointment | HealthTourismRequest)[] = [];
  let page = 1;
  let hasNextPage = true;
  while (hasNextPage) {
    const result = await payload.find({
      collection,
      req,
      where: { assignedDoctor: { equals: doctorId } },
      limit: 100,
      page,
      depth: 1,
      sort: "-updatedAt",
    });
    docs.push(...(result.docs as (Appointment | HealthTourismRequest)[]));
    hasNextPage = result.hasNextPage;
    page += 1;
  }
  return docs;
}

export async function getDoctorDetailData(doctorId: number): Promise<DoctorDetailData> {
  const { payload, req } = await getPanelPayloadReq();
  const [doctorResult, appointments, healthTourism, formOptions] = await Promise.all([
    payload.findByID({
      collection: "doctors",
      id: doctorId,
      req,
      depth: 1,
      locale: "en",
    }),
    findByDoctor(payload, req, "appointments", doctorId),
    findByDoctor(payload, req, "health-tourism-requests", doctorId),
    getPanelFormOptions(),
  ]);

  const doctor = doctorResult as Doctor;
  if (!doctor?.id) notFound();

  const today = new Date().toISOString().slice(0, 10);
  const patients = [
    ...appointments.map((d) => mapPatient(d, "appointment")),
    ...healthTourism.map((d) => mapPatient(d, "health-tourism")),
  ].sort((a, b) => (b.preferredDate ?? b.createdAt).localeCompare(a.preferredDate ?? a.createdAt));

  const active = patients.filter((p) => p.status !== "cancelled" && p.carePhase !== "completed");
  const completed = patients.filter((p) => p.carePhase === "completed");
  const cancelled = patients.filter((p) => p.status === "cancelled");
  const todayCases = patients.filter(
    (p) => p.preferredDate?.slice(0, 10) === today && p.status !== "cancelled",
  );

  const billable = patients.filter((p) => p.status !== "cancelled");
  const totalQuoted = billable.reduce((s, p) => s + (p.quotedPrice ?? 0), 0);
  const totalCollected = billable
    .filter((p) => p.paymentStatus === "paid")
    .reduce((s, p) => s + (p.quotedPrice ?? 0), 0);
  const partialCount = billable.filter((p) => p.paymentStatus === "partial").length;
  const unpaidCount = billable.filter((p) => p.paymentStatus === "unpaid").length;
  const totalDoctorPayout = billable.reduce((s, p) => s + (p.doctorPayout ?? 0), 0);
  const paidDoctorPayout = billable
    .filter((p) => p.paymentStatus === "paid")
    .reduce((s, p) => s + (p.doctorPayout ?? 0), 0);
  const totalClinicRevenue = billable.reduce((s, p) => s + (p.clinicRevenue ?? 0), 0);

  const satisfactionScores = billable
    .map((p) => p.patientSatisfaction)
    .filter((s): s is number => s != null && s >= 1 && s <= 5);
  const avgSatisfaction =
    satisfactionScores.length > 0
      ? Math.round(
          (satisfactionScores.reduce((a, b) => a + b, 0) / satisfactionScores.length) * 10,
        ) / 10
      : null;

  const phaseBreakdown: Partial<Record<CarePhase, number>> = {};
  for (const p of billable) {
    const phase = p.carePhase ?? "intake";
    phaseBreakdown[phase] = (phaseBreakdown[phase] ?? 0) + 1;
  }

  const currencyMap = new Map<ClinicCurrency, DoctorCurrencyBreakdown>();
  for (const p of billable) {
    const currency = p.currency ?? "eur";
    const row = currencyMap.get(currency) ?? {
      currency,
      quoted: 0,
      collected: 0,
      doctorPayout: 0,
      clinicRevenue: 0,
    };
    row.quoted += p.quotedPrice ?? 0;
    if (p.paymentStatus === "paid") row.collected += p.quotedPrice ?? 0;
    row.doctorPayout += p.doctorPayout ?? 0;
    row.clinicRevenue += p.clinicRevenue ?? 0;
    currencyMap.set(currency, row);
  }

  const satisfactionEntries: DoctorSatisfactionEntry[] = billable
    .filter((p) => p.patientSatisfaction != null || p.patientFeedback)
    .map((p) => ({
      id: p.id,
      name: p.name,
      score: p.patientSatisfaction ?? 0,
      feedback: p.patientFeedback ?? p.clinicalOutcome,
      date: p.preferredDate ?? p.createdAt,
      serviceTitle: p.serviceTitle,
    }))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

  return {
    doctor: {
      id: doctor.id,
      name: doctor.name,
      slug: doctor.slug,
      title: doctor.title ?? null,
      specialty: doctor.specialty ?? null,
      photoUrl:
        getMediaUrl(doctor.photo, "card") ??
        getMediaUrl(doctor.photo, "thumbnail") ??
        getDoctorPortrait(doctor.slug),
      publicHref: `/doctors/${doctor.slug}`,
    },
    metrics: {
      totalCases: patients.length,
      activeCases: active.length,
      completedCases: completed.length,
      cancelledCases: cancelled.length,
      todayCases: todayCases.length,
      totalQuoted,
      totalCollected,
      partialCount,
      unpaidCount,
      totalDoctorPayout,
      paidDoctorPayout,
      totalClinicRevenue,
      avgDealSize: billable.length ? Math.round(totalQuoted / billable.length) : 0,
      avgSatisfaction,
      satisfactionCount: satisfactionScores.length,
      completionRate: patients.length
        ? Math.round((completed.length / patients.length) * 100)
        : 0,
      paidRate: billable.length
        ? Math.round(
            (billable.filter((p) => p.paymentStatus === "paid").length / billable.length) * 100,
          )
        : 0,
    },
    currencyBreakdown: Array.from(currencyMap.values()),
    phaseBreakdown,
    patients,
    satisfactionEntries,
    formDoctors: formOptions.doctors,
  };
}
