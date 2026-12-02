import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, freq: "weekly" },
    { path: "/services/cab-booking", priority: 0.9, freq: "weekly" },
    { path: "/services/parking", priority: 0.9, freq: "weekly" },
    { path: "/services/logistics", priority: 0.9, freq: "weekly" },
    { path: "/services/mechanic", priority: 0.9, freq: "weekly" },
    { path: "/partner", priority: 0.8, freq: "monthly" },
    { path: "/about", priority: 0.7, freq: "monthly" },
    { path: "/contact", priority: 0.7, freq: "monthly" },
    { path: "/privacy-policy", priority: 0.4, freq: "monthly" },
    { path: "/terms", priority: 0.4, freq: "monthly" },
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: siteConfig.lastUpdated,
    changeFrequency: route.freq,
    priority: route.priority,
  }));
}
