/**
 * The decisions behind `GET /api/journal/photos/:photoId` — the one door through which a journal
 * photograph leaves the bucket. Signed out is a 401, no workspace a 403, and every other refusal the
 * same 404, so the status never says which photographs exist.
 *
 * The key comes from the photo row, resolved in the caller's scope under the journal's read rule,
 * must sit under that journal's prefix, and only the image types the journal stores are served.
 * The bucket is a parameter so this module loads under plain Node.
 */
import {
  getSession,
  isAuthRequirementError,
  requireOrg,
} from '#/server/auth/session'
import { getDb } from '#/server/db/client'
import { createScope, getPhoto } from '#/server/repos'

import type { TenantContext } from '#/server/auth/session'

export interface PhotoBucket {
  get: (key: string) => Promise<{
    body: ReadableStream | null
    size?: number
    httpMetadata?: { contentType?: string }
  } | null>
}

const SERVED_TYPES: ReadonlySet<string> = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
])

/** `private`: workspace data. Short, because losing access is not announced to the browser. */
const PHOTO_CACHE_CONTROL = 'private, max-age=600'

function refusal(status: 401 | 403 | 404): Response {
  return new Response(null, {
    status,
    headers: {
      'cache-control': 'private, no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

export async function serveJournalPhoto(
  bucket: PhotoBucket,
  photoId: string,
): Promise<Response> {
  if ((await getSession()) === null) return refusal(401)

  let context: TenantContext
  try {
    context = await requireOrg()
  } catch (cause) {
    if (isAuthRequirementError(cause)) return refusal(403)
    throw cause
  }

  if (photoId.length === 0 || photoId.length > 64) return refusal(404)

  const photo = await getPhoto(createScope(getDb(), context), photoId)
  const prefix = `journeys/${context.organizationId}/${photo?.journeyId}/`
  if (photo === null || !photo.storageKey.startsWith(prefix)) {
    return refusal(404)
  }

  const object = await bucket.get(photo.storageKey)
  const contentType = object?.httpMetadata?.contentType
  if (
    object === null ||
    object.body === null ||
    contentType === undefined ||
    !SERVED_TYPES.has(contentType)
  ) {
    return refusal(404)
  }

  const headers = new Headers({
    'content-type': contentType,
    'content-disposition': 'inline',
    'x-content-type-options': 'nosniff',
    'cache-control': PHOTO_CACHE_CONTROL,
    'content-security-policy': "default-src 'none'; sandbox",
  })
  if (object.size !== undefined) {
    headers.set('content-length', String(object.size))
  }
  return new Response(object.body, { headers })
}
