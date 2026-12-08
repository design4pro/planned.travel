# 0053. Matt Pocock's skills replace the cezar pipeline

Status: accepted
Date: 2026-12-08
Supersedes: ADR 0006, 0014, 0015, 0018, 0025, 0032, 0033, 0035, 0039, 0040, 0045, and ADR 0031 (No merge gate) as to who merges.

## Context

The repository was worked by an unattended pipeline: cezar as the orchestrator, the `om-*` and
`afk-*` skills, labels as a state machine and a `validation.commands` gate in
`.ai/agentic.config.json`. We no longer work that way. PR #2004 removed the tooling; the documents
that described it stayed.

## Decision

1. Work is driven by a developer's request, using Matt Pocock's skills (`.agents/skills/`) and the
   `matt-*` agents (`.claude/agents/`): `to-spec`, `to-tickets`, `implement`, `code-review`.
   `docs/agents/spec-implementation.md` says how a spec issue is built.
2. The checks are `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`, plus e2e in CI.
3. Labels describe an issue (`docs/agents/triage-labels.md`). No label starts work, marks readiness
   or authorizes a merge.
4. Merging a pull request and promoting `develop` to `main` are the developer's.

## Consequences

- Nothing starts, reviews, approves or merges a pull request unattended.
- No agent attestation replaces CI: lint, typecheck, build and unit tests run on pull requests.
- Specs and plans written before this date still name the old tooling. Their design stands; their
  process wording does not.
