/**
 * The travel journal's copy, in the source locale.
 *
 * `docs/SPEC.md` §8 reserves this namespace by name. It was one of the five the
 * contract named and nobody wrote, so every word on a journey page reached all
 * twenty-three locales in English.
 *
 * **What belongs here.** What the journal screens say on their own behalf. Not
 * the writer's own words — a journey title, an entry body, a photo caption and a
 * mood label are content, and content is never a message.
 *
 * **Still English on these screens, and why.** `humaniseToken()` turns a stored
 * `status` or `visibility` into a label by title-casing the token, which is
 * English with extra steps. Fixing it needs a key per token value rather than a
 * key per label, so it is its own change; this file does not pretend otherwise.
 */

import type { NamespaceMessages } from '../../types'

const messages = {
  /* ----------------------------------------------------- shared values */
  /**
   * Stands in for a date a journey has not been given. Shared by the cover
   * figure and the side panel, so one absent date reads the same in both.
   */
  'value.notSet': 'Not set',
  /* -------------------------------------------------- the journey page */
  'story.error': 'This journey did not load',
  /**
   * Returns to the journal index. The chevron beside it mirrors in `ar`.
   */
  'story.back': 'All journeys',
  /**
   * Announced while the page is still a set of skeletons. Screen-reader only —
   * a sighted reader has the skeletons themselves.
   */
  'story.loading': 'Loading',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Entries',
  'figure.photos': 'Photos',
  'figure.dates': 'Dates',
  'figure.visibility': 'Visibility',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'This journey has no entries yet',
  /**
   * Written to be read once. It names what an entry actually is, because a
   * journal with nothing in it cannot show you.
   */
  'entries.empty.body':
    'Each entry is one moment: a date, a few lines, a place and the photographs you took there. Write the first one while you still remember the smell of it.',
  'entry.new': 'New entry',
  'entry.edit': 'Edit {name}',
  'entry.delete': 'Delete {name}',
  'entry.untitled': 'Untitled entry',
  'entry.move.up': 'Move {name} up',
  'entry.move.down': 'Move {name} down',
  'entry.move.done': '{name} is now number {position} of {total} on this day.',
  'entry.move.failed': '{name} was not moved. Try again.',
  'entries.empty.readOnly': 'Nothing has been written here yet.',
  'composer.createTitle': 'New entry',
  'composer.editTitle': 'Edit entry',
  'composer.description': 'Only the date is required.',
  'composer.write': 'Write',
  'composer.preview': 'Preview',
  'composer.previewEmpty': 'Nothing to preview yet.',
  'composer.save': 'Save entry',
  'composer.cancel': 'Cancel',
  'composer.saveError': 'The entry was not saved',
  'composer.photos': 'Photos',
  'composer.addPhotos': 'Add photos',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC or GIF. A GIF is stored as a still image.',
  /** `{names}` is the file names picked, already joined. */
  'composer.photoUnsupported':
    '{names} cannot be added. Use JPEG, PNG, WebP, AVIF, HEIC or GIF.',
  /** `{name}` is the caption or the file name. */
  'composer.removePhoto': 'Remove {name}',
  'composer.photoRemoveError': 'The photo was not removed',
  'composer.photosFailedTitle': 'The entry is saved, but not every photo',
  /** `{names}` is the files that failed, already joined. */
  'composer.photosFailed': 'Not uploaded: {names}. Save again to retry.',
  'composer.photoCaption': 'Caption for photo {position}',
  'composer.captionPlaceholder': 'Caption (optional)',
  'composer.photoAt': 'Photo {position}',
  'composer.movePhotoEarlier': 'Move {name} earlier',
  'composer.movePhotoLater': 'Move {name} later',
  'composer.photoMoved': '{name} moved to position {position} of {total}.',
  'composer.photoCover': 'Cover',
  'composer.photosArrangeError': 'The captions and photo order were not saved',
  'composer.photoQuota': 'There is no storage left in this workspace.',
  'field.date': 'Date',
  'field.time': 'Time',
  'field.title': 'Title',
  'field.text': 'Text',
  'field.textHint': 'Markdown works: **bold**, _italic_, lists and links.',
  'field.mood': 'Mood',
  'mood.none': 'No mood',
  'mood.radiant': 'Radiant',
  'mood.calm': 'Calm',
  'mood.awed': 'Awed',
  'mood.weary': 'Weary',
  'mood.hungry': 'Hungry',
  'discard.title': 'Discard your changes?',
  'discard.body': 'What you have typed here has not been saved.',
  'discard.keep': 'Keep editing',
  'discard.confirm': 'Discard changes',
  'delete.title': 'Delete this entry?',
  'delete.body':
    'It is removed for everyone who can read the journal. This cannot be undone.',
  'delete.placeBody':
    'What was written about this place, photographs included, is removed for everyone. The place stays in the journal. This cannot be undone.',
  'delete.confirm': 'Delete entry',
  'delete.error': 'The entry was not deleted',
  /**
   * The photo tally on an entry card. `{photos}` is already grouped for the
   * locale and is all the reader sees; `count` selects the branch.
   */
  'entry.photos.count': {
    one: '{photos} photo',
    other: '{photos} photos',
  },
  /**
   * A photograph the writer gave no caption.
   */
  'photo.untitled': 'Untitled photograph',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'This journey',
  'side.status': 'Status',
  'side.started': 'Started',
  'side.ended': 'Ended',
  'moods.label': 'Moods',
  'authors.label': 'Written by',
  /**
   * How many people wrote in this journey. `{authors}` is already grouped for
   * the locale; `count` selects the branch.
   */
  'authors.count': {
    one: '{authors} author',
    other: '{authors} authors',
  },
  /* ------------------------------------------------- the owner's menu */
  /** The accessible name of the icon button that opens a journal's menu. */
  'actions.trigger': 'Actions for {title}',
  'actions.archive': 'Archive',
  /** Under "Archive" in the menu: archiving frees no room on the plan. */
  'actions.archiveHint':
    "Tucks it away. It still counts toward your plan's journal limit.",
  'actions.restore': 'Restore',
  /** The notice after archiving, and its second line. */
  'status.archived': 'Archived',
  'status.archivedBody': "It still counts toward your plan's journal limit.",
  'status.restored': 'Restored as a draft',
  'status.error': 'That did not change. Try again.',
  /** The collapsed section of the journal index that holds archived journals. */
  'index.archived': {
    one: 'Archived ({count})',
    other: 'Archived ({count})',
  },
  'actions.edit': 'Edit details',
  'actions.delete': 'Delete...',
  'edit.title': 'Edit journal',
  'edit.submit': 'Save changes',
  'edit.saving': 'Saving',
  'edit.saved': 'Journal updated',
  'edit.errorTitle': 'Could not save',
  'edit.error': 'That did not save. Nothing was changed.',
  'edit.retry': 'Try again',
  'edit.cancel': 'Cancel',
  'journalDelete.title': 'Delete {title}?',
  'journalDelete.entries': {
    one: '{count} entry',
    other: '{count} entries',
  },
  'journalDelete.places': {
    one: '{count} place',
    other: '{count} places',
  },
  'journalDelete.photos': {
    one: '{count} photograph',
    other: '{count} photographs',
  },
  'journalDelete.irreversible':
    'This cannot be undone. Archive it instead if you might want it back.',
  'journalDelete.typeTitle': 'Type {title} to delete it.',
  'journalDelete.confirm': 'Delete journal',
  'journalDelete.deleting': 'Deleting',
  'journalDelete.deleted': 'Journal deleted',
  'journalDelete.error': 'The journal was not deleted. Nothing was removed.',
  'journalDelete.cancel': 'Cancel',
  'journalDelete.loading': 'Loading what this journal holds',
  'journalDelete.loadErrorTitle': 'Could not check the journal',
  'journalDelete.loadError': 'Nothing was deleted. Try again.',
  'journalDelete.retry': 'Try again',
  'journalDelete.titleLabel': 'Journal title',
  'journalDelete.summary':
    'This journal holds {entries}, {places} and {photos}.',
  /* ----------------------------------------------- the journal's trips */
  /** The cover figure and card tally of places copied from trips. */
  'figure.places': 'Places',
  'card.places': {
    one: '{count} place',
    other: '{count} places',
  },
  'trips.label': 'Trips',
  'trips.empty.title': 'This journal is not tied to a trip yet',
  /** "Anchor" is the product's word for a place copied into a journal. */
  'trips.empty.body':
    'An anchor is a place from a trip that you can write against.',
  'trips.import': "Import a trip's places",
  'trips.dialog.title': "Import a trip's places",
  'trips.dialog.description':
    'Each place becomes an anchor in this journal. Places already here are skipped.',
  'trips.pick': 'Trip',
  'trips.pickPlaceholder': 'Choose a trip',
  'trips.willAdd': {
    one: 'Adds {count} place as an anchor; ones already here are skipped.',
    other: 'Adds {count} places as anchors; ones already here are skipped.',
  },
  'trips.audience.workspace':
    'Everyone in this workspace will see these places.',
  /** `{trip}` is the title of the journal's own trip. */
  'trips.audience.trip': 'Everyone who can open {trip} will see these places.',
  'trips.audience.owner': 'Only you will see these places.',
  'trips.audience.stays':
    'The copies stay if the trip is later changed or deleted.',
  'trips.submit': 'Import places',
  'trips.importing': 'Importing',
  'trips.progress': {
    one: 'Added {count} place so far',
    other: 'Added {count} places so far',
  },
  'trips.added': {
    one: 'Added {count} place',
    other: 'Added {count} places',
  },
  'trips.partial': 'Added {added} of {total}. Import again for the rest.',
  'trips.none': 'Every place from that trip is already here',
  'trips.error': 'The places were not imported. Nothing was added twice.',
  'trips.cancel': 'Cancel',
  'trips.loading': 'Loading your trips',
  'trips.loadErrorTitle': 'Could not load your trips',
  'trips.loadError': 'Nothing was imported. Try again.',
  'trips.retry': 'Try again',
  'trips.noneToImport.title': 'No trips to import',
  'trips.noneToImport.body':
    "Private trips can't be added to a journal other people can read.",
} as const satisfies NamespaceMessages

export default messages
