# Costs tab localisation and logical CSS (#830, F1 of #829)

Goal: finish follow-up F1 of spec #829. Verify the costs-tab copy is localised and make the balances bar direction-aware (RTL).

Source doc: .ai/specs/implemented/2026-10-04-show-where-the-money-went.md

Scope:

- `src/routes/_app/trips/$tripId/-costs/rail.tsx`: `left-1/2`/`right-1/2` become `start-1/2`/`end-1/2` in the balances bar.

Non-goals:

- No new i18n keys: the keys were already in all 23 locales (parity test green).
- No change to the spec file or to the other costs components.

Risks:

- Visual direction is unchanged in LTR. RTL mirrors the bar as intended. Verified by the UI check.

## Progress

PR: #1996 (draft, Status: in-progress)

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Logical CSS in balances bar

- [x] 1.1 Replace physical left/right positioning with logical start/end in rail.tsx - e707e2db
- [x] 1.2 Run validation gate and open PR - e707e2db
