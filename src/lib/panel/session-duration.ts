export const PANEL_SESSION_DURATIONS = {
  "12h": 12 * 60 * 60,
  "1d": 24 * 60 * 60,
  "7d": 7 * 24 * 60 * 60,
  "30d": 30 * 24 * 60 * 60,
} as const;

export type PanelSessionDurationKey = keyof typeof PANEL_SESSION_DURATIONS;

export const PANEL_SESSION_DURATION_OPTIONS: PanelSessionDurationKey[] = [
  "1d",
  "7d",
  "30d",
];

export const PANEL_DEFAULT_SESSION_SECONDS = PANEL_SESSION_DURATIONS["12h"];
export const PANEL_MAX_SESSION_SECONDS = PANEL_SESSION_DURATIONS["30d"];

export function resolvePanelSessionSeconds(
  remember: boolean,
  rawDuration: FormDataEntryValue | null,
): number {
  if (!remember) return PANEL_DEFAULT_SESSION_SECONDS;

  const key = String(rawDuration ?? "7d") as PanelSessionDurationKey;
  if (key in PANEL_SESSION_DURATIONS && key !== "12h") {
    return PANEL_SESSION_DURATIONS[key];
  }

  return PANEL_SESSION_DURATIONS["7d"];
}
