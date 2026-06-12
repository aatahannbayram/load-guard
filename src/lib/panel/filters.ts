export type PanelPeriod = "today" | "week" | "month";

export function parsePanelPeriod(value?: string | null): PanelPeriod {
  if (value === "today" || value === "month") return value;
  return "week";
}

export function periodBounds(period: PanelPeriod) {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);

  const start = new Date(now);
  start.setHours(0, 0, 0, 0);

  if (period === "today") {
    return { start, end };
  }

  if (period === "week") {
    start.setDate(start.getDate() - 6);
    return { start, end };
  }

  start.setDate(start.getDate() - 29);
  return { start, end };
}

export function previousPeriodBounds(period: PanelPeriod) {
  const { start, end } = periodBounds(period);
  const duration = end.getTime() - start.getTime();
  const prevEnd = new Date(start.getTime() - 1);
  const prevStart = new Date(prevEnd.getTime() - duration);
  return { start: prevStart, end: prevEnd };
}

export function isWithinRange(iso: string, start: Date, end: Date) {
  const t = new Date(iso).getTime();
  return t >= start.getTime() && t <= end.getTime();
}

export function chartDayCount(period: PanelPeriod) {
  if (period === "today") return 1;
  if (period === "week") return 7;
  return 30;
}

export function buildChartDays(period: PanelPeriod) {
  const count = chartDayCount(period);
  const days: string[] = [];
  for (let i = count - 1; i >= 0; i -= 1) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function buildSparklineDays() {
  const days: string[] = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

export function trendPercent(current: number, previous: number) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}
