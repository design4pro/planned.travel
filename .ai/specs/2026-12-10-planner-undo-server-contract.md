# Planner undo: server compatibility contract

| Field              | Value |
| ------------------ | ----- |
| **Status**         | ready |
| **Issue**          | #2089 |
| **Spec PR**        | #2091 |
| **Implementation** | none  |

## TLDR

[Planner undo](2026-10-16-planner-undo.md) is gated on a server contract that can refuse a stale
inverse atomically and restore everything a forward edit removed. This spec supplies it: a per-Trip
**plan revision** maintained by database triggers, a guard statement that runs inside the same D1
batch as every inverse, server-authored restoration data for every tracked edit, and four new narrow
inverse server functions. No server-side history, no redo, no general undo endpoint.

This design amends the undo spec's "existing write interfaces only" constraint, which that spec
shows cannot be met safely. Everything else in it (ring, coordinator, lifecycle, UI, localization,
release verification) stands.

## Problem

The undo spec records three blockers: no writer takes an expected version; the board omits
`transportMode`, participants and Reservation links, and no writer restores them together; and the
composite writes share no transaction. A client-side refresh before undo leaves a read/write race.

## Decision 1: one plan revision per Trip

New additive table `trip_plan_revisions(trip_id PK -> trips on delete cascade, organization_id,
revision integer not null default 0)`. A missing row reads as `0`.

`AFTER INSERT`, `AFTER UPDATE` and `AFTER DELETE` triggers add one to the revision of the affected
Trip. They are hand-written SQL in the migration (precedent: `0030_release_content`).

| Table                     | Trip resolved from                              |
| ------------------------- | ----------------------------------------------- |
| `days`                    | `trip_id`                                       |
| `places`                  | `trip_id`                                       |
| `day_assignments`         | `trip_id`                                       |
| `assignment_participants` | the assignment's `trip_id`                      |
| `day_notes`               | `trip_id`                                       |
| `day_accommodations`      | `trip_id`                                       |
| `reservations`            | `trip_id`                                       |
| `transports`              | `trip_id`                                       |
| `transport_legs`          | its own or its transport's `trip_id`            |
| `place_tags`              | the place's `trip_id`                           |
| `place_photo_selections`  | `trip_id`                                       |
| `expenses`                | `trip_id`                                       |
| `trip_files`              | `trip_id`                                       |
| `check_ins`               | `trip_id` when set, else the Trip of `place_id` |
| `collection_places`       | the Trip of `source_place_id`                   |
| `journey_entries`         | the Trip of `source_place_id`                   |

`check_ins`, `collection_places` and `journey_entries` are personal rows that only reference a
Place. Their triggers fire on insert, delete and `UPDATE OF` the referencing columns only
(`source_place_id`; `place_id`, `trip_id`), so editing a private journal body never moves a
revision that other editors can observe.

An update that moves a row between Trips (or changes a referenced Place) bumps both old and new.
The increment is an `INSERT ... SELECT ... FROM trips WHERE id = ... ON CONFLICT DO UPDATE`, so a
cascading Trip delete, where the Trip row is already gone, is a no-op and never an FK failure.

The revision is deliberately coarse. Any change to the plan, by anyone, including the same person
in another tab, makes every outstanding inverse stale. That matches the undo spec's rule that a
foreign update clears the ring, and it cannot miss a field the way per-row versions can. Triggers
rather than application code, so no current or future writer, queue consumer or rolled-back Worker
can forget to bump.

The number is opaque to the client: compare for equality only, never infer a count of writes.

## Decision 2: forward writes report the revision they moved

The writers behind the four tracked edits (`createPlanPlaceFn`, `schedulePlaceFn`,
`reorderPlanFn`, `unschedulePlaceFn`) add two fields to their response:

```ts
plan: { before: number; after: number }
restore: /* what the matching inverse needs, per edit */
```

| Forward              | `restore`                                                                       |
| -------------------- | ------------------------------------------------------------------------------- |
| Add Place with a Day | `{ dayId, dayRun }`, the Day's prior run, journeys included                     |
| Add Place, no Day    | `{}`                                                                            |
| Schedule Place       | `{ dayId, dayRun }`                                                             |
| Reorder              | `{ days: [{ dayId, dayRun }], restoreTimes }`, prior times of every cleared row |
| Remove Stop          | `removed` (Decision 5)                                                          |

`before`, all of `restore`, the write and `after` are **one atomic batch**: `before` is selected by
the first statement, the restoration rows are selected before any write statement, and `after` is
selected last. `restore` is **never built from the client's board**: a stale board would let an undo
write back a value another person had already replaced, with a matching revision. Reads made before
the batch (which the writers need to plan their statements) are not a source for `restore`.

All four forward writers and all four inverses use `runAtomicBatch`, never `runBatch`, which falls
back to sequential execution.

`createPlanPlaceFn` with a Day currently inserts the Place and the Stop separately. It must write
both in one batch, keeping the quota enforcement of `createPlace`. A composite forward operation
that still needs a second call (a Transport restatement) is not undoable until it is folded into
that batch; the client records no entry for it and clears the ring.

Each forward writer also reads the revision as `planned` **before any planning read**. The batch
selects its rows by what those reads said (which Day a Stop is on, which rows stay put), so a plan
edit landing between them and the batch can leave `restore` describing the wrong Days. If the
in-batch `before` differs from `planned`, the write proceeds as it does today but the response
carries `restore: null`. Equality proves nothing in the plan changed between planning and the
batch.

## Decision 3: the guard runs inside the inverse's batch

Every inverse takes `expectedRevision` and executes one atomic batch whose **first statement is the
guard**. The guard raises a constraint error, rolling the whole batch back, unless all of these hold
at execution time:

1. the Trip exists in the caller's `organization_id` and is not archived;
2. the caller has a `trip_members` row on it with a role in `TRIP_WRITE_ROLES`;
3. the Trip's revision equals `expectedRevision`;
4. the inverse's own conditions: for `restoreStopFn`, every participant it is about to insert is
   still a member of the Trip; for `undoAddPlaceFn`, the dependant rule of Decision 4.

`trip_members` has no revision trigger, so condition 4 is what stops a person removed or erased
after validation from being re-inserted.

Mechanically: an `INSERT INTO plan_guards(ok) SELECT 0 WHERE NOT EXISTS (<conditions>)` against a
table with `CHECK (ok = 1)`, so a passing guard inserts nothing and the table stays empty. It is
built with the tenant predicate like every other statement and lives in the repository layer.

The usual guards (`requireTrip`, archive, `assertTripRole`, child-belongs-to-Trip) still run first,
unchanged, so an unreadable Trip answers `NotFoundError` and reveals no revision (ADR 0007). The
batch guard exists only to close the race after them. When it fires, the repository re-runs the
ordinary guards to report an access refusal as itself, and otherwise throws
`PlanChangedError` (authored public copy, no ids, no revision value). It is never retried. Only a
failure of the `plan_guards` check is translated this way; a unique, foreign-key or other
constraint failure keeps its own handling.

## Decision 4: four narrow inverses under new names

| Forward        | New inverse          | Writes, in one guarded batch                                                           |
| -------------- | -------------------- | -------------------------------------------------------------------------------------- |
| Add Place      | `undoAddPlaceFn`     | delete the Place (its one created Stop cascades), restore that Day's prior run         |
| Schedule Place | `undoScheduleStopFn` | delete exactly that Stop, restore that Day's prior run; the Place and other Stops stay |
| Reorder        | `undoReorderFn`      | restore each affected Day's run, positions and the cleared times                       |
| Remove Stop    | `restoreStopFn`      | insert the Stop, participants and Reservation links, restore that Day's run            |

Each returns `plan: { before, after }`; `restoreStopFn` also returns the new `assignmentId`.

Restoring the prior run matters because `schedulePlaceFn` accepts `items`, which can reposition
departing journeys in the forward batch; merely restating them would keep the moved positions. Each
inverse mirrors the affected Days to the trip room as its forward writer does.

They are new functions, not an optional `expectedRevision` on the existing ones, because input
schemas strip unknown keys: a rolled-back Worker would accept the call and run the delete
**unguarded**. An unknown function fails closed.

`undoAddPlaceFn` additionally requires, inside the guard statement:

- the only Stop of the Place is the single named one (or there is none, for an add without a Day),
  and it belongs to this Place and Trip;
- that Stop has no `assignment_participants` row and no Reservation with its `assignment_id`;
- no row references the Place in `day_accommodations`, `reservations`, `expenses`, `trip_files`,
  `check_ins`, `place_tags`, `place_photo_selections`, `collection_places` or `journey_entries`.

There are no exceptions and no client-supplied exclusion list. Dependants are refused even when the
revision matches, with the same `PlanChangedError`, which never names the kind of dependant. It
enqueues the same Trip rollup as `deletePlanPlaceFn`.

## Decision 5: the removed Stop is described by the server

`unschedulePlaceFn` returns `restore.removed`, read inside the delete's batch before the delete:

```ts
{
  dayId: string
  placeId: string
  orderIndex: number
  startTime: string | null
  endTime: string | null
  durationMinutes: number | null   // null stays null; never the Place default
  transportMode: TransportMode | null
  notes: string | null
  reservationStatus: ReservationStatus
  participantUserIds: string[]
  reservationIds: string[]         // reservations whose assignment_id pointed at the Stop
  dayRun: DayRunItem[]             // the Day's run before removal, journeys included
}
```

It carries ids and the Stop's own fields only, no Reservation content. It is returned only to a
caller who just passed the write guards, and the client keeps it in memory only.

`participantUserIds` holds current Trip members only, by the definition `getTripItinerary` reads
with. Rows of people who have left are stored but never shown; they are neither disclosed here nor
restored. A member who leaves **after** the removal refuses the restore.

`restoreStopFn` treats the snapshot as untrusted input and validates it all with Zod: the Day and
Place belong to the Trip; every participant is a current member of the Trip (the
`setAssignmentParticipants` rule: a departed one refuses the whole restore, naming no id); every
Reservation belongs to the Trip and currently has `assignment_id IS NULL`; array bounds are those of
the existing writers (50 participants, the day-run bound, 100 Reservation ids). It grants nothing an
editor could not already do with the existing writers.

Restoring a link writes `reservations.assignment_id` and nothing else. It does not go through
`updateBookingFn` and has no ledger, notification or file side effect.

The new Stop gets a server-minted id; the client never supplies one. The client remaps old to new
across the ring as the undo spec describes.

## Decision 6: ordering and times

`undoReorderFn` takes the prior run of every affected Day (the reorder call's bounds) plus
`restoreTimes`: `{ kind: 'stop' | 'note', id, startTime, endTime }` for each row whose times the
forward move cleared (a Note has `time` in `startTime` and no `endTime`). Each entry must name a row
in the runs. Rows are matched by typed ref, never by raw id across tables. Positions are renumbered
as `reorderDayTimelines` does; the same stored fractions are not required, the same rendered order
is. The runs and times come from the forward response's `restore`. A run that does not name exactly the rows now on those Days is refused rather than spliced:
unlike a forward drag, an inverse does not tolerate omissions.

## Decision 7: how the client uses revisions

- An entry stores `{ before, after }`. When pushing a new entry, if its `before` differs from the
  top entry's `after`, something else wrote in between: clear the ring, then push.
- Undo sends the top entry's `after` as `expectedRevision`. On success, the next entry's expected
  value becomes the returned `after`, but only if the returned `before` equals what was sent.
- On `PlanChangedError`, any other refusal, or an ambiguous network result: clear the ring, reload,
  tell the person. No retry.
- A forward response without `plan` and `restore` (older Worker), or with `restore: null`, records
  nothing and clears the ring, so the Undo control is simply absent.

Room-event invalidation stays as a UI nicety; safety no longer depends on it.

## Deployment and rollback

1. **Migration, additive:** `trip_plan_revisions`, `plan_guards`, triggers. The previous Worker is
   unaffected and its writes already bump revisions. No backfill.
2. **Server:** repository changes, new response fields (ignored by old clients), the four inverses.
3. **Client:** ring, coordinator and control, in all 23 locales.

Rolling the Worker back leaves the table and triggers in place and harmless; open new clients get
"function not found" from an inverse and clear their ring.

The triggers affect later table rebuilds in two ways. Recreating a table drops its own triggers,
and a trigger on another table whose body reads the dropped table makes the rebuild's
`ALTER TABLE ... RENAME` fail. So any migration that rebuilds a table a trigger sits on **or
reads** (`trips`, `places`, `day_assignments`, `transports` included) must drop all dependent
triggers first and recreate them afterwards. Slice 1 adds this rule to `docs/DEPLOY.md` §5, and a
migrations-built test asserts the full trigger set after replaying every migration.

Both new tables carry or relate to tenant data: `trip_plan_revisions` joins the tenant-table
registry and cascades with its Trip; workspace deletion and erasure checks must account for it.
`plan_guards` holds no rows.

## Required proof

Every plan-revision, forward-response and inverse test runs on a migrations-built database
(`ddl: 'migrations'`): the default test harness builds from `schema.ts`, has no triggers, and would
leave the revision at 0 so that every guard passes.

- every listed table bumps on insert, update and delete; cascading Trip and workspace deletes succeed;
- for each inverse: a foreign write between forward and undo refuses with nothing changed;
- for each inverse: role downgrade, removal from the Trip, archive, another Trip's ids and another
  workspace's ids all refuse with nothing changed, with non-disclosing errors;
- remove then restore yields identical Stop fields, participants, Reservation links and rendered
  order; reorder then undo restores cleared times;
- add Place is refused once any dependant exists;
- a value changed by another person before a stale client's reorder survives that client's undo;
- a participant removed between validation and the batch (the harness `beforeStatement` barrier) is
  not re-inserted, and the whole restore rolls back;
- a guard failure rolls back the whole batch; a unique violation is not reported as
  `PlanChangedError`;
- a Stop moved between the planning reads and the batch (`beforeStatement` barrier), for both
  unschedule and reorder, yields a response that is not undoable;
- schedule with moved journeys, then undo, restores their positions;
- editing a private journal entry does not move the Trip revision;
- two consecutive undos work, including one that refers to a restored Stop;
- existing writers that read affected-row counts are unchanged by the triggers.

## Out of scope

Undo of anything beyond the four tracked edits, redo, persisted history, collaboration merge.

## Implementation slices

1. Plan revision: migration, triggers, trigger-set test, the DEPLOY §5 rebuild rule, and
   `plan: { before, after }` on the four forward writers (including the atomic add). Ships alone,
   invisible.
2. Guarded inverses: guard, `PlanChangedError`, `restore` on the four forward writers, the four
   server functions and their refusal tests. Depends on 1.
3. The client capability: ring, inverse planner, coordinator, control, 23 locales, browser journeys.
   Depends on 2. All four operations ship together.

Slices 1 and 2 are `risk-high`: security and tenancy review on the diff.

## Resolved assumptions

| #   | Question                                    | Applied default                                                              | Why                                                                                                                    |
| --- | ------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1   | Per-row versions or per-Trip revision?      | Per Trip, by trigger.                                                        | Cannot miss a writer or a field; false refusals only cost an undo, which the ring already discards on foreign updates. |
| 2   | Guard on existing writers or new functions? | New functions.                                                               | An old Worker strips an unknown guard field and writes unguarded.                                                      |
| 3   | Reuse the removed Stop id?                  | No, server mints a new one.                                                  | Client-chosen primary keys add risk; the undo spec already specifies remapping.                                        |
| 4   | Where does the restore snapshot live?       | Client memory, server-authored, revalidated on use.                          | Keeps the "no server history" constraint.                                                                              |
| 5   | A departed participant?                     | Left before the removal: not captured. Left after: refuse the whole restore. | Hidden rows are not part of the visible state; a later departure must not be reversed.                                 |

## Design review

An independent security and tenancy review on 2026-12-10 returned **approve with required changes**:
server-authored restoration data for every edit, prior journey order for schedule and add,
participant membership inside the guard, filtered participant snapshots, narrow triggers on
personal tables, the table-rebuild rule, an exact dependant rule, error classification, room
mirroring and migrations-built tests. All are incorporated above. A second pass required one more change, `restore: null` when the plan
moved between the planning reads and the batch, and approved the design with it. It is incorporated
in Decision 2.
