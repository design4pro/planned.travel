/**
 * The travel journal's copy, in el.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Πληθυντικός.** `one` · `other`. Τα ελληνικά εισαγωγικά είναι «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Δεν έχει οριστεί',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Αυτό το ταξίδι δεν φορτώθηκε',
  'story.back': 'Όλα τα ταξίδια',
  'story.loading': 'Φορτώνει',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Καταχωρίσεις',
  'figure.photos': 'Φωτογραφίες',
  'figure.dates': 'Ημερομηνίες',
  'figure.visibility': 'Ορατότητα',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Αυτό το ταξίδι δεν έχει ακόμη καταχωρίσεις',
  'entries.empty.body':
    'Κάθε καταχώριση είναι μια στιγμή: μια ημερομηνία, λίγες γραμμές, ένας τόπος και οι φωτογραφίες που έβγαλες εκεί. Γράψε την πρώτη όσο θυμάσαι ακόμη τη μυρωδιά της.',
  'entry.new': 'Νέα καταχώριση',
  'entry.edit': 'Επεξεργασία: {name}',
  'entry.delete': 'Διαγραφή: {name}',
  'entry.untitled': 'Καταχώριση χωρίς τίτλο',
  'entry.move.up': 'Μετακίνηση προς τα πάνω: {name}',
  'entry.move.down': 'Μετακίνηση προς τα κάτω: {name}',
  'entry.move.done':
    '{name}: τώρα στη θέση {position} από {total} αυτής της ημέρας.',
  'entry.move.failed': '{name}: η μετακίνηση δεν έγινε. Δοκιμάστε ξανά.',
  'entries.empty.readOnly': 'Δεν έχει γραφτεί ακόμη τίποτα εδώ.',
  'composer.createTitle': 'Νέα καταχώριση',
  'composer.editTitle': 'Επεξεργασία καταχώρισης',
  'composer.description': 'Απαιτείται μόνο η ημερομηνία.',
  'composer.write': 'Γράψιμο',
  'composer.preview': 'Προεπισκόπηση',
  'composer.previewEmpty': 'Δεν υπάρχει ακόμη κάτι για προεπισκόπηση.',
  'composer.save': 'Αποθήκευση καταχώρισης',
  'composer.cancel': 'Άκυρο',
  'composer.saveError': 'Η καταχώριση δεν αποθηκεύτηκε',
  'composer.photos': 'Φωτογραφίες',
  'composer.addPhotos': 'Προσθήκη φωτογραφιών',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC ή GIF. Ένα GIF αποθηκεύεται ως ακίνητη εικόνα.',
  'composer.photoUnsupported':
    'Δεν μπορεί να προστεθεί: {names}. Χρησιμοποιήστε JPEG, PNG, WebP, AVIF, HEIC ή GIF.',
  'composer.removePhoto': 'Αφαίρεση: {name}',
  'composer.photoRemoveError': 'Η φωτογραφία δεν αφαιρέθηκε',
  'composer.photosFailedTitle':
    'Η καταχώριση αποθηκεύτηκε, αλλά όχι όλες οι φωτογραφίες',
  'composer.photosFailed':
    'Δεν μεταφορτώθηκαν: {names}. Αποθηκεύστε ξανά για νέα προσπάθεια.',
  'composer.photoCaption': 'Λεζάντα για τη φωτογραφία {position}',
  'composer.captionPlaceholder': 'Λεζάντα (προαιρετική)',
  'composer.photoAt': 'Φωτογραφία {position}',
  'composer.movePhotoEarlier': 'Μετακίνηση «{name}» νωρίτερα',
  'composer.movePhotoLater': 'Μετακίνηση «{name}» αργότερα',
  'composer.photoMoved':
    'Το «{name}» μετακινήθηκε στη θέση {position} από {total}.',
  'composer.photoCover': 'Εξώφυλλο',
  'composer.photosArrangeError':
    'Οι λεζάντες και η σειρά των φωτογραφιών δεν αποθηκεύτηκαν',
  'composer.photoQuota':
    'Δεν υπάρχει άλλος αποθηκευτικός χώρος σε αυτόν τον χώρο εργασίας.',
  'field.date': 'Ημερομηνία',
  'field.time': 'Ώρα',
  'field.title': 'Τίτλος',
  'field.text': 'Κείμενο',
  'field.textHint':
    'Υποστηρίζεται Markdown: **έντονα**, _πλάγια_, λίστες και σύνδεσμοι.',
  'field.mood': 'Διάθεση',
  'mood.none': 'Χωρίς διάθεση',
  'mood.radiant': 'Λαμπερή',
  'mood.calm': 'Ήρεμη',
  'mood.awed': 'Γεμάτη δέος',
  'mood.weary': 'Κουρασμένη',
  'mood.hungry': 'Πεινασμένη',
  'discard.title': 'Απόρριψη των αλλαγών;',
  'discard.body': 'Όσα πληκτρολογήσατε εδώ δεν έχουν αποθηκευτεί.',
  'discard.keep': 'Συνέχεια επεξεργασίας',
  'discard.confirm': 'Απόρριψη αλλαγών',
  'delete.title': 'Διαγραφή αυτής της καταχώρισης;',
  'delete.body':
    'Αφαιρείται για όλους όσοι μπορούν να διαβάσουν το ημερολόγιο. Δεν αναιρείται.',
  'delete.placeBody':
    'Ό,τι γράφτηκε γι’ αυτό το μέρος, μαζί με τις φωτογραφίες, αφαιρείται για όλους. Το μέρος παραμένει στο ημερολόγιο. Δεν αναιρείται.',
  'delete.confirm': 'Διαγραφή καταχώρισης',
  'delete.error': 'Η καταχώριση δεν διαγράφηκε',
  'entry.photos.count': {
    one: '{photos} φωτογραφία',
    other: '{photos} φωτογραφίες',
  },
  'photo.untitled': 'Φωτογραφία χωρίς λεζάντα',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Αυτό το ταξίδι',
  'side.status': 'Κατάσταση',
  'side.started': 'Έναρξη',
  'side.ended': 'Λήξη',
  'moods.label': 'Διαθέσεις',
  'authors.label': 'Γράφτηκε από',
  'authors.count': {
    one: '{authors} συγγραφέας',
    other: '{authors} συγγραφείς',
  },
  'actions.trigger': 'Ενέργειες για {title}',
  'actions.archive': 'Αρχειοθέτηση',
  'actions.archiveHint':
    'Το βάζει στην άκρη. Εξακολουθεί να μετρά στο όριο ταξιδιών του πλάνου σας.',
  'actions.restore': 'Επαναφορά',
  'status.archived': 'Αρχειοθετήθηκε',
  'status.archivedBody':
    'Εξακολουθεί να μετρά στο όριο ταξιδιών του πλάνου σας.',
  'status.restored': 'Επαναφέρθηκε ως πρόχειρο',
  'status.error': 'Η αλλαγή δεν έγινε. Δοκιμάστε ξανά.',
  'index.archived': {
    one: 'Αρχειοθετημένα ({count})',
    other: 'Αρχειοθετημένα ({count})',
  },
  'actions.edit': 'Επεξεργασία στοιχείων',
  'actions.delete': 'Διαγραφή...',
  'edit.title': 'Επεξεργασία ημερολογίου',
  'edit.submit': 'Αποθήκευση αλλαγών',
  'edit.saving': 'Αποθήκευση',
  'edit.saved': 'Το ημερολόγιο ενημερώθηκε',
  'edit.errorTitle': 'Η αποθήκευση απέτυχε',
  'edit.error': 'Δεν αποθηκεύτηκε. Δεν άλλαξε τίποτα.',
  'edit.retry': 'Δοκιμάστε ξανά',
  'edit.cancel': 'Άκυρο',
  'journalDelete.title': 'Διαγραφή του {title};',
  'journalDelete.entries': {
    one: '{count} καταχώριση',
    other: '{count} καταχωρίσεις',
  },
  'journalDelete.places': {
    one: '{count} μέρος',
    other: '{count} μέρη',
  },
  'journalDelete.photos': {
    one: '{count} φωτογραφία',
    other: '{count} φωτογραφίες',
  },
  'journalDelete.irreversible':
    'Δεν αναιρείται. Αν ίσως το θέλετε ξανά, αρχειοθετήστε το.',
  'journalDelete.typeTitle': 'Πληκτρολογήστε {title} για να το διαγράψετε.',
  'journalDelete.confirm': 'Διαγραφή ημερολογίου',
  'journalDelete.deleting': 'Διαγραφή',
  'journalDelete.deleted': 'Το ημερολόγιο διαγράφηκε',
  'journalDelete.error': 'Το ημερολόγιο δεν διαγράφηκε. Δεν αφαιρέθηκε τίποτα.',
  'journalDelete.cancel': 'Άκυρο',
  'journalDelete.loading': 'Φόρτωση περιεχομένων ημερολογίου',
  'journalDelete.loadErrorTitle': 'Δεν ήταν δυνατός ο έλεγχος του ημερολογίου',
  'journalDelete.loadError': 'Δεν διαγράφηκε τίποτα. Δοκιμάστε ξανά.',
  'journalDelete.retry': 'Δοκιμάστε ξανά',
  'journalDelete.titleLabel': 'Τίτλος ημερολογίου',
  'journalDelete.summary':
    'Αυτό το ημερολόγιο περιέχει {entries}, {places} και {photos}.',
  'figure.places': 'Μέρη',
  'card.places': {
    one: '{count} μέρος',
    other: '{count} μέρη',
  },
  'trips.label': 'Ταξίδια',
  'trips.empty.title': 'Αυτό το ημερολόγιο δεν συνδέεται ακόμη με ταξίδι',
  'trips.empty.body':
    'Άγκυρα είναι ένα μέρος από ταξίδι για το οποίο μπορείτε να γράψετε.',
  'trips.import': 'Εισαγωγή μερών από ταξίδι',
  'trips.dialog.title': 'Εισαγωγή μερών από ταξίδι',
  'trips.dialog.description':
    'Κάθε μέρος γίνεται άγκυρα σε αυτό το ημερολόγιο. Όσα υπάρχουν ήδη παραλείπονται.',
  'trips.pick': 'Ταξίδι',
  'trips.pickPlaceholder': 'Επιλέξτε ταξίδι',
  'trips.willAdd': {
    one: 'Προσθέτει {count} μέρος ως άγκυρα· όσα υπάρχουν ήδη παραλείπονται.',
    other: 'Προσθέτει {count} μέρη ως άγκυρες· όσα υπάρχουν ήδη παραλείπονται.',
  },
  'trips.audience.workspace':
    'Όλοι σε αυτόν τον χώρο εργασίας θα βλέπουν αυτά τα μέρη.',
  'trips.audience.trip':
    'Όλοι όσοι μπορούν να ανοίξουν το {trip} θα βλέπουν αυτά τα μέρη.',
  'trips.audience.owner': 'Μόνο εσείς θα βλέπετε αυτά τα μέρη.',
  'trips.audience.stays':
    'Τα αντίγραφα παραμένουν αν το ταξίδι αλλάξει ή διαγραφεί αργότερα.',
  'trips.submit': 'Εισαγωγή μερών',
  'trips.importing': 'Γίνεται εισαγωγή',
  'trips.progress': {
    one: 'Προστέθηκε {count} μέρος μέχρι στιγμής',
    other: 'Προστέθηκαν {count} μέρη μέχρι στιγμής',
  },
  'trips.added': {
    one: 'Προστέθηκε {count} μέρος',
    other: 'Προστέθηκαν {count} μέρη',
  },
  'trips.partial':
    'Προστέθηκαν {added} από {total}. Κάντε ξανά εισαγωγή για τα υπόλοιπα.',
  'trips.none': 'Όλα τα μέρη αυτού του ταξιδιού υπάρχουν ήδη',
  'trips.error': 'Τα μέρη δεν εισήχθησαν. Τίποτα δεν προστέθηκε δύο φορές.',
  'trips.cancel': 'Άκυρο',
  'trips.loading': 'Φόρτωση των ταξιδιών σας',
  'trips.loadErrorTitle': 'Δεν φορτώθηκαν τα ταξίδια σας',
  'trips.loadError': 'Δεν εισήχθη τίποτα. Δοκιμάστε ξανά.',
  'trips.retry': 'Δοκιμάστε ξανά',
  'trips.noneToImport.title': 'Δεν υπάρχουν ταξίδια για εισαγωγή',
  'trips.noneToImport.body':
    'Τα ιδιωτικά ταξίδια δεν μπορούν να προστεθούν σε ημερολόγιο που διαβάζουν άλλοι.',
} satisfies TranslationOf<typeof En>

export default messages
