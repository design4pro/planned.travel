# Cezar and Codex

The supported project runtime is the official [open-mercato/cezar](https://github.com/open-mercato/cezar)
with Codex as the default runner. `.ai/cezar/config.json` keeps `baseBranch: develop`,
`maxParallel: 2`, `skillsRepos: []` and the chosen Codex model. This migration prepares the
repository; it neither installs a global CLI nor starts or reconfigures a host service.
The former fork-specific patches and service instructions are historical, not prerequisites.

For host-installed `codex-project` and per-repository Codex state, see
[Project-isolated Codex](codex-isolation.md). Cezar selects that launcher through
`CEZ_CODEX_BIN`; the ordinary personal Codex environment remains separate.

## Instructions and skills

`AGENTS.md` is the entry point for Cezar and Codex. The installed project skills include the
manifest-pinned Open Mercato collection and provider packages pinned in
`scripts/agents/skills-providers.json`; `.agents/skills/impeccable` remains a separately approved
addon. The Open Mercato collection is pinned to
`open-mercato/skills@a90b091d27141a6cd12f363e94ebd0f5f84ba615`.
`scripts/agents/skills-upstream.json` records every upstream blob and three reviewed local repairs;
`skills-providers.json` pins the approved provider repositories and commits; `skills-lock.json`
hashes complete skill directories without requiring a fixed skill inventory. Local policies live in
`.agents/policies/`, workflow contracts in `.agents/workflows/`, and independent reviewer briefs in
`.agents/reviewers/`. They are ordinary project documentation, not a second skill installation.

Before each skill, including nested calls, read its matching policy as routed by `AGENTS.md`.
An upstream instruction to look for an optional `.ai/skills` override does not replace this router.
Use fresh generic sub-agents with the relevant reviewer brief instead of Claude-specific types.
The optional upstream multi-model harness requires a Claude conductor; it remains vendored as
part of the complete collection but is not configured or used by this Codex delivery pipeline.

The enrolled primary checkout automatically installs newer `open-mercato/skills` commits from
`main` at Cezar startup and every six hours while Cezar runs. The host updater stages and verifies
the managed collection, waits for idle readers, and publishes skills, manifest, provider-source
policy, lock and this pin together with a recovery journal and retained backup. Other projects and linked worktrees
are not enrolled implicitly. Details and opt-out: [Project-isolated Codex](codex-isolation.md).
Automatic installation leaves a local Git diff; it never commits, pushes, changes repository
policies or runs downloaded code. A changed upstream base for a local repair stops installation
and appears in Cezar's update status. The `skills-update` workflow reviews the installed diff,
applies upgrade notes and runs the gate before preparing a draft PR.
`pnpm install-skills` remains a manual Open Mercato pin-restoration tool; run it only with project
readers stopped. Both update paths preserve provider packages and Impeccable bytes and executable
modes, and reject unpinned additions. Automatic publication retains full-tree concurrency checks.
Provider packages and Impeccable are updated separately.
Explicit manual updates use `pnpm install-skills -- --ref <full-reviewed-SHA>`.
Never recreate another tool's skill directory as a compatibility alias.

## Local execution

Use `cezar` to open the project cockpit and select a delivery workflow. Use
`cezar run "<task>" --workflow <name>` for standalone workflows that do not need a live cockpit.
The project default selects Codex. Agents read `AGENTS.md` and follow the named skill instructions.

A fresh checkout needs `pnpm worktree:bootstrap`. Workflows use the retrying
`.ai/scripts/bootstrap.sh`; those needing the application select `--profile worktree --no-seed`.
There is no implicit Claude SessionStart hook. The configured gate is
`node scripts/ci/validation.mjs`; `--resume` is local interruption recovery, never CI evidence.

Codex does not enforce Claude `allowedTools` or permission settings. The restrictions in
`.agents/policies/security.md` and `.agents/policy.json` are repository policy and static tests,
not an OS sandbox. Host credentials and runner permissions remain an operator responsibility.
This migration grants no production writes, main promotion or permission bypass.

## Retained workflows

| Workflow              | Purpose                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------- |
| `backlog`             | Deterministic read-only readiness report; use the main checkout for local run visibility. |
| `brainstorm`          | Interactive product discussion with `om-brainstorm`.                                      |
| `triage`              | Verify one issue and write its durable Agent Brief under atomic ownership.                |
| `unblock`             | Resolve an agent-owned hold on independent evidence; preserve human holds.                |
| `spec`                | Write a design-only specification with `om-auto-write-spec`.                              |
| `plan-to-spec`        | Specify one already approved plan stage; specialist review remains mandatory.             |
| `spec-to-tickets`     | Slice one merged specification into bounded implementation tickets.                       |
| `implement-spec`      | Implement a merged specification with Open Mercato.                                       |
| `implement-ticket`    | Implement a ready brief, run the gate, review, QA, CI wait and guarded merge.             |
| `issue-autofix`       | Explicit issue delivery through `om-auto-fix-issue`.                                      |
| `pr-autopilot`        | One PR owner coordinates review/QA/fixes and native CI waiting.                           |
| `pr-review`           | Explicit review through `om-auto-review-pr`.                                              |
| `pr-fix`              | Address assessed review findings with `om-auto-fix-pr`.                                   |
| `housekeeping`        | Report merged-issue candidates, then use `om-close-fixed-issues` with atomic claims.      |
| `lessons`             | Weekly delivery retrospective and at most one reviewed local repair.                      |
| `skills-update`       | Review an installed update or resolve repair conflicts, then prepare one draft PR.        |
| `context-maintenance` | Archive completed contexts with active-run protection.                                    |

`issue-groom` was consolidated into issue preparation/triage. Scheduled architecture review and
product radar were removed: they create additional speculative work and duplicate manual review
or discovery skills. Their live automation records are audit findings, not silently deleted state.

## Ownership, validation and publication

GitHub item writes use the descriptor's `get-lock`, `acquire-lock` and `release-lock` with
`refs/om-locks/{issue|pr}-N`. The lock binds the item, run and unique owner; a shared login is not
ownership. Verify `in-progress` as an additional gate, re-read after acquisition, recompute the
change and release on every exit. Transport errors never fall back to comment-only ownership.
Release is compare-and-delete of the exact SHA, not REST DELETE. See the narrowly scoped lease
exception in `.agents/policies/security.md`.

New issue creation in the spec/plan workflows uses `pipeline-control.mjs reserve-creation` and
`release-creation`: a resumable, exact-run lease in the shared Cezar store. It serializes creation
on the one configured host and never replaces the remote lock acquired after an issue has an ID.
Foreign or crashed reservations are never automatically removed.

Legacy `release-leaked-claims.mjs` is report-only and refuses mutation. The deterministic
`close-fixed-issues.mjs` remains a report/library but refuses `--apply`; the upgraded skill owns
writes. Merge confirmation does not run the legacy mutator. A separate graph stage applies the upgraded skill to this merged PR only and verifies eligible issue closures before success.

Keep full validation, executed required CI, current head/base/policy evidence, unresolved-thread
checks, human holds and the QA gate. `needs-qa` requires current-head sign-off by independent
reviewers; security/high-risk work also requires an independent security verdict. Rejections get
at most three fix rounds. Agents merge only into `develop`; the `do-not-merge` promotion remains
protected. `node .ai/scripts/pr-state.mjs <pr> [--wait]` provides compact paginated evidence;
unknown or incomplete checks never pass. GitHub's aggregate can be green on a draft when
repository jobs were skipped and an external app succeeded. The snapshot explains the draft
status, and `--wait` returns immediately for an open draft.

`implement-ticket` opens a draft for new work and resolves its published PR from the issue
branch. `pr-autopilot` takes an existing PR by number from the Cezar task. Both graphs verify
the PR, published head, configured base and Ready for review state before native CI waiting,
which releases the agent slot. They recheck executed CI before merging and confirm the exact
head on GitHub before releasing the delivery claim. Linked worktrees execute these checks
from the primary checkout, so older PR branches use the current delivery helper.
The issue-admission check also reads the primary checkout's backlog implementation while keeping
the task worktree as its current directory. For eligible PRs, the trusted primary-checkout merge check verifies the active run and exact
head, atomic ownership, repository rules, independent verdicts, holds and executed CI.
It submits a protected squash bound to that head and confirms the result on GitHub.
The graph has no model turn between green CI and the merge.

On a settled run, cockpit **Continue** opens another agent session and can show **Done** while
graph nodes are still pending. **Open PR** opens the linked GitHub page. When repairing a settled
run, its owner explicitly verifies and completes the outstanding delivery steps using the same
claims protocol.

### Local validation

Stage the candidate and run `node scripts/ci/validation.mjs --for-commit`. The normal hook runs
lint-staged and checks the local result against the resulting index. The result is specific to the
worktree, branch head, staged tree, command list, Node runtime and installed manifest. The result expires after one hour. An ordinary
commit without matching evidence uses the existing hook checks. Cezar issue delivery runs the same
full configured gate in its graph. GitHub CI executes separately.

## Weekly delivery improvement

The existing Weekly lessons schedule runs `lessons`. The check step reads a bounded projection
of terminal Cezar runs from the previous 14 days. It includes at most 30 records and only run IDs,
workflow and step statuses, finish times, PR numbers and continuation counts. It never exports
task text, command output or transcripts. A terminal agent continuation with pending CI or merge
nodes needs fresh GitHub confirmation before anyone counts the delivery as complete.

The retrospective uses the deterministic `om-pipeline-retro` ranking for finished PRs. It may
judge an existing, verified and sanitized bundle through `om-judge-agent-session`; insufficient
evidence leaves that lane unavailable. One reproducible and unowned failure may reach the
separate repair stage. In this checkout, use the existing deterministic tooling tests for the
regression. `om-evolve-harness` requires an explicitly configured eval harness and its command
slots. A repair requires independent review, the full local gate and normal ownership. The
workflow leaves one reviewed local patch and its evidence in the run's Assets. Publishing it
requires a separate maintainer decision, so the delivery dispatcher cannot adopt it early.

## Automation cutover

See [the automation audit](automation-audit.md) for observed records and recommendations.
`docs/agents/cezar-automations.json` contains paused candidate definitions, not proof of the live
host state. Do not apply it automatically. The local `.ai/cezar/automations.json`, Codex schedules,
cron, launchd services and GitHub settings were not changed by this migration.

Before enabling a new owner, inspect and drain existing workers, preserve their claims and
reconcile their handoffs. Do not run old comment-only claimers alongside atomic claimers or run
multiple allocators for the same issue. The old Paperclip pilot integration and its alternative
review/publication rules are removed from the repository; its host services require a separate
operator cutover. No scheduler is assumed active merely because its configuration file exists.
