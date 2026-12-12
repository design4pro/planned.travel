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

/** Only its author, and only while they are still a writer. */
export function canEditEntry(
  writer: JournalWriter,
  authorUserId: string,
): boolean {
  return canWriteJournal(writer) && writer.userId === authorUserId
}

/** Whoever may edit it, and the journal owner for anybody's. */
export function canDeleteEntry(
  writer: JournalWriter,
  authorUserId: string,
): boolean {
  return isJournalOwner(writer) || canEditEntry(writer, authorUserId)
}
