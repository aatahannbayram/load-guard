import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";

type RelatedItem = {
  href: string;
  title: string;
  excerpt?: string | null;
};

type RelatedContentProps = {
  items: RelatedItem[];
  titleKey?: "relatedServices" | "relatedDoctors" | "relatedPosts";
};

export async function RelatedContent({
  items,
  titleKey = "relatedServices",
}: RelatedContentProps) {
  if (!items.length) return null;

  const t = await getTranslations("pages.detail");

  return (
    <section className="mt-16 border-t border-cream-300 pt-12">
      <h2 className="font-display text-h2 font-medium text-ink-950">{t(titleKey)}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full flex-col rounded-card border border-cream-300 bg-cream-50 p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
            >
              <h3 className="font-display text-h3 font-medium text-ink-950 group-hover:text-primary-800">
                {item.title}
              </h3>
              {item.excerpt ? (
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-ink-500">{item.excerpt}</p>
              ) : null}
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
                {t("readMore")}
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
