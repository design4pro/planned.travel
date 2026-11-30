import { describe, expect, it, vi } from 'vitest'
import { createHarness } from '#/server/repos/__tests__/harness'
import { getStorageUsage, recordFile } from '#/server/repos/files'
import { createTrip, deleteTrip } from '#/server/repos/trips'
import {
  findStorageObject,
  reserveStorage,
} from '#/server/repos/storage-admission'
import { abandonStorage, writeStorageObject } from '../admission'
import { createRetentionOwnership } from '../retention-ownership'
import { pruneWeeklyObjects } from '../weekly-retention'
import { fakeBucket } from './fake-bucket'

function retentionState(db: Parameters<typeof createRetentionOwnership>[0]) {
  const bucket = fakeBucket()
  return {
    bucket,
    ownership: createRetentionOwnership(db, bucket),
    checkpoints: {
      get: async () => null,
      put: async () => undefined,
      delete: async () => undefined,
    },
    logger: { info: vi.fn() },
    now: Date.now() + 8 * 86_400_000,
  }
}

describe('weekly storage ownership', () => {
  it('checks exact organization IDs and finds private trips and file references only inside their tenant', async () => {
    const harness = await createHarness()
    try {
      const alpha = await harness.seedTenant('alpha')
      const beta = await harness.seedTenant('beta')
      const trip = await createTrip(alpha.scope, {
        title: 'Private trip',
        visibility: 'private',
      })
      const key = `trips/${alpha.organizationId}/${trip.id}/attachment.jpg`
      await recordFile(alpha.scope, {
        tripId: trip.id,
        storageKey: key,
        sizeBytes: 4,
        filename: 'attachment.jpg',
        contentType: 'image/jpeg',
      })

      const ownership = createRetentionOwnership(harness.db, {
        delete: async () => undefined,
      })
      await expect(
        ownership.organizationExists(alpha.organizationId),
      ).resolves.toBe(true)
      await expect(
        ownership.organizationExists(`${alpha.organizationId}-lookalike`),
      ).resolves.toBe(false)
      await expect(
        ownership.hasUploadReference(alpha.organizationId, trip.id, 'missing'),
      ).resolves.toBe(true)
      await expect(
        ownership.hasUploadReference(alpha.organizationId, 'missing', key),
      ).resolves.toBe(true)
      await expect(
        ownership.hasUploadReference(beta.organizationId, trip.id, key),
      ).resolves.toBe(false)
    } finally {
      harness.close()
    }
  })

  it('keeps an aged cancellation fence after its trip is deleted and refuses a late write', async () => {
    const harness = await createHarness()
    try {
      const alpha = await harness.seedTenant('alpha')
      const trip = await createTrip(alpha.scope, {
        title: 'Interrupted upload',
      })
      const key = `trips/${alpha.organizationId}/${trip.id}/upload.jpg`
      const reservation = await reserveStorage(alpha.scope, {
        tripId: trip.id,
        storageKey: key,
        sizeBytes: 4,
      })
      const state = retentionState(harness.db)
      await writeStorageObject(
        alpha.scope,
        state.bucket,
        reservation,
        new Blob(['data']).stream(),
      )
      await abandonStorage(alpha.scope, state.bucket, reservation.id)
      await deleteTrip(alpha.scope, trip.id)

      expect((await pruneWeeklyObjects('trips', state)).deleted).toBe(0)
      expect(state.bucket.objects.get(key)?.body).toBe('')
      expect(
        await state.bucket.put(key, new Blob(['late']).stream(), {
          onlyIf: { etagDoesNotMatch: '*' },
        }),
      ).toBeNull()
      expect((await findStorageObject(alpha.scope, key))?.state).toBe('deleted')
    } finally {
      harness.close()
    }
  })

  it('retries failed ledger cleanup without releasing charges early or touching another tenant', async () => {
    const harness = await createHarness()
    try {
      const alpha = await harness.seedTenant('alpha')
      const beta = await harness.seedTenant('beta')
      const trip = await createTrip(alpha.scope, { title: 'Deleted trip' })
      const key = `trips/${alpha.organizationId}/${trip.id}/attachment.jpg`
      await recordFile(alpha.scope, {
        tripId: trip.id,
        storageKey: key,
        sizeBytes: 4,
        filename: 'attachment.jpg',
        contentType: 'image/jpeg',
      })
      await deleteTrip(alpha.scope, trip.id)
      const state = retentionState(harness.db)
      await state.bucket.put(key, new Blob(['data']).stream())
      await expect(
        state.ownership.purgeUpload(beta.organizationId, key),
      ).rejects.toThrow()
      expect(state.bucket.objects.get(key)?.body).toBe('data')
      const remove = vi
        .spyOn(state.bucket, 'delete')
        .mockRejectedValueOnce(new Error('R2 unavailable'))
      await expect(pruneWeeklyObjects('trips', state)).rejects.toThrow(
        'R2 unavailable',
      )
      expect(await getStorageUsage(alpha.scope)).toMatchObject({
        bytes: 4,
        fileCount: 1,
      })
      expect((await findStorageObject(alpha.scope, key))?.state).toBe('garbage')

      expect((await pruneWeeklyObjects('trips', state)).deleted).toBe(1)
      expect(state.bucket.objects.has(key)).toBe(false)
      expect(await getStorageUsage(alpha.scope)).toMatchObject({
        bytes: 0,
        fileCount: 0,
      })
      expect((await findStorageObject(alpha.scope, key))?.state).toBe('deleted')
      expect((await pruneWeeklyObjects('trips', state)).deleted).toBe(0)
      expect(remove).toHaveBeenCalledTimes(2)
    } finally {
      harness.close()
    }
  })
})
