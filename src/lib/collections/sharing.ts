/** Who can see a collection: the words the repository, the server functions and the screen share. */

/** The two audiences a traveller can choose. */
export const SHARING_CHOICES = ['private', 'organization'] as const
export type CollectionSharing = (typeof SHARING_CHOICES)[number]

/**
 * The stored audiences every member of the workspace reads. A stored `public` row is one of them:
 * its creator asked for something wider than the workspace, so showing it to the workspace hides
 * nothing they meant to share. Unlike a trip's `public` (ADR 0007), no share token can widen it.
 * Listed positively, so a value added later is denied until someone adds it here on purpose.
 */
export const WORKSPACE_AUDIENCES = ['organization', 'public'] as const

/** The audience a stored value amounts to. */
export function sharingOf(visibility: string): CollectionSharing {
  return (WORKSPACE_AUDIENCES as ReadonlyArray<string>).includes(visibility)
    ? 'organization'
    : 'private'
}
