import { siteConfig } from "@/config/site";
import type { BreadcrumbItem, FaqItem } from "@/types";

export type JsonLdNode = {
  "@context": "https://schema.org";
  "@type": string;
  [key: string]: unknown;
};

/**
 * Safely serialize JSON-LD, escaping `<` to prevent script-tag XSS injection.
 */
export function serializeJsonLd(data: JsonLdNode | JsonLdNode[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildOrganizationSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    areaServed: {
      "@type": "City",
      name: `${siteConfig.city}, ${siteConfig.state}`,
    },
    sameAs: [siteConfig.links.x, siteConfig.links.instagram],
  };
}

export function buildWebSiteSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildLocalBusinessSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: `${siteConfig.name} — ${siteConfig.city}`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    image: new URL("/images/tycood-hero-mobility.jpg", siteConfig.url).toString(),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: siteConfig.country,
    },
    areaServed: {
      "@type": "City",
      name: `${siteConfig.city}, ${siteConfig.state}`,
    },
  };
}

export function buildMobileAppSchema(): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: `${siteConfig.name} — Cab, Parking, Logistics & Mechanic`,
    operatingSystem: "Android, iOS",
    applicationCategory: "TravelApplication",
    downloadUrl: siteConfig.playStoreUrl,
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    serviceType: params.serviceType,
    url: new URL(params.path, siteConfig.url).toString(),
    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },
    areaServed: {
      "@type": "City",
      name: `${siteConfig.city}, ${siteConfig.state}`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, siteConfig.url).toString(),
    })),
  };
}

export function buildFaqSchema(items: FaqItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
