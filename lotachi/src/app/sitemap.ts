import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/global";

const routes = [
  "/",
  "/models",
  "/providers",
  "/providers/international",
  "/about",
  "/for-models",
  "/for-providers",
  "/brands",
  "/us",
  "/us/providers",
  "/how-it-works",
  "/standards",
  "/faq",
  "/contact",
  "/privacy",
  "/terms",
  "/provider-terms",
  "/cookies",
  "/safety",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${siteConfig.domain}`;
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date() }));
}
