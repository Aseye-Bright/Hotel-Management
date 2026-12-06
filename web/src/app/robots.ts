import type { MetadataRoute } from "next";
import { siteConfig } from "@/features/shared/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/dashboard",
        "/portal",
        "/login",
        "/register",
        "/forgot-password",
        "/reset-password",
        "/verify-email",
        "/confirm-email",
        "/logout",
      ],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}