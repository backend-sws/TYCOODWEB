export type ServiceSlug =
  | "cab-booking"
  | "parking"
  | "logistics"
  | "mechanic";

export type LeadInterest = ServiceSlug | "partner" | "general";

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  city: string;
  state: string;
  country: string;
  locale: string;
  language: string;
  twitterHandle: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  playStoreUrl: string;
  appStoreUrl: string;
  ogImage: string;
  lastUpdated: string;
  links: {
    x: string;
    instagram: string;
  };
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
