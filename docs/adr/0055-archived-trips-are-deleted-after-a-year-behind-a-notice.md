# Archived trips are deleted after a year, behind a 30-day notice

Archived trips stopped counting against the plan's trip limit (#813), so the archive would otherwise
grow forever. Twelve months after a trip is archived its members get a notice; thirty days later the
weekly retention cron deletes it, with its files, unless somebody restored it. `trips.archived_at`
starts the first clock and `trips.deleted_at` the second. Restoring clears both.

Finding due trips means reading across tenants with no session, so `src/server/catalog` gains a fifth
member, `trip-retention.ts`, in the shape of the audit retention discovery: organisation and trip ids
only, cutoff-filtered, bounded and read-only. Everything else goes through a `TenantScope`.

## Rules

- Nothing is deleted without a notice. The notice is sent before the trip is marked, and a trip with
  no member left in the workspace is never marked (its resolution is ADR 0052's).
- Every write repeats the retention predicate, so a restore during the run wins.
- A trip archived before `archived_at` existed has no date to count from and is kept.
- The notice has no switch in notification settings: it precedes an irreversible delete.

## Considered

- **Notice only, no automatic delete.** Leaves the archive unbounded.
- **Delete on a per-request path.** A workspace nobody visits would never be cleaned, and a read
  would delete data.
