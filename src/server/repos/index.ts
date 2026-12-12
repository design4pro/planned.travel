/**
 * The data-access barrel.
 *
 * Server functions (`src/server/fns/**`), Durable Objects, queue consumers and cron handlers import
 * from here and nowhere else in the data layer. Nothing outside `src/server/repos/**` builds a query:
 * a caller obtains a {@link createScope} from the authenticated session and passes it to the functions
 * below, every one of which filters on `organization_id` before it touches a row.
 *
 * Module map, one per domain area:
 *
 * | Module          | Tables |
 * |-----------------|--------|
 * | `trips`         | `trips`, `trip_members`, `share_links` |
 * | `trip-favourites` | `trip_favourites` |
 * | `trip-guests`   | `trip_guests` |
 * | `invites`       | `trip_invite_links`; reads `trips`, `trip_members`, `member`, `user` for liveness |
 * | `days`          | `days`, `day_notes` |
 * | `itinerary`     | `day_assignments`, `assignment_participants`, `day_accommodations` |
 * | `places`        | `places`, `place_tags` |
 * | `place-photos`  | `place_photo_selections`; serializes legacy `places.image_url` writes |
 * | `categories`    | `categories`, `category_initializations` |
 * | `tags`          | `tags` |
 * | `transports`    | `transports` |
 * | `day-journeys`  | — `transports.sort_order` and `transport_legs.sort_order`: where a journey sits on a day's number line, planned for `itinerary` and `transports` and written in their batches |
 * | `stay-pairs`    | `reservations`, `day_accommodations` - atomic creation and update of a booked stay |
 * | `reservations`  | `reservations`; also inserts the booking's `expenses` line, in one atomic batch with the booking's link to it |
 * | `expenses`      | `budget_items`, `expenses`, `expense_shares`, `settlements` |
 * | `rates`         | — reads `expenses` and `settlements` for the newest frozen rate of a currency pair |
 * | `trip-currency` | — previews and commits re-basing a trip's budget currency; reads and, in one atomic batch, rewrites `expenses`, `expense_shares`, `settlements`, `budget_items`, `trips` and pins the priced rows of `places`, `reservations`, `transports`, `day_accommodations` |
 * | `lists`         | `packing_lists`, `packing_items`, `packing_categories`, `packing_category_members`, `packing_templates`, `packing_template_items` |
 * | `files`         | `trip_files` |
 * | `storage-admission` | `storage_objects`; shared byte/object reservations, retained usage and cleanup |
 * | `collab`        | `collab_messages`, `collab_message_reactions`, `collab_notes`, `collab_polls`, `collab_poll_votes`, `check_ins` |
 * | `collections`   | `collections`, `collection_places`, `collection_labels`, `collection_place_labels` |
 * | `saved-places`  | — counts `places` and `collection_places` as the one saved-place figure the `places` quota and the admin meter share; imports no repository |
 * | `journey`       | `journeys`, `journey_entries`, `journey_photos`, `journey_moods` |
 * | `atlas`         | `visited_countries`, `visited_regions`, `travel_stats`, `bucket_list_items` |
 * | `vacay`         | `vacay_plans`, `vacay_plan_members`, `vacay_years`, `vacay_user_years`, `vacay_entries`, `vacay_company_holidays`, `vacay_holiday_calendars`, `vacay_user_colours` |
 * | `notifications` | `notifications`, `notification_preferences` |
 * | `settings`      | `organization_settings`, `user_settings`, `app_settings` |
 * | `audit`         | `audit_log` |
 * | `members`       | `organization`, `member`, `invitation`; reads `subscriptions` to refuse deleting a workspace that is still billed |
 * | `participants`  | `workspace_participants`; reads the registered user columns to backfill it |
 * | `billing`       | `subscriptions`, `usage_records`; reads `organization` for an existence check |
 * | `calendar-feeds` | `calendar_feeds`; reads `trips`, `days`, `places`, `day_assignments`, `day_notes`, `day_accommodations`, `transports`, `transport_legs`, `reservations` (narrowed columns) for the trip calendar |
 * | `dashboard`     | — composition over the modules above |
 */

export * from './base'
export * from './batch'
export * from './context'
export * from './validation'

export * from './atlas'
export * from './audit'
export * from './billing'
export * from './calendar-feeds'
export * from './categories'
export * from './collab'
export * from './collections'
export * from './dashboard'
export {
  DAY_RUN_ANCHORS_MESSAGE,
  DAY_RUN_MAX_ANCHORS,
  DAY_RUN_MAX_ITEMS,
  dayRunItemInput,
  withinAnchorBound,
} from './day-journeys'
export type { DayRunItemInput } from './day-journeys'
export * from './days'
export * from './expenses'
export * from './files'
export * from './storage-admission'
export * from './invites'
export * from './itinerary'
export * from './journey'
export * from './lists'
export * from './members'
export * from './notifications'
export * from './participants'
export * from './places'
export * from './saved-places'
export { listTripPlacePhotos, readPlacePhoto } from './place-photos'
export * from './rates'
export * from './reservations'
export * from './stay-pairs'
export * from './settings'
export * from './tags'
export * from './transports'
export * from './trip-cards'
export * from './trip-currency'
export * from './trip-guests'
export * from './trip-favourites'
export * from './trips'
export * from './vacay'
