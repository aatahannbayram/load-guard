import { anthropic } from "@ai-sdk/anthropic";

export function isAiConfigured() {
  return Boolean(process.env.ANTHROPIC_API_KEY?.trim());
}

export function getChatModel() {
  return anthropic(
    process.env.ANTHROPIC_CHAT_MODEL?.trim() || "claude-haiku-4-5-20251001",
  );
}

export function getPanelModel() {
  return anthropic(
    process.env.ANTHROPIC_PANEL_MODEL?.trim() || "claude-sonnet-4-20250514",
  );
}
