import type { Setting } from "@/payload-types";

export type AnalyticsIntegrationId =
  | "ga4"
  | "gtm"
  | "google_ads"
  | "meta_pixel"
  | "search_console";

export type IntegrationStatus = "connected" | "configured" | "disconnected";

export type AnalyticsConfig = {
  ga4MeasurementId?: string;
  gtmContainerId?: string;
  googleAdsCustomerId?: string;
  metaPixelId?: string;
  searchConsoleProperty?: string;
  ga4PropertyId?: string;
  hasGa4ServiceAccount: boolean;
  hasMetaAccessToken: boolean;
  siteUrl: string;
};

export type AnalyticsIntegration = {
  id: AnalyticsIntegrationId;
  label: string;
  description: string;
  status: IntegrationStatus;
  configuredValue?: string;
  dashboardUrl?: string;
  docsUrl: string;
  setupSteps: string[];
};

export type AnalyticsKpi = {
  key: string;
  label: string;
  value: number;
  trend: number;
  suffix?: string;
  sparkline: number[];
  source: "live" | "operational" | "preview";
  format?: "number" | "duration" | "percent";
};

export type TrafficPoint = {
  date: string;
  sessions: number;
  users: number;
  pageViews: number;
};

export type ChannelRow = {
  name: string;
  sessions: number;
  percentage: number;
  color: string;
};

export type TopPageRow = {
  path: string;
  title: string;
  views: number;
};

export type DeviceRow = {
  device: string;
  label: string;
  percentage: number;
};

export type LocaleRow = {
  locale: string;
  label: string;
  percentage: number;
};

export type ConversionMetrics = {
  formSubmissions: number;
  appointments: number;
  healthTourism: number;
  trend: number;
  sparkline: number[];
  conversionRate: number;
};

export type AnalyticsDashboardData = {
  period: "today" | "week" | "month";
  dataSource: "live" | "preview";
  lastUpdated: string;
  config: AnalyticsConfig;
  integrations: AnalyticsIntegration[];
  kpis: AnalyticsKpi[];
  trafficSeries: TrafficPoint[];
  channels: ChannelRow[];
  topPages: TopPageRow[];
  devices: DeviceRow[];
  locales: LocaleRow[];
  conversions: ConversionMetrics;
  recommendations: string[];
};

export type AnalyticsIntegrationsInput = {
  ga4MeasurementId?: string;
  gtmContainerId?: string;
  googleAdsCustomerId?: string;
  metaPixelId?: string;
  searchConsoleProperty?: string;
};

export function readAnalyticsSettings(settings: Setting | null): AnalyticsIntegrationsInput {
  const analytics = settings?.analytics;
  return {
    ga4MeasurementId: analytics?.ga4MeasurementId?.trim() || undefined,
    gtmContainerId: analytics?.gtmContainerId?.trim() || undefined,
    googleAdsCustomerId: analytics?.googleAdsCustomerId?.trim() || undefined,
    metaPixelId: analytics?.metaPixelId?.trim() || undefined,
    searchConsoleProperty: analytics?.searchConsoleProperty?.trim() || undefined,
  };
}

export function resolveAnalyticsConfig(
  settings: Setting | null,
): AnalyticsConfig {
  const stored = readAnalyticsSettings(settings);
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://seewell.com.al";

  return {
    ...stored,
    ga4MeasurementId:
      stored.ga4MeasurementId ||
      process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
      undefined,
    gtmContainerId:
      stored.gtmContainerId || process.env.NEXT_PUBLIC_GTM_ID?.trim() || undefined,
    metaPixelId:
      stored.metaPixelId || process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || undefined,
    googleAdsCustomerId:
      stored.googleAdsCustomerId ||
      process.env.GOOGLE_ADS_CUSTOMER_ID?.trim() ||
      undefined,
    searchConsoleProperty:
      stored.searchConsoleProperty ||
      process.env.GOOGLE_SEARCH_CONSOLE_PROPERTY?.trim() ||
      undefined,
    ga4PropertyId: process.env.GA4_PROPERTY_ID?.trim() || undefined,
    hasGa4ServiceAccount: Boolean(
      process.env.GA4_PROPERTY_ID &&
        process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
        process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY,
    ),
    hasMetaAccessToken: Boolean(process.env.META_ACCESS_TOKEN?.trim()),
    siteUrl,
  };
}
