# Specifications — agent rules

A spec is a designed change: the problem, the solution, the phases and the assertions that say each
phase landed. `docs/plans/` is the backlog source and GitHub Issues the execution surface; a spec is
what sits between them.

This file is the contract for the directory. Specs are written with the `to-spec` skill (or the
`matt-spec` agent), sliced into tickets with `to-tickets` (`matt-tickets`) and built as described in
[`docs/agents/spec-implementation.md`](../../docs/agents/spec-implementation.md). Both writing steps
draft for approval and publish to GitHub Issues only once approved.

## Checks

The checks for any change are `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`; CI runs the
same plus e2e. Specs written before 2026-12-06 name an older "validation gate"
(`.ai/agentic.config.json`, `.ai/scripts/*`, `om-*` and `afk-*` skills). That tooling is gone: read
those mentions as these checks and the skills above. See
[ADR 0053](../../docs/adr/0053-matt-pocock-skills-replace-the-cezar-pipeline.md).

## E2E

All product E2E scenarios execute through e2e-inc. Resolve an old `e2e/*.spec.ts` reference through
[the current owner inventory](../../docs/testing/e2e-inventory.json), and use
[the execution guide](../../docs/testing/e2e.md) for current commands and CI. An absent inventory
entry or a proposed test path does not establish existing coverage; future cases remain planned until
implemented and executed. Historical visual-test proposals never restore the removed
screenshot-baseline gate.

New custom-browser cases belong in `e2e/browser/*.e2e.ts`, use `browserTest()` from
`e2e/driver/test.ts` and register `test.finish()`. Portable cases belong in `e2e/native/*.e2e.ts`.

## Where a spec lives

The directory **is** the state. There is no index file.

| Directory                | Status field                    | Meaning                                                        |
| ------------------------ | ------------------------------- | -------------------------------------------------------------- |
| `.ai/specs/`             | `draft`, `ready`, `in-progress` | Being written; merged and waiting for a build; a build is open |
| `.ai/specs/implemented/` | `implemented`                   | Every phase shipped                                            |
| `.ai/specs/archived/`    | `archived`                      | Superseded by a later decision, or abandoned                   |

`assets/` holds the static reproductions a spec is measured against and is not a status directory.

## The metadata table

Directly under the `H1`, before the first section, these four rows in this order:

```markdown
| Field              | Value       |
| ------------------ | ----------- |
| **Status**         | implemented |
| **Issue**          | #133        |
| **Spec PR**        | #368        |
| **Implementation** | #382, #385  |
```

`none` is a valid value for `Issue`, `Spec PR` and `Implementation`, and is written out rather than
left blank so that an empty cell always means somebody forgot. `Implementation` lists the pull
requests in the order they merged.

A spec written from a plan stage may carry a fifth row naming the stage and its plan file:
`| **Plan** | 04-S3 (docs/plans/04-budget-and-currencies.md) |`.

An **archived** spec carries a `Superseded by` row, last, and only an archived spec may:

```markdown
| **Superseded by** | #382 |
```

## Always

- Give a new spec the filename `YYYY-MM-DD-kebab-case-slug.md` and the metadata table above.
- Move a spec between directories with `git mv`, and change `Status` in the same commit.
- Append the implementation pull request to `Implementation` when a phase merges — every phase, not
  only the last.
- Repoint anything that follows a moved spec today — an `assets/` README, a code comment. A dated
  record (a merged PR body, the body of the spec itself) is history and is not rewritten.
- Record what shipped differently from the design as an `## Amendment` section in the spec, with its
  pull request number. A spec that quietly disagrees with the product is worse than no spec.

## Ask First

- Moving a spec to `implemented/` when a phase is unbuilt. Partial delivery keeps `Status:
in-progress` and the built pull requests listed.
- Moving a spec to `archived/` at all. Abandoning a designed decision is a product call.
- Editing the metadata table of a merged spec other than to append an implementation pull request.

## Never

- A spec at `ready` or `in-progress` with neither an issue nor a `Plan` row.
- A spec at `implemented` with an empty `Implementation`.
- A spec at `archived` with an empty `Superseded by`.
- A PNG in this directory. Frames go to a scratchpad; `assets/` takes the dependency-free `.html`
  reproductions a spec measured, and nothing else.
