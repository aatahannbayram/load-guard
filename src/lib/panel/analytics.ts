import { getPanelPayloadReq } from "@/lib/panel/auth";
import { getAllDeals, getAllCompanies } from "@/lib/panel/crm-data";
import { periodBounds, previousPeriodBounds, isWithinRange, trendPercent, type PanelPeriod } from "@/lib/panel/filters";
import {
  resolveAnalyticsConfig,
  type AnalyticsDashboardData,
  type AnalyticsIntegration,
} from "@/lib/analytics/types";

function buildIntegrations(config: ReturnType<typeof resolveAnalyticsConfig>): AnalyticsIntegration[] {
  return [
    {
      id: "ga4",
      label: "Google Analytics 4",
      description: "Site trafiği, oturumlar ve dönüşüm hunisi.",
      status: config.ga4MeasurementId
        ? config.hasGa4ServiceAccount
          ? "connected"
          : "configured"
        : "disconnected",
      configuredValue: config.ga4MeasurementId,
      dashboardUrl: "https://analytics.google.com/",
      docsUrl: "https://support.google.com/analytics/answer/9304153",
      setupSteps: [
        "GA4 mülkü oluşturun ve Measurement ID'yi (G-XXXXXXX) alın",
        "Site ayarları > Web analitik alanına Measurement ID'yi girin",
        "Canlı veri için bir servis hesabı ve GA4_PROPERTY_ID ortam değişkeni gerekir",
      ],
    },
    {
      id: "gtm",
      label: "Google Tag Manager",
      description: "Etiket ve piksel yönetimi.",
      status: config.gtmContainerId ? "configured" : "disconnected",
      configuredValue: config.gtmContainerId,
      dashboardUrl: "https://tagmanager.google.com/",
      docsUrl: "https://support.google.com/tagmanager/answer/6103696",
      setupSteps: ["GTM container oluşturun (GTM-XXXXXXX)", "Site ayarları > Web analitik alanına girin"],
    },
    {
      id: "google_ads",
      label: "Google Ads",
      description: "Reklam dönüşüm takibi.",
      status: config.googleAdsCustomerId ? "configured" : "disconnected",
      configuredValue: config.googleAdsCustomerId,
      dashboardUrl: "https://ads.google.com/",
      docsUrl: "https://support.google.com/google-ads/answer/1704341",
      setupSteps: ["Google Ads müşteri numarasını (123-456-7890) girin"],
    },
    {
      id: "meta_pixel",
      label: "Meta Pixel",
      description: "Facebook / Instagram reklam takibi.",
      status: config.metaPixelId ? (config.hasMetaAccessToken ? "connected" : "configured") : "disconnected",
      configuredValue: config.metaPixelId,
      dashboardUrl: "https://business.facebook.com/events_manager",
      docsUrl: "https://www.facebook.com/business/help/952192354843755",
      setupSteps: ["Meta Pixel ID'sini girin", "Canlı olay takibi için META_ACCESS_TOKEN ortam değişkeni gerekir"],
    },
    {
      id: "search_console",
      label: "Search Console",
      description: "Arama performansı ve indeksleme.",
      status: config.searchConsoleProperty ? "configured" : "disconnected",
      configuredValue: config.searchConsoleProperty,
      dashboardUrl: "https://search.google.com/search-console",
      docsUrl: "https://support.google.com/webmasters/answer/9128668",
      setupSteps: ["Search Console mülkünüzün URL'sini girin"],
    },
  ];
}

export async function getAnalyticsDashboardData(period: PanelPeriod): Promise<AnalyticsDashboardData> {
  const { payload, req } = await getPanelPayloadReq();
  const settings = await payload.findGlobal({ slug: "settings", req }).catch(() => null);
  const config = resolveAnalyticsConfig(settings);

  const { start, end } = periodBounds(period);
  const { start: prevStart, end: prevEnd } = previousPeriodBounds(period);

  const [deals, companies] = await Promise.all([getAllDeals(), getAllCompanies()]);

  const dealsInPeriod = deals.filter((d) => isWithinRange(d.createdAt, start, end));
  const dealsInPrevPeriod = deals.filter((d) => isWithinRange(d.createdAt, prevStart, prevEnd));
  const webDeals = deals.filter((d) => d.source === "web");

  const hasLiveTraffic = config.hasGa4ServiceAccount;

  return {
    period,
    dataSource: hasLiveTraffic ? "live" : "preview",
    lastUpdated: new Date().toISOString(),
    config,
    integrations: buildIntegrations(config),
    kpis: [],
    trafficSeries: [],
    channels: [],
    topPages: [],
    devices: [],
    locales: [],
    conversions: {
      formSubmissions: webDeals.length,
      appointments: dealsInPeriod.length,
      healthTourism: companies.length,
      trend: trendPercent(dealsInPeriod.length, dealsInPrevPeriod.length),
      sparkline: [],
      conversionRate: 0,
    },
    recommendations: hasLiveTraffic
      ? []
      : [
          "GA4 servis hesabı bağlanınca site trafiği burada canlı görünecek.",
          "Şimdilik gerçek teklif talebi ve firma sayıları CRM verisinden gösteriliyor.",
        ],
  };
}
