import type { PayloadRequest, Where } from "payload";
import { getPanelPayloadReq } from "@/lib/panel/auth";
import { doctorAssignedWhere } from "@/lib/panel/query-scope";
import { getPanelFormOptions } from "@/lib/panel/nav-counts";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import {
  buildChartDays,
  buildSparklineDays,
  isWithinRange,
  parsePanelPeriod,
  periodBounds,
  previousPeriodBounds,
  trendPercent,
  type PanelPeriod,
} from "@/lib/panel/filters";
import { extractCrm, extractFinancial } from "@/lib/panel/finance";

export type MetricBlock = {
  value: number;
  trend: number;
  sparkline: number[];
  suffix?: string;
};

export type DashboardMetrics = {
  totalRequests: MetricBlock;
  newRequests: MetricBlock;
  avgResponseHours: MetricBlock;
  healthTourism: MetricBlock;
  pendingApproval: MetricBlock;
  confirmed: MetricBlock;
};

export type DailyRequestCount = {
  date: string;
  appointments: number;
  healthTourism: number;
  total: number;
};

export type CalendarDay = {
  date: string;
  appointments: number;
  healthTourism: number;
  total: number;
};

export type CarePhase =
  | "intake"
  | "pre-op"
  | "operation"
  | "post-op"
  | "follow-up"
  | "completed";

export type RecentRequest = {
  id: string;
  collectionId: number;
  type: "appointment" | "health-tourism";
  name: string;
  phone: string;
  email?: string | null;
  status: Appointment["status"];
  source?: "web" | "phone" | "walk-in" | "referral" | null;
  createdAt: string;
  preferredDate?: string | null;
  country?: string;
  serviceTitle?: string;
  doctorName?: string;
  assignedDoctorId?: number | null;
  scheduledTime?: string | null;
  carePhase?: CarePhase | null;
  operationReason?: string | null;
  allergies?: string | null;
  clinicalOutcome?: string | null;
  clinicalNotes?: string | null;
  quotedPrice?: number | null;
  doctorPayout?: number | null;
  otherCosts?: number | null;
  currency?: "eur" | "usd" | "try" | "all" | null;
  paymentStatus?: "unpaid" | "partial" | "paid" | null;
  clinicRevenue?: number | null;
  leadStage?: "inquiry" | "contacted" | "qualified" | "proposal" | "won" | "lost" | null;
  leadPriority?: "low" | "normal" | "high" | null;
  followUpDate?: string | null;
  crmNotes?: string | null;
  patientSatisfaction?: number | null;
  patientFeedback?: string | null;
};

export type TopServiceInsight = {
  id: number;
  title: string;
  count: number;
};

export type DashboardInsights = {
  topServices: TopServiceInsight[];
  approvalRate: number;
  pendingCount: number;
  phoneBookings: number;
  announcement: string;
  aiSuggestions: string[];
};

export type DashboardOptions = {
  period?: PanelPeriod | string | null;
  search?: string | null;
  type?: "all" | "appointment" | "health-tourism";
  status?: Appointment["status"] | null;
  limit?: number;
};

function serviceTitle(service: Appointment["service"]) {
  if (!service || typeof service === "number") return undefined;
  return service.title;
}

function mapRecent(
  doc: Appointment | HealthTourismRequest,
  type: RecentRequest["type"],
): RecentRequest {
  const country = type === "health-tourism" ? (doc as HealthTourismRequest).country : undefined;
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
    email: doc.email ?? null,
    status: doc.status,
    source: doc.source ?? undefined,
    createdAt: doc.createdAt,
    preferredDate: doc.preferredDate,
    country,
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
    ...extractFinancial(doc),
    ...extractCrm(doc),
    patientSatisfaction: (doc as Appointment).patientSatisfaction ?? null,
    patientFeedback: (doc as Appointment).patientFeedback ?? null,
  };
}

function matchesSearch(request: RecentRequest, search: string) {
  if (!search) return true;
  const haystack = [
    request.name,
    request.phone,
    request.country ?? "",
    request.serviceTitle ?? "",
    request.doctorName ?? "",
  ]
    .join(" ")
    .toLowerCase();
  return haystack.includes(search);
}

function countInRange(
  docs: { createdAt: string }[],
  start: Date,
  end: Date,
) {
  return docs.filter((doc) => isWithinRange(doc.createdAt, start, end)).length;
}

function countNewInRange(
  docs: { createdAt: string; status: string }[],
  start: Date,
  end: Date,
) {
  return docs.filter(
    (doc) => doc.status === "new" && isWithinRange(doc.createdAt, start, end),
  ).length;
}

function countConfirmedInRange(
  docs: { status: string; updatedAt: string }[],
  start: Date,
  end: Date,
) {
  return docs.filter(
    (doc) =>
      doc.status === "confirmed" && isWithinRange(doc.updatedAt, start, end),
  ).length;
}

function avgResponseHours(
  docs: { createdAt: string; updatedAt: string; status: string }[],
  start: Date,
  end: Date,
) {
  const confirmed = docs.filter(
    (doc) =>
      doc.status === "confirmed" &&
      isWithinRange(doc.updatedAt, start, end),
  );
  if (!confirmed.length) return 0;
  const totalMs = confirmed.reduce(
    (sum, doc) =>
      sum + (new Date(doc.updatedAt).getTime() - new Date(doc.createdAt).getTime()),
    0,
  );
  return Math.round((totalMs / confirmed.length / 3_600_000) * 10) / 10;
}

function dailyCounts(
  docs: { createdAt: string }[],
  days: string[],
) {
  const map = new Map(days.map((d) => [d, 0]));
  for (const doc of docs) {
    const key = doc.createdAt.slice(0, 10);
    if (map.has(key)) map.set(key, (map.get(key) ?? 0) + 1);
  }
  return days.map((d) => map.get(d) ?? 0);
}

function buildSparklineFrom(docs: { createdAt: string }[], days: string[]) {
  return dailyCounts(docs, days);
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

async function logPanelView(
  payload: Awaited<ReturnType<typeof getPanelPayloadReq>>["payload"],
  req: PayloadRequest,
  meta: { recordsViewed: number; period: PanelPeriod; search: string },
) {
  try {
    await payload.create({
      collection: "audit-logs",
      data: {
        collectionName: "panel-dashboard",
        operation: "view",
        user: req.user?.id ?? null,
        userEmail: (req.user as { email?: string } | null)?.email ?? "unknown",
        documentIds: `period=${meta.period};search=${meta.search || "-"};records=${meta.recordsViewed}`,
      },
      req,
      overrideAccess: true,
    });
  } catch {
    // Non-blocking
  }
}

function buildInsights(
  appointments: Appointment[],
  healthTourism: HealthTourismRequest[],
): DashboardInsights {
  const serviceCounts = new Map<number, { title: string; count: number }>();

  for (const doc of [...appointments, ...healthTourism]) {
    const service = doc.service;
    if (!service || typeof service === "number") continue;
    const existing = serviceCounts.get(service.id) ?? {
      title: service.title,
      count: 0,
    };
    existing.count += 1;
    serviceCounts.set(service.id, existing);
  }

  const topServices = Array.from(serviceCounts.entries())
    .map(([id, { title, count }]) => ({ id, title, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const all = [...appointments, ...healthTourism];
  const confirmed = all.filter((d) => d.status === "confirmed").length;
  const approvalRate = all.length ? Math.round((confirmed / all.length) * 100) : 0;
  const pendingCount = all.filter((d) => d.status === "new").length;
  const phoneBookings = all.filter((d) => d.source === "phone").length;

  return {
    topServices,
    approvalRate,
    pendingCount,
    phoneBookings,
    announcement:
      pendingCount > 0
        ? `${pendingCount} talep onay bekliyor, resepsiyon önceliklendirsin.`
        : "Tüm talepler güncel. Sağlık turizmi koordinasyonu aktif.",
    aiSuggestions: [
      "AI ile hasta yanıt taslağı oluştur (panel/ai)",
      "Sağlık turizmi ülke dağılımını analiz et",
      "Yoğun günler için doktor kapasitesi öner",
      "Çok dilli bilgilendirme metni üret",
    ],
  };
}

export async function getDashboardData(options: DashboardOptions = {}) {
  const period = parsePanelPeriod(options.period);
  const search = options.search?.trim().toLowerCase() ?? "";
  const typeFilter = options.type ?? "all";

  const { payload, req, user } = await getPanelPayloadReq();
  const scopeWhere = doctorAssignedWhere(user);
  const { start, end } = periodBounds(period);
  const prev = previousPeriodBounds(period);

  const [appointments, healthTourism, formOptions] = await Promise.all([
    findAll<Appointment>(payload, req, "appointments", scopeWhere),
    findAll<HealthTourismRequest>(payload, req, "health-tourism-requests", scopeWhere),
    getPanelFormOptions(),
  ]);

  const allDocs = [...appointments, ...healthTourism];
  const sparkDays = buildSparklineDays();
  const chartDays = buildChartDays(period);

  const periodAppointments = countInRange(appointments, start, end);
  const periodHealth = countInRange(healthTourism, start, end);
  const prevAppointments = countInRange(appointments, prev.start, prev.end);
  const prevHealth = countInRange(healthTourism, prev.start, prev.end);

  const newInPeriod =
    countNewInRange(appointments, start, end) +
    countNewInRange(healthTourism, start, end);
  const prevNewInPeriod =
    countNewInRange(appointments, prev.start, prev.end) +
    countNewInRange(healthTourism, prev.start, prev.end);

  const avgHours = avgResponseHours(allDocs, start, end);
  const prevAvgHours = avgResponseHours(allDocs, prev.start, prev.end);

  const pendingNow =
    appointments.filter((d) => d.status === "new").length +
    healthTourism.filter((d) => d.status === "new").length;

  const confirmedPeriod =
    countConfirmedInRange(appointments, start, end) +
    countConfirmedInRange(healthTourism, start, end);
  const prevConfirmed =
    countConfirmedInRange(appointments, prev.start, prev.end) +
    countConfirmedInRange(healthTourism, prev.start, prev.end);

  const metrics: DashboardMetrics = {
    totalRequests: {
      value: periodAppointments + periodHealth,
      trend: trendPercent(
        periodAppointments + periodHealth,
        prevAppointments + prevHealth,
      ),
      sparkline: buildSparklineFrom(allDocs, sparkDays),
    },
    newRequests: {
      value: newInPeriod,
      trend: trendPercent(newInPeriod, prevNewInPeriod),
      sparkline: buildSparklineFrom(
        allDocs.filter((d) => d.status === "new"),
        sparkDays,
      ),
    },
    avgResponseHours: {
      value: avgHours,
      trend: trendPercent(Math.round(prevAvgHours * 10), Math.round(avgHours * 10)) * -1,
      sparkline: sparkDays.map(() => avgHours),
      suffix: "sa",
    },
    healthTourism: {
      value: periodHealth,
      trend: trendPercent(periodHealth, prevHealth),
      sparkline: buildSparklineFrom(healthTourism, sparkDays),
    },
    pendingApproval: {
      value: pendingNow,
      trend: 0,
      sparkline: buildSparklineFrom(
        allDocs.filter((d) => d.status === "new"),
        sparkDays,
      ),
    },
    confirmed: {
      value: confirmedPeriod,
      trend: trendPercent(confirmedPeriod, prevConfirmed),
      sparkline: buildSparklineFrom(
        allDocs.filter((d) => d.status === "confirmed"),
        sparkDays,
      ),
    },
  };

  const chartMap = new Map<string, DailyRequestCount>(
    chartDays.map((date) => [
      date,
      { date, appointments: 0, healthTourism: 0, total: 0 },
    ]),
  );

  for (const doc of appointments) {
    const key = doc.createdAt.slice(0, 10);
    const entry = chartMap.get(key);
    if (entry) {
      entry.appointments += 1;
      entry.total += 1;
    }
  }

  for (const doc of healthTourism) {
    const key = doc.createdAt.slice(0, 10);
    const entry = chartMap.get(key);
    if (entry) {
      entry.healthTourism += 1;
      entry.total += 1;
    }
  }

  const chartData = Array.from(chartMap.values());

  const now = new Date();
  const month = now.getMonth();
  const year = now.getFullYear();
  const calendarMap = new Map<string, CalendarDay>();

  const addCalendar = (dateKey: string, kind: "appointments" | "healthTourism") => {
    const date = new Date(`${dateKey}T12:00:00`);
    if (date.getMonth() !== month || date.getFullYear() !== year) return;
    const existing = calendarMap.get(dateKey) ?? {
      date: dateKey,
      appointments: 0,
      healthTourism: 0,
      total: 0,
    };
    existing[kind] += 1;
    existing.total += 1;
    calendarMap.set(dateKey, existing);
  };

  for (const doc of appointments) {
    if (!doc.preferredDate) continue;
    addCalendar(doc.preferredDate.slice(0, 10), "appointments");
  }
  for (const doc of healthTourism) {
    if (!doc.preferredDate) continue;
    addCalendar(doc.preferredDate.slice(0, 10), "healthTourism");
  }

  const calendarDays = Array.from(calendarMap.values()).sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  const requestsByPreferredDate: Record<string, RecentRequest[]> = {};

  const allMapped = [
    ...appointments.map((doc) => mapRecent(doc, "appointment")),
    ...healthTourism.map((doc) => mapRecent(doc, "health-tourism")),
  ];

  for (const request of allMapped) {
    if (!request.preferredDate) continue;
    const key = request.preferredDate.slice(0, 10);
    if (!requestsByPreferredDate[key]) requestsByPreferredDate[key] = [];
    requestsByPreferredDate[key].push(request);
  }

  for (const key of Object.keys(requestsByPreferredDate)) {
    requestsByPreferredDate[key].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt),
    );
  }

  let recentRequests = allMapped.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  if (typeFilter === "appointment") {
    recentRequests = recentRequests.filter((r) => r.type === "appointment");
  } else if (typeFilter === "health-tourism") {
    recentRequests = recentRequests.filter((r) => r.type === "health-tourism");
  }

  if (search) {
    recentRequests = recentRequests.filter((r) => matchesSearch(r, search));
  }

  if (options.status) {
    recentRequests = recentRequests.filter((r) => r.status === options.status);
  }

  if (period !== "month") {
    recentRequests = recentRequests.filter((r) =>
      isWithinRange(r.createdAt, start, end),
    );
  }

  const limit = options.limit ?? 24;
  const insights = buildInsights(appointments, healthTourism);

  await logPanelView(payload, req, {
    recordsViewed: recentRequests.length,
    period,
    search,
  });

  return {
    metrics,
    chartData,
    calendarDays,
    recentRequests: recentRequests.slice(0, limit),
    requestsByPreferredDate,
    calendarMonth: { month, year },
    period,
    search,
    insights,
    formOptions,
  };
}

export type DashboardData = Awaited<ReturnType<typeof getDashboardData>>;

export async function getPanelListData(options: DashboardOptions = {}) {
  const data = await getDashboardData({
    ...options,
    type: options.type ?? "all",
    limit: options.limit ?? 200,
  });
  return {
    requests: data.recentRequests,
    period: data.period,
    search: data.search,
    formOptions: data.formOptions,
  };
}
