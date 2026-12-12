# Journal anchors are copies

A journal draws on a trip by copying its places into `type = 'place'` entries (name, point, day,
source trip and source place). The copies belong to the journal and are read by whoever reads the
journal. The import is refused unless those readers can already read the trip: for a journal with no
trip the trip is visible to the whole organization (`public` is not enough); for a trip-bound journal
it is the journal's own trip or an organization-visible one; for an orphaned journal (ADR 0034),
which only its owner reads, any trip the owner can read.

The check runs once, at import. If the trip later becomes private, somebody loses access to it or it
is deleted, the copied names, coordinates and dates stay readable by the journal's readers, and the
trip's owner is not told. The import dialog says who will see the places and that the copies stay.
This is a reader rule beyond ADR 0007, 0020 and 0034.

## Considered

- **Hiding an anchor at read time when its trip is unreadable.** A journal's text would then depend
  on a trip it no longer reads from, and written-on anchors would vanish.
- **A `journey_trips` join table.** A second authority for what `source_trip_id` already answers.
- **A unique index on `(journey_id, source_place_id)`.** It would forbid a legitimate second entry
  about a place. The import's insert carries the guard itself instead.

## Conditions later changes inherit

- Publishing a journal re-checks the audience rule: a token would make the anchors public.
- A journal delete now cascades entries other members wrote, so its confirmation says so.
- A change that stores objects for a journal purges them in the same operation as the delete.

## Writing on an anchor (#2148)

Whether an anchor has been written on is read from what it holds, not stored: `type = 'place'` stays
on it for life, so a delete can empty it even after the source place is gone, and no migration or
second marker can drift from the content. The predicate lives in `lib/journal/anchors.ts` and, for
counts and for the guarded claim, as SQL in the journal repository; the two must change together.
