import { getFinanceSummaryFromDb } from "@/lib/panel/finance-server";
import type { FinanceSummary } from "@/lib/panel/finance";
import { getLeadsPipeline, type LeadsPipeline } from "@/lib/panel/leads";

export type AiReportContext = {
  finance: FinanceSummary;
  leads: LeadsPipeline;
  insights: string[];
};

export async function getFinanceSummary(): Promise<FinanceSummary> {
  return getFinanceSummaryFromDb();
}

function buildRuleBasedInsights(finance: FinanceSummary, leads: LeadsPipeline): string[] {
  const lines: string[] = [];

  if (finance.dealCount === 0) {
    lines.push("Henüz fiyat girilmiş aktif vaka yok. Lead kayıtlarına teklif tutarı ekleyin.");
  } else {
    lines.push(
      `${finance.dealCount} aktif vakada toplam ${finance.totalClinicRevenue.toLocaleString("tr-TR")} € net klinik geliri (marj %${finance.marginPercent}).`,
    );
    if (finance.unpaidCount > 0) {
      lines.push(`${finance.unpaidCount} vakada ödeme bekleniyor, tahsilat takibini önceliklendirin.`);
    }
  }

  if (leads.overdueFollowUps.length > 0) {
    lines.push(
      `${leads.overdueFollowUps.length} lead'in takip tarihi geçmiş. CRM'den hemen arama planlayın.`,
    );
  }

  if (leads.highPriority.length > 0) {
    lines.push(`${leads.highPriority.length} yüksek öncelikli lead bekliyor.`);
  }

  const proposalCount = leads.stages.proposal?.length ?? 0;
  if (proposalCount >= 3) {
    lines.push(
      `${proposalCount} teklif aşamasında lead var, kapanış oranını artırmak için 48 saat içinde geri dönüş önerilir.`,
    );
  }

  const won = leads.stages.won?.length ?? 0;
  const inquiry = leads.stages.inquiry?.length ?? 0;
  if (inquiry > won * 2 && inquiry > 5) {
    lines.push("Yeni talep hacmi yüksek; nitelikli lead oranını artırmak için ilk arama script'ini standartlaştırın.");
  }

  lines.push("Sağlık turizmi: transfer + otel giderlerini 'Diğer giderler' alanına işleyerek net marjı doğru takip edin.");

  return lines.slice(0, 5);
}

export async function getAiReportContext(): Promise<AiReportContext> {
  const [finance, leads] = await Promise.all([getFinanceSummary(), getLeadsPipeline()]);
  return {
    finance,
    leads,
    insights: buildRuleBasedInsights(finance, leads),
  };
}
