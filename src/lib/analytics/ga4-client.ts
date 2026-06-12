import type { PanelPeriod } from "@/lib/panel/filters";
import type { ChannelRow, TopPageRow, TrafficPoint } from "@/lib/analytics/types";

export type Ga4LiveReport = {
  trafficSeries: TrafficPoint[];
  channels: ChannelRow[];
  topPages: TopPageRow[];
  totals: {
    sessions: number;
    users: number;
    pageViews: number;
    avgSessionSeconds: number;
    bounceRate: number;
  };
};

/**
 * Fetches GA4 Data API metrics when service account env vars are configured.
 * Returns null until credentials are wired, panel falls back to preview data.
 */
export async function fetchGa4Report(_period: PanelPeriod): Promise<Ga4LiveReport | null> {
  const propertyId = process.env.GA4_PROPERTY_ID?.trim();
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL?.trim();
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.trim();

  if (!propertyId || !clientEmail || !privateKey) {
    return null;
  }

  // GA4 Data API integration point, enable @google-analytics/data when credentials are ready.
  return null;
}
