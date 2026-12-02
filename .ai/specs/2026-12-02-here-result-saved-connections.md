# A saved HERE connection is a HERE Result

| Field              | Value |
| ------------------ | ----- |
| **Status**         | draft |
| **Issue**          | #797  |
| **Spec PR**        | none  |
| **Implementation** | none  |

## 📝 TLDR

A transit connection saved from a HERE search (a `transports` row whose stations and legs came from the HERE
transit API) is treated as a **HERE Result** under Platform Terms §6.4 j and §6.4 h. The maintainer chose this reading
(Ruling 2 on #797). This spec designs what follows from it: the stored HERE data expires within 30 days, and a saved
HERE connection is visible only to the trip members who can see the trip, never to other tenants. The spec changes no
code, schema or migration. It records the decision, the rules the implementation must meet, and the open legal
confirmation.

**This is not a legal opinion.** The reading is the maintainer's chosen interpretation of the Platform Terms, and
the legal basis is marked `⚠ NEEDS HUMAN CONFIRMATION` below. The PR stays draft until that confirmation is recorded.

## 📝 Problem Statement

Measured at HEAD by reading the code.

- `saveSearchedConnection` (`src/server/repos/transports.ts`) stores the legs and stations of a connection the user picked
  from a HERE transit search, as a `transports` row in the trip. The stored chain is HERE data, but nothing in the row
  says so, and no expiry is set.
- Merged #798 stopped HERE transit results from being shared across tenants. The sharing path is closed; the retention
  and provenance questions are not answered by it.
- The Platform Terms §6.4 j and §6.4 h question is whether a saved HERE chain is (1) the traveller's own record, which
  may be kept indefinitely, (2) a HERE Result, which must expire and must not be shown to others, or (3) only unmodified
  HERE fields, which would need a provenance marker and a migration. #797 asked a human to choose.

The maintainer chose reading (2) on #797. Under it, the current behaviour (no expiry, no provenance) does not meet the
terms, and the product must change.

## Decision

| Question                                  | Chosen reading             | Consequence                                                                                         |
| ----------------------------------------- | -------------------------- | --------------------------------------------------------------------------------------------------- |
| Is a saved HERE connection a HERE Result? | Yes (Ruling 2)             | Retention and visibility rules below apply to the whole saved chain, not only to unmodified fields. |
| Legal basis                               | ⚠ NEEDS HUMAN CONFIRMATION | Merge is gated on a recorded confirmation of §6.4 j and §6.4 h.                                     |

## 🎯 Requirements

1. **Provenance.** Every saved HERE connection records that it came from HERE, with the time it was retrieved. The record
   is written when the row is created; existing rows are backfilled by a bounded job that marks rows whose chain came from
   HERE and treats unknown provenance as HERE (the conservative reading).
2. **Expiry.** A saved HERE connection expires 30 days after retrieval. Expired rows are removed from the trip, or hidden
   and then removed, by a bounded retention job. The retention job runs on the existing cron; it is not a request-path
   task.
3. **Visibility.** A saved HERE connection is shown only to members who can see its trip. It is never listed, exported,
   or passed to another tenant, including through the guest, export and AI paths. Each of those paths is checked in the
   implementation phase.
4. **No silent loss.** A user who loses a connection to expiry sees a notice on the trip and can search again. Expiry
   never deletes the trip, its journeys' user-entered fields (price, title, notes) or its other records.
5. **Migrations.** Schema changes are additive first (expand), then backfill, then the reader switches, then the old
   columns are removed in a later release (contract), per `BACKWARD_COMPATIBILITY.md` §1.

## Phases

1. **Provenance and expiry columns** (expand). Additive migration; writer records provenance and `retrievedAt` on save.
2. **Backfill and retention job.** Bounded backfill; cron job removes expired HERE rows in bounded batches, with an audit row.
3. **Visibility checks.** Confirm and enforce member-only visibility on the trip, export, guest and AI paths; add tests.
4. **Notice and re-search.** The trip shows the expiry notice and a re-search action.
5. **Contract.** Remove any superseded column in a later release, once the reader no longer uses it.

Each phase is one pull request. Phase 1 may not ship before the legal confirmation is recorded.

## Assertions

- A HERE connection saved today has `retrievedAt` set and expires 30 days later.
- The retention job removes a HERE connection on day 31 and leaves the trip and its user-entered fields intact.
- A member of another workspace cannot read, export or receive a HERE connection from a trip they cannot see.
- A trip with no HERE connections behaves exactly as before.

## 🔎 Out of scope

- Any opinion on the legal reading. The maintainer owns the decision; this spec records it.
- Caching HERE map tiles or routing responses (ADR 0011, ADR 0019); this spec covers saved transit connections only.
- Refunds, pricing or billing changes.

## Visual change expected

Visual change: yes, in phase 4 only. The trip transport list shows an expiry notice on HERE connections within 30 days of
expiry, and a re-search action. Routes: the trip page's transport section, light and dark, desktop and mobile. Phases 1 to
3 change no screen.

## Copy

| Key                          | en text                                                              |
| ---------------------------- | -------------------------------------------------------------------- |
| `transport.here.expiresOn`   | This connection comes from HERE and is kept until {date}.            |
| `transport.here.expired`     | This HERE connection has expired. Search again to see current times. |
| `transport.here.searchAgain` | Search again                                                         |

Each key lands in all 23 locales in the phase that uses it, per `.agents/policies/i18n.md`.

## ⚠ Open legal confirmation

- §6.4 j and §6.4 h: the reading that a saved HERE connection is a HERE Result. **⚠ NEEDS HUMAN CONFIRMATION.**
- The 30-day period is taken from the maintainer's decision on #797, not from the Platform Terms text. Confirm it against
  the current terms before phase 2 ships.
