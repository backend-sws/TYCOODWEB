---
name: token-saver
description: >-
  Minimizes LLM context and token consumption during code exploration, editing,
  and verification. Use automatically on multi-file tasks, codebase searches,
  debugging, or refactoring to keep context lean and fast.
---

# Token Saver Protocol

Reduce wasted context tokens by locating first, reading small slices, and running lightweight checks.

## 1. Search Before Reading
- Never open whole files blindly to find a symbol.
- Search first with targeted queries (see [Windows Search & Check Commands](./references/windows-commands.md)).
- Read only the matching `StartLine`–`EndLine` window (under 150 lines per read).

## 2. Progressive Disclosure
- Keep skill instructions short; put detailed command tables or schemas in `references/` and read them only when required.
- Do not re-read unchanged files already seen in the current session.

## 3. Lean Edits & Verification
- Use `edit_file` for targeted patches instead of rewriting entire files.
- Batch independent read-only tool calls in parallel.
- Validate quickly with `npx tsc --noEmit` or targeted ESLint (`npx eslint src/path/to/file.tsx`) during iteration; run full `npm run build` once at the end.
- Prefer quiet/concise command flags to avoid flooding context with verbose logs.
