import { createFileRoute } from '@tanstack/react-router'
// Loads the Start module augmentation that adds `server` to route options.
import type {} from '@tanstack/react-start'
import { env } from 'cloudflare:workers'

import { serveJournalPhoto } from './-lib/serve-journal-photo'

/** `GET /api/journal/photos/:photoId` — a shim over `-lib/serve-journal-photo.ts`. */
export const Route = createFileRoute('/api/journal/photos/$photoId')({
  server: {
    handlers: {
      GET: ({ params }: { params: { photoId: string } }) =>
        serveJournalPhoto(env.FILES, params.photoId),
    },
  },
})
