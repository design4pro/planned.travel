/** The journal's server functions in the shape the journal components take them. */
import {
  deleteJourneyFn,
  importTripPlacesFn,
  journalTripLinksFn,
  journalDeleteSummaryFn,
  setJourneyStatusFn,
  updateJourneyFn,
} from '../../-server/journal'
import type { JourneyWrites, TripLinkWrites } from '#/components/journey'

export const journalWrites: JourneyWrites = {
  setStatus: (data) => setJourneyStatusFn({ data }),
  update: (data) => updateJourneyFn({ data }),
  summary: (data) => journalDeleteSummaryFn({ data }),
  remove: (data) => deleteJourneyFn({ data }),
}

export const tripLinkWrites: TripLinkWrites = {
  load: (data) => journalTripLinksFn({ data }),
  importPlaces: (data) => importTripPlacesFn({ data }),
}
