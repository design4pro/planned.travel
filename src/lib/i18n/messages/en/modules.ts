/**
 * The trip modules' own copy, in the source locale.
 *
 * `docs/SPEC.md` §8 reserves this namespace by name; it was the largest of the
 * five it named and nobody wrote. This file covers the shared confirm dialog,
 * the realtime presence bar and the transports timeline. The rest of the module
 * layer is still English and still waiting.
 *
 * **Hand-rolled English plurals were the real find here.** The timeline had
 * three: a `count === 1 ? 'One …' : \`${count} …\`` ternary whose *verb* also
 * changed between branches, and `{n} tight connection{n === 1 ? '' : 's'}` —
 * an English suffix appended inside JSX. None of that can be right in a
 * language with four plural categories, and no amount of translating the
 * surrounding words fixes it.
 *
 * **A transport is not a leg.** `GLOSSARY.md` reserves "leg" for the part of a
 * transport between two consecutive stations; a whole journey is a transport.
 * The `transports.*` copy below predated that glossary and said "leg" for both,
 * which the chain editor would have made unreadable: "Add a leg" carrying a
 * "Break this into legs" inside it. So each locale now holds two distinct
 * nouns. The first names the whole transport and is what the keys below use;
 * the second belongs to the `transports.chain.*` keys, which the chain editor
 * brought in, and to nothing else. A locale that reaches for the first noun
 * inside a `chain` key has undone the distinction this table exists to hold.
 *
 * - `ar` تنقل, leg: مرحلة
 * - `ca` trajecte, leg: tram
 * - `cs` přesun, leg: úsek
 * - `de` Transfer, leg: Etappe
 * - `el` μετακίνηση, leg: σκέλος
 * - `en` transport, leg: leg
 * - `es` trayecto, leg: tramo
 * - `fr` trajet, leg: tronçon
 * - `hu` út, leg: szakasz
 * - `id` transportasi, leg: ruas
 * - `it` spostamento, leg: tratta
 * - `ja` 移動, leg: 区間
 * - `ko` 이동, leg: 구간
 * - `nl` traject, leg: etappe
 * - `pl` przejazd, leg: odcinek
 * - `pt-BR` deslocamento, leg: trecho
 * - `ru` переезд, leg: участок
 * - `sv` färd, leg: etapp
 * - `tr` yolculuk, leg: etap
 * - `uk` переїзд, leg: ділянка
 * - `vi` lượt di chuyển, leg: chặng
 * - `zh-Hans` 交通, leg: 路段
 * - `zh-Hant` 交通, leg: 路段
 */

import type { NamespaceMessages } from '../../types'

const messages = {
  'files.preview.position': '{current} of {total}',
  'files.preview.download': 'Download {name}',
  'files.preview.loading': 'Loading preview',
  'files.preview.missing': 'The stored copy is missing.',
  'files.preview.failed':
    'The preview could not be loaded. Try again or download the file.',
  'files.preview.previous': 'Previous image',
  'files.preview.next': 'Next image',
  'vacay.page.eyebrow': 'Time off',
  'vacay.page.title': 'Vacay',
  'vacay.page.description':
    'Plan the days you are away and see them against everyone else’s',
  'vacay.people.title': 'Travellers',
  'vacay.people.you': '{name} (you)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Not set',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Connecting',
  'presence.connecting.body': 'Joining the trip’s live room.',
  'presence.live.title': 'Live',
  'presence.live.body':
    'Messages, notes and votes arrive here as they are made.',
  'presence.reconnecting.title': 'Reconnecting',
  /**
   * Says the one thing that matters while a socket is down — nothing is being
   * lost. Every branch of this bar makes that promise, because the bar is the
   * only place a reader learns the connection is gone.
   */
  'presence.reconnecting.body':
    'The connection dropped. Retrying — anything you send is still saved.',
  'presence.offline.title': 'Not live',
  'presence.offline.body':
    'Live updates are off. Everything still saves; reload or retry to catch up.',
  'presence.reconnect': 'Reconnect',
  'presence.workspaceChanged.title': 'Live updates stopped',
  'presence.workspaceChanged.body':
    'This tab belongs to a workspace that was changed in another tab or window. Changes you make here will not be saved.',
  'presence.workspaceChanged.discard':
    'Text you have not sent in this tab will be lost.',
  'presence.workspaceChanged.confirm': 'Open anyway',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Every transport',
  'transports.empty.title': 'No transports yet',
  'transports.empty.body':
    'Flights, trains, ferries and the drive from the airport all live here, with their booking codes and seat numbers to hand on the day — and each hand-over checked against the one before it.',
  'transports.empty.action': 'Add the first transport',
  'transports.filtered.title': 'No transports of that kind',
  /**
   * Names the chip that clears the filter, so the sentence and the control
   * cannot drift apart in translation: `{label}` is that chip's own message.
   */
  'transports.filtered.body':
    'Every transport on this trip travels a different way. Switch back to “{label}” to see them all.',
  'transports.filtered.action': 'Show every transport',
  /**
   * Was a hand-rolled two-branch English plural — `count === 1 ? "One …" :
   * `${count} …`` — which is only ever right in English, and whose verb also
   * changed in the tight variant ("is" against "are").
   */
  'transports.alert.impossible.title': {
    one: 'One hand-over cannot be made',
    other: '{value} hand-overs cannot be made',
  },
  'transports.alert.impossible.body':
    'A transport departs before the one before it arrives. The junctions below say which, and by how much.',
  'transports.alert.tight.title': {
    one: 'One connection is tight',
    other: '{value} connections are tight',
  },
  'transports.alert.tight.body':
    'There is time, but not much of it for the mode you are catching. The junctions below show how long each one leaves you.',
  /**
   * Was `{n} broken hand-over{n === 1 ? "" : "s"}`: an English suffix appended
   * in JSX. `{value}` arrives already grouped for the locale.
   */
  'transports.badge.impossible': {
    one: '{value} broken hand-over',
    other: '{value} broken hand-overs',
  },
  'transports.badge.tight': {
    one: '{value} tight connection',
    other: '{value} tight connections',
  },
  'transports.badge.ok': 'Every hand-over works',
  /**
   * Mentions the "Cancelled" status by name, so it moves with the status
   * labels if those are ever keyed. Deliberate: the sentence is telling the
   * reader which other control to use instead.
   */
  'transports.remove.body':
    'The transport comes off this trip for good, along with its booking reference and seat. If it is only cancelled, set its status to Cancelled instead.',
  'transports.remove.confirm': 'Remove transport',
  'transports.menu.edit': 'Edit transport…',
  'transports.field.service': 'Service',
  'transports.field.bookingRef': 'Booking reference',
  'transports.field.seat': 'Seat',
  'transports.field.distance': 'Distance',
  'transports.noTime': 'No time yet',
  'transports.toast.statusFailed.title': 'The status did not change',
  'transports.toast.statusFailed.body':
    'The transport is still in its previous state.',
  'transports.refusal.gone':
    'It was deleted while this window was open. Save your draft as a new transport, or close this window to see the up-to-date list.',
  'transports.action.saveAsNew': 'Save as a new transport',
  'transports.refusal.goneTitle': 'This transport no longer exists',
  'transports.error.saveFallback': 'Try again in a moment.',
  'transports.toast.removed': 'Transport removed',
  'transports.toast.removeFailed': 'The transport was not removed',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Add a transport',
  'transports.dialog.editTitle': 'Edit this transport',
  'transports.dialog.description':
    'Flights, trains, ferries and the drive from the airport. Times are the local ones printed on the ticket.',
  'transports.form.modeLegend': 'How are you travelling',
  'transports.form.timingError': 'Check the times',
  /**
   * An illustrative example, localised rather than translated — the same
   * choice `auth`'s `field.name.placeholder` makes. The bare codes beside it
   * (`LHR`, `SK983`, `21A`) stay in the component: those are what is printed on
   * the ticket, in the same class as the key legends `ui` deliberately excludes.
   */
  'transports.field.namePlaceholder': 'SAS from LHR to HND',
  /**
   * Serves both endpoints. `leg-form.ts` decides what the pair is called for
   * the mode in hand, so the field itself only needs the neutral word.
   */
  'transports.field.place': 'Place',
  'transports.field.code': 'Code',
  'transports.field.date': 'Date',
  'transports.field.time': 'Leaving after',
  'transports.field.departurePlaceholder': 'London Heathrow',
  'transports.field.arrivalPlaceholder': 'Tokyo Haneda',
  'transports.field.carrier': 'Carrier',
  'transports.field.serviceNumber': 'Service number',
  'transports.field.bookingRefHint': 'The code you will read back at the desk.',
  'transports.field.notesPlaceholder':
    'Aisle seat requested. Bags checked through to Kyoto.',
  'transports.action.add': 'Add transport',
  'transports.action.save': 'Save transport',
  'transports.action.saving': 'Saving the transport',
  'transports.toast.added': 'Transport added',
  'transports.toast.addedBody': 'It is in the travel order now.',
  'transports.toast.addFailed': 'The transport was not added',
  'transports.toast.updated': 'Transport updated',
  'transports.toast.updateFailed': 'The transport was not updated',

  /* ------------------------------- shared labels and the bookings timeline */
  /**
   * Generic field labels, shared by every module that has such a field.
   * `ui.ts`'s rule about shared keys applies here for the same reason: one key
   * means one translation, rather than transports and bookings quietly
   * disagreeing about what "Notes" is in Ukrainian.
   */
  'field.name': 'Name',
  'field.time': 'Time',
  'field.price': 'Price',
  'field.notes': 'Notes',
  'field.status': 'Status',
  'form.saveError': 'That did not save',
  'action.cancel': 'Cancel',
  'action.showCode': 'Show {label}',
  /**
   * The five stored `booking.status` values, one key each. This is the shape
   * `humaniseToken()` cannot have: a label per token rather than a title-cased
   * token, which is English with extra steps.
   */
  'book.status.none': 'No status',
  'book.status.pending': 'Pending',
  'book.status.confirmed': 'Confirmed',
  'book.status.completed': 'Done',
  'book.status.cancelled': 'Cancelled',
  'book.toast.statusFailed': 'The status did not change',
  'book.toast.statusFailedBody': 'The booking is still in its previous state.',
  'book.toast.removed': 'Booking removed',
  'book.toast.removeFailed': 'The booking was not removed',
  'book.empty.title': 'Nothing booked yet',
  'book.empty.body':
    'Stays, tables, tours and tickets belong here — with the confirmation number where you can find it at the door, and the date it lands on the timeline.',
  'book.empty.action': 'Add the first booking',
  'book.filtered.title': 'Nothing of that kind yet',
  'book.filtered.body':
    'Nothing of the kinds you picked is booked here. Clear the filter to see the rest of the desk.',
  'book.filtered.action': 'Clear filter',
  'book.panel.outstanding': 'Still to settle',
  'book.panel.outstandingEmpty':
    'Nothing outstanding — every booking here is settled.',
  'book.panel.settled': 'Settled',
  'book.panel.settledEmpty': 'Nothing settled yet — it is all still to chase.',
  'book.import.badge': 'Unchecked import',
  'book.import.hint':
    'Imported from a confirmation. Open and save it to mark it checked.',
  'book.import.action': 'Import',
  'book.import.title': 'Import bookings from a file',
  'book.import.description':
    'Drop a confirmation and we will read it. Nothing is added to the trip until you have seen it.',
  'book.import.drop.idle': 'Drop files here, or browse',
  'book.import.drop.active': 'Release to add',
  'book.import.drop.formats':
    'PDF, saved email, web page, photo, Word, Excel, calendar or JSON export.',
  'book.import.drop.limits':
    'Up to {files} files at a time, each up to {size}.',
  'book.import.drop.browse': 'Browse files',
  'book.import.refused.format':
    '“{filename}” is not a file this import can read. It reads a PDF, a saved email, a web page, a photo, a Word or Excel document, a calendar file or a JSON export.',
  'book.import.refused.tooMany':
    'Only {files} files at a time. The rest were not added.',
  'book.import.refused.tooLarge':
    '“{filename}” is {size}. An import reads files up to {limit}.',
  'book.import.refused.empty':
    '“{filename}” is empty, so there is nothing to read.',
  'book.import.ceiling.title':
    'This workspace has read all its confirmations this month',
  'book.import.ceiling.body':
    'The plan includes {ceiling} file readings a month, and the allowance renews on the first. You can still add a booking by hand.',
  'book.import.ceiling.none':
    'Reading a confirmation file is not part of this workspace’s plan',
  'book.import.ceiling.noneBody':
    'Upgrade to have a confirmation read for you. Adding a booking by hand is always available.',
  'book.import.widget.title': 'Reading confirmations',
  'book.import.widget.working': '{done} of {total} read',
  'book.import.widget.file': 'Reading “{filename}”',
  'book.import.widget.done': {
    one: 'One booking ready to review',
    other: '{count} bookings ready to review',
  },
  'book.import.widget.review': 'Review',
  'book.import.widget.failed': '“{filename}” could not be read',
  'book.import.widget.stalled': 'This is taking longer than expected',
  'book.import.widget.check': 'Check again',
  'book.import.widget.dismiss': 'Dismiss',
  'book.import.review.dismissWarning':
    'Dismiss “{filename}”? Unconfirmed rows will become inaccessible through this register. Closing Review keeps the job. If rows no longer appear, staging may have expired; you can dismiss the job or check again.',
  'book.import.review.title': 'What we read',
  'book.import.review.from': 'From “{filename}”',
  'book.import.review.selectAll': 'Select all',
  'book.import.review.selectNone': 'Select none',
  'book.import.review.confirm': {
    one: 'Add {count} booking',
    other: 'Add {count} bookings',
  },
  'book.import.review.confirmNone': 'Select a booking to add',
  'book.import.review.cancel': 'Cancel',
  'book.import.review.needsReview': 'Needs a look',
  'book.import.review.needsReviewHint':
    'Some fields were not in the document. Open the booking after adding it.',
  'book.import.review.noPrice': 'No price read',
  'book.import.review.noPriceHint':
    'The document did not state one clearly, so it was left empty rather than guessed.',
  'book.import.review.untitled': 'Untitled booking',
  'book.import.empty.title': 'We could not find a booking in that file',
  'book.import.empty.body':
    '“{filename}” had nothing that looks like a confirmation. Try another file, or add the booking by hand.',
  'book.import.failed.title': '“{filename}” could not be read',
  'book.import.failed.body':
    'The file opened but nothing could be made of it. Try another file, or add the booking by hand.',
  'book.import.failed.retry': 'Try another file',
  'book.import.uploadFailed': '“{filename}” did not upload',
  'book.import.uploadRetry': 'Try again',
  'book.import.actionFailed': 'Try again in a moment.',
  'book.import.toast.added': {
    one: 'One booking added',
    other: '{count} bookings added',
  },
  'book.import.partial.title': '{written} of {total} bookings were added',
  'book.import.partial.body':
    'The rest are still selected. Adding again writes only those.',
  'book.import.partial.retry': 'Add the rest',
  'book.journeyLink': 'On the transports tab',
  'filter.all': 'Everything',
  'book.remove.body':
    'It comes off the timeline for good. If it is only cancelled, set its status to Cancelled instead so you keep the record.',
  'book.remove.confirm': 'Remove booking',
  'book.menu.edit': 'Edit booking…',
  'book.menu.open': 'Open the booking',
  'book.noDate': 'No date yet',
  'book.until': 'Until',
  'book.provider': 'Provider',
  'book.where': 'Where',
  'book.guests': 'Guests',
  'book.confirmation': 'Confirmation',
  'book.undated': 'Give these a date and they join the timeline',
  /**
   * The status menu's accessible name. Was `` `Status of ${title}` `` — a
   * template literal, so English word order travelled with it.
   */
  statusOf: 'Status of {title}',

  /* ------------------------------------------- the booking dialog */
  /**
   * The two statuses the *picker* spells out more fully than the badge does:
   * a menu has room to say what "pending" means and a chip does not. The other
   * three read the same either way and reuse `book.status.*`.
   */
  'book.statusChoice.none': 'No status yet',
  'book.statusChoice.pending': 'Pending — waiting on them',
  'book.dialog.addTitle': 'Add a booking',
  'book.dialog.editTitle': 'Edit this booking',
  'book.dialog.typeLegend': 'What kind of booking',
  'book.field.namePlaceholder': 'Nishishinjuku 1-19-3',
  'book.field.priceHint': 'Leave it empty if it is not settled yet.',
  'book.field.confirmation': 'Confirmation number',
  'book.field.confirmationHint': 'The code you will be asked for at the desk.',
  'book.field.day': 'Attach to a day',
  'book.field.dayHint': 'Pins it to the itinerary so it shows up on the plan.',
  'book.field.noDay': 'Not on the itinerary',
  'book.field.link': 'Link',
  'book.field.notesPlaceholder':
    'Late check-in arranged. Ask for a room away from the lift.',
  'book.action.add': 'Add booking',
  'book.action.save': 'Save booking',
  'book.action.saving': 'Saving the booking',
  'book.toast.added': 'Booking added',
  'book.toast.addedBody': 'It is on the timeline now.',
  'book.toast.addFailed': 'The booking was not added',
  'book.toast.updated': 'Booking updated',
  'book.toast.updateFailed': 'The booking was not updated',
  'book.toast.ledgerRefused': 'Saved, but not added to the costs',
  'book.toast.ledgerRefusedBody':
    'Open the booking and save it again to add its cost line.',

  'book.emptyFacts':
    'Nothing recorded yet beyond the name. Open it to add the time, the price and the confirmation number.',
  'book.onItinerary': 'On the itinerary: {day}',
  /**
   * Was `` `Day ${day.dayNumber}` `` inside `dayLabel()`. The helper is exported
   * and called from two files, so it takes `t` rather than reaching for a
   * provider it may not be under.
   */
  'book.dayNumber': 'Day {n}',

  /* ------------------------------ the booking type table, per type */
  /**
   * The type picker's odd one out. The other six chips reuse
   * `shell.bookingType.*`, which already names every type for the card badge
   * and the dashboard; only `other` differs, because a chip beside Stay and
   * Ticket has to say "Other" where a badge on a card says "Booking".
   */
  'book.shape.other.label': 'Other',
  /**
   * What the provider, location and date fields are *called* per booking type:
   * a stay checks in and out at an address, a train departs and arrives between
   * two places. `booking-form.ts` holds the table; these are its labels, shared
   * wherever two types ask the same question.
   */
  'book.field.host': 'Hotel or host',
  'book.field.restaurant': 'Restaurant',
  'book.field.operator': 'Operator',
  'book.field.issuer': 'Issued by',
  'book.field.carrier': 'Carrier',
  'book.field.address': 'Address',
  'book.field.meetingPoint': 'Meeting point',
  'book.field.venue': 'Venue',
  'book.field.fromTo': 'From and to',
  'book.field.checkIn': 'Check in',
  'book.field.date': 'Date',
  'book.field.validOn': 'Valid on',
  'book.field.departs': 'Departs',
  'book.field.checkOut': 'Check out',
  'book.field.ends': 'Ends',
  'book.field.arrives': 'Arrives',
  /**
   * The placeholder examples. Brand names carry no translatable words and are
   * listed in the parity test's `PROPER_NOUNS`; everything built around them —
   * "Dinner at …", room counts, museum names — is translated normally.
   */
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Ghibli Museum',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Who is holding this for you',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 twin rooms',
  'book.example.restaurantTitle': 'Dinner at Den',
  'book.example.activityTitle': 'teamLab Planets, 4 tickets',
  'book.example.tourTitle': 'Arashiyama bamboo grove walk',
  'book.example.ticketTitle': 'Ghibli Museum, 10:00 entry',
  'book.example.transportTitle': 'Nozomi 21 to Kyoto',
  'book.example.otherTitle': 'What you have booked',
  'book.hint.accommodation':
    'A hotel, a ryokan, an apartment — anywhere you sleep.',
  'book.hint.restaurant':
    'A booked table. The time is the part you will be held to.',
  'book.hint.activity': 'A class, a bath house, a booked experience.',
  'book.hint.tour': 'Somewhere to be, at a time, with a guide waiting.',
  'book.hint.ticket':
    'A timed entry, a museum pass, a match. Keep the code to hand.',
  /**
   * One line under the type picker. `{module}` is the Transports tab, named by
   * `shell.trip.tab.transports` so the module has one owner for its own name.
   */
  'book.hint.transport':
    'A booked seat. Full transports with carriers and codes belong in {module}.',
  'book.hint.other': 'Anything held in your name that does not fit the others.',

  /* -------------------------------------- lists: the dialogs */
  /**
   * The four kinds a list can be, plus the label for a stored kind this build
   * does not know. `list-utils.ts` holds the table; it maps to keys rather than
   * to English, so the label travels with the locale.
   */
  'lists.kind.packing': 'Packing',
  'lists.kind.todo': 'To-do',
  'lists.kind.shopping': 'Shopping',
  'lists.kind.documents': 'Documents',
  'lists.kind.fallback': 'List',
  'colour.none': 'No colour',
  'colour.pine': 'Pine',
  'colour.inkBlue': 'Ink blue',
  'colour.amber': 'Amber',
  'colour.green': 'Green',
  'colour.red': 'Red',
  'colour.slate': 'Slate',
  'lists.toast.created': 'List created',
  'lists.toast.createdBody': 'Add the first thing you must not forget.',
  'lists.toast.createFailed': 'The list was not created',
  'lists.toast.updated': 'List updated',
  'lists.toast.updateFailed': 'The list was not updated',
  'lists.error.weightLimit': 'A weight limit is a whole number of grams.',
  'lists.dialog.editTitle': 'Edit this list',
  'lists.dialog.editBody':
    'Rename it, change what kind of list it is, or hand it to one traveller.',
  'lists.dialog.addBody':
    'Packing, to-dos, shopping and the documents you must not forget — each one gets its own list.',
  /**
   * One key for the button and the dialog title: both say "New list", and they
   * are the same act named twice.
   */
  'lists.action.new': 'New list',
  'lists.field.namePlaceholder': 'Carry-on',
  'lists.field.kind': 'Kind',
  'lists.field.kindAria': 'Kind of list',
  'lists.field.owner': 'Belongs to',
  'lists.field.ownerHint': 'Shared lists are everyone’s to tick off.',
  'lists.field.everyone': 'Everyone on the trip',
  'lists.field.weightLimit': 'Weight limit',
  'lists.field.weightLimitHint':
    'Grams. Leave it empty if there is no allowance to keep to.',
  'colour.legend': 'Colour',
  'lists.action.saving': 'Saving the list',
  'lists.action.save': 'Save list',
  'lists.action.create': 'Create list',
  'lists.item.toast.added': 'Item added',
  'lists.item.toast.addFailed': 'The item was not added',
  'lists.item.toast.updated': 'Item updated',
  'lists.item.toast.updateFailed': 'The item was not updated',
  'lists.item.error.quantity': 'A quantity is a whole number from 1 to 999.',
  'lists.item.error.weight': 'A weight is a whole number of grams.',
  'lists.item.dialog.editTitle': 'Edit this item',
  'lists.item.dialog.addTitle': 'Add an item',
  'lists.item.field.label': 'Item',
  'lists.item.field.placeholder': 'Passport',
  'field.category': 'Category',
  'lists.item.field.priority': 'Priority',
  /**
   * The picker spells a priority out; the badge on a ticked-off row only has
   * room for the word itself, and uses `lists.priority.high`.
   */
  'lists.priorityChoice.high': 'High — do not forget',
  'lists.priorityChoice.low': 'Low — if there is room',
  'lists.priorityChoice.normal': 'Normal',
  'lists.item.field.quantity': 'Quantity',
  'lists.item.field.weight': 'Weight',
  'lists.item.field.weightHint': 'Grams, per unit.',
  'lists.item.field.owner': 'Whose job is this',
  'lists.item.owner.nobody': 'Nobody in particular',
  'lists.item.action.saving': 'Saving the item',
  'lists.item.action.save': 'Save item',
  'lists.item.action.add': 'Add item',
  'lists.template.loadError': 'The templates could not be loaded right now.',
  'lists.template.toast.added': 'List added from a template',
  'lists.template.toast.addFailed': 'The template was not applied',
  'lists.template.error.apply': 'That did not apply',
  'lists.template.error.load': 'The templates did not load',
  'lists.template.empty.title': 'No templates yet',
  'lists.template.empty.body':
    'Choose “{menu}” on a list and it will be here for every future trip.',
  'lists.template.applying': 'Applying the template',
  'lists.template.dialogTitle': 'Start from a template',
  'lists.template.loading': 'Loading templates',
  'lists.template.apply': 'Apply template',
  'lists.template.from': 'From a template',
  'lists.template.save.menu': 'Save as template',
  'lists.template.save.title': 'Save as a template',
  'lists.template.save.disclosure':
    'Everyone in your workspace will be able to see this template, including what is in it, and start a list from it.',
  'lists.template.save.nameLabel': 'Template name',
  'lists.template.save.submit': 'Save template',
  'lists.template.save.saving': 'Saving the template',
  'lists.template.save.toast': 'Template saved',
  'lists.template.save.toastBody':
    'Saved as “{name}”. Start a list from it with “{from}” on any trip.',
  'lists.template.save.toastFailed': 'The template was not saved',
  'lists.template.save.failed':
    'The template was not saved. Check your connection and try again.',
  'lists.template.save.forbidden':
    'Only the trip’s owner and editors can save its lists as templates.',
  'lists.template.save.conflict.title':
    'Your workspace already has a template called “{name}”',
  'lists.template.save.conflict.body':
    'Choose another name, or keep both by saving this one as “{suggested}”.',
  'lists.template.save.conflict.copy': 'Save as “{suggested}”',
  'lists.template.save.replace.action': 'Replace it',
  'lists.template.save.replace.title': 'Replace “{name}”?',
  'lists.template.save.replace.body':
    'The template is swapped for this list for everyone in your workspace. Lists already made from it are untouched. This cannot be undone.',
  'lists.template.save.replace.confirm': 'Replace template',
  'lists.template.save.replace.busy': 'Replacing the template',
  'lists.template.save.limit.templates':
    'Your workspace keeps at most {max} templates. Delete one you no longer use, then save this one.',
  'lists.template.save.limit.items':
    'A template holds at most {max} items, and this list has more.',
  'lists.template.delete.label': 'Delete “{name}”',
  'lists.template.delete.title': 'Delete “{name}”?',
  'lists.template.delete.body': {
    one: 'The template and its {value} item are removed for everyone in your workspace. Lists already made from it are untouched. This cannot be undone.',
    other:
      'The template and its {value} items are removed for everyone in your workspace. Lists already made from it are untouched. This cannot be undone.',
  },
  'lists.template.delete.confirm': 'Delete template',
  'lists.template.delete.done': 'Deleted “{name}”.',
  'lists.template.delete.toastFailed': 'The template was not deleted',
  'lists.template.delete.failed':
    'That template was not deleted. Check your connection and try again.',
  'lists.template.delete.forbidden':
    'Only the person who saved it, or a workspace admin, can delete this template.',
  'lists.template.rename.label': 'Rename “{name}”',
  'lists.template.rename.title': 'Rename template',
  'lists.template.rename.body':
    'Everyone in your workspace sees the new name. What is in the template stays as it is.',
  'lists.template.rename.submit': 'Rename template',
  'lists.template.rename.saving': 'Renaming the template',
  'lists.template.rename.done': 'Renamed to “{name}”.',
  'lists.template.rename.conflict':
    'Your workspace already has a template called “{name}”. Choose another name.',
  'lists.template.rename.toastFailed': 'The template was not renamed',
  'lists.template.rename.failed':
    'The template was not renamed. Check your connection and try again.',
  'lists.template.rename.forbidden':
    'Only the person who saved it, or a workspace admin, can rename this template.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Unassigned',
  'lists.toast.listRemoved': 'List removed',
  'lists.toast.listRemoveFailed': 'The list was not removed',
  'lists.toast.itemRemoved': 'Item removed',
  'lists.toast.itemRemoveFailed': 'The item was not removed',
  'lists.toast.reset': 'List reset',
  'lists.toast.resetBody':
    'Everything is unticked and ready for the next trip.',
  'lists.toast.resetFailed': 'The list was not reset',
  'lists.toast.tickFailed': 'That tick did not save',
  'lists.toast.tickFailedBody': 'The item has been put back the way it was.',
  'lists.toast.tickPartlyFailedBody':
    'Only some of the items were saved. The rest are as they were.',
  'lists.toast.assignFailed': 'That assignment did not save',
  'lists.toast.orderFailed': 'The new order did not save',
  'lists.toast.orderFailedBody': 'The list has been put back the way it was.',
  'lists.filter.todo': 'Still to do',
  'lists.filter.done': 'Done',
  'lists.scope.all': 'All lists',
  'lists.scope.shared': 'Shared',
  'lists.scope.mine': 'Mine',
  'lists.empty.mine.title': 'No lists of your own yet',
  'lists.empty.shared.title': 'No shared lists yet',
  'lists.empty.mine.body':
    'A list of your own is only yours to tick off — useful for the things nobody else needs to see.',
  'lists.empty.shared.body':
    'A shared list is everyone’s to tick off, so two people never pack the same adaptor.',
  'lists.remove.list': 'Remove list',
  'lists.remove.item': 'Remove item',
  'lists.remove.itemBody': 'It comes off this list. Nothing else changes.',
  'lists.menu.editList': 'Edit list…',
  'lists.menu.tickAll': 'Tick everything',
  'lists.menu.untickAll': 'Untick everything',
  'lists.menu.reset': 'Reset for the next trip',
  'lists.menu.dragOrderLong': 'Switch to one order you can drag',
  'lists.menu.groupAgain': 'Show in groups again',
  'lists.menu.dragOrder': 'Switch to one draggable order',
  'lists.menu.groupByCategory': 'Show in groups',
  /**
   * Four whole sentences instead of one built from fragments. The board used to
   * concatenate `"{weight} packed"`, `" of a {limit} allowance"` and
   * `" — over the limit"`, which fixes English word order into every locale;
   * each combination is now its own message and a translator can move the
   * parts where the language wants them.
   */
  'lists.weight.packed': '{weight} packed',
  'lists.weight.packedOver': '{weight} packed — over the limit',
  'lists.weight.packedOf': '{weight} packed of a {limit} allowance',
  'lists.weight.packedOfOver':
    '{weight} packed of a {limit} allowance — over the limit',
  'lists.progress.ticked': '{done} of {total} ticked off',
  'lists.items.empty.title': 'This list is empty',
  'lists.items.empty.body':
    'Add the first thing you must not forget — the field below is the fastest way in.',
  'lists.items.doneEmpty.title': 'Nothing ticked off yet',
  'lists.items.doneEmpty.body': 'Tick something off and it will appear here.',
  'lists.items.todoEmpty.title': 'Everything here is done',
  'lists.items.todoEmpty.body':
    'Every item on this list is ticked. Switch to “{label}” to see them.',
  'lists.category.other': 'Everything else',
  'lists.group.add': 'Add a group',
  'lists.group.addAria': 'Add a group to {list}',
  'lists.group.dialog.addTitle': 'Add a group',
  'lists.group.field.name': 'Group name',
  'lists.group.field.namePlaceholder': 'Clothing',
  'lists.group.error.name': 'A group name is 1 to 60 characters.',
  'lists.group.error.duplicate':
    'This list already has a group with that name.',
  'lists.group.error.ceiling': 'A list holds up to {max} groups.',
  'lists.item.error.ceiling': 'A list holds up to {max} items.',
  'lists.group.toast.added': 'Group added',
  'lists.group.toast.addFailed': 'The group was not added.',
  'lists.group.toast.addFailedBody': 'Try again in a moment.',
  'lists.group.dialog.renameTitle': 'Rename this group',
  'lists.group.dialog.save': 'Save name',
  'lists.group.menu.rename': 'Rename group…',
  'lists.group.menu.delete': 'Delete group',
  'lists.group.menu.up': 'Move up',
  'lists.group.menu.down': 'Move down',
  'lists.group.menu.tickAll': 'Tick everything in this group',
  'lists.group.menu.untickAll': 'Untick everything in this group',
  'lists.group.toast.moved': '{name} is now {position} of {total}',
  'lists.group.toast.reorderFailed':
    'That order did not save. The groups are as they were.',
  'lists.group.toast.reorderFailedBody': 'Try again in a moment.',
  'lists.group.toggle': 'Items in {name}',
  'lists.starter.action': 'Add the starter set',
  'lists.starter.preview': {
    one: 'Documents, clothing, toiletries, tech and health: {count} thing to start from.',
    other:
      'Documents, clothing, toiletries, tech and health: {count} things to start from.',
  },
  'lists.starter.toast': 'Starter set added',
  'lists.starter.failed': 'The starter set was not added. Nothing changed.',
  'lists.starter.group.documents': 'Documents',
  'lists.starter.group.clothing': 'Clothing',
  'lists.starter.group.toiletries': 'Toiletries',
  'lists.starter.group.tech': 'Tech',
  'lists.starter.group.health': 'Health',
  'lists.starter.item.passport': 'Passport or ID',
  'lists.starter.item.insurance': 'Travel insurance',
  'lists.starter.item.tickets': 'Tickets and bookings',
  'lists.starter.item.cards': 'Bank cards and cash',
  'lists.starter.item.tshirts': 'T-shirts',
  'lists.starter.item.underwear': 'Underwear and socks',
  'lists.starter.item.jacket': 'Jacket',
  'lists.starter.item.shoes': 'Comfortable shoes',
  'lists.starter.item.toothbrush': 'Toothbrush and toothpaste',
  'lists.starter.item.shampoo': 'Shampoo and soap',
  'lists.starter.item.deodorant': 'Deodorant',
  'lists.starter.item.sunscreen': 'Sunscreen',
  'lists.starter.item.charger': 'Phone charger',
  'lists.starter.item.powerbank': 'Power bank',
  'lists.starter.item.adapter': 'Plug adapter',
  'lists.starter.item.headphones': 'Headphones',
  'lists.starter.item.medication': 'Prescription medication',
  'lists.starter.item.firstAid': 'First-aid kit',
  'lists.starter.item.painkillers': 'Pain relievers',
  'lists.starter.item.sanitizer': 'Hand sanitiser',
  'lists.group.remove.title': 'Delete “{name}”?',
  'lists.group.remove.confirm': 'Delete group',
  'lists.group.remove.body': {
    one: 'The {count} item in it stays on the list, without a group.',
    other: 'The {count} items in it stay on the list, without a group.',
  },
  'lists.group.remove.bodyEmpty': 'It has nothing in it.',
  'lists.group.toast.renamed': 'Group renamed',
  'lists.group.toast.removed': 'Group deleted',
  'lists.group.toast.renameFailed':
    'The new name did not save. The group keeps its old name.',
  'lists.group.toast.renameFailedBody': 'Try again in a moment.',
  'lists.group.toast.removeFailed':
    'The group was not deleted. Its items are where they were.',
  'lists.group.toast.removeFailedBody': 'Try again in a moment.',
  'lists.group.legacy.body': "These headings can't be renamed or deleted yet.",
  'lists.group.legacy.action': 'Make them groups',
  'lists.group.legacy.actionAria': 'Make the headings in {list} groups',
  'lists.group.legacy.done':
    'Now you can rename them, delete them, fold them, move items between them and say who packs them.',
  'lists.group.people.title': 'Who packs it',
  'lists.group.people.done': 'Done',
  'lists.group.peopleAria': 'Choose who packs {name}, now: {people}',
  'lists.group.peopleNone': 'Nobody yet',
  'lists.group.toast.peopleSaved': 'Saved who packs {name}',
  'lists.group.toast.peopleFailed':
    'Who packs it did not save. Nothing changed.',
  'lists.group.toast.peopleFailedBody': 'Try again in a moment.',
  'lists.group.legacy.ceiling':
    'Together with the groups already here these would pass the limit of {max} groups.',
  'lists.group.legacy.failed':
    'The headings were not converted. Nothing changed.',
  'lists.group.legacy.failedBody': 'Try again in a moment.',
  'lists.group.empty': 'Nothing in this group yet',
  'lists.group.toast.itemAdded': 'Added {name}',
  'lists.item.menu.moveTo': 'Move to…',
  'lists.item.moveTo.title': 'Move “{name}” to',
  'lists.item.toast.moved': 'Moved “{item}” to {group}',
  'lists.item.toast.movedOut': 'Moved “{item}” to “Everything else”',
  'lists.item.toast.moveFailed':
    'That move did not save. The item is back where it was.',
  'lists.item.toast.moveFailedBody': 'Try again in a moment.',
  'lists.group.addItem': 'Add an item to {name}',
  'lists.item.field.group': 'Group',
  'lists.item.field.groupHint':
    'Optional. Items without one sit under “Everything else”.',
  'lists.item.field.groupNone': 'No group',
  'lists.item.field.groupLegacy':
    'Now under “{heading}”, which is not a group yet.',
  'lists.items.empty.viewerBody': 'Nothing has been added to this list yet.',
  'lists.dnd.fallbackName': 'the item',
  /**
   * The drag-and-drop screen reader announcements. `{name}` is the item, or
   * `lists.dnd.fallbackName` when the row is gone by the time it is read.
   */
  'lists.dnd.picked': 'Picked up {name}.',
  'lists.dnd.dropped': 'Dropped {name}. The new order is being saved.',
  'lists.dnd.cancelled': 'Cancelled. The order is unchanged.',
  'lists.menu.editItem': 'Edit item…',
  'lists.quickAdd.placeholder': 'Add an item and press Enter',
  'lists.quickAdd.aria': 'Add an item to this list',
  'lists.quickAdd.detailsHint': 'Add with a weight, a group or an owner',
  'lists.quickAdd.detailsAria': 'Add an item with all its details',
  'lists.show': 'Show',
  'lists.priority.high': 'High',
  'lists.action.add': 'Add',

  /* ------------------------------- lists: counted in items */
  /**
   * Was `` `${n} item${n === 1 ? '' : 's'}` ``, three times over. `{count}`
   * arrives already grouped for the locale.
   */
  'lists.template.itemCount': {
    one: '{count} item',
    other: '{count} items',
  },
  'lists.template.copiedIn': {
    one: '{count} item copied in, ready to tick off.',
    other: '{count} items copied in, ready to tick off.',
  },
  'lists.remove.listBody': {
    one: 'The list and its {count} item come off this trip. Templates you have saved are untouched.',
    other:
      'The list and its {count} items come off this trip. Templates you have saved are untouched.',
  },

  'lists.item.dialog.body':
    'Everything except the name is optional — a weight makes the pack total real, and a group puts it under a heading.',
  'lists.template.dialogBody':
    'A template is a list your workspace has kept. Applying one copies it in as a new list on this trip — the original is left alone.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Remove “{name}”?',
  actionsFor: 'Actions for {name}',
  'lists.dnd.reorder': 'Reorder {name}',
  'lists.action.untickItem': 'Untick {name}',
  'lists.action.tickOffItem': 'Tick off {name}',
  'lists.item.assignAria': 'Assign {name} to someone',
  'lists.item.reassignAria': '{item} is {owner}’s — reassign it',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Give this booking a name you will recognise in a list.',
  'error.titleLong': 'Keep the name under 160 characters.',
  /**
   * Was `` `A ${shape.label.toLowerCase()} needs a ${FIELD_NAMES[field]}.` ``:
   * an English article, an English lowercasing and an English word order, all
   * three untranslatable. The booking type is dropped — the picker naming it
   * sits directly above this message — and what is missing is named instead.
   */
  'book.error.required': 'This booking needs a {field}.',
  'book.error.timeNeedsDate': 'A time needs the date it is on.',
  'book.error.endTimeNeedsDate': 'An end time needs the date it is on.',
  'book.error.endsBeforeStart': 'This ends before it starts.',
  'book.fieldName.checkInDay': 'check-in day',
  'book.fieldName.checkOutDay': 'check-out day',
  'book.stay.pickDay': 'Choose a day',
  'book.stay.nights': {
    one: '{count} night',
    other: '{count} nights',
  },
  'book.stay.range': '{from} to {to}',
  'book.stay.label': 'Stay',
  'book.remove.keepsNights':
    'The nights stay on the trip. Only the booking is removed.',
  'book.menu.removeWithStay': 'Remove booking and stay',
  'book.removeStay.body':
    'The booking and the nights it pays for are both removed.',
  'book.toast.stayRemoved': 'Booking and stay removed',
  'book.error.endTimeBeforeStart': 'The end time is before the start time.',
  'book.error.guests': 'Guests must be a whole number up to 1000.',
  'error.price': 'That is not an amount we can read.',
  'book.error.url': 'A link has to start with http:// or https://.',
  'book.error.confirmationLong':
    'That confirmation number is too long to store.',
  /**
   * A field name as it reads *inside* a sentence, which is not the same string
   * as the label above the input: English lowercases it, German does not.
   */
  'book.error.stopGone': 'That stop is not on this trip any more.',
  'book.ledger.unlinked':
    'This booking’s cost line will stay in the trip’s costs, no longer linked to this booking.',
  'book.ledger.updated': 'This booking’s cost line will be updated to {money}.',
  'book.ledger.needsDate':
    'Give this booking a date and its cost will be added to the trip’s costs.',
  'book.ledger.added': 'A {money} line will be added to this trip’s costs.',
  'book.fieldName.provider': 'provider',
  'book.fieldName.location': 'location',
  'book.fieldName.confirmationNumber': 'confirmation number',
  'book.fieldName.link': 'link',
  'book.fieldName.date': 'date',
  'book.fieldName.time': 'time',
  'book.fieldName.endDate': 'end date',
  'book.fieldName.endTime': 'end time',
  'book.fieldName.guests': 'guests',
  'book.fieldName.price': 'price',
  'book.fieldName.stop': 'stop',
  'book.field.stop': 'Linked stop',
  'book.field.stopHint': 'Which stop of the plan this booking is for.',
  'book.field.stopHintEmpty':
    'Add a place to a day first, then you can attach this booking to it',
  'book.field.stopPlaceholder': 'Not tied to a stop',
  'book.field.stopSearch': 'Search stops and days',
  'book.field.stopEmpty': 'No stop matches that',
  'book.ledger.splitStale.title': 'Saved, but the split no longer adds up',
  'book.ledger.splitStale.body':
    'The booking and its new price are saved, but the way this cost line was split could not follow the new total. Open the line on Costs and fix the split.',
  'book.action.done': 'Done',
  'book.copyConfirmation': 'the confirmation number for {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Flight',
  'transports.mode.train': 'Train',
  'transports.mode.bus': 'Bus',
  'transports.mode.ferry': 'Ferry',
  'transports.mode.car': 'Car',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Transit',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tram',
  'transports.mode.bike': 'Bike',
  'transports.mode.walk': 'Walk',
  'transports.mode.other': 'Other',
  'transports.mode.fallback': 'Transport',
  'transports.rank.earliest': 'Earliest arrival',
  'transports.rank.fewestChanges': 'Fewest changes',
  'transports.connection.findStop': 'Find a stop',
  'transports.connection.findStopSearch': 'LIS, Santa Apolónia, Lisboa…',
  'transports.connection.findStopEmpty':
    'No stop with that name in the catalogue.',
  'transports.connection.hideStops': 'Hide the stops',
  'transports.connection.seeStops': 'See the stops',
  'transports.connection.saving': 'Saving the connection',
  'transports.connection.use': 'Use this one',
  'transports.connection.onFoot': 'On foot',
  'transports.connection.service': 'Service',
  'transports.connection.direct': 'direct',
  'transports.connection.changes': {
    one: '{changes} change',
    other: '{changes} changes',
  },
  'transports.connection.tooLong':
    'This connection has more than {max} legs, which is more than one journey record holds. Search a shorter hop and record the rest separately.',
  'transports.connection.refusal.ceiling': 'No searches left this month',
  'transports.connection.refusal.unconfigured':
    'Connection search is off on this deployment',
  'transports.connection.refusal.provider':
    'The timetable service did not answer',
  'transports.connection.refusal.plan': 'Connection search is not on this plan',
  'transports.connection.refusal.planBody':
    'Upgrade the workspace to search timetables from inside a trip. A journey can still be recorded by hand.',
  'transports.connection.refusal.ceilingBody':
    'This month’s allowance of {ceiling} is spent, and renews on the first of next month. A journey can still be recorded by hand.',
  'transports.connection.refusal.unconfiguredBody':
    'No timetable service is set up here, so nothing was searched. Record the journey by hand instead.',
  'transports.connection.refusal.providerBody':
    'Nothing came back to show. Try again in a moment, or record the journey by hand.',
  'transports.connection.invitation':
    'Two stops and a date, and the timetable answers. Nothing is saved until you choose one.',
  'transports.connection.empty':
    'No connection was found between those two stops on that date. Try a neighbouring station, or widen the mode filter.',
  'transports.connection.credit': 'Timetable data from',
  'transports.connection.searchFailed': 'The search did not run',
  'transports.connection.searchFailedBody': 'Try again in a moment.',
  'transports.connection.saved': 'Connection saved',
  'transports.connection.replaced': 'Route replaced',
  'transports.connection.replacedBody':
    'The booking code and the seat are untouched.',
  'transports.connection.saveFailed': 'The connection was not saved',
  'transports.connection.saveError': 'That did not save',
  'transports.connection.fromHint':
    'Pick a stop — a timetable is asked where, not what it is called.',
  'transports.connection.toHint': 'Pick a stop from the catalogue.',
  'transports.connection.timeHint':
    'A timetable answers with the next few departures, so this decides which ones.',
  'transports.connection.onlyModes': 'Only these modes',
  'transports.connection.searching': 'Searching the timetable',
  'transports.connection.search': 'Search connections',
  'transports.connection.title': '{from} to {to}',
  'transports.status.idea': 'Idea',
  'transports.status.pending': 'Pending',
  'transports.status.confirmed': 'Confirmed',
  'transports.status.completed': 'Done',
  'transports.status.cancelled': 'Cancelled',
  'transports.end.fromAirport': 'From airport',
  'transports.end.toAirport': 'To airport',
  'transports.end.fromPort': 'From port',
  'transports.end.toPort': 'To port',
  'transports.end.fromStation': 'From station',
  'transports.end.toStation': 'To station',
  'transports.end.from': 'From',
  'transports.end.to': 'To',
  'transports.end.pickUp': 'Pick-up',
  'transports.end.dropOff': 'Drop-off',
  'transports.end.departureDay': 'Departure day',
  'transports.end.arrivalDay': 'Arrival day',
  'transports.end.pickUpDay': 'Pick-up day',
  'transports.end.returnDay': 'Return day',
  'transports.dayNumber': 'Day {n}',
  'transports.error.titleEmpty':
    'Give this transport a name you will recognise in a list.',
  'transports.error.date': 'A date is written YYYY-MM-DD.',
  'transports.error.time': 'A time is written HH:MM on a 24-hour clock.',
  'transports.error.departureNeedsDate':
    'A departure time needs the date it is on.',
  'transports.error.arrivalNeedsDate':
    'An arrival time needs the date it is on.',
  'transports.error.code': 'A code is 2 to 8 letters or digits.',
  'transports.error.distance':
    'A distance is a number of kilometres, up to 100,000.',
  'transports.error.arrivesBeforeDeparts':
    'This transport arrives before it departs.',
  'transports.error.timingHint':
    'Move one of them so the transport can actually be caught.',
  'transports.error.arrivalDayBeforeDeparture':
    'The arrival day comes before the departure day.',
  'transports.error.returnDayBeforePickUp':
    'The return day comes before the pick-up day.',
  'transports.field.noDay': 'No day yet',
  'transports.fill.legend': 'How to fill this in',
  'transports.fill.manual': 'Enter it yourself',
  'transports.fill.searchAgain': 'Search again',
  'transports.fill.search': 'Search connections',
  'transports.chain.unsplit': 'Put it back as one journey',
  'transports.field.arrivalDayHint':
    'A journey that lands the next morning says so here.',
  'transports.chain.splitHint':
    'Changing trains on the way? Record each part with its own service number, platform, seat and clock.',
  'transports.chain.split': 'Break this into legs',
  'transports.chain.stopNumber': 'stop {n}',
  'transports.chain.change': 'Change {n}',
  'transports.chain.removeStation': 'Remove {label}',
  'transports.chain.findStation': 'Find an airport or station',
  'transports.chain.findStationFor': 'Find an airport or station for {label}',
  'transports.chain.findPlaceholder': 'LHR, Heathrow, London…',
  'transports.chain.findEmpty': 'No match — type the stop in yourself below.',
  'transports.chain.stopLabel': 'Stop',
  'transports.chain.stopPlaceholder': 'Shin-Osaka',
  'transports.chain.timezoneHint': 'Which clock this stop is on',
  'transports.chain.timezoneAt': 'Time zone at {label}',
  'transports.chain.timezonePlaceholder': 'Not stated',
  'transports.chain.timezoneSearch': 'Tokyo, Lisbon, UTC…',
  'transports.chain.acrossClocks': '{gap} across two clocks',
  'transports.chain.addStopAfter': 'Add a stop after {label}',
  'transports.chain.servicePlaceholder': 'Hikari 500',
  'transports.chain.leaves': 'Leaves {label}',
  'transports.chain.reaches': 'Reaches {label}',
  'transports.chain.dayOfLeg': '{label} of leg {n}',
  'transports.chain.formError': 'This chain cannot be saved',
  'transports.chain.atCap':
    'A chain holds at most {max} legs — that is a limit on what one save can carry, not on how many changes a journey may have.',
  'transports.chain.hint':
    'Add a stop on any leg to record a change of train, and each leg keeps its own service number, platform and seat.',
  'transports.field.timezone': 'Time zone',
  'transports.field.platform': 'Platform',
  'transports.chain.legNumber': 'Leg {n}',
  'transports.chain.platform': 'Platform {value}',
  'transports.chain.seat': 'Seat {value}',
  'transports.chain.error.stopName':
    'Every stop needs a name — this is where you change.',
  'transports.chain.error.stopNameLong':
    'Keep a stop’s name under 200 characters.',
  'transports.chain.error.timezone': 'Pick a time zone from the list.',
  'transports.chain.error.tooManyLegs': 'A chain holds at most {max} legs.',
  'transports.bookingRefFor': 'the booking reference for {title}',
  /**
   * One whole sentence. The duration used to sit inside a bold span, which made
   * the copy an English head and an English tail either side of it — a locale
   * that puts the number elsewhere could not be served by that. The emphasis
   * moved to the whole line; the sentence became translatable.
   */
  'transports.doorToDoor': 'That is {gap} door to door.',
  'transports.title.fromTo': '{operator} from {from} to {to}',
  'transports.title.from': '{operator} from {from}',
  'transports.title.to': '{operator} to {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'No times to compare',
  'transports.junction.unknown.detail':
    'Add a date and time to both transports and this hand-over will be checked for you.',
  'transports.junction.impossible.headline':
    'Leaves {gap} before the previous transport lands',
  'transports.junction.impossible.detail':
    '“{to}” departs before “{from}” arrives, so this pair cannot both be caught. Move one of them.',
  'transports.junction.tight.headline': '{gap} to connect',
  'transports.junction.tight.detail':
    'A {mode} usually needs about {required}. This one is tight.',
  'transports.junction.tight.detailAt':
    'A {mode} usually needs about {required} at {place}. This one is tight.',
  'transports.junction.ok.headline': '{gap} in between',
  'transports.junction.ok.detail':
    'Lands at {landing} but the next transport leaves from {boarding} — you will need to get across.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Note shared',
  'collab.note.toast.sharedBody': 'Everyone on the trip can see it now.',
  'collab.note.toast.shareFailed': 'The note was not shared',
  'collab.note.toast.updated': 'Note updated',
  'collab.note.toast.updateFailed': 'The note was not updated',
  'collab.note.dialog.editTitle': 'Edit this note',
  'collab.note.dialog.addTitle': 'New shared note',
  'collab.note.dialog.body':
    'Restaurant recommendations, visa rules, the code for the front door — anything the whole trip needs to remember in one place.',
  'collab.note.field.title': 'Title',
  'collab.note.field.titlePlaceholder': 'Front door code',
  'collab.note.field.body': 'Note',
  'collab.note.field.bodyPlaceholder':
    '4821, then the hash key. The key box is to the left of the door.',
  'collab.note.field.categoryHint':
    'Groups the board under a filter. Optional.',
  'collab.note.field.categoryPlaceholder': 'Logistics',
  'collab.note.field.pin': 'Pin to the top of the board',
  'collab.note.field.pinHint':
    'Pinned notes come first, whatever else is added.',
  'collab.note.action.saving': 'Saving the note',
  'collab.note.action.save': 'Save note',
  'collab.note.action.share': 'Share note',
  'collab.poll.toast.opened': 'Poll opened',
  'collab.poll.toast.openedBody': 'Everyone on the trip can vote now.',
  'collab.poll.toast.openFailed': 'The poll was not opened',
  'collab.poll.dialog.addTitle': 'New poll',
  'collab.poll.field.question': 'Question',
  'collab.poll.field.questionPlaceholder':
    'Where are we eating on the last night?',
  'collab.poll.field.optionsLegend': 'Options',
  'collab.poll.field.option': 'Option {n}',
  /**
   * Two Tokyo restaurants and a spare row, as the placeholder for a poll about
   * where to eat. The two names are on the parity test's `PROPER_NOUNS`.
   */
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Another option',
  'collab.poll.action.addOption': 'Add an option',
  'collab.poll.action.removeOption': 'Remove option {n}',
  'collab.poll.field.multi': 'Let people pick more than one',
  'collab.poll.field.multiHint':
    'Off means one vote each, and changing your mind moves it.',
  'collab.poll.action.opening': 'Opening the poll',
  'collab.poll.action.open': 'Open poll',
  'collab.poll.error.tooFew':
    'A poll needs at least two things to choose between.',
  'collab.poll.error.duplicate':
    'Two options say the same thing. Give each one its own wording.',
  'collab.presence.viewingNow': 'viewing now',
  'collab.presence.unnamed': 'Unnamed member',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} tab open',
    other: '{name} — {count} tabs open',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Agree',
  'collab.reaction.love': 'Love it',
  'collab.reaction.funny': 'Funny',
  'collab.reaction.celebrate': 'Celebrate',
  'collab.reaction.thanks': 'Thank you',
  'collab.reaction.looking': 'Looking',
  /**
   * A reaction chip's accessible name. The `, including you` half used to be a
   * ternary appended to the string, which is a clause English can bolt on the
   * end and most languages cannot — so it is its own whole message.
   */
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, including you',
  'collab.thread.today': 'Today',
  'collab.thread.emptyBody':
    'Everyone on this trip shares one thread. Decisions made here stay with the trip rather than scattering across group chats.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Say the first thing',
  'collab.thread.loadOlder': 'Load earlier messages',
  'collab.thread.loadingOlder': 'Loading earlier messages',
  'collab.thread.loadOlderFailed': 'Earlier messages did not load',
  /** Button that repeats a failed page load; not the composer's retry. */
  'collab.thread.retry': 'Try again',
  'collab.thread.start': 'This is where the conversation starts',
  /**
   * Read aloud by a screen reader after a page of older messages loaded; `{earlier}`
   * is the number printed, `count` picks the plural form.
   */
  'collab.thread.loadedEarlier': {
    one: 'Loaded {earlier} earlier message',
    other: 'Loaded {earlier} earlier messages',
  },
  /** Read aloud when one peer's message arrives; never carries the message text. */
  'collab.thread.newFrom': 'New message from {name}',
  /** Read aloud when several peer messages arrive within one second; `{new}` is the number printed. */
  'collab.thread.newMany': {
    one: '{new} new message',
    other: '{new} new messages',
  },
  'collab.toast.reactionFailed': 'That reaction did not save',
  'collab.toast.messageDeleted': 'Message deleted',
  'collab.toast.deleteFailed': 'The message was not deleted',
  'collab.toast.notSent': 'Not sent',
  'collab.toast.notSentBody':
    'The message could not be sent. Try again in a moment.',
  'collab.toast.messageUpdated': 'Message updated',
  'collab.toast.editFailed': 'The edit did not save',
  'collab.message.deleteTitle': 'Delete this message?',
  'collab.message.deleteBody':
    'The text is removed from the thread. Replies to it keep their place.',
  'collab.message.delete': 'Delete message',
  'collab.message.reply': 'Reply',
  'collab.message.menuEdit': 'Edit message…',
  'collab.message.react': 'React to this message',
  'collab.message.edited': 'edited',
  'collab.message.actionsFor': 'Actions for the message from {name}',
  'collab.compose.editingYours': 'Editing your message',
  'collab.compose.replyingTo': 'Replying to {name}',
  'collab.compose.cancelReply': 'Cancel reply',
  'collab.compose.cancelEdit': 'Cancel edit',
  'collab.compose.placeholder': 'Message the trip',
  'collab.compose.placeholderText': 'Say something to the group…',
  'collab.compose.editPlaceholder': 'Edit your message',
  'collab.compose.editPlaceholderText': 'Change what you said…',
  'collab.compose.send': 'Send message',
  'collab.compose.savingEdit': 'Saving the edit',
  'collab.compose.save': 'Save',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Press Enter to send, Shift and Enter for a new line.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Press Escape to cancel.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch': 'Use the send button to send.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Try again',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Your changes are still in the box. Check your connection, then try again.',
  /**
   * The three keyboard hints under the composer. The key caps themselves stay
   * literal in the markup: `Enter`, `Shift` and `Esc` are printed on the
   * hardware, not written in a language. Only the verbs are copy.
   */
  'collab.hint.sends': 'sends',
  'collab.hint.addsLine': 'adds a line',
  'collab.hint.cancels': 'cancels',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Note removed',
  'collab.toast.noteRemoveFailed': 'The note was not removed',
  'collab.notes.empty.title': 'No shared notes',
  'collab.notes.empty.body':
    'Restaurant recommendations, visa rules, the code for the front door — anything the whole trip needs to remember.',
  'collab.notes.empty.action': 'Write the first note',
  'collab.note.menu.edit': 'Edit note…',
  'collab.note.menu.unpin': 'Unpin',
  'collab.note.menu.pin': 'Pin to the top',
  'collab.note.remove': 'Remove note',
  'collab.note.removeBody':
    'The note comes off the board for everyone on the trip.',
  'collab.note.new': 'New note',
  'collab.poll.toast.voteFailed': 'Your vote did not save',
  'collab.poll.toast.voteFailedBody': 'The tally is unchanged.',
  'collab.poll.toast.closed': 'Poll closed',
  'collab.poll.toast.closeFailed': 'The poll was not closed',
  'collab.poll.toast.removed': 'Poll removed',
  'collab.poll.toast.removeFailed': 'The poll was not removed',
  'collab.polls.heading': 'Polls',
  'collab.polls.empty.title': 'No polls open',
  'collab.polls.empty.body':
    'When the group cannot agree on a restaurant, put it to a vote and let the answer settle itself.',
  'collab.polls.empty.action': 'Ask the group',
  'collab.poll.menu.close': 'Close the poll',
  'collab.poll.remove': 'Remove poll',
  'collab.poll.removeTitle': 'Remove this poll?',
  'collab.poll.actionsFor': 'Actions for the poll “{question}”',
  'collab.badge.pinned': 'Pinned',
  'collab.badge.closed': 'Closed',
  'collab.badge.open': 'Open',
  'collab.badge.multi': 'Pick several',
  'collab.badge.leading': 'Leading',
  'collab.poll.removeBody': {
    one: '“{question}” and its {count} vote are removed for everyone.',
    other: '“{question}” and its {count} votes are removed for everyone.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} of {count} vote',
    other: '{label} — {votes} of {count} votes',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} of {count} vote, including yours',
    other: '{label} — {votes} of {count} votes, including yours',
  },
  'collab.poll.voteCount': {
    one: '{count} vote',
    other: '{count} votes',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'The files did not load',
  'files.page.empty': 'Nothing attached yet',
  'files.page.summary': '{files} · {size} on this trip',
  'files.page.thisTrip': 'This trip',
  'files.page.workspaceStorage': 'Workspace storage',
  'files.page.photosCaption': 'Images across this trip',
  'files.page.documents': 'Tickets & receipts',
  'files.page.documentsCaption': 'Ready for the border and the accountant',
  'files.count.filtered': '{shown} of {total}',
  'files.storage.meter': '{used} of {limit}',
  'files.storage.meterUnlimited': '{used} of unlimited',
  'files.storage.ofLimit': 'of {limit}',
  'files.storage.percentUsed': '{percent}% used',
  'files.storage.unlimited': 'unlimited',
  'files.error.missingTripFile': 'That file is not on this trip.',
  'files.error.missingCopy': 'The stored copy of this file is missing.',
  'files.reject.empty': '“{name}” is empty, so there is nothing to store.',
  'files.reject.tooLarge':
    '“{name}” is {size}. Single files are limited to {limit}.',
  'files.reject.unsupportedType':
    '“{name}” is not a file type this workspace accepts. Try a PDF, an image, a document or a calendar file.',
  'files.reject.quota':
    "Storing “{name}” needs {size} but only {remaining} of your plan's {limit} is left. Remove a file or upgrade the plan.",
  'files.count.attached': { one: '{count} file', other: '{count} files' },
  'files.kind.document': 'Document',
  'files.kind.photo': 'Photo',
  'files.kind.ticket': 'Ticket',
  'files.kind.receipt': 'Receipt',
  'files.kind.map': 'Map',
  'files.kind.other': 'Other',
  /**
   * Two of the six kinds read longer in the picker than on a row: a chip has
   * room for "Ticket", a menu can afford "Ticket or pass". The other four say
   * the same either way and reuse `files.kind.*`.
   */
  'files.kindChoice.ticket': 'Ticket or pass',
  'files.kindChoice.map': 'Map or route',
  'files.toast.removed': 'File removed',
  'files.toast.removeFailed': 'The file was not removed',
  'files.toast.downloadFailed': 'The download did not start',
  'files.toast.gone': 'The file is no longer available in this tab.',
  'files.toast.uploadFailed': 'The upload failed. Try again.',
  'files.toast.updated': 'File updated',
  'files.toast.updateFailed': 'The file was not updated',
  'files.storage.full': 'This workspace is out of storage',
  /**
   * Was three fragments either side of two `formatStorage` calls. One sentence,
   * so a locale can put the numbers where it wants them.
   */
  'files.storage.used':
    '{used} of {limit} is used. Remove a file below, or move the plan up a tier, before adding anything else.',
  'files.storage.perFile': 'up to {size} each',
  'files.action.add': 'Add files',
  'files.action.choose': 'Choose files',
  'files.action.upload': 'Upload files',
  'files.places.title': 'Places file',
  'files.places.description':
    'Download this trip’s places as GeoJSON or GPX. GPX includes only places with valid coordinates; GeoJSON keeps every place.',
  'files.places.action': 'Download places (.geojson)',
  'files.places.gpxAction': 'Download places (.gpx)',
  'files.places.gpxDone':
    'GPX downloaded. Places without valid coordinates omitted: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX downloaded without waypoints. All places were omitted because they lack valid coordinates: {formattedCount}.',
  'files.places.empty': 'Add places to this trip to download them.',
  'files.places.error': 'We couldn’t prepare the places file. Try again.',
  'files.places.pending': 'Preparing places file…',
  'files.places.done': 'Places file downloaded.',
  'files.calendar.live.action': 'Live calendar link',
  'files.calendar.live.title': 'Live calendar link',
  'files.calendar.warning':
    'Anyone with this link can read this trip’s places, times, addresses and notes, with no account. Treat it like a password.',
  'files.calendar.enable.action': 'Create a link',
  'files.calendar.link.once':
    'Copy it now - we show it only once. If you lose it, make a new link; the old one stops working.',
  'files.calendar.link.address': 'Link address',
  'files.calendar.link.copy': 'Copy link',
  'files.calendar.link.copied': 'Link copied',
  'files.calendar.link.copyFailed':
    'We couldn’t copy it. Select the address and copy it yourself.',
  'files.calendar.link.open': 'Open in your calendar app',
  'files.calendar.link.google': 'Add to Google Calendar',
  'files.calendar.link.outlook': 'Add to Outlook',
  'files.calendar.link.done': 'Done',
  'files.calendar.link.stays':
    'Confirmation numbers, prices and files stay in planned.travel.',
  'files.calendar.freshness':
    'Calendar apps can take several hours, sometimes longer, to show an edit.',
  'files.calendar.state.on': 'Calendar link is on',
  'files.calendar.state.lastFetched':
    'A calendar last checked this link {when}',
  'files.calendar.state.neverFetched': 'Not fetched yet',
  'files.calendar.rotate.action': 'Make a new link',
  'files.calendar.rotate.confirmTitle': 'Make a new link?',
  'files.calendar.rotate.confirmBody':
    'The old link stops working now. Calendars that use it stop updating until you give them the new link.',
  'files.calendar.rotate.busy': 'Making a new link…',
  'files.calendar.error.rotate':
    'We couldn’t confirm that a new link was made. The current state is shown below; try again if you need to.',
  'files.calendar.rotate.confirm': 'Make a new link',
  'files.calendar.off.action': 'Turn off',
  'files.calendar.off.confirmTitle': 'Turn off this calendar link?',
  'files.calendar.off.confirmBody':
    'The link stops working now. Calendars keep the events they already have but stop updating.',
  'files.calendar.off.confirm': 'Turn off',
  'files.calendar.off.busy': 'Turning off…',
  'files.calendar.closeGuard.title': 'Close without copying the link?',
  'files.calendar.closeGuard.body':
    'We can’t show it again. You would have to make a new one.',
  'files.calendar.closeGuard.confirm': 'Close anyway',
  'files.calendar.closeGuard.cancel': 'Keep open',
  'files.calendar.error.enable':
    'We couldn’t confirm that the link was created. The current state is shown below. If a link is on but you never saw it, turn it off and create it again.',
  'files.calendar.error.off':
    'We couldn’t confirm that the link was turned off. The current state is shown below; try again if you need to.',
  'files.calendar.error.load':
    'We couldn’t check this trip’s calendar link. Try again.',
  'files.calendar.retry': 'Try again',
  'files.calendar.off.confirmBodyUnused':
    'Nothing has used this link yet. It stops working now.',
  'files.calendar.link.fallback':
    'If your phone can’t add it, open this page on a computer.',
  'files.calendar.link.newTab': 'opens in a new tab',
  'files.calendar.title': 'Calendar',
  'files.calendar.description':
    'Take this trip into the calendar app you already use.',
  'files.calendar.download.action': 'Download calendar file (.ics)',
  'files.calendar.download.hint':
    'A snapshot of the trip as it is now. It does not update.',
  'files.calendar.undated':
    'This trip has no dates yet, so only dated reservations and journeys will appear.',
  'files.calendar.download.error': 'We couldn’t prepare the file. Try again.',
  'files.calendar.timesNote':
    'Journeys with a time zone show at the same moment everywhere. Everything else shows at its planned clock time, wherever your calendar is.',
  'files.drop.active': 'Drop to upload',
  /**
   * Rendered after the `Ctrl`/`⌘` + `V` key caps (`KbdSequence`), so the line reads "[Ctrl][V] pastes
   * a copied image or screenshot". Every locale keeps the key caps first: the text is the verb that
   * follows them, not a sentence that can open with its own subject. It promises a copied image, not
   * a copied file.
   */
  'files.drop.pasteHint': 'pastes a copied image or screenshot',
  'files.reject.blockedType':
    '“{name}” was not added: XML and compressed SVG files are not stored here, for safety. Save it as a PDF or an image and add that instead.',
  'files.drop.idle': 'Drag files here',
  'files.empty.title': 'No files on this trip',
  'files.empty.body':
    'Everything you would otherwise dig out of an inbox at a check-in desk belongs here, attached to the trip it is for.',
  'files.empty.hint':
    'Boarding passes, hotel confirmations, tickets, insurance documents and the receipts that back up your expenses.',
  'files.heading': 'Attachments',
  'files.tableCaption': 'Files attached to this trip',
  'files.menu.download': 'Download',
  'files.menu.rename': 'Rename and describe…',
  'files.menu.remove': 'Remove file',
  'files.remove.body':
    'The file is deleted from storage as well as from this trip, and {size} is freed. This cannot be undone.',
  'files.queue.clear': 'Clear finished',
  'files.column.file': 'File',
  'files.column.size': 'Size',
  'files.column.addedBy': 'Added by',
  'files.column.when': 'When',
  'files.status.uploaded': 'Uploaded',
  'files.status.failed': 'Failed',
  'files.status.cancelled': 'Cancelled',
  'files.status.uploading': 'Uploading',
  'files.status.waiting': 'Waiting',
  'files.error.nameEmpty': 'A file needs a name you can find it by.',
  'files.field.kindHint':
    'Decides which filter it sits under and which glyph it gets.',
  'files.field.kindAria': 'Kind of file',
  'files.field.description': 'Description',
  'files.field.descriptionPlaceholder':
    'Insurance policy — covers the whole party, claims line on page 2.',
  'files.dialog.title': 'File details',
  'files.action.saving': 'Saving the file',
  'files.action.save': 'Save details',
  'files.queue.someFailed': {
    one: '{count} file did not upload. The reason is on each row — nothing else in the batch was affected.',
    other:
      '{count} files did not upload. The reason is on each row — nothing else in the batch was affected.',
  },

  'files.action.cancelUploadOf': 'Cancel uploading {name}',
  'files.action.dismissOf': 'Dismiss {name}',
  'files.status.downloadingOf': 'Downloading {name}',
  'files.status.uploadingOf': 'Uploading {name}',
  'files.status.uploadingCount': {
    one: 'Uploading {count} file',
    other: 'Uploading {count} files',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - generated {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Export ready: {title}',
  'files.export.email.body': {
    one: 'Your export of {title} is ready. It is kept for {count} day.',
    other: 'Your export of {title} is ready. It is kept for {count} days.',
  },
  'files.export.email.action': 'Go to the export',
  'files.export.email.text': '{body}\n\n{limit}\n\nGo to the export: {url}',
  'files.export.limit': {
    one: 'A trip keeps its {count} newest export.',
    other: 'A trip keeps its {count} newest exports.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Export the trip',
  'files.export.description':
    'A printable copy of the trip: days, stops, reservations, transport and stays. Hand it to someone who has no account.',
  'files.export.kept': {
    one: 'Each export is kept for {count} day.',
    other: 'Each export is kept for {count} days.',
  },
  'files.export.empty.title': 'No exports yet',
  'files.export.empty.body':
    'Make a printable copy of the trip to send to someone who has no account.',
  'files.export.empty.bodyViewer':
    'An owner or editor of this trip can make one.',
  'files.export.format.pdf': 'PDF file',
  'files.export.format.html': 'Printable page',
  'files.export.artifact': 'Trip export, {date}',
  'files.export.download': 'Download',
  'files.export.downloadLabelPdf': 'Download the PDF made {date}',
  'files.export.downloadLabelHtml': 'Download the printable page made {date}',
  'files.export.error.list': 'The list of exports did not load.',
  'files.export.retry': 'Try again',
  'files.export.error.missing':
    'That export is no longer kept. Export the trip again.',
  'files.export.error.missingViewer': 'That export is no longer kept.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Upload cancelled.',
  'files.error.badAnswer':
    'The server sent an answer this browser could not read.',
  'files.error.connection':
    'The connection dropped while uploading. Check your network and try again.',
  'files.error.timeout': 'The upload timed out. Try again.',
  'files.error.refused': 'The server refused the upload ({status}).',
  'files.error.downloadShape':
    'The download did not come back in a form we could save.',
  'files.error.downloadFailed': 'The download failed ({status}).',
  'files.toast.uploadedOne': 'File uploaded',
  'files.toast.uploadedManyBody': '{size} added to this trip.',
  'files.toast.failedOne': 'That file did not upload',
  'files.toast.failedManyBody': 'The queue below says why for each one.',
  'files.error.tooMany': {
    one: 'Only {count} file can be added at once, so “{name}” was left out. Drop it in again on its own.',
    other:
      'Only {count} files can be added at once, so “{name}” was left out. Drop it in again on its own.',
  },
  'files.toast.uploadedMany': {
    one: '{count} file uploaded',
    other: '{count} files uploaded',
  },
  'files.toast.failedMany': {
    one: '{count} file did not upload',
    other: '{count} files did not upload',
  },

  'files.export.request': 'Export the trip',
  'files.export.includeReferences': 'Include confirmation codes',
  'files.export.includeReferencesHint':
    'Leave this off if you will send the file to someone outside your workspace.',
  'files.export.pending':
    'Preparing your export. You can leave this page; it will be in this list when it is ready.',
  'files.export.slow':
    'This is taking longer than usual. It will appear here when it is ready. If it does not, export again.',
  'files.export.refresh': 'Refresh',
  'files.export.ready': 'Your export is ready',
  'files.export.quota': {
    one: "This workspace's subscription includes {count} export a month, and all of it is used. The count starts again on {date}.",
    other:
      "This workspace's subscription includes {count} exports a month, and all of them are used. The count starts again on {date}.",
  },
  'files.export.error.request': 'The export was not started',
  'files.export.error.requestBody':
    'This attempt was not counted. Try again in a moment.',
  'files.export.doc.overview': 'Overview',
  'files.export.doc.timezone': 'Time zone',
  'files.export.doc.days': 'Days',
  'files.export.doc.day': {
    one: 'Day {count} - {date}',
    other: 'Day {count} - {date}',
  },
  'files.export.doc.dayUndated': { one: 'Day {count}', other: 'Day {count}' },
  'files.export.doc.dayEmpty': 'Nothing planned yet.',
  'files.export.doc.reservations': 'Reservations',
  'files.export.doc.transport': 'Transport',
  'files.export.doc.reference': 'Ref. {code}',
  'files.export.doc.route': '{from} to {to}',
  'files.export.doc.stays': 'Where we are staying',
  'files.export.doc.nights': {
    one: 'Nights: {count}',
    other: 'Nights: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'This plan has more days than fit in one document. The first {count} day is shown.',
    other:
      'This plan has more days than fit in one document. The first {count} days are shown.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Showing the first {count} of {total}.',
    other: 'Showing the first {count} of {total}.',
  },
  'files.export.notify': 'Email me when it is ready',
  'files.export.viewer':
    'Only owners and editors can create an export. You can download the ones that exist.',
  'files.export.jump': 'Go to exports',
  'files.export.fromLink': 'From your link',
  'files.export.linkGone':
    'That export is no longer kept. Make a new one below.',
  'files.export.allowance': {
    one: '{used} of {count} export used this month',
    other: '{used} of {count} exports used this month',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} export this month',
    other: '{count} exports this month',
  },
  'files.export.linkGoneViewer': 'That export is no longer kept.',
  'files.calendar.tab.trip': 'This trip',
  'files.calendar.tab.workspace': 'My trips',
  'files.calendar.workspace.warning':
    'Anyone with this link can read every trip you are on in this workspace that is not archived, with no account: the {count} with the latest start dates, and new trips appear on their own. Treat it like a password.',
  'files.calendar.workspace.nameNote':
    "This link shows up in your calendar app as 'planned.travel'. Rename it if you have more than one.",
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Allowance {year}',
  'vacay.allowance.daysLeft': {
    one: '{value} day left',
    other: '{value} days left',
  },
  'vacay.allowance.daysOver': {
    one: '{value} day over',
    other: '{value} days over',
  },
  'vacay.allowance.progress': 'Days used: {used} of {total}',
  'vacay.allowance.tile.days': 'Days',
  'vacay.allowance.tile.used': 'Used',
  'vacay.allowance.tile.carried': 'Carried',
  'vacay.allowance.tile.edit.days': 'Edit days, currently {value}',
  'vacay.allowance.input.days': 'Your allowance for {year}',
  'vacay.allowance.input.invalid': 'Enter a whole number from 0 to 365.',
  'vacay.allowance.save': 'Save',
  'vacay.allowance.cancel': 'Cancel',
  'vacay.allowance.saving': 'Saving…',
  'vacay.allowance.default.hint': 'Default allowance. Select to set your own.',
  'vacay.allowance.saved': 'Allowance saved.',
  'vacay.allowance.error.days': {
    one: 'Your allowance could not be saved. {year} still shows {value} day.',
    other:
      'Your allowance could not be saved. {year} still shows {value} days.',
  },
  'vacay.allowance.retry': 'Try again',
  'vacay.allowance.tile.edit.carried': 'Edit carried days, currently {value}',
  'vacay.allowance.input.carried': 'Carried days brought into {year}',
  'vacay.allowance.carried.from': 'Carried from {year}',
  'vacay.allowance.carried.opening':
    'Brought in from before {year}. Select to edit.',
  'vacay.allowance.carried.off': 'Carry-over is off',
  'vacay.allowance.carried.wholeDays':
    'Only whole days carry into the next year; the leftover half day does not.',
  'vacay.allowance.error.derived':
    'Carried days for {year} are now calculated from {previousYear}, so they cannot be edited.',
  'vacay.allowance.error.carried': {
    one: 'Your carried days could not be saved. {year} still shows {value} day.',
    other:
      'Your carried days could not be saved. {year} still shows {value} days.',
  },
  'vacay.allowance.superseded': {
    one: 'Carried days for {year} are now calculated from {previousYear}. You had entered {value} day.',
    other:
      'Carried days for {year} are now calculated from {previousYear}. You had entered {value} days.',
  },
  'vacay.pending.loading': 'Loading',
  'vacay.error.title': 'The leave planner did not load',
  'vacay.year.previous': 'Previous year',
  'vacay.year.next': 'Next year',
  'vacay.settings.open': 'Leave plan settings',
  'vacay.settings.title': 'Leave plan settings',
  'vacay.settings.description':
    'How unused days carry over and how many days you get by default.',
  'vacay.settings.carryOver': 'Carry unused days into the next year',
  'vacay.settings.carryOver.hint':
    'Turning this off hides carried days; it does not erase them.',
  'vacay.settings.defaultAllowance': 'Default allowance (days per year)',
  'vacay.settings.defaultAllowance.hint':
    'Applies to years where you have not set your own allowance.',
  'vacay.settings.save': 'Save settings',
  'vacay.settings.cancel': 'Cancel',
  'vacay.settings.saved': 'Leave plan settings saved.',
  'vacay.settings.error':
    'The leave plan settings could not be saved. Nothing was changed.',
  'collections.page.eyebrow': 'Collection',
  'collections.page.all': 'All',
  'collections.page.back': 'All collections',
  'collections.page.savedPlaces': {
    one: '{count} saved place',
    other: '{count} saved places',
  },
  'collections.page.loadErrorTitle': 'This collection did not load',
  'collections.index.eyebrow': 'Saved places',
  'collections.index.title': 'Collections',
  'collections.index.intro':
    'Keep the places you find before you know which trip they belong to',
  'collections.index.collectionCount': {
    one: '{count} collection',
    other: '{count} collections',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} saved place',
    other: '{count} saved places',
  },
  'collections.index.placeCount': {
    one: '{count} place',
    other: '{count} places',
  },
  'collections.index.emptyTitle': 'No collections yet',
  'collections.index.emptyBody':
    'A restaurant a friend recommended, a hotel you saw in a magazine, a hike you will get to eventually. Collections hold all of it until a trip needs it.',
  'collections.index.countriesTitle': 'Where they are',
  'collections.index.noCountriesTitle': 'No countries yet',
  'collections.index.noCountriesBody':
    'Saved places with a country show up here, busiest first.',
  'collections.index.loadErrorTitle': 'Your collections did not load',
  'collections.status.idea': 'Idea',
  'collections.status.shortlisted': 'Shortlisted',
  'collections.status.planned': 'Planned',
  'collections.status.visited': 'Visited',
  'collections.status.rejected': 'Rejected',
  'collections.sharing.everyone': 'Everyone in this workspace',
  'collections.sharing.onlyYou': 'Only you',
  'collections.sharing.button': 'Change who can see this collection',
  'collections.sharing.title': 'Who can see this collection',
  'collections.sharing.everyone.body':
    'Members can view the collection and add, edit and label places. The owner or an admin can remove them.',
  'collections.sharing.onlyYou.body':
    'Nobody else in this workspace can see this collection or its places.',
  'collections.sharing.removers':
    'Only the owner or an admin can remove places or delete the collection.',
  'collections.sharing.warning': {
    one: '{count} place saved by someone else will stop being visible to them. Switching back shows it again.',
    other:
      '{count} places saved by other people will stop being visible to them. Switching back shows them again.',
  },
  'collections.sharing.save': 'Save',
  'collections.sharing.saved': 'Sharing updated.',
  'collections.sharing.failed':
    'We could not change who can see this collection. Nothing was changed.',
  'collections.sharing.unconfirmed':
    'We could not confirm this was saved. Check the collection before trying again.',
  'collections.sharing.loadFailed': 'We could not load the sharing settings.',
  'collections.page.owner': 'Owner: {name}',
  'collections.page.ownerLeft': 'Owner: a former member',
  'collections.empty.title': 'Nothing saved here yet',
  'collections.empty.body':
    'Add a place yourself, or add places from one of your trips.',
  'collections.fromTrip.button': 'Add from a trip',
  'collections.fromTrip.title': 'Add places from a trip',
  'collections.fromTrip.loading': 'Loading',
  'collections.fromTrip.tripsLoadFailed': 'We could not load your trips.',
  'collections.fromTrip.placesLoadFailed':
    'We could not load the places in this trip.',
  'collections.fromTrip.noTrips': 'You have no trips to add places from yet.',
  'collections.fromTrip.tripEmpty': 'This trip has no places to add.',
  'collections.fromTrip.back': 'Back to trips',
  'collections.fromTrip.placesTitle': 'Places in {trip}',
  'collections.fromTrip.alreadyIn': 'Already in this collection',
  'collections.fromTrip.addNone': 'Add places',
  'collections.fromTrip.noneTicked': 'Tick the places to add.',
  'collections.fromTrip.privateNote':
    'This trip is not shared with your workspace, so its notes and descriptions are left out of the copies.',
  'collections.fromTrip.addedNone': 'No places were added.',
  'collections.fromTrip.failed':
    'We could not add those places. Nothing was added.',
  'collections.fromTrip.unconfirmed':
    'We could not confirm the places were added. Check the collection before trying again.',
  'collections.saveTo.button': 'Save to other collections',
  'collections.saveTo.title': 'Save to other collections',
  'collections.saveTo.loadFailed': 'We could not load your collections.',
  'collections.saveTo.empty':
    'You have no other collection to save this place to.',
  'collections.saveTo.alreadySaved': 'Already saved',
  'collections.saveTo.saveNone': 'Save',
  'collections.saveTo.noneChecked': 'Choose the collections to save to.',
  'collections.saveTo.failed':
    'We could not save this place. Nothing was saved.',
  'collections.saveTo.unconfirmed':
    'We could not confirm the place was saved. Check your collections before trying again.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} place',
    other: '{count} places',
  },
  'collections.fromTrip.capped': {
    one: '{count} selected, the most you can add at once',
    other: '{count} selected, the most you can add at once',
  },
  'collections.fromTrip.footer': {
    one: '{count} place will be added',
    other: '{count} places will be added',
  },
  'collections.fromTrip.add': {
    one: 'Add {count} place',
    other: 'Add {count} places',
  },
  'collections.fromTrip.added': {
    one: '{count} place added.',
    other: '{count} places added.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} was already there.',
    other: '{count} were already there.',
  },
  'collections.saveTo.cap': {
    one: 'A place can be saved to at most {count} collection at once.',
    other: 'A place can be saved to at most {count} collections at once.',
  },
  'collections.saveTo.save': {
    one: 'Save to {count} collection',
    other: 'Save to {count} collections',
  },
  'collections.saveTo.saved': {
    one: 'Saved to {count} collection.',
    other: 'Saved to {count} collections.',
  },
  'collections.bulk.region': 'Selected places',
  'collections.bulk.selected': {
    one: '{count} selected',
    other: '{count} selected',
  },
  'collections.bulk.select': 'Select {name}',
  'collections.bulk.cap': {
    one: '{count} selected - the most you can act on at once.',
    other: '{count} selected - the most you can act on at once.',
  },
  'collections.bulk.status': 'Set status',
  'collections.bulk.label': 'Add label',
  'collections.bulk.noLabels': 'No labels yet',
  'collections.bulk.labelFull': {
    one: '{count} place already has the most labels. Nothing was changed.',
    other: '{count} places already have the most labels. Nothing was changed.',
  },
  'collections.bulk.copy': 'Copy to other collections',
  'collections.bulk.remove': 'Remove',
  'collections.bulk.clear': 'Clear selection',
  'collections.bulk.removeConfirm': {
    one: 'Remove {count} place from this collection? This cannot be undone.',
    other: 'Remove {count} places from this collection? This cannot be undone.',
  },
  'collections.bulk.removeConfirmButton': 'Remove',
  'collections.bulk.removed': {
    one: '{count} place removed.',
    other: '{count} places removed.',
  },
  'collections.bulk.statusSet': {
    one: '{count} place set to {status}.',
    other: '{count} places set to {status}.',
  },
  'collections.bulk.labelAdded': {
    one: '{label} added to {count} place.',
    other: '{label} added to {count} places.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} place no longer matches this filter.',
    other: '{count} places no longer match this filter.',
  },
  'collections.bulk.removeFailed':
    'We could not remove these places. Nothing was changed. You can try again.',
  'collections.bulk.statusFailed':
    'We could not change the status. Nothing was changed. You can try again.',
  'collections.bulk.labelFailed':
    'We could not add the label. Nothing was changed. You can try again.',
  'collections.bulk.unconfirmed':
    'We could not confirm the result. Check the collection before trying again.',
  'collections.filtered.title': 'Nothing matches that filter',
  'collections.filtered.body':
    'Try another status, or clear the labels you are filtering by.',
  'collections.filtered.reset': 'Reset filters',
  'collections.filtered.showing': {
    one: 'Showing {count} saved place',
    other: 'Showing {count} saved places',
  },
  'collections.map.label': 'Map of the places in this collection',
  'collections.map.toggle': 'Map',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Add a position to {name}',
  'collections.map.openFailed': 'We could not open that place.',
  'collections.list.showMore': 'Show more',
  'collections.list.loading': 'Loading more places',
  'collections.list.retry': 'Try again',
  'collections.list.loadFailed': 'We could not load more places.',
  'collections.map.empty': {
    one: 'This place has no position yet.',
    other: 'None of these {count} places has a position yet.',
  },
  'collections.map.partial': {
    one: '{count} place is not on the map.',
    other: '{count} places are not on the map.',
  },
  'collections.map.truncated': {
    one: 'Showing the first {count} pin.',
    other: 'Showing the first {count} pins.',
  },
  'collections.list.loaded': {
    one: '{count} more place loaded.',
    other: '{count} more places loaded.',
  },
  'collections.filters.statusGroup': 'Filter by status',
  'collections.labels.filterGroup': 'Filter by label',
  'collections.labels.panel': 'Labels in this collection',
  'collections.filtered.hidden': {
    one: '{count} saved place is hidden by the filter',
    other: '{count} saved places are hidden by the filter',
  },
  'collections.labels.manage': 'Manage labels',
  'collections.labels.count': {
    one: '{count} label',
    other: '{count} labels',
  },
  'collections.manager.title': 'Labels',
  'collections.manager.description': {
    one: 'Group the places in this collection. Each place can carry up to {count} label.',
    other:
      'Group the places in this collection. Each place can carry up to {count} labels.',
  },
  'collections.manager.empty.title': 'No labels yet',
  'collections.manager.empty.body':
    'A label is a word of your own, like "brunch" or "rainy day", that you can put on any place.',
  'collections.manager.name': 'Label name',
  'collections.manager.colour': 'Colour',
  'collections.manager.add': 'Add label',
  'collections.manager.rename': 'Rename {name}',
  'collections.manager.save': 'Save',
  'collections.manager.cancel': 'Cancel',
  'collections.manager.colourOf': 'Colour of {name}',
  'collections.manager.duplicate':
    'A label with that name already exists in this collection.',
  'collections.manager.limit': {
    one: 'This collection already has {count} label, the most it can hold.',
    other: 'This collection already has {count} labels, the most it can hold.',
  },
  'collections.manager.deleteLabel': 'Delete {name}',
  'collections.manager.deleteBody': {
    one: '{name} is on {count} saved place. Deleting it removes it from that place; the place stays.',
    other:
      '{name} is on {count} saved places. Deleting it removes it from them; the places stay.',
  },
  'collections.manager.deleteConfirm': 'Delete label',
  'collections.manager.deleteCancel': 'Keep label',
  'collections.manager.saved': 'Label saved',
  'collections.manager.deleted': 'Label deleted',
  'collections.manager.error':
    'Could not confirm the change to the label. Check the labels before trying again.',
  'collections.manager.retry': 'Try again',
  'collections.manager.nameRequired': 'Give the label a name.',
  'collections.manager.nameTooLong': {
    one: 'A label name can have at most {count} character.',
    other: 'A label name can have at most {count} characters.',
  },
  'collections.placeLabels.button': 'Labels',
  'collections.placeLabels.trigger': 'Labels for {place}',
  'collections.placeLabels.hiddenNow':
    '{place} no longer matches the label filter and is hidden',
  'collections.placeLabels.none': 'No labels yet. Create one in Manage labels.',
  'collections.placeLabels.full': {
    one: 'A place can carry up to {count} label.',
    other: 'A place can carry up to {count} labels.',
  },
  'collections.placeLabels.saved': 'Labels of {place} updated',
  'collections.placeLabels.error':
    'Could not confirm the labels of {place}. Check them before trying again.',
  'collections.placeLabels.retry': 'Try again',
  'collections.card.noLocation': 'Location not recorded',
  'collections.card.noPrice': 'No price noted',
  'collections.card.website': 'Website',
  'collections.actions.trigger': 'Actions for {name}',
  'collections.actions.edit': 'Edit details',
  'collections.actions.delete': 'Delete collection…',
  'collections.edit.title': 'Edit collection',
  'collections.edit.name': 'Name',
  'collections.edit.description': 'Description',
  'collections.edit.colour': 'Colour',
  'collections.edit.submit': 'Save changes',
  'collections.edit.saving': 'Saving',
  'collections.edit.cancel': 'Cancel',
  'collections.edit.saved': 'Collection updated',
  'collections.edit.errorTitle': 'Could not save',
  'collections.edit.error':
    'Could not confirm the save. Check the collection before trying again.',
  'collections.edit.nameRequired': 'Give the collection a name.',
  'collections.edit.nameTooLong': {
    one: 'A collection name can have at most {count} character.',
    other: 'A collection name can have at most {count} characters.',
  },
  'collections.edit.currentColour': 'Current colour',
  'collections.discard.title': 'Discard your changes?',
  'collections.discard.confirm': 'Discard',
  'collections.discard.keep': 'Keep editing',
  'collections.add.button': 'Add a place',
  'collections.add.title': 'Add a place',
  'collections.add.name': 'Name',
  'collections.add.city': 'City',
  'collections.add.country': 'Country',
  'collections.add.address': 'Address',
  'collections.add.website': 'Website',
  'collections.add.phone': 'Phone',
  'collections.add.notes': 'Notes',
  'collections.add.price': 'Price',
  'collections.add.currency': 'Currency',
  'collections.add.position': 'Position (optional)',
  'collections.add.position.hint':
    'Paste a position from a map: both fields fill.',
  'collections.add.latitude': 'Latitude',
  'collections.add.longitude': 'Longitude',
  'collections.add.position.pair':
    'Enter both latitude and longitude, or leave both empty.',
  'collections.add.name.required': 'Enter a name.',
  'collections.add.name.tooLong': {
    one: 'Use {count} characters or fewer.',
    other: 'Use {count} characters or fewer.',
  },
  'collections.add.price.invalid': 'Enter a valid price.',
  'collections.add.currency.required': 'Choose a currency for this price.',
  'collections.add.website.invalid':
    'Enter a web address that starts with https://.',
  'collections.add.latitude.range': 'Latitude must be between -90 and 90.',
  'collections.add.longitude.range': 'Longitude must be between -180 and 180.',
  'collections.add.save': 'Save place',
  'collections.add.saved': '{name} added to this collection.',
  'collections.add.failed':
    'We could not save this place. Your entries are still here.',
  'collections.add.unconfirmed':
    'We could not confirm this place was saved. Check the collection before adding it again.',
  'collections.sheet.close': 'Close',
  'collections.sheet.edit': 'Edit',
  'collections.sheet.cancelEdit': 'Cancel editing',
  'collections.sheet.remove': 'Remove place',
  'collections.sheet.removeHint': 'Only {owner} or an admin can remove places.',
  'collections.sheet.removeHintAdminOnly': 'Only an admin can remove places.',
  'collections.sheet.save': 'Save changes',
  'collections.sheet.notes': 'Notes',
  'collections.sheet.noNotes': 'No notes yet',
  'collections.sheet.phone': 'Phone',
  'collections.sheet.website': 'Website',
  'collections.sheet.savedBy': 'Saved by {name}',
  'collections.sheet.provenance': 'Saved from {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Saved from {trip}',
  'collections.sheet.provenance.unknown': 'Saved from a trip',
  'collections.sheet.saved': 'Changes saved.',
  'collections.sheet.failed':
    'We could not save your changes. Your entries are still here.',
  'collections.sheet.unconfirmed':
    'We could not confirm your changes were saved. Check the place before trying again.',
  'collections.sheet.removeConfirm':
    'Remove {name} from this collection? This cannot be undone.',
  'collections.sheet.removeConfirmButton': 'Remove',
  'collections.sheet.removed': '{name} removed from this collection.',
  'collections.sheet.removeFailed':
    'We could not remove this place. Nothing was changed.',
  'collections.sheet.removeUnconfirmed':
    'We could not confirm this place was removed. Check the collection.',
  'collections.delete.title': 'Delete {name}?',
  'collections.delete.loading': 'Loading what this collection holds',
  'collections.delete.loadErrorTitle': 'Could not check the collection',
  'collections.delete.loadError':
    'Could not read the current collection. Try again.',
  'collections.delete.retry': 'Try again',
  'collections.delete.places': {
    one: '{count} saved place',
    other: '{count} saved places',
  },
  'collections.delete.labels': {
    one: '{count} label',
    other: '{count} labels',
  },
  'collections.delete.irreversible':
    'This cannot be undone. The saved places and labels in this collection are removed with it. Places in your trips are not touched.',
  'collections.delete.typeName': "Type the collection's name to delete it.",
  'collections.delete.nameLabel': 'Collection name',
  'collections.delete.nameNeeded':
    'This collection now holds saved places. Type its name to delete it.',
  'collections.delete.confirm': 'Delete collection',
  'collections.delete.deleting': 'Deleting',
  'collections.delete.cancel': 'Cancel',
  'collections.delete.deleted': 'Collection deleted',
  'collections.delete.error':
    'Could not confirm the deletion. Check the collection and try again.',
  'collections.statusPicker.trigger': '{place}: status {status}. Change status',
  'collections.statusPicker.legend': 'Status of {place}',
  'collections.statusPicker.saved': '{place}: status set to {status}',
  'collections.statusPicker.hiddenNow':
    '{place} is now {status} and hidden by the filter',
  'collections.statusPicker.error':
    'Could not confirm the status of {place}. Check its current status before trying again.',
  'collections.statusPicker.retry': 'Try again',

  'collections.edit.retry': 'Try again',
  'files.readOnly.title': 'Read-only files',
  'files.readOnly.role':
    'Only trip owners and editors can upload, rename or delete files. You can still download them.',
  'files.readOnly.archived':
    'This trip is archived, so its files are read-only. You can still download them. Restore the trip to change them.',
  'lists.readOnly.role':
    'You can read these lists. Only the trip’s owner and editors can change them.',
  'lists.readOnly.archived':
    'This trip is archived, so its lists are read-only. Restore the trip to change them.',
  'vacay.kind.vacation': 'Leave',
  'vacay.kind.half_day': 'Half day of leave',
  'vacay.kind.sick': 'Sick day',
  'vacay.kind.remote': 'Working remotely',
  'vacay.kind.holiday': 'Public holiday',
  'vacay.kind.other': 'Other',
  'vacay.kind.cost.full': 'Uses 1 day of your allowance',
  'vacay.kind.cost.half': 'Uses half a day of your allowance',
  'vacay.kind.cost.none': "Doesn't use your allowance",
  'vacay.day.clear': 'Clear this day',
  'vacay.day.choose': 'Choose a kind of time off',
  'vacay.day.retry': 'Try again',
  'vacay.day.title': 'Mark {date}',
  'vacay.day.cleared': 'Cleared {date}.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'My time off: weekends are blocked in this plan.',
  'vacay.day.blocked.company':
    'My time off: company holidays are blocked in this plan.',
  'vacay.day.failed': 'Could not save {date}. Your last saved entry is shown.',
  'vacay.grid.empty': 'Nothing marked in {year}',
  'vacay.grid.gesture': 'Select any day to mark it as time off.',
  'vacay.grid.today': 'Go to today',
  'vacay.grid.start': 'Go to the start of the year',
  'vacay.grid.help':
    'Use arrows to move by day or week, Page Up and Page Down by month, Home and End within the week. Select a day to mark it.',
  'vacay.grid.others': 'Other travellers away: {value}',
  'vacay.legend.title': 'Legend',
  'vacay.legend.company': 'Company holiday',
  'vacay.legend.other': 'Someone else away',
  'vacay.legend.weekend': 'Weekend',
  'collections.leave.title': 'Leave without saving?',
  'collections.leave.body': 'Your collection changes will be lost.',
  'collections.leave.stay': 'Stay',
  'collections.leave.discard': 'Discard and leave',
  'lists.page.error': 'The lists did not load',
  'lists.page.noItems': 'No items yet',
  'lists.page.packedOf': '{done} of {total} packed',
  'lists.stat.packed': 'Packed',
  'lists.stat.ofTotal': 'of {total}',
  'lists.stat.nothingYet': 'Nothing on the lists yet',
  'lists.stat.percentOfEverything': '{percent} of everything',
  'lists.stat.lists': 'Lists',
  'lists.stat.sharedList': {
    one: '{count} shared list',
    other: '{count} shared lists',
  },
  'lists.stat.packWeight': 'Pack weight',
  'lists.stat.noWeights': 'No weights recorded',
  'lists.stat.heaviest': 'heaviest: {name}',
  'lists.stat.stillOpen': 'Still open',
  'lists.stat.everythingPacked': 'Everything is packed',
  'lists.stat.waitingToBeTicked': 'Items waiting to be ticked',
  'lists.progress.everything': 'Everything, across every list',
} as const satisfies NamespaceMessages

export default messages
