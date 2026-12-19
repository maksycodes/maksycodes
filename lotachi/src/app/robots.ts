import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/global";

// Production (lotachi.com) is crawlable; Vercel previews are not. Keyed on
// "preview"/"development" so a missing variable can never block production.
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `https://${siteConfig.domain}/sitemap.xml`,
  };
}
