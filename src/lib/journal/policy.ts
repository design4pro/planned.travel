/**
 * Who may change a journal and write in it. Pure, so the repository guards and the loaders' hints
 * are one rule and cannot disagree. Reading is a separate question, answered first, so none of this
 * is asked about a journal the person cannot open. A workspace role grants no override.
 */

/** Every journal-level change — details, archive, delete — is the owner's alone. */
export function canManageJourney(
  journey: { readonly ownerUserId: string },
  userId: string,
): boolean {
  return journey.ownerUserId === userId
}

/** What the writing rules are asked about one person (#2142). */
export interface JournalWriter {
  readonly userId: string
  readonly journalOwnerUserId: string
  /**
   * Whether their role on the journal's trip may change its content. False when the journal names
   * no trip, which is also what a deleted trip leaves behind; an archived trip keeps its roles.
   */
  readonly isTripWriter: boolean
}

export function isJournalOwner(writer: JournalWriter): boolean {
  return canManageJourney(
    { ownerUserId: writer.journalOwnerUserId },
    writer.userId,
  )
}

export function canWriteJournal(writer: JournalWriter): boolean {
  return isJournalOwner(writer) || writer.isTripWriter
}

/**
 * Only its author, and only while they are still a writer. A placeholder (#2148) is nobody's yet:
 * any writer may fill it.
 */
export function canEditEntry(
  writer: JournalWriter,
  authorUserId: string,
  isPlaceholder = false,
): boolean {
  return (
    canWriteJournal(writer) && (isPlaceholder || writer.userId === authorUserId)
  )
}

/**
 * Whoever may edit it, and the journal owner for anybody's. Removing a placeholder takes the place
 * out of the journal, which is the owner's alone.
 */
export function canDeleteEntry(
  writer: JournalWriter,
  authorUserId: string,
  isPlaceholder = false,
): boolean {
  if (isPlaceholder) return isJournalOwner(writer)
  return isJournalOwner(writer) || canEditEntry(writer, authorUserId)
}

/** What of a journal says who reads it: the trip it names, or that its trip was deleted. */
export interface JournalReach {
  readonly tripId: string | null
  readonly tripDeletedAt: Date | null
}

/** Everybody in the workspace, whoever may read the journal's trip, or the owner alone (ADR 0034). */
export type JournalAudience = 'workspace' | 'trip' | 'owner'

export function journalAudience(journal: JournalReach): JournalAudience {
  if (journal.tripId !== null) return 'trip'
  return journal.tripDeletedAt === null ? 'workspace' : 'owner'
}

/**
 * Whether a trip the owner can read may be copied into the journal: only when everybody who reads
 * the journal can already read the trip. `public` gives a signed-in member nothing, so for this
 * question it is not `organization` (ADR 0057).
 */
export function canImportTrip(
  journal: JournalReach,
  trip: { readonly id: string; readonly visibility: string },
): boolean {
  if (journalAudience(journal) === 'owner') return true
  return trip.id === journal.tripId || trip.visibility === 'organization'
}
