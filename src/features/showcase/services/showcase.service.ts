import type { ArchitecturePillar } from "@/features/showcase/schemas/architecture.schema";
import type { FaqItem } from "@/types";

export function getArchitecturePillars(): ArchitecturePillar[] {
  return [
    {
      id: "app-router",
      title: "App Router & Metadata First",
      summary:
        "Server-first routes with centralized canonical metadata, dynamic sitemap.xml, robots.txt, and Open Graph image generation.",
      directory: "src/app/",
      highlights: [
        "Canonical URLs via constructMetadata()",
        "Static & dynamic route error/404 boundaries",
        "Zero-client-JS layout shell",
      ],
    },
    {
      id: "feature-modules",
      title: "Feature-Driven Domain Modules",
      summary:
        "Isolate business logic, Zod validation schemas, and feature-specific UI inside src/features/ instead of dumping everything into src/app/.",
      directory: "src/features/",
      highlights: [
        "Clear separation between UI primitives and domain logic",
        "Schema-validated data contracts with Zod",
        "Easy code ownership for scaling teams",
      ],
    },
    {
      id: "seo-components",
      title: "Reusable SEO & Semantic Primitives",
      summary:
        "Drop-in components that enforce valid HTML landmarks, breadcrumb JSON-LD, and XSS-safe Schema.org structured data.",
      directory: "src/components/seo/",
      highlights: [
        "<JsonLd /> with Unicode '<' escaping",
        "<SeoBreadcrumbs /> with BreadcrumbList schema",
        "<SemanticArticle /> with <time> & single <h1>",
      ],
    },
    {
      id: "agent-skills",
      title: "Workspace Skills & Token Efficiency",
      summary:
        "Pre-configured .agents/skills/ workflows for Frontend UI, Technical SEO, Next.js Enterprise Architecture, and Token Saving.",
      directory: ".agents/skills/",
      highlights: [
        "Progressive disclosure keeps context lean",
        "Targeted file searches before reading",
        "Enforces Next.js 16 & React Server Component rules",
      ],
    },
  ];
}

export function getStarterFaqs(): FaqItem[] {
  return [
    {
      question: "How is SEO handled across routes in this starter?",
      answer:
        "Every route uses constructMetadata() from src/lib/seo/metadata.ts for canonical URLs, OpenGraph, Twitter cards, and robots directives, paired with src/app/sitemap.ts, src/app/robots.ts, and typed JSON-LD helpers.",
    },
    {
      question: "Where should new product features live?",
      answer:
        "Place feature-specific components, Zod schemas, and data services inside src/features/<feature-name>/, and keep src/app/ focused on routing, layouts, metadata, and error boundaries.",
    },
    {
      question: "How do the workspace skills save tokens?",
      answer:
        "The token-saver skill and AGENTS.md enforce targeted search before reading, line-ranged reads, progressive disclosure via references/, and lightweight type/lint checks before full builds.",
    },
  ];
}
