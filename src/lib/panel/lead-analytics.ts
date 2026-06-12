import { getPanelPayloadReq } from "@/lib/panel/auth";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import { leadStageOrder, type LeadStage } from "@/lib/panel/finance";
import {
  periodBounds,
  previousPeriodBounds,
  trendPercent,
  type PanelPeriod,
} from "@/lib/panel/filters";

export type LeadSourceBreakdown = {
  source: string;
  count: number;
  label: string;
};

export type LeadGrowthStats = {
  period: PanelPeriod;
  totalActive: number;
  newThisPeriod: number;
  newTrend: number;
  wonThisPeriod: number;
  conversionRate: number;
  pipelineValue: number;
  potentialValue: number;
  avgDaysToContact: number;
  bySource: LeadSourceBreakdown[];
  byStage: { stage: LeadStage; count: number; value: number }[];
  recommendations: string[];
};

const sourceLabels: Record<string, string> = {
  web: "Web formu (otomatik)",
  phone: "Telefon (manuel)",
  "walk-in": "Yüz yüze",
  referral: "Referans",
};

async function findAll() {
  const { payload, req } = await getPanelPayloadReq();
  const appointments: Appointment[] = [];
  const healthTourism: HealthTourismRequest[] = [];

  for (const collection of ["appointments", "health-tourism-requests"] as const) {
    let page = 1;
    let hasNext = true;
    while (hasNext) {
      const result = await payload.find({
        collection,
        req,
        limit: 100,
        page,
        depth: 0,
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

type UnifiedLead = {
  createdAt: string;
  updatedAt: string;
  status: string;
  source?: string | null;
  leadStage?: LeadStage | null;
  quotedPrice?: number | null;
};

function unify(docs: (Appointment | HealthTourismRequest)[]): UnifiedLead[] {
  return docs.map((d) => ({
    createdAt: d.createdAt,
    updatedAt: d.updatedAt,
    status: d.status,
    source: d.source,
    leadStage: d.leadStage as LeadStage | null,
    quotedPrice: d.quotedPrice ?? null,
  }));
}

export async function getLeadGrowthStats(
  period: PanelPeriod = "month",
): Promise<LeadGrowthStats> {
  const { appointments, healthTourism } = await findAll();
  const all = unify([...appointments, ...healthTourism]).filter((l) => l.status !== "cancelled");

  const { start, end } = periodBounds(period);
  const prev = previousPeriodBounds(period);

  const inRange = (d: UnifiedLead, s: Date, e: Date) => {
    const t = new Date(d.createdAt).getTime();
    return t >= s.getTime() && t <= e.getTime();
  };

  const newThis = all.filter((l) => inRange(l, start, end)).length;
  const newPrev = all.filter((l) => inRange(l, prev.start, prev.end)).length;

  const wonThis = all.filter(
    (l) => l.leadStage === "won" && inRange(l, start, end),
  ).length;

  const qualifiedPlus = all.filter((l) =>
    ["qualified", "proposal", "won"].includes(l.leadStage ?? "inquiry"),
  );

  const conversionRate =
    all.length > 0
      ? Math.round((all.filter((l) => l.leadStage === "won").length / all.length) * 1000) / 10
      : 0;

  const pipelineValue = all
    .filter((l) => l.leadStage !== "won" && l.leadStage !== "lost")
    .reduce((s, l) => s + (l.quotedPrice ?? 0), 0);

  const potentialValue = qualifiedPlus.reduce((s, l) => s + (l.quotedPrice ?? 0), 0);

  const sourceMap = new Map<string, number>();
  for (const l of all.filter((x) => inRange(x, start, end))) {
    const key = l.source ?? "web";
    sourceMap.set(key, (sourceMap.get(key) ?? 0) + 1);
  }

  const bySource: LeadSourceBreakdown[] = [...sourceMap.entries()]
    .map(([source, count]) => ({
      source,
      count,
      label: sourceLabels[source] ?? source,
    }))
    .sort((a, b) => b.count - a.count);

  const byStage = leadStageOrder.map((stage) => {
    const items = all.filter((l) => (l.leadStage ?? "inquiry") === stage);
    return {
      stage,
      count: items.length,
      value: items.reduce((s, l) => s + (l.quotedPrice ?? 0), 0),
    };
  });

  const contacted = all.filter((l) => l.leadStage !== "inquiry");
  const avgDaysToContact =
    contacted.length > 0
      ? Math.round(
          contacted.reduce((s, l) => {
            const days =
              (new Date(l.updatedAt).getTime() - new Date(l.createdAt).getTime()) /
              (1000 * 60 * 60 * 24);
            return s + Math.max(days, 0);
          }, 0) / contacted.length,
        )
      : 0;

  const recommendations: string[] = [];
  const inquiryCount = all.filter((l) => l.leadStage === "inquiry").length;
  if (inquiryCount > 5) {
    recommendations.push(
      `${inquiryCount} lead hâlâ "Yeni talep" aşamasında, "Müşteriyi ara" ile hızlıca iletişime geçin.`,
    );
  }
  if (conversionRate < 15 && all.length > 10) {
    recommendations.push(
      `Dönüşüm oranı %${conversionRate}, teklif aşamasındaki lead'lere 24 saat içinde takip önerilir.`,
    );
  }
  const webOnly = bySource.find((s) => s.source === "web");
  if (webOnly && newThis > 0 && webOnly.count > newThis * 0.8 && newThis > 3) {
    recommendations.push(
      "Lead'lerin çoğu web formundan geliyor, SEO/AEO iyileştirmesi organik büyümeyi artırır.",
    );
  }
  if (potentialValue > 0) {
    recommendations.push(
      `Potansiyel pipeline ${Math.round(potentialValue)} €, nitelikli lead'lere öncelik verin.`,
    );
  }

  return {
    period,
    totalActive: all.filter((l) => l.leadStage !== "won" && l.leadStage !== "lost").length,
    newThisPeriod: newThis,
    newTrend: trendPercent(newThis, newPrev),
    wonThisPeriod: wonThis,
    conversionRate,
    pipelineValue: Math.round(pipelineValue * 100) / 100,
    potentialValue: Math.round(potentialValue * 100) / 100,
    avgDaysToContact,
    bySource,
    byStage,
    recommendations: recommendations.slice(0, 4),
  };
}
