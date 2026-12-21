const MEDIA_BASE = process.env.NEXT_PUBLIC_MEDIA_BASE ?? "";

export function mediaUrl(kind: "full" | "loops" | "posters", slug: string) {
  const ext = kind === "posters" ? "webp" : "mp4";
  if (kind === "full" && MEDIA_BASE) {
    return `${MEDIA_BASE.replace(/\/$/, "")}/${slug}.${ext}`;
  }
  return `/media/${kind}/${slug}.${ext}`;
}
