import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Architecture", href: "/architecture" },
  { title: "SEO Guide", href: "/#seo-components" },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Platform",
    items: [
      { title: "Home", href: "/" },
      { title: "Architecture", href: "/architecture" },
      { title: "Sitemap", href: "/sitemap.xml" },
      { title: "Robots", href: "/robots.txt" },
    ],
  },
  {
    heading: "Standards",
    items: [
      { title: "JSON-LD Schemas", href: "/#seo-components" },
      { title: "Core Web Vitals", href: "/architecture#performance" },
      { title: "Health Check API", href: "/api/health" },
    ],
  },
];
