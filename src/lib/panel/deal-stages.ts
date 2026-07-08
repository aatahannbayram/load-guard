/** Pure constants, safe to import from client components (no server-only deps). */
export const DEAL_STAGES = [
  "inquiry",
  "qualified",
  "sample_quote",
  "negotiation",
  "won",
  "lost",
] as const;

export type DealStage = (typeof DEAL_STAGES)[number];
