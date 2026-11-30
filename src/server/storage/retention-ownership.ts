import { createScope } from '#/server/repos/base'
import { getFileByStorageKey } from '#/server/repos/files'
import { organizationExistsForRetentionUnscoped } from '#/server/repos/object-retention'
import { findStorageObject } from '#/server/repos/storage-admission'
import { tripsRepository } from '#/server/repos/trips'
import { purgeStorageKey } from './admission'
import type { Database } from '#/server/db/types'
import type { RetentionOwnership } from './weekly-retention'
import type { ObjectStore } from './objects'

export function createRetentionOwnership(
  db: Database,
  store: ObjectStore,
): RetentionOwnership {
  const scopeFor = (organizationId: string) =>
    createScope(db, {
      organizationId,
      userId: 'system:weekly-object-retention',
      role: 'member',
      impersonatedBy: null,
    })
  return {
    organizationExists: (organizationId) =>
      organizationExistsForRetentionUnscoped(db, organizationId),
    async hasUploadReference(organizationId, tripId, key) {
      const scope = scopeFor(organizationId)
      // The tenant repository includes private, archived and otherwise unreadable trips.
      return (
        (await tripsRepository.findById(scope, tripId)) !== null ||
        (await getFileByStorageKey(scope, key)) !== null
      )
    },
    async purgeUpload(organizationId, key) {
      const scope = scopeFor(organizationId)
      const existing = await findStorageObject(scope, key)
      if (existing?.state === 'deleted') return false
      await purgeStorageKey(scope, store, key)
      return existing?.needsFence !== true
    },
  }
}
