---
name: nextjs-enterprise-architecture
description: >-
  Enforces the enterprise directory structure, feature-module boundaries, Next.js
  16 App Router conventions, and Zod validation patterns for this repository.
  Use when scaffolding features, adding routes, creating APIs, or refactoring.
---

# Next.js Enterprise Architecture

Follow strict separation of concerns across `src/`.

## Directory Ownership

- `src/app/` — Routing, layouts, metadata, `sitemap.ts`, `robots.ts`, `error.tsx` (`retry` prop in Next.js 16), `not-found.tsx`, and thin Route Handlers (`src/app/api/`). Keep business logic out of `src/app/`.
- `src/features/<domain>/` — Domain-specific `components/`, `services/`, `schemas/` (Zod), and `types/`.
- `src/components/ui/` — Stateless reusable UI primitives (`Button`, `Card`, `Badge`, `Container`, `Section`).
- `src/components/seo/` — Reusable SEO components (`JsonLd`, `SeoBreadcrumbs`, `SemanticArticle`).
- `src/components/layout/` — Global chrome (`SiteHeader`, `SiteFooter`, `SkipToContent`).
- `src/lib/` — Framework-agnostic utilities (`cn.ts`, `env.ts`, `seo/metadata.ts`, `seo/schema.ts`).
- `src/config/` — Central site and navigation configuration (`site.ts`, `navigation.ts`).

## Next.js 16 Rules

1. Read `node_modules/next/dist/docs/` before adopting unfamiliar Next.js APIs (`cacheComponents: true` and `partialPrefetching: true` are enabled in `next.config.ts`).
2. `error.tsx` boundaries receive `{ error, retry }`, not `reset`.
3. Validate external inputs and environment variables with `zod` (`src/lib/env.ts`).
4. Avoid cross-feature direct imports when shared primitives belong in `src/components/` or `src/lib/`.
