import type { MetadataRoute } from "next";
import { siteConfig } from "@/features/shared/lib/site";

// Public, indexable pages only. Add room pages here once they exist.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteConfig.url, changeFrequency: "weekly", priority: 1 }];
}
