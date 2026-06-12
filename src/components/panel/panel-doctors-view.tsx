"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Stethoscope } from "lucide-react";
import type { DoctorPanelRow } from "@/lib/panel/content-hub";
import { usePanelMotion } from "@/components/panel/panel-motion";

export function PanelDoctorsView({ doctors }: { doctors: DoctorPanelRow[] }) {
  const { fadeIn } = usePanelMotion();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">
            Doktorlar
          </h1>
          <p className="mt-1 text-sm text-panel-muted">
            Ekip listesi, aktif vaka yükü ve CMS düzenleme
          </p>
        </div>
        <Link
          href="/admin/collections/doctors"
          className="inline-flex items-center gap-1.5 rounded-xl border border-panel-border px-4 py-2 text-sm font-semibold text-panel-ink hover:bg-panel-50"
        >
          <ExternalLink className="size-4" />
          CMS&apos;de yönet
        </Link>
      </div>

      <motion.div {...fadeIn} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {doctors.map((doc) => (
          <article
            key={doc.id}
            className="panel-card flex flex-col p-4 transition-shadow hover:shadow-panel-lg"
          >
            <div className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-panel-100 text-panel-700">
                <Stethoscope className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-panel-ink">{doc.name}</p>
                {doc.specialty ? (
                  <p className="text-xs text-panel-muted">{doc.specialty}</p>
                ) : null}
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-panel-50 px-2 py-1.5">
                <dt className="text-panel-muted">Aktif vaka</dt>
                <dd className="font-bold tabular-nums text-panel-ink">{doc.activeCases}</dd>
              </div>
              <div className="rounded-lg bg-panel-50 px-2 py-1.5">
                <dt className="text-panel-muted">Bugün</dt>
                <dd className="font-bold tabular-nums text-panel-ink">{doc.todayCases}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link
                href={doc.adminHref}
                className="rounded-lg bg-panel-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-panel-700"
              >
                Düzenle
              </Link>
              <a
                href={doc.publicHref}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-panel-border px-3 py-1.5 text-xs font-medium text-panel-ink hover:bg-panel-50"
              >
                Sitede gör
              </a>
            </div>
          </article>
        ))}
      </motion.div>
    </div>
  );
}
