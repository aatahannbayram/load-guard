import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight, Calendar } from "lucide-react";
import { getMediaAlt, getMediaUrl } from "@/lib/media";
import type { BlogPost } from "@/payload-types";
import { cn } from "@/lib/utils";

type BlogCardProps = {
  post: BlogPost;
  categoryLabel: string;
  readMoreLabel: string;
  className?: string;
};

export function BlogCard({ post, categoryLabel, readMoreLabel, className }: BlogCardProps) {
  const coverUrl = getMediaUrl(post.cover, "card");
  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-cream-300/90 bg-cream-50/95 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[16/10] bg-primary-100">
        {coverUrl ? (
          <Image
            src={coverUrl}
            alt={getMediaAlt(post.cover, post.title)}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="flex h-full items-end bg-gradient-to-br from-primary-700 to-primary-900 p-5">
            <span className="font-display text-lg text-cream-50/80">{post.title}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-ink-500">
          <span className="rounded-full bg-primary-100 px-2.5 py-1 font-medium text-primary-800">
            {categoryLabel}
          </span>
          {date ? (
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3.5" />
              {date}
            </span>
          ) : null}
        </div>
        <h2 className="mt-3 font-display text-h3 font-medium text-ink-950">
          {post.title}
        </h2>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary-700">
          {readMoreLabel}
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}
