"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import type { BlogPanelRow } from "@/lib/panel/content-hub";
import { usePanelMotion } from "@/components/panel/panel-motion";
import { cn } from "@/lib/utils";

export function PanelBlogView({ posts }: { posts: BlogPanelRow[] }) {
  const { fadeIn } = usePanelMotion();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-panel-ink sm:text-3xl">Blog</h1>
          <p className="mt-1 text-sm text-panel-muted">
            Yazılar, yayın durumu ve SEO içerik yönetimi
          </p>
        </div>
        <Link
          href="/admin/collections/blog-posts/create"
          className="inline-flex items-center gap-1.5 rounded-xl bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 hover:bg-accent-400"
        >
          Yeni yazı
        </Link>
      </div>

      <motion.div {...fadeIn} className="panel-card overflow-hidden">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-panel-border bg-panel-50/80 text-xs text-panel-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Başlık</th>
              <th className="px-4 py-3 font-semibold">Durum</th>
              <th className="px-4 py-3 font-semibold">Güncelleme</th>
              <th className="px-4 py-3 font-semibold" />
            </tr>
          </thead>
          <tbody>
            {posts.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-panel-muted">
                  Henüz blog yazısı yok.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="border-b border-panel-border/80 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <FileText className="size-4 shrink-0 text-panel-500" />
                      <span className="font-medium text-panel-ink">{post.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                        post.status === "published"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800",
                      )}
                    >
                      {post.status === "published" ? "Yayında" : "Taslak"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-panel-muted">
                    {new Date(post.updatedAt).toLocaleDateString("tr-TR")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={post.adminHref}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-panel-600 hover:text-panel-800"
                      >
                        <ExternalLink className="size-3.5" />
                        Düzenle
                      </Link>
                      {post.status === "published" ? (
                        <a
                          href={post.publicHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-panel-muted hover:text-panel-ink"
                        >
                          Görüntüle
                        </a>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}
