import type { PanelPeriod } from "@/lib/panel/filters";
import type { TrafficPoint } from "@/lib/analytics/types";

function seededUnit(seed: string, index: number) {
  let hash = 0;
  const input = `${seed}:${index}`;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return (Math.abs(hash) % 1000) / 1000;
}

function periodMultiplier(period: PanelPeriod) {
  if (period === "today") return 1;
  if (period === "week") return 7;
  return 30;
}

export function buildPreviewTrafficSeries(
  period: PanelPeriod,
  days: string[],
  formSubmissions: number,
): TrafficPoint[] {
  const baseDaily = Math.max(28, Math.round((formSubmissions / Math.max(days.length, 1)) * 18));
  const weekendDip = (date: string) => {
    const day = new Date(`${date}T12:00:00`).getDay();
    return day === 0 || day === 6 ? 0.72 : 1;
  };

  return days.map((date, index) => {
    const noise = 0.85 + seededUnit("traffic", index) * 0.35;
    const sessions = Math.round(baseDaily * weekendDip(date) * noise);
    const users = Math.round(sessions * (0.78 + seededUnit("users", index) * 0.12));
    const pageViews = Math.round(sessions * (1.6 + seededUnit("pv", index) * 0.9));
    return { date, sessions, users, pageViews };
  });
}

export function sumTraffic(points: TrafficPoint[]) {
  return points.reduce(
    (acc, point) => ({
      sessions: acc.sessions + point.sessions,
      users: acc.users + point.users,
      pageViews: acc.pageViews + point.pageViews,
    }),
    { sessions: 0, users: 0, pageViews: 0 },
  );
}

export function buildPreviewSparkline(seed: string, length: number, base: number) {
  return Array.from({ length }, (_, index) =>
    Math.max(0, Math.round(base * (0.7 + seededUnit(seed, index) * 0.6))),
  );
}

export function estimatePreviewTotals(period: PanelPeriod, formSubmissions: number) {
  const mult = periodMultiplier(period);
  const dailyForms = Math.max(1, formSubmissions / mult);
  const sessions = Math.round(dailyForms * 22 * mult);
  const users = Math.round(sessions * 0.82);
  const pageViews = Math.round(sessions * 2.1);
  const avgSessionSeconds = Math.round(95 + seededUnit("duration", mult) * 110);
  const bounceRate = Math.round(38 + seededUnit("bounce", mult) * 18);

  return { sessions, users, pageViews, avgSessionSeconds, bounceRate };
}
