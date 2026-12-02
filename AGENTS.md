<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Workspace Skills & Token Discipline

- **Project Skills (`.agents/skills/`)**: Activate `frontend-ui-system`, `nextjs-seo-master`, `nextjs-enterprise-architecture`, and `token-saver` when working in their respective domains.
- **Token Economy**: Search with `Select-String` / `rg` before opening files, read narrow line ranges (`<150` lines), avoid barrel imports, and run `npx tsc --noEmit` / targeted `eslint` before full `npm run build`.
- **Architecture**: Keep `src/app/` thin; place domain logic in `src/features/<domain>/`, reusable UI in `src/components/ui/`, and SEO helpers in `src/components/seo/` + `src/lib/seo/`.
