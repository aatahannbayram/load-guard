import type { Media } from "@/payload-types";

type MediaLike = Media | number | null | undefined;

export function isMedia(value: MediaLike): value is Media {
  return typeof value === "object" && value !== null && "url" in value;
}

/** Prefer card size, then thumbnail, then original URL. */
export function getMediaUrl(
  value: MediaLike,
  size: "thumbnail" | "card" | "hero" | "og" = "card",
): string | null {
  if (!isMedia(value)) return null;
  const sized = value.sizes?.[size];
  return sized?.url ?? value.url ?? null;
}

export function getMediaAlt(value: MediaLike, fallback = ""): string {
  if (!isMedia(value)) return fallback;
  return value.alt || fallback;
}
