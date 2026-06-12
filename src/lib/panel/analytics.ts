import { getPanelPayloadReq } from "@/lib/panel/auth";
import { fetchGa4Report } from "@/lib/analytics/ga4-client";
import {
  buildPreviewSparkline,
  buildPreviewTrafficSeries,
  estimatePreviewTotals,
  sumTraffic,
} from "@/lib/analytics/preview-data";
import {
  resolveAnalyticsConfig,
  type AnalyticsDashboardData,
  type AnalyticsIntegration,
  type AnalyticsKpi,
  type ChannelRow,
  type DeviceRow,
  type LocaleRow,
  type TopPageRow,
} from "@/lib/analytics/types";
import type { Appointment, HealthTourismRequest } from "@/payload-types";
import {
  buildChartDays,
  buildSparklineDays,
  isWithinRange,
  periodBounds,
  previousPeriodBounds,
  trendPercent,
  type PanelPeriod,
} from "@/lib/panel/filters";

const CHANNEL_COLORS = ["#2563eb", "#6366f1", "#0ea5e9", "#f97316", "#10b981", "#64748b"];

function integrationStatus(
  configured: boolean,
  liveReady: boolean,
): AnalyticsIntegration["status"] {
  if (liveReady) return "connected";
  if (configured) return "configured";
  return "disconnected";
}

function maskId(value?: string) {
  if (!value) return undefined;
  if (value.length <= 6) return value;
  return `${value.slice(0, 4)}…${value.slice(-3)}`;
}

function buildIntegrations(config: ReturnType<typeof resolveAnalyticsConfig>): AnalyticsIntegration[] {
  return [
    {
      id: "ga4",
      label: "Google Analytics 4",
      description: "Ziyaretçi, oturum ve dönüşüm metrikleri",
      status: integrationStatus(
        Boolean(config.ga4MeasurementId),
        config.hasGa4ServiceAccount,
      ),
      configuredValue: maskId(config.ga4MeasurementId),
      dashboardUrl: config.ga4MeasurementId
        ? "https://analytics.google.com/"
        : undefined,
      docsUrl: "https://developers.google.com/analytics/devguides/reporting/data/v1",
      setupSteps: [
        "GA4 property oluşturun ve Measurement ID (G-…) alın.",
        "Siteye gtag veya GTM snippet ekleyin.",
        "Panel API için GA4 Property ID + service account .env değişkenlerini doldurun.",
      ],
    },
    {
      id: "gtm",
      label: "Google Tag Manager",
      description: "Tüm pazarlama etiketlerini merkezi yönetim",
      status: integrationStatus(Boolean(config.gtmContainerId), Boolean(config.gtmContainerId)),
      configuredValue: maskId(config.gtmContainerId),
      dashboardUrl: config.gtmContainerId
        ? "https://tagmanager.google.com/"
        : undefined,
      docsUrl: "https://support.google.com/tagmanager",
      setupSteps: [
        "GTM container oluşturun (GTM-…).",
        "NEXT_PUBLIC_GTM_ID veya panelden container ID kaydedin.",
        "GA4, Ads ve Meta Pixel tag'lerini GTM üzerinden yayınlayın.",
      ],
    },
    {
      id: "google_ads",
      label: "Google Ads",
      description: "Kampanya performansı ve dönüşüm aktarımı",
      status: integrationStatus(Boolean(config.googleAdsCustomerId), false),
      configuredValue: maskId(config.googleAdsCustomerId),
      dashboardUrl: config.googleAdsCustomerId
        ? "https://ads.google.com/"
        : undefined,
      docsUrl: "https://support.google.com/google-ads",
      setupSteps: [
        "Google Ads müşteri ID'sini panelden kaydedin.",
        "GA4 ↔ Ads bağlantısını Google Ads arayüzünden kurun.",
        "Dönüşüm event'lerini (form, randevu) GA4 üzerinden içe aktarın.",
      ],
    },
    {
      id: "meta_pixel",
      label: "Meta Pixel & Ads",
      description: "Facebook / Instagram reklam ve remarketing",
      status: integrationStatus(
        Boolean(config.metaPixelId),
        config.hasMetaAccessToken,
      ),
      configuredValue: maskId(config.metaPixelId),
      dashboardUrl: config.metaPixelId
        ? "https://business.facebook.com/events_manager"
        : undefined,
      docsUrl: "https://developers.facebook.com/docs/meta-pixel",
      setupSteps: [
        "Meta Events Manager'dan Pixel ID alın.",
        "Pixel'i siteye veya GTM üzerinden ekleyin.",
        "META_ACCESS_TOKEN .env ile Conversions API için hazırlık yapın.",
      ],
    },
    {
      id: "search_console",
      label: "Google Search Console",
      description: "Organik arama görünürlüğü ve tıklamalar",
      status: integrationStatus(Boolean(config.searchConsoleProperty), false),
      configuredValue: config.searchConsoleProperty,
      dashboardUrl: "https://search.google.com/search-console",
      docsUrl: "https://support.google.com/webmasters",
      setupSteps: [
        "Site mülkünü Search Console'da doğrulayın.",
        "Property URL'ini panelden kaydedin.",
        "Sitemap: /sitemap.xml, robots.txt zaten yapılandırıldı.",
      ],
    },
  ];
}

async function loadFormCounts(period: PanelPeriod) {
  const { payload, req } = await getPanelPayloadReq();
  const { start, end } = periodBounds(period);
  const prev = previousPeriodBounds(period);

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

  const inRange = (iso: string, rangeStart: Date, rangeEnd: Date) =>
    isWithinRange(iso, rangeStart, rangeEnd);

  const currentAppointments = appointments.filter((doc) =>
    inRange(doc.createdAt, start, end),
  );
  const currentHealth = healthTourism.filter((doc) =>
    inRange(doc.createdAt, start, end),
  );
  const prevAppointments = appointments.filter((doc) =>
    inRange(doc.createdAt, prev.start, prev.end),
  );
  const prevHealth = healthTourism.filter((doc) =>
    inRange(doc.createdAt, prev.start, prev.end),
  );

  const webAppointments = currentAppointments.filter((doc) => doc.source === "web").length;
  const webHealth = currentHealth.filter((doc) => doc.source === "web").length;
  const prevWeb =
    prevAppointments.filter((doc) => doc.source === "web").length +
    prevHealth.filter((doc) => doc.source === "web").length;

  const sparkDays = buildSparklineDays();
  const sparkline = sparkDays.map((day) => {
    const dayStart = new Date(`${day}T00:00:00`);
    const dayEnd = new Date(`${day}T23:59:59.999`);
    const count =
      appointments.filter((doc) => isWithinRange(doc.createdAt, dayStart, dayEnd)).length +
      healthTourism.filter((doc) => isWithinRange(doc.createdAt, dayStart, dayEnd)).length;
    return count;
  });

  const currentTotal = currentAppointments.length + currentHealth.length;
  const prevTotal = prevAppointments.length + prevHealth.length;

  return {
    formSubmissions: currentTotal,
    webSubmissions: webAppointments + webHealth,
    appointments: currentAppointments.length,
    healthTourism: currentHealth.length,
    trend: trendPercent(currentTotal, prevTotal),
    sparkline,
    prevWeb,
  };
}

function defaultChannels(totalSessions: number): ChannelRow[] {
  const rows = [
    { name: "Organic Search", share: 0.34 },
    { name: "Direct", share: 0.26 },
    { name: "Social", share: 0.14 },
    { name: "Paid Search", share: 0.12 },
    { name: "Referral", share: 0.09 },
    { name: "Other", share: 0.05 },
  ];
  return rows.map((row, index) => ({
    name: row.name,
    sessions: Math.round(totalSessions * row.share),
    percentage: Math.round(row.share * 100),
    color: CHANNEL_COLORS[index % CHANNEL_COLORS.length],
  }));
}

function defaultTopPages(totalViews: number): TopPageRow[] {
  const pages = [
    { path: "/", title: "Ana sayfa" },
    { path: "/health-tourism", title: "Sağlık turizmi" },
    { path: "/services", title: "Hizmetler" },
    { path: "/contact", title: "İletişim / Randevu" },
    { path: "/doctors", title: "Doktorlar" },
    { path: "/services/cataract-surgery", title: "Katarakt cerrahisi" },
  ];
  const weights = [0.28, 0.18, 0.16, 0.14, 0.12, 0.12];
  return pages.map((page, index) => ({
    ...page,
    views: Math.round(totalViews * weights[index]),
  }));
}

function defaultDevices(): DeviceRow[] {
  return [
    { device: "mobile", label: "Mobil", percentage: 58 },
    { device: "desktop", label: "Masaüstü", percentage: 36 },
    { device: "tablet", label: "Tablet", percentage: 6 },
  ];
}

function defaultLocales(): LocaleRow[] {
  return [
    { locale: "tr", label: "Türkçe", percentage: 42 },
    { locale: "en", label: "English", percentage: 35 },
    { locale: "sq", label: "Shqip", percentage: 23 },
  ];
}

function formatDuration(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function buildKpis(
  totals: {
    sessions: number;
    users: number;
    pageViews: number;
    avgSessionSeconds: number;
    bounceRate: number;
  },
  conversions: Awaited<ReturnType<typeof loadFormCounts>>,
  dataSource: "live" | "preview",
): AnalyticsKpi[] {
  const source = dataSource === "live" ? "live" : "preview";
  const sessionSpark = buildPreviewSparkline("sessions", 7, Math.round(totals.sessions / 7));

  const conversionRate =
    totals.sessions > 0
      ? Math.round((conversions.formSubmissions / totals.sessions) * 1000) / 10
      : 0;

  return [
    {
      key: "users",
      label: "Kullanıcılar",
      value: totals.users,
      trend: conversions.trend,
      sparkline: sessionSpark,
      source,
    },
    {
      key: "sessions",
      label: "Oturumlar",
      value: totals.sessions,
      trend: conversions.trend,
      sparkline: sessionSpark,
      source,
    },
    {
      key: "pageViews",
      label: "Sayfa görüntüleme",
      value: totals.pageViews,
      trend: conversions.trend,
      sparkline: buildPreviewSparkline("pv", 7, Math.round(totals.pageViews / 7)),
      source,
    },
    {
      key: "avgDuration",
      label: "Ort. oturum süresi",
      value: totals.avgSessionSeconds,
      trend: 0,
      suffix: formatDuration(totals.avgSessionSeconds),
      sparkline: sessionSpark,
      source,
      format: "duration",
    },
    {
      key: "bounceRate",
      label: "Hemen çıkma oranı",
      value: totals.bounceRate,
      trend: 0,
      suffix: "%",
      sparkline: sessionSpark,
      source,
      format: "percent",
    },
    {
      key: "conversions",
      label: "Form gönderimi",
      value: conversions.formSubmissions,
      trend: conversions.trend,
      sparkline: conversions.sparkline,
      source: "operational",
    },
    {
      key: "conversionRate",
      label: "Dönüşüm oranı",
      value: conversionRate,
      trend: conversions.trend,
      suffix: "%",
      sparkline: conversions.sparkline,
      source: conversions.formSubmissions > 0 ? "operational" : source,
      format: "percent",
    },
  ];
}

function buildRecommendations(
  integrations: AnalyticsIntegration[],
  conversions: Awaited<ReturnType<typeof loadFormCounts>>,
  dataSource: "live" | "preview",
): string[] {
  const tips: string[] = [];

  if (dataSource === "preview") {
    tips.push(
      "GA4 Data API henüz bağlı değil, trafik grafikleri önizleme modunda. .env service account bilgilerini ekleyin.",
    );
  }

  const disconnected = integrations.filter((item) => item.status === "disconnected");
  if (disconnected.length > 0) {
    tips.push(
      `${disconnected.length} entegrasyon bekliyor: ${disconnected.map((d) => d.label).join(", ")}.`,
    );
  }

  if (conversions.formSubmissions === 0) {
    tips.push("Bu dönemde form gönderimi yok, /contact sayfası CTA'larını ve reklam hedeflerini gözden geçirin.");
  } else if (conversions.trend > 15) {
    tips.push("Form gönderimlerinde güçlü artış var, dönüşüm event'lerini GA4 ve Meta'ya işaretleyin.");
  }

  tips.push("Sağlık turizmi landing (/health-tourism) için ayrı Meta ve Google Ads kampanyası önerilir.");

  return tips.slice(0, 4);
}

export async function getAnalyticsDashboardData(
  period: PanelPeriod,
): Promise<AnalyticsDashboardData> {
  const { payload, req } = await getPanelPayloadReq();
  const settings = await payload.findGlobal({ slug: "settings", req });
  const config = resolveAnalyticsConfig(settings);
  const conversions = await loadFormCounts(period);
  const chartDays = buildChartDays(period);

  const liveReport = await fetchGa4Report(period);
  const dataSource = liveReport ? "live" : "preview";

  let trafficSeries = liveReport?.trafficSeries ?? buildPreviewTrafficSeries(
    period,
    chartDays,
    Math.max(conversions.formSubmissions, 1),
  );

  let totals = liveReport
    ? liveReport.totals
    : estimatePreviewTotals(period, Math.max(conversions.formSubmissions, 1));

  if (liveReport) {
    const summed = sumTraffic(trafficSeries);
    totals = {
      ...totals,
      sessions: summed.sessions,
      users: summed.users,
      pageViews: summed.pageViews,
    };
  }

  const channels = liveReport?.channels ?? defaultChannels(totals.sessions);
  const topPages = liveReport?.topPages ?? defaultTopPages(totals.pageViews);
  const integrations = buildIntegrations(config);

  const conversionRate =
    totals.sessions > 0
      ? Math.round((conversions.formSubmissions / totals.sessions) * 1000) / 10
      : 0;

  return {
    period,
    dataSource,
    lastUpdated: new Date().toISOString(),
    config,
    integrations,
    kpis: buildKpis(totals, conversions, dataSource),
    trafficSeries,
    channels,
    topPages,
    devices: defaultDevices(),
    locales: defaultLocales(),
    conversions: {
      formSubmissions: conversions.formSubmissions,
      appointments: conversions.appointments,
      healthTourism: conversions.healthTourism,
      trend: conversions.trend,
      sparkline: conversions.sparkline,
      conversionRate,
    },
    recommendations: buildRecommendations(integrations, conversions, dataSource),
  };
}
