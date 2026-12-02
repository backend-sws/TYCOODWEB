---
name: frontend-ui-system
description: >-
  Enforces accessible semantic HTML, Tailwind CSS v4 component conventions,
  Server-first rendering, and Core Web Vitals patterns for UI work in this
  repository. Use when creating or updating UI components, layouts, forms, or
  styles.
---

# Frontend UI System

Build UI primitives in `src/components/ui/` and layout shells in `src/components/layout/` with zero unnecessary client JavaScript.

## Rules

1. **Server Components by Default**: Keep components server-rendered unless browser events, state, or refs are required.
2. **Direct Imports Only**: Import directly from `@/components/ui/button` instead of barrel `index.ts` files to prevent bundle bloat.
3. **Semantic Landmarks & Headings**:
   - One `<main id="main-content" tabIndex={-1}>` and one `<h1>` per page.
   - Sequential heading levels (`h1 -> h2 -> h3`).
   - Distinct `aria-label` on `<nav>` without repeating the word `"navigation"`.
4. **Native Interactive Elements**:
   - Use `<button>` for actions, `<Link>` / `<a>` for navigation, `<details>`/`<summary>` for inline disclosures, and `<dialog>` for modals.
   - Minimum interactive target size: `24x24` CSS px (`h-11` / `44px` preferred for primary controls).
   - Never strip `:focus-visible` outlines without a `3:1` contrast replacement.
5. **Images & Fonts**:
   - Use `next/image` with explicit `width`/`height`; set `priority` / `fetchPriority="high"` only on the LCP image.
   - Use `next/font` CSS variables mapped in `src/app/globals.css`.

## Verification

- Run `npx tsc --noEmit` and `npm run lint` after UI edits.
- Consult the `modern-web-guidance` and `react-best-practices` skills for complex interactive widgets or performance reviews.
