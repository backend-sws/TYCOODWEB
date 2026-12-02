import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/architecture"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: siteConfig.lastUpdated,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
