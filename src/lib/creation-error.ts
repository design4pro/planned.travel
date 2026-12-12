import { reopenNoticeFor } from '#/lib/workspace-claim-store'

/**
 * What a "start something" dialog shows when the server refuses. A stale workspace has its own
 * notice, which this asks for and does not repeat.
 */
export function creationError(error: unknown, fallback: string): string {
  if (reopenNoticeFor(error)) return fallback
  if (error instanceof Error && error.message.length > 0) {
    return error.message
  }
  return fallback
}
