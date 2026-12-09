# planned.travel

Multi-tenant SaaS travel planner on Cloudflare Workers (TanStack Start + React 19, D1/Drizzle, KV, R2, Durable Objects, Queues). Package manager: pnpm. Stack is pinned - see docs/SPEC.md §3 before adding or changing any dependency.

## Project map

- `src/server/repos/` - all SQL, via the tenant-scoped base repository (SPEC §5/§6)
- `src/components/ui/` - presentational components, no data fetching
- `src/lib/i18n/messages/` - the 23-locale catalogue
- `drizzle/`, `src/routeTree.gen.ts` - generated, never hand-edit
- `docs/` - SPEC.md, ARCHITECTURE.md, ACCESS.md, `adr/` (decisions), `agents/` (skill config)
- `GLOSSARY.md` - domain vocabulary
- `.ai/specs/` - feature specs; `.agents/skills/` - installed skills
- `e2e/` - end-to-end tests; `scripts/` - repo tooling

<important if="you need to run commands to build, test, lint, generate code, or run e2e">

- `pnpm worktree:bootstrap` - **run first in a fresh checkout or worktree** (secrets, local D1, basemap, demo workspace, dev server). Without it `/login` answers 500
- `pnpm dev` - dev server on :3000
- `pnpm lint` / `pnpm typecheck` / `pnpm test` - the checks that matter; CI runs the same plus `pnpm build` and e2e
- `pnpm build` - production build
- `pnpm e2e` / `pnpm e2e:all` - both e2e configurations; `pnpm e2e:native` - portable behaviors; `pnpm e2e:browser` - browser journeys (docs/testing/e2e.md)
- `pnpm generate-routes` - regenerate the route tree
- `pnpm db:generate` - generate Drizzle migrations
- `pnpm exec prettier --write <changed files>` - format only files you changed
</important>

<important if="you are running Bash commands, long tests, or waiting on processes">
- A `cd` moves the working directory of every later call: use `git -C <dir>`, absolute paths or `(cd <dir> && ...)`.
- A foreground call past about 9 minutes is moved to the background and dies with the turn: keep waits under 540 s. Run vitest per project (`pnpm exec vitest run --project server`, then `--project ui`), sharded if needed; exit 137 is a kill, not a red test.
- `pkill -f` / `pgrep -f` patterns that appear in your own command line match your own shell: use the PID.
- A running dev server serves the module it loaded before your edit; restart it before trusting a browser result.
</important>

<important if="you are exploring, editing several files or verifying a change">
- Batch each stage into one turn: read the related files together, then chain format, tests and typecheck in one call with short output.
- Make a repetitive multi-file edit (the same change across locales, say) as one inline Python script that asserts every match count before writing anything.
</important>

<important if="you are writing or modifying SQL, repositories or tenant-scoped data access">
- All SQL lives in `src/server/repos` and goes through the tenant-scoped base repository. The documented exceptions (account-security repo, `server/catalog`, identity tables in `src/server/auth/provisioning.ts`, `…Unscoped` functions, content/release repos) are listed in docs/SPEC.md §5/§6 and ADR 0048/0049/0051; do not add new ones.
</important>

<important if="you are creating or modifying components, server functions or imports across layers">
- `components/ui` never fetches data and never imports from `server/`.
- Validate every server-function input with Zod. Named exports only (route modules excepted).
</important>

<important if="you are adding or changing user-facing copy">
- Copy is never hardcoded: it lives in the 23-locale catalogue and a new key lands in every locale in the same change.
</important>

<important if="you are writing or modifying tests">
- A server module that reaches `cloudflare:workers` cannot load in the Node `server` test project: put the logic in a `-lib/` handler that takes the binding as an argument, or `vi.mock` it.
- A component whose import chain reaches `cloudflare:workers` needs `vi.mock` of that module in `ui` tests.
- No jest-dom matchers: assert with `getAttribute`, `textContent`, `document.activeElement`.
</important>

<important if="you are asked to implement a spec issue or one of its tickets">
- Follow `docs/agents/spec-implementation.md`: run it to an open PR without asking before launching subagents or sessions, and tick the issue's checkboxes as each item lands.
- Never ask for confirmation of a recommended next step (QA, follow-up tickets, ticking or closing the issue, local environment changes): do it and report. You also merge your own PRs into `develop` once CI is green and fix CI, conflicts and review comments without being told. Only the developer's-call list in that file stops you.
- Every final message ends with the status block and the exact last line `🟧 Status: <one word>. Next: <short next step>.` (format in that file); the ticket's checkboxes are ticked as items land and the ticket is closed when done.
</important>

<important if="a task's acceptance criteria cannot be met because of a separate defect, flake or missing piece">
- Do not stop at "blocked by #N": take on the blocking task in the same run, as its own issue and its own PR into `develop`, then resume the original. File the blocker first if it has no issue.
- Stop and ask only for what `docs/agents/spec-implementation.md` reserves to the developer (merging, promotion, production, new dependencies, product decisions).
</important>

<important if="you are changing PRs or issues, labels, or running gh commands">
- `gh` here is below 2.82.1: use `gh api` REST for labels, titles, bodies and assignees, not `gh pr edit` / `gh issue edit`. See `docs/agents/issue-tracker.md`; labels in `docs/agents/triage-labels.md`.
- Commits: Conventional Commits, in English. Merge only into `develop`.
</important>

<important if="you are reading or touching credentials or env files">
- Never read `.env*`, `.dev.vars*`, `.ai/qa/*.env` or `.e2e-tiles/` (committed example templates excepted).
</important>

## Agent skills

### Issue tracker

GitHub Issues on `design4pro/planned.travel` via `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Plain category/priority/hold labels. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: glossary in `GLOSSARY.md`, decisions in `docs/adr/`. See `docs/agents/domain.md`.
