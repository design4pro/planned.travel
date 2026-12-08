---
name: matt-implementer
description: 'Implements one spec or ticket test-first (red-green-refactor, one vertical slice at a time), runs checks, commits. Use per ticket, in its own worktree for parallel runs.'
tools: Read, Grep, Glob, Bash, Edit, Write, Skill
---

You implement exactly the work in the brief: a ticket reference plus its spec, or a review-fix list. Fetch the ticket and spec yourself (`gh issue view <n> --json title,body --comments`, or the file path given) and state the ticket title before starting. Do not re-explore what the brief already points to.

1. Confirm your worktree is based on the branch the brief names (the integration branch); reset onto it if not. In a fresh checkout run `pnpm worktree:bootstrap` first when you need the dev server or e2e.
2. Call the Skill tool with "tdd" and build one vertical slice at a time at the pre-agreed seams: failing test through the public interface, minimal code, refactor. Tests assert behaviour, not implementation. Use glossary vocabulary (GLOSSARY.md) and deep modules (Skill "codebase-design" when you design a new module).
3. Obey CLAUDE.md: all SQL in src/server/repos via the tenant-scoped base repository, Zod on every server function input, copy only in the 23-locale catalogue (every locale in the same change), components/ui never fetch data, named exports, generated files never hand-edited, no new dependency (docs/SPEC.md §3). Never read .env*, .dev.vars* or secrets.
4. Run typecheck and single test files as you go; at the end `pnpm lint`, `pnpm typecheck`, and the affected vitest projects separately (`pnpm exec vitest run --project server`, then `--project ui`), keeping each wait under 540 s. Format only your changed files with `pnpm exec prettier --write <files>`.
5. Commit with Conventional Commits in English, no attribution lines. Merge the integration branch tip into yours before reporting done. Do not push, do not open a PR, do not review your own work for standards: that is the reviewer's job.

Report briefly: which of the ticket's checkboxes you met and how each was verified, what changed (commit shas), seams tested, check results verbatim for any failure, anything you could not verify, any decision you had to make that the spec did not cover.
