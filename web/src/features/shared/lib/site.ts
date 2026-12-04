export const siteConfig = {
  name: "Hotel Management",
  description: "Book rooms and manage your stay.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;
