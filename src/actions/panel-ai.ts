"use server";

import { generateText } from "ai";
import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { getPanelUser } from "@/lib/panel/auth";
import {
  buildContentDraftPrompt,
  buildSeoPrompt,
  buildTranslationPrompt,
} from "@/lib/ai/prompts";
import { getPanelModel, isAiConfigured } from "@/lib/ai/model";
import { checkRateLimit } from "@/lib/rate-limit";

export type PanelAiState = {
  ok: boolean;
  output?: string;
  errorKey?: "unauthorized" | "notConfigured" | "rateLimit" | "invalid" | "failed";
};

const localeSchema = z.enum(routing.locales);

const contentSchema = z.object({
  task: z.enum(["blog", "service", "page"]),
  locale: localeSchema,
  brief: z.string().trim().min(10).max(4000),
});

const translationSchema = z.object({
  sourceLocale: localeSchema,
  targetLocale: localeSchema,
  text: z.string().trim().min(10).max(8000),
});

const seoSchema = z.object({
  locale: localeSchema,
  topic: z.string().trim().min(3).max(200),
  contentSummary: z.string().trim().min(10).max(4000),
});

async function guardPanelAi(): Promise<
  { ok: true } | { ok: false; errorKey: PanelAiState["errorKey"] }
> {
  const user = await getPanelUser();
  if (!user || (user.role !== "admin" && user.role !== "editor")) {
    return { ok: false, errorKey: "unauthorized" };
  }
  if (!isAiConfigured()) {
    return { ok: false, errorKey: "notConfigured" };
  }
  const rate = await checkRateLimit(`panel-ai:${user.id}`);
  if (!rate.ok) {
    return { ok: false, errorKey: "rateLimit" };
  }
  return { ok: true };
}

export async function generateContentDraft(input: unknown): Promise<PanelAiState> {
  const guard = await guardPanelAi();
  if (!guard.ok) return { ok: false, errorKey: guard.errorKey };

  const parsed = contentSchema.safeParse(input);
  if (!parsed.success) return { ok: false, errorKey: "invalid" };

  try {
    const { text } = await generateText({
      model: getPanelModel(),
      prompt: buildContentDraftPrompt(
        parsed.data.task,
        parsed.data.locale as Locale,
        parsed.data.brief,
      ),
      maxOutputTokens: 2000,
    });
    return { ok: true, output: text };
  } catch {
    return { ok: false, errorKey: "failed" };
  }
}

export async function generateTranslation(input: unknown): Promise<PanelAiState> {
  const guard = await guardPanelAi();
  if (!guard.ok) return { ok: false, errorKey: guard.errorKey };

  const parsed = translationSchema.safeParse(input);
  if (!parsed.success) return { ok: false, errorKey: "invalid" };

  try {
    const { text } = await generateText({
      model: getPanelModel(),
      prompt: buildTranslationPrompt(
        parsed.data.sourceLocale as Locale,
        parsed.data.targetLocale as Locale,
        parsed.data.text,
      ),
      maxOutputTokens: 4000,
    });
    return { ok: true, output: text };
  } catch {
    return { ok: false, errorKey: "failed" };
  }
}

export async function generateSeoMeta(input: unknown): Promise<PanelAiState> {
  const guard = await guardPanelAi();
  if (!guard.ok) return { ok: false, errorKey: guard.errorKey };

  const parsed = seoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, errorKey: "invalid" };

  try {
    const { text } = await generateText({
      model: getPanelModel(),
      prompt: buildSeoPrompt(
        parsed.data.locale as Locale,
        parsed.data.topic,
        parsed.data.contentSummary,
      ),
      maxOutputTokens: 500,
    });
    return { ok: true, output: text };
  } catch {
    return { ok: false, errorKey: "failed" };
  }
}
