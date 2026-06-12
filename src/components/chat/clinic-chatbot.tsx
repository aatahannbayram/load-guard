"use client";

import { useCallback, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MessageCircle, Send, X, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/i18n/routing";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export function ClinicChatbot() {
  const t = useTranslations("chatbot");
  const locale = useLocale() as Locale;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState(false);
  const [errorKey, setErrorKey] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    });
  }, []);

  const send = async () => {
    const text = input.trim();
    if (!text || streaming) return;

    setInput("");
    setErrorKey(null);
    const nextMessages: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setStreaming(true);
    scrollToBottom();

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: nextMessages }),
      });

      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        setErrorKey(data?.error === "RATE_LIMIT" ? "rateLimit" : "error");
        setMessages(nextMessages);
        setStreaming(false);
        return;
      }

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No stream");

      const decoder = new TextDecoder();
      let assistantText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        assistantText += decoder.decode(value, { stream: true });
        setMessages([...nextMessages, { role: "assistant", content: assistantText }]);
        scrollToBottom();
      }
    } catch {
      setErrorKey("error");
      setMessages(nextMessages);
    } finally {
      setStreaming(false);
    }
  };

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-accent-600 px-5 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-transform hover:scale-[1.02] hover:bg-accent-700"
          aria-label={t("open")}
        >
          <MessageCircle className="size-5" />
          {t("open")}
        </button>
      ) : (
        <div
          className="fixed bottom-6 right-6 z-50 flex w-[min(100vw-2rem,380px)] flex-col overflow-hidden rounded-card border border-cream-300 bg-cream-50 shadow-lift"
          role="dialog"
          aria-label={t("title")}
        >
          <header className="flex items-start justify-between gap-3 border-b border-cream-300 bg-primary-900 px-4 py-3 text-white">
            <div>
              <p className="font-display text-base font-medium">{t("title")}</p>
              <p className="text-xs text-primary-200">{t("subtitle")}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 hover:bg-primary-700"
              aria-label={t("close")}
            >
              <X className="size-4" />
            </button>
          </header>

          <div className="border-b border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950">
            <p className="flex items-start gap-1.5">
              <AlertTriangle className="mt-0.5 size-3.5 shrink-0" aria-hidden />
              {t("disclaimer")}
            </p>
          </div>

          <div ref={listRef} className="flex max-h-72 min-h-48 flex-1 flex-col gap-3 overflow-y-auto px-4 py-3">
            {messages.length === 0 ? (
              <div className="space-y-3 text-sm text-ink-600">
                <p>{t("welcome")}</p>
                <div className="flex flex-wrap gap-2">
                  <QuickChip label={t("quickAppointment")} onPick={setInput} />
                  <QuickChip label={t("quickServices")} onPick={() => setInput(t("quickServicesPrompt"))} />
                  <QuickChip label={t("quickTourism")} onPick={() => setInput(t("quickTourismPrompt"))} />
                </div>
              </div>
            ) : null}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={cn(
                  "max-w-[90%] rounded-lg px-3 py-2 text-sm leading-relaxed",
                  message.role === "user"
                    ? "ml-auto bg-primary-100 text-primary-950"
                    : "bg-cream-100 text-ink-800",
                )}
              >
                {message.content || (streaming && index === messages.length - 1 ? "…" : "")}
              </div>
            ))}

            {errorKey ? (
              <p className="text-xs text-red-700" role="alert">
                {t(errorKey as "error")}
              </p>
            ) : null}
          </div>

          <div className="border-t border-cream-300 p-3">
            <form
              className="flex gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                void send();
              }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={t("placeholder")}
                disabled={streaming}
                className="min-w-0 flex-1 rounded-md border border-cream-300 bg-cream-50 px-3 py-2 text-sm text-ink-950 placeholder:text-ink-400 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20"
              />
              <button
                type="submit"
                disabled={streaming || !input.trim()}
                className="inline-flex items-center justify-center rounded-xl bg-primary-600 px-3 py-2 text-white hover:bg-primary-700 disabled:opacity-60"
                aria-label={t("send")}
              >
                <Send className="size-4" />
              </button>
            </form>
            <p className="mt-2 text-center text-[11px] text-ink-500">
              {t("footer")}{" "}
              <Link href="/contact#appointment-form-section" className="text-primary-700 hover:underline">
                {t("bookLink")}
              </Link>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

function QuickChip({
  label,
  onPick,
}: {
  label: string;
  onPick: (value: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPick(label)}
      className="rounded-full border border-cream-300 bg-cream-50 px-3 py-1 text-xs font-medium text-primary-800 hover:border-primary-300 hover:bg-primary-50"
    >
      {label}
    </button>
  );
}
