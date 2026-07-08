"use client";

import { useState } from "react";
import { Copy, Globe2, Languages, FileText, Search, Sparkles } from "lucide-react";
import {
  generateContentDraft,
  generateSeoMeta,
  generateTranslation,
  type PanelAiState,
} from "@/actions/panel-ai";
import { cn } from "@/lib/utils";

type Tab = "content" | "translate" | "seo" | "export";

const exportUseCases = [
  {
    title: "Teklif takip e-postası",
    description: "Numune/teklif sonrası müşteriye kibar takip e-postası taslağı üretin.",
    prompt:
      "Load Guard Solutions için numune/teklif gönderilmiş bir müşteriye takip e-postası taslağı: teklif özeti hatırlatma, sorular için açık kapı, nazik ve profesyonel ton.",
  },
  {
    title: "İhracat belge checklist",
    description: "Incoterm'e göre gerekli ihracat belgelerini listeleyin.",
    prompt:
      "FOB deniz yolu konteyner sevkiyatı için ihracat belge checklist: ticari fatura, packing list, konşimento, menşe şahadetnamesi, gerekirse sertifikalar.",
  },
  {
    title: "Ülke bazlı SSS",
    description: "Hedef pazara göre sık sorulan sorular ve cevaplar.",
    prompt:
      "Almanya'daki otomotiv sektörü alıcıları için şişirilebilir dunnage bag SSS: MOQ, üretim süresi, sertifikalar, teslim şekli.",
  },
  {
    title: "Fırsat özeti (iç)",
    description: "Satış hattındaki bir fırsat için iç ekip özeti taslağı.",
    prompt:
      "Panel notu: firma, konteyner sayısı, hedef fiyat aralığı, incoterm, öncelik seviyesi ve bir sonraki adım.",
  },
] as const;

const locales = [
  { value: "en", label: "English" },
  { value: "tr", label: "Türkçe" },
] as const;

export function PanelAiTools() {
  const [tab, setTab] = useState<Tab>("content");
  const [state, setState] = useState<PanelAiState | null>(null);
  const [pending, setPending] = useState(false);

  const [contentTask, setContentTask] = useState<"blog" | "service" | "page">("blog");
  const [contentLocale, setContentLocale] = useState("en");
  const [brief, setBrief] = useState("");

  const [sourceLocale, setSourceLocale] = useState("en");
  const [targetLocale, setTargetLocale] = useState("sq");
  const [sourceText, setSourceText] = useState("");

  const [seoLocale, setSeoLocale] = useState("en");
  const [seoTopic, setSeoTopic] = useState("");
  const [seoSummary, setSeoSummary] = useState("");

  const run = async (action: () => Promise<PanelAiState>) => {
    setPending(true);
    setState(null);
    const result = await action();
    setState(result);
    setPending(false);
  };

  const copyOutput = async () => {
    if (!state?.output) return;
    await navigator.clipboard.writeText(state.output);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-h1 font-medium text-ink-950">AI Araçları</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500">
          İçerik taslağı, çeviri, SEO ve ihracat operasyon yardımcıları. Tüm çıktılar
          yayınlanmadan önce insan onayı gerektirir, otomatik kayıt yapılmaz.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <TabButton active={tab === "content"} onClick={() => setTab("content")} icon={FileText}>
          Content draft
        </TabButton>
        <TabButton active={tab === "translate"} onClick={() => setTab("translate")} icon={Languages}>
          Translation
        </TabButton>
        <TabButton active={tab === "seo"} onClick={() => setTab("seo")} icon={Search}>
          SEO meta
        </TabButton>
        <TabButton active={tab === "export"} onClick={() => setTab("export")} icon={Globe2}>
          İhracat asistanı
        </TabButton>
      </div>

      <div className="rounded-card border border-cream-300 bg-cream-50 p-6 shadow-soft">
        {tab === "content" ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Content type">
                <select
                  value={contentTask}
                  onChange={(e) => setContentTask(e.target.value as typeof contentTask)}
                  className={inputClass}
                >
                  <option value="blog">Blog post</option>
                  <option value="service">Service page</option>
                  <option value="page">CMS page</option>
                </select>
              </Field>
              <Field label="Locale">
                <select
                  value={contentLocale}
                  onChange={(e) => setContentLocale(e.target.value)}
                  className={inputClass}
                >
                  {locales.map((loc) => (
                    <option key={loc.value} value={loc.value}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Brief / outline">
              <textarea
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                rows={6}
                placeholder="Topic, audience, key points, tone…"
                className={inputClass}
              />
            </Field>
            <SubmitButton
              pending={pending}
              onClick={() =>
                run(() =>
                  generateContentDraft({
                    task: contentTask,
                    locale: contentLocale,
                    brief,
                  }),
                )
              }
            />
          </div>
        ) : null}

        {tab === "translate" ? (
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="From">
                <select
                  value={sourceLocale}
                  onChange={(e) => setSourceLocale(e.target.value)}
                  className={inputClass}
                >
                  {locales.map((loc) => (
                    <option key={loc.value} value={loc.value}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="To">
                <select
                  value={targetLocale}
                  onChange={(e) => setTargetLocale(e.target.value)}
                  className={inputClass}
                >
                  {locales.map((loc) => (
                    <option key={loc.value} value={loc.value}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <Field label="Source text">
              <textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                rows={8}
                className={inputClass}
              />
            </Field>
            <SubmitButton
              pending={pending}
              onClick={() =>
                run(() =>
                  generateTranslation({
                    sourceLocale,
                    targetLocale,
                    text: sourceText,
                  }),
                )
              }
            />
          </div>
        ) : null}

        {tab === "export" ? (
          <div className="space-y-4">
            <p className="text-sm text-ink-600">
              Aşağıdaki senaryolar satış ve operasyon ekibine yöneliktir. Bir kart seçerek
              içerik taslağı sekmesine örnek brief aktarın.
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {exportUseCases.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => {
                    setTab("content");
                    setContentTask("page");
                    setContentLocale("tr");
                    setBrief(item.prompt);
                  }}
                  className="cursor-pointer rounded-xl border border-cream-300 bg-cream-100/60 p-4 text-left transition-colors hover:border-primary-300 hover:bg-primary-50/50"
                >
                  <div className="mb-2 inline-flex size-8 items-center justify-center rounded-lg bg-accent-100 text-accent-800">
                    <Sparkles className="size-4" aria-hidden />
                  </div>
                  <p className="text-sm font-semibold text-ink-950">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-500">{item.description}</p>
                </button>
              ))}
            </div>
            <p className="text-xs text-ink-400">
              Aşama 6&apos;da: chatbot entegrasyonu, otomatik triyaj ve çok dilli canlı destek
              planlanıyor.
            </p>
          </div>
        ) : null}

        {tab === "seo" ? (
          <div className="space-y-4">
            <Field label="Locale">
              <select
                value={seoLocale}
                onChange={(e) => setSeoLocale(e.target.value)}
                className={inputClass}
              >
                {locales.map((loc) => (
                  <option key={loc.value} value={loc.value}>
                    {loc.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Page / topic">
              <input
                value={seoTopic}
                onChange={(e) => setSeoTopic(e.target.value)}
                className={inputClass}
                placeholder="e.g. Inflatable dunnage bags for container shipping"
              />
            </Field>
            <Field label="Content summary">
              <textarea
                value={seoSummary}
                onChange={(e) => setSeoSummary(e.target.value)}
                rows={5}
                className={inputClass}
              />
            </Field>
            <SubmitButton
              pending={pending}
              onClick={() =>
                run(() =>
                  generateSeoMeta({
                    locale: seoLocale,
                    topic: seoTopic,
                    contentSummary: seoSummary,
                  }),
                )
              }
            />
          </div>
        ) : null}

        {state?.errorKey ? (
          <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
            {errorMessage(state.errorKey)}
          </p>
        ) : null}

        {state?.output ? (
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-ink-700">Draft output</p>
              <button
                type="button"
                onClick={() => void copyOutput()}
                className="inline-flex items-center gap-1.5 rounded-md border border-cream-300 px-2.5 py-1.5 text-xs font-medium text-ink-700 hover:bg-cream-100"
              >
                <Copy className="size-3.5" />
                Copy
              </button>
            </div>
            <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-md border border-cream-300 bg-cream-100 p-4 text-sm text-ink-800">
              {state.output}
            </pre>
            <p className="text-xs text-ink-500">
              Review and paste into Payload Admin. Do not publish without editorial approval.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  icon: Icon,
  children,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "border-primary-300 bg-primary-50 text-primary-900"
          : "border-cream-300 bg-cream-50 text-ink-600 hover:bg-cream-100",
      )}
    >
      <Icon className="size-4" />
      {children}
    </button>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-ink-700">{label}</span>
      {children}
    </label>
  );
}

function SubmitButton({
  pending,
  onClick,
}: {
  pending: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={pending}
      onClick={onClick}
      className="inline-flex rounded-md bg-primary-800 px-4 py-2.5 text-sm font-medium text-cream-50 hover:bg-primary-900 disabled:opacity-60"
    >
      {pending ? "Generating…" : "Generate draft"}
    </button>
  );
}

const inputClass =
  "w-full rounded-md border border-cream-300 bg-cream-50 px-3 py-2 text-sm text-ink-950 focus:border-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-600/20";

function errorMessage(key: NonNullable<PanelAiState["errorKey"]>) {
  switch (key) {
    case "unauthorized":
      return "You do not have permission to use AI tools.";
    case "notConfigured":
      return "ANTHROPIC_API_KEY is not configured on the server.";
    case "rateLimit":
      return "Too many requests, wait a few minutes and try again.";
    case "invalid":
      return "Please check your inputs and try again.";
    default:
      return "Generation failed. Try again.";
  }
}
