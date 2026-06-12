import { streamText, type ModelMessage } from "ai";
import { z } from "zod";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { buildClinicContext } from "@/lib/ai/knowledge";
import { getChatModel, isAiConfigured } from "@/lib/ai/model";
import { buildChatSystemPrompt } from "@/lib/ai/prompts";
import { checkRateLimit } from "@/lib/rate-limit";

export const maxDuration = 30;

const bodySchema = z.object({
  locale: z.enum(routing.locales),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .min(1)
    .max(20),
});

export async function POST(req: Request) {
  if (!isAiConfigured()) {
    return Response.json(
      { error: "AI_NOT_CONFIGURED" },
      { status: 503 },
    );
  }

  const rate = await checkRateLimit("chat");
  if (!rate.ok) {
    return Response.json({ error: "RATE_LIMIT" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "INVALID_BODY" }, { status: 400 });
  }

  const { locale, messages } = parsed.data;
  const clinicContext = await buildClinicContext(locale as Locale);
  const system = buildChatSystemPrompt(locale as Locale, clinicContext);

  const modelMessages: ModelMessage[] = messages.map((message) => ({
    role: message.role,
    content: message.content,
  }));

  const result = streamText({
    model: getChatModel(),
    system,
    messages: modelMessages,
    maxOutputTokens: 800,
  });

  return result.toTextStreamResponse();
}
