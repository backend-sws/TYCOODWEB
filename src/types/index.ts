export interface NavItem {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  description: string;
  url: string;
  locale: string;
  language: string;
  twitterHandle: string;
  email: string;
  ogImage: string;
  lastUpdated: string;
  links: {
    github: string;
    x: string;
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
