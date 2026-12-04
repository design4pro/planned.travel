# Plan — packing groups are records (#851, Phase 2)

**Source doc:** .ai/specs/2026-10-04-packing-groups-become-records.md
**Base:** develop
**Branch:** feat/packing-groups-category-records
**Status:** in-progress

## Tasks

| Phase | Step | Title                                                                                        | Exec   | Status | Commit    |
| ----- | ---- | -------------------------------------------------------------------------------------------- | ------ | ------ | --------- |
| 2     | 2.0  | Schema, migration and erasure registry                                                       | inline | done   | f76ce31a  |
| 2     | 2.1  | Batch helpers and category read/list repository                                              | inline | done   | 4257ccaa  |
| 2     | 2.2  | Adoption of string headings (adoptStringCategories, createListCategory, adoptListCategories) | inline | done   | (pending) |
| 2     | 2.3  | Rename and delete categories with string mirror and released count                           | inline | todo   |           |
| 2     | 2.4  | Item writers take categoryId; invariant I1/I2 checks; reorderListItems batch                 | inline | todo   |           |
| 2     | 2.5  | Template apply creates groups in one batch; template-from-list reads groups; ceilings        | inline | todo   |           |
| 2     | 2.6  | Server functions: category fns, guarded item/template fns, reorder                           | inline | todo   |           |
| 2     | 2.7  | Loader (loadTripLists categories, canWrite) and route wiring                                 | inline | todo   |           |
| 2     | 2.8  | Tenant-isolation and cross-trip tests for category writers                                   | inline | todo   |           |
| 2     | 2.9  | Client grouping (list-utils) and category section UI                                         | inline | todo   |           |
| 2     | 2.10 | Dialogs: group select, group create/rename, duplicate validation                             | inline | todo   |           |
| 2     | 2.11 | Locale keys in all 23 locales, CONTEXT.md, dev seed                                          | inline | todo   |           |
| 2     | 2.12 | Final gate and review fixes                                                                  | inline | todo   |           |

## Non-goals

- Phase 3+ (membership reads, assignment UI beyond Phase 2 scope).
- Changing the `packing_items.category` string column removal (kept, mirrored per I1).

## Risks

- Full `pnpm test` exceeds the 9-minute shell limit; run vitest projects separately.
- Phase 2 is large; may need `om-auto-continue-pr-loop` resumes.
