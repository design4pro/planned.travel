/** The journal's server functions in the shape the journal components take them. */
import {
  deleteJourneyFn,
  journalDeleteSummaryFn,
  setJourneyStatusFn,
  updateJourneyFn,
} from '../../-server/journal'
import type { JourneyWrites } from '#/components/journey'

export const journalWrites: JourneyWrites = {
  setStatus: (data) => setJourneyStatusFn({ data }),
  update: (data) => updateJourneyFn({ data }),
  summary: (data) => journalDeleteSummaryFn({ data }),
  remove: (data) => deleteJourneyFn({ data }),
}
