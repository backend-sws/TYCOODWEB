---
name: nextjs-seo-master
description: >-
  Guides technical and on-page SEO implementation for Next.js App Router pages,
  including canonical metadata, Schema.org JSON-LD, dynamic sitemaps, robots
  rules, and Core Web Vitals. Use when adding pages, updating metadata, or
  auditing SEO.
---

# Next.js Technical SEO Workflow

Use the shared SEO infrastructure in `src/lib/seo/` and `src/components/seo/` on every public route.

## Checklist for Every New Public Route

1. **Metadata (`constructMetadata`)**:
   - Export `metadata` (or `generateMetadata`) using `constructMetadata()` from `@/lib/seo/metadata`.
   - Always pass `title`, `description`, and `path` so `alternates.canonical`, OpenGraph, Twitter, and `robots` stay consistent.
   - Set `noIndex: true` for private, auth, or utility routes.
2. **Structured Data (`<JsonLd />`)**:
   - Build schemas using helpers in `@/lib/seo/schema` (`buildOrganizationSchema`, `buildWebSiteSchema`, `buildBreadcrumbSchema`, `buildArticleSchema`, `buildFaqSchema`).
   - Render with `<JsonLd data={...} />` from `@/components/seo/json-ld` (escapes `<` as `\u003c` to prevent XSS).
   - Never invent ratings, prices, dates, or author facts not visible on the page.
3. **Breadcrumbs & Content Semantics**:
   - Use `<SeoBreadcrumbs items={...} />` on nested pages (outputs `BreadcrumbList` JSON-LD + `<nav aria-label="Breadcrumbs">` with CSS dividers).
   - Use `<SemanticArticle />` for long-form content pages.
4. **Crawlability**:
   - Add new static/public routes to `src/app/sitemap.ts`.
   - Keep private/API prefixes disallowed in `src/app/robots.ts`.

## Verification

- Run `npm run build` and confirm `/sitemap.xml`, `/robots.txt`, and `/opengraph-image` compile cleanly.
- Pair with installed Semrush skills (`technical-seo-audit`, `schema-markup`) when auditing live URLs.
