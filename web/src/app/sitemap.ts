import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { fetchPublicRooms } from "@/features/catalog/api/queries";
import { ROOMS_PATH } from "@/features/catalog/lib/constants";
import { siteConfig } from "@/features/shared/lib/site";

const BATCH = 50;
const MAX_PAGES = 20;

/** Every public room id, refreshed hourly. Throws on failure so a bad response is never cached as "no rooms". */
async function roomIds(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  const ids: string[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const res = await fetchPublicRooms({ page }, BATCH);
    if (!res.ok) throw new Error(res.message);
    const rows = res.data.content ?? [];
    for (const r of rows) if (r.id) ids.push(r.id);
    if (rows.length === 0 || (res.data.isLast ?? page >= (res.data.totalPages ?? 1))) break;
  }
  return ids;
}

// Public, indexable pages only. Staff, portal and auth pages are left out on purpose.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const pages: MetadataRoute.Sitemap = [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}${ROOMS_PATH}`, changeFrequency: "daily", priority: 0.9 },
  ];
  try {
    const ids = await roomIds();
    return [...pages, ...ids.map((id) => ({ url: `${base}${ROOMS_PATH}/${id}`, changeFrequency: "weekly" as const, priority: 0.7 }))];
  } catch {
    // API down: still serve the static pages rather than failing the sitemap.
    return pages;
  }
}