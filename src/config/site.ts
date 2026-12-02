import type { SiteConfig } from "@/types";
import { env } from "@/lib/env";

export const siteConfig: SiteConfig = {
  name: env.NEXT_PUBLIC_SITE_NAME,
  shortName: "Tycood",
  description:
    "Enterprise Next.js starter architecture engineered for search visibility, semantic accessibility, and Core Web Vitals.",
  url: env.NEXT_PUBLIC_SITE_URL,
  locale: "en_US",
  language: "en",
  twitterHandle: "@tycood",
  email: "hello@example.com",
  ogImage: "/opengraph-image",
  lastUpdated: "2026-12-02T00:00:00.000Z",
  links: {
    github: "https://github.com/example/tycood",
    x: "https://x.com/tycood",
  },
};
