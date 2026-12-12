/**
 * The journal's write boundary. The repository owns the rule about who may write; this only names
 * what a browser may ask for.
 */
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import { archiveJourney, restoreJourney } from '#/server/repos/journey'
import { idSchema } from '#/server/repos/validation'
import { appScope } from './context'

const setJourneyStatusInput = z.strictObject({
  journeyId: idSchema,
  status: z.enum(['archived', 'draft']),
})

export const setJourneyStatusFn = createServerFn({ method: 'POST' })
  .validator(setJourneyStatusInput)
  .handler(async ({ data }): Promise<{ readonly status: string }> => {
    const scope = await appScope()
    const change = data.status === 'archived' ? archiveJourney : restoreJourney
    const journey = await change(scope, data.journeyId)
    return { status: journey.status }
  })
