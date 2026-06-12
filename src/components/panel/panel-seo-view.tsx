"use client";

import { motion } from "framer-motion";
import { ExternalLink, Search, Sparkles } from "lucide-react";
import Link from "next/link";
import type { SeoAuditReport } from "@/lib/seo/audit";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function PanelSeoView({ report }: { report: SeoAuditReport }) {
  const { fadeIn } = usePanelMotion();

  const scoreColor =
    report.averageScore >= 80
      ? "text-emerald-700 bg-emerald-50 border-emerald-200"
      : report.averageScore >= 60
        ? "text-amber-800 bg-amber-50 border-amber-200"
        : "text-rose-800 bg-rose-50 border-rose-200";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
          SEO & AEO
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-panel-muted">
          Arama motoru ve AI cevap motorları (AEO) için içerik denetimi
        </p>
      </div>

      <motion.div {...fadeIn} className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Denetlenen sayfa" value={String(report.totalPages)} />
        <StatCard
          label="Ortalama skor"
          value={`${report.averageScore}/100`}
          className={scoreColor}
        />
        <StatCard label="Eksik meta başlık" value={String(report.missingMetaTitle)} />
        <StatCard label="Eksik meta açıklama" value={String(report.missingMetaDescription)} />
        <StatCard label="Eksik AEO özeti" value={String(report.missingAeoSummary)} />
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="panel-card-lg p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="size-5 text-violet-600" />
            <h2 className="text-lg font-semibold text-panel-ink">AEO önerileri</h2>
          </div>
          <ul className="space-y-2 text-sm text-panel-ink">
            {report.recommendations.map((r, i) => (
              <li key={i}>• {r}</li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-panel-muted">
            CMS → her sayfa/hizmet → SEO grubu: meta, AEO özeti, SSS alanlarını doldurun.
          </p>
        </section>

        <section className="panel-card-lg p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Search className="size-5 text-panel-600" />
            <h2 className="text-lg font-semibold text-panel-ink">Teknik SEO</h2>
          </div>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="font-medium text-panel-600 hover:underline">
                sitemap.xml
              </a>
              {" "},  tüm yayınlanmış URL&apos;ler
            </li>
            <li>
              <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="font-medium text-panel-600 hover:underline">
                robots.txt
              </a>
              {" "},  panel ve admin engelli
            </li>
            <li>JSON-LD: MedicalBusiness + FAQ schema site sayfalarında</li>
            <li>Çok dilli: en / sq / tr href alternates</li>
          </ul>
          <Link
            href="/admin"
            className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-panel-600 hover:text-panel-800"
          >
            CMS&apos;de düzenle
            <ExternalLink className="size-4" />
          </Link>
        </section>
      </div>

      <section className="panel-card-lg overflow-hidden">
        <div className="border-b border-panel-border px-4 py-3 sm:px-6">
          <h2 className="text-lg font-semibold text-panel-ink">En düşük skorlu sayfalar</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-panel-50/80 text-xs text-panel-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Sayfa</th>
                <th className="px-4 py-3 font-semibold">Koleksiyon</th>
                <th className="px-4 py-3 font-semibold">Skor</th>
                <th className="px-4 py-3 font-semibold">Sorunlar</th>
              </tr>
            </thead>
            <tbody>
              {report.items.map((item) => (
                <tr key={`${item.collection}-${item.slug}`} className="border-t border-panel-border/80">
                  <td className="px-4 py-3 font-medium text-panel-ink">{item.label}</td>
                  <td className="px-4 py-3 text-panel-muted">{item.collection}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-bold tabular-nums",
                        item.score >= 80
                          ? "bg-emerald-100 text-emerald-800"
                          : item.score >= 60
                            ? "bg-amber-100 text-amber-800"
                            : "bg-rose-100 text-rose-800",
                      )}
                    >
                      {item.score}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-panel-muted">
                    {item.issues.join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "rounded-xl border border-panel-border bg-white p-4",
        className,
      )}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-panel-muted">{label}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">{value}</p>
    </article>
  );
}
