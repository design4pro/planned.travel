/**
 * Who may write in a journal, and whose entry they may change (#2142). Pure: the repository loads
 * the facts and enforces the answer; a screen is told the same answer and only draws it. Reading is
 * a separate question, answered first, so none of this is asked about a journal the person cannot
 * open.
 */

import { isTripWriteRole } from './trip-roles'

export interface JournalWriter {
  readonly userId: string
  readonly journalOwnerUserId: string
  /**
   * The person's role on the journal's trip; `null` when they have none, and when the journal names
   * no trip — which is also what a deleted trip leaves behind. An archived trip keeps its roles.
   */
  readonly tripRole: string | null
}

export function isJournalOwner(writer: JournalWriter): boolean {
  return writer.userId === writer.journalOwnerUserId
}

export function canWriteJournal(writer: JournalWriter): boolean {
  return isJournalOwner(writer) || isTripWriteRole(writer.tripRole)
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
