/**
 * The trip modules' own copy, in el.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Πληθυντικός.** `one` · `other`. Εισαγωγικά «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} από {total}',
  'files.preview.download': 'Λήψη {name}',
  'files.preview.loading': 'Φόρτωση προεπισκόπησης',
  'files.preview.missing': 'Το αποθηκευμένο αντίγραφο λείπει.',
  'files.preview.failed':
    'Δεν ήταν δυνατή η φόρτωση της προεπισκόπησης. Δοκιμάστε ξανά ή κατεβάστε το αρχείο.',
  'files.preview.previous': 'Προηγούμενη εικόνα',
  'files.preview.next': 'Επόμενη εικόνα',
  'vacay.page.eyebrow': 'Ελεύθερος χρόνος',
  'vacay.page.title': 'Άδειες',
  'vacay.page.description':
    'Προγραμμάτισε τις ημέρες απουσίας σου και σύγκρινέ τες με των άλλων',
  'vacay.people.title': 'Ταξιδιώτες',
  'vacay.people.you': '{name} (εσύ)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Δεν έχει οριστεί',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Σύνδεση',
  'presence.connecting.body':
    'Μπαίνουμε στη ζωντανή αίθουσα αυτού του ταξιδιού.',
  'presence.live.title': 'Ζωντανά',
  'presence.live.body':
    'Μηνύματα, σημειώσεις και ψήφοι φτάνουν εδώ μόλις γίνονται.',
  'presence.reconnecting.title': 'Επανασύνδεση',
  'presence.reconnecting.body':
    'Η σύνδεση κόπηκε. Ξαναπροσπαθούμε — ό,τι στέλνεις αποθηκεύεται και πάλι.',
  'presence.offline.title': 'Χωρίς ζωντανή σύνδεση',
  'presence.offline.body':
    'Οι ζωντανές ενημερώσεις είναι κλειστές. Η αποθήκευση συνεχίζεται· ανανέωσε ή ξαναδοκίμασε για να προλάβεις.',
  'presence.reconnect': 'Επανασύνδεση',
  'presence.workspaceChanged.title': 'Οι ζωντανές ενημερώσεις σταμάτησαν',
  'presence.workspaceChanged.body':
    'Αυτή η καρτέλα ανήκει σε χώρο εργασίας που άλλαξε σε άλλη καρτέλα ή παράθυρο. Οι αλλαγές που κάνετε εδώ δεν θα αποθηκευτούν.',
  'presence.workspaceChanged.discard':
    'Το κείμενο που δεν έχετε στείλει σε αυτή την καρτέλα θα χαθεί.',
  'presence.workspaceChanged.confirm': 'Άνοιγμα παρ’ όλα αυτά',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Όλες οι μετακινήσεις',
  'transports.empty.title': 'Καμία μετακίνηση ακόμη',
  'transports.empty.body':
    'Πτήσεις, τρένα, πλοία και η διαδρομή από το αεροδρόμιο ζουν εδώ, με τους κωδικούς κράτησης και τους αριθμούς θέσεων πρόχειρους την ημέρα — και κάθε μετεπιβίβαση ελεγμένη ως προς την προηγούμενη.',
  'transports.empty.action': 'Πρόσθεσε την πρώτη μετακίνηση',
  'transports.filtered.title': 'Καμία μετακίνηση αυτού του τύπου',
  'transports.filtered.body':
    'Κάθε μετακίνηση αυτού του ταξιδιού γίνεται αλλιώς. Γύρνα στο «{label}» για να τις δεις όλες.',
  'transports.filtered.action': 'Δείξε όλες τις μετακινήσεις',
  'transports.alert.impossible.title': {
    one: 'Μια μετεπιβίβαση δεν γίνεται',
    other: '{value} μετεπιβιβάσεις δεν γίνονται',
  },
  'transports.alert.impossible.body':
    'Μια μετακίνηση αναχωρεί πριν φτάσει η προηγούμενη. Οι κόμβοι παρακάτω λένε ποιες και κατά πόσο.',
  'transports.alert.tight.title': {
    one: 'Μια μετεπιβίβαση είναι στο τσακ',
    other: '{value} μετεπιβιβάσεις είναι στο τσακ',
  },
  'transports.alert.tight.body':
    'Υπάρχει χρόνος, αλλά λίγος για το μέσο που προλαβαίνεις. Οι κόμβοι παρακάτω δείχνουν πόσο αφήνει ο καθένας.',
  'transports.badge.impossible': {
    one: '{value} σπασμένη μετεπιβίβαση',
    other: '{value} σπασμένες μετεπιβιβάσεις',
  },
  'transports.badge.tight': {
    one: '{value} οριακή μετεπιβίβαση',
    other: '{value} οριακές μετεπιβιβάσεις',
  },
  'transports.badge.ok': 'Κάθε μετεπιβίβαση βγαίνει',
  'transports.remove.body':
    'Η μετακίνηση φεύγει από το ταξίδι για πάντα, μαζί με τον κωδικό κράτησης και τη θέση της. Αν είναι μόνο ακυρωμένη, βάλε την κατάστασή της σε «Ακυρώθηκε» αντ’ αυτού.',
  'transports.remove.confirm': 'Αφαίρεση μετακίνησης',
  'transports.menu.edit': 'Επεξεργασία μετακίνησης…',
  'transports.field.service': 'Δρομολόγιο',
  'transports.field.bookingRef': 'Κωδικός κράτησης',
  'transports.field.seat': 'Θέση',
  'transports.field.distance': 'Απόσταση',
  'transports.noTime': 'Χωρίς ώρα ακόμη',
  'transports.toast.statusFailed.title': 'Η κατάσταση δεν άλλαξε',
  'transports.toast.statusFailed.body':
    'Η μετακίνηση έμεινε στην προηγούμενη κατάστασή της.',
  'transports.refusal.gone':
    'Αυτή η μετακίνηση διαγράφηκε όσο το παράθυρο ήταν ανοιχτό. Αποθηκεύστε το πρόχειρο ως νέα μετακίνηση ή κλείστε το παράθυρο για να δείτε την ενημερωμένη λίστα.',
  'transports.action.saveAsNew': 'Αποθήκευση ως νέα μετακίνηση',
  'transports.refusal.goneTitle': 'Αυτή η μετακίνηση δεν υπάρχει πια',
  'transports.error.saveFallback': 'Δοκίμασε ξανά σε λίγο.',
  'transports.toast.removed': 'Η μετακίνηση αφαιρέθηκε',
  'transports.toast.removeFailed': 'Η μετακίνηση δεν αφαιρέθηκε',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Πρόσθεσε μετακίνηση',
  'transports.dialog.editTitle': 'Επεξεργασία αυτής της μετακίνησης',
  'transports.dialog.description':
    'Πτήσεις, τρένα, πλοία και η διαδρομή από το αεροδρόμιο. Οι ώρες είναι οι τοπικές που γράφει το εισιτήριο.',
  'transports.form.modeLegend': 'Με τι ταξιδεύεις',
  'transports.form.timingError': 'Έλεγξε τις ώρες',
  'transports.field.namePlaceholder': 'Aegean από ATH σε HND',
  'transports.field.place': 'Τόπος',
  'transports.field.code': 'Κωδικός',
  'transports.field.date': 'Ημερομηνία',
  'transports.field.time': 'Αναχώρηση μετά τις',
  'transports.field.departurePlaceholder': 'Αθήνα Ελ. Βενιζέλος',
  'transports.field.arrivalPlaceholder': 'Τόκιο Χανέντα',
  'transports.field.carrier': 'Μεταφορέας',
  'transports.field.serviceNumber': 'Αριθμός δρομολογίου',
  'transports.field.bookingRefHint': 'Ο κωδικός που θα πεις στο γκισέ.',
  'transports.field.notesPlaceholder':
    'Ζητήθηκε θέση στο διάδρομο. Οι αποσκευές πάνε μέχρι το Κιότο.',
  'transports.action.add': 'Πρόσθεσε τη μετακίνηση',
  'transports.action.save': 'Αποθήκευση μετακίνησης',
  'transports.action.saving': 'Αποθήκευση μετακίνησης σε εξέλιξη',
  'transports.toast.added': 'Η μετακίνηση προστέθηκε',
  'transports.toast.addedBody': 'Μπήκε στη σειρά του ταξιδιού.',
  'transports.toast.addFailed': 'Η μετακίνηση δεν προστέθηκε',
  'transports.toast.updated': 'Η μετακίνηση ενημερώθηκε',
  'transports.toast.updateFailed': 'Η μετακίνηση δεν ενημερώθηκε',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Όνομα',
  'field.time': 'Ώρα',
  'field.price': 'Τιμή',
  'field.notes': 'Σημειώσεις',
  'field.status': 'Κατάσταση',
  'form.saveError': 'Αυτό δεν αποθηκεύτηκε',
  'action.cancel': 'Άκυρο',
  'action.showCode': 'Εμφάνιση {label}',
  'book.status.none': 'Χωρίς κατάσταση',
  'book.status.pending': 'Σε εκκρεμότητα',
  'book.status.confirmed': 'Επιβεβαιωμένη',
  'book.status.completed': 'Ολοκληρωμένη',
  'book.status.cancelled': 'Ακυρωμένη',
  'book.toast.statusFailed': 'Η κατάσταση δεν άλλαξε',
  'book.toast.statusFailedBody':
    'Η κράτηση έμεινε στην προηγούμενη κατάστασή της.',
  'book.toast.removed': 'Η κράτηση αφαιρέθηκε',
  'book.toast.removeFailed': 'Η κράτηση δεν αφαιρέθηκε',
  'book.empty.title': 'Δεν έχει κλειστεί τίποτα ακόμη',
  'book.empty.body':
    'Καταλύματα, τραπέζια, εκδρομές και εισιτήρια ανήκουν εδώ — με τον κωδικό επιβεβαίωσης εκεί που θα τον βρεις στην πόρτα, και την ημερομηνία που τα βάζει στο χρονολόγιο.',
  'book.empty.action': 'Πρόσθεσε την πρώτη κράτηση',
  'book.filtered.title': 'Τίποτα αυτού του είδους ακόμη',
  'book.filtered.body':
    'Δεν υπάρχει κράτηση από τα είδη που διάλεξες. Καθάρισε το φίλτρο για να δεις τα υπόλοιπα.',
  'book.filtered.action': 'Καθαρισμός φίλτρου',
  'book.panel.outstanding': 'Εκκρεμούν',
  'book.panel.outstandingEmpty':
    'Δεν εκκρεμεί τίποτα — όλα εδώ είναι τακτοποιημένα.',
  'book.panel.settled': 'Τακτοποιημένα',
  'book.panel.settledEmpty':
    'Τίποτα τακτοποιημένο ακόμη — όλα θέλουν ακόμη κυνήγι.',
  'book.import.badge': 'Ανέλεγκτη εισαγωγή',
  'book.import.hint':
    'Εισήχθη από επιβεβαίωση. Άνοιξέ την και αποθήκευσέ την για να σημειωθεί ως ελεγμένη.',
  'book.import.action': 'Εισαγωγή',
  'book.import.title': 'Εισαγωγή κρατήσεων από αρχείο',
  'book.import.description':
    'Άσε εδώ μια επιβεβαίωση και θα τη διαβάσουμε. Τίποτα δεν μπαίνει στο ταξίδι πριν το δεις.',
  'book.import.drop.idle': 'Άσε τα αρχεία εδώ, ή διάλεξέ τα',
  'book.import.drop.active': 'Άσ’ το για να προστεθεί',
  'book.import.drop.formats':
    'PDF, αποθηκευμένο email, ιστοσελίδα, φωτογραφία, Word, Excel, αρχείο ημερολογίου ή εξαγωγή JSON.',
  'book.import.drop.limits':
    'Μέχρι {files} αρχεία τη φορά, καθένα μέχρι {size}.',
  'book.import.drop.browse': 'Διάλεξε αρχεία',
  'book.import.refused.format':
    'Το «{filename}» δεν είναι αρχείο που μπορεί να διαβάσει αυτή η εισαγωγή. Διαβάζει PDF, αποθηκευμένο email, ιστοσελίδα, φωτογραφία, έγγραφο Word ή Excel, αρχείο ημερολογίου ή εξαγωγή JSON.',
  'book.import.refused.tooMany':
    'Μόνο {files} αρχεία τη φορά. Τα υπόλοιπα δεν προστέθηκαν.',
  'book.import.refused.tooLarge':
    'Το «{filename}» είναι {size}. Μια εισαγωγή διαβάζει αρχεία μέχρι {limit}.',
  'book.import.refused.empty':
    'Το «{filename}» είναι άδειο, δεν υπάρχει τίποτα να διαβαστεί.',
  'book.import.ceiling.title':
    'Αυτός ο χώρος διάβασε όλες τις επιβεβαιώσεις του αυτόν τον μήνα',
  'book.import.ceiling.body':
    'Το πλάνο περιλαμβάνει {ceiling} αναγνώσεις αρχείων τον μήνα και το όριο ανανεώνεται την πρώτη. Μπορείς πάντα να προσθέσεις κράτηση με το χέρι.',
  'book.import.ceiling.none':
    'Η ανάγνωση αρχείου επιβεβαίωσης δεν είναι μέρος του πλάνου αυτού του χώρου',
  'book.import.ceiling.noneBody':
    'Αναβάθμισε για να σου διαβάζεται μια επιβεβαίωση. Η κράτηση με το χέρι υπάρχει πάντα.',
  'book.import.widget.title': 'Διαβάζουμε επιβεβαιώσεις',
  'book.import.widget.working': 'Διαβάστηκαν {done} από {total}',
  'book.import.widget.file': 'Διαβάζουμε το «{filename}»',
  'book.import.widget.done': {
    one: 'Μία κράτηση έτοιμη για έλεγχο',
    other: '{count} κρατήσεις έτοιμες για έλεγχο',
  },
  'book.import.widget.review': 'Δες τις',
  'book.import.widget.failed': 'Το «{filename}» δεν διαβάστηκε',
  'book.import.widget.stalled': 'Αυτό αργεί πιο πολύ απ’ όσο περιμέναμε',
  'book.import.widget.check': 'Δες πάλι',
  'book.import.widget.dismiss': 'Κλείσ’ το',
  'book.import.review.dismissWarning':
    'Απόρριψη του «{filename}»; Οι μη επιβεβαιωμένες γραμμές δεν θα είναι πλέον προσβάσιμες από αυτό το μητρώο. Το κλείσιμο του ελέγχου διατηρεί την εργασία. Αν οι γραμμές δεν εμφανίζονται πια, τα προσωρινά δεδομένα μπορεί να έχουν λήξει· μπορείς να απορρίψεις την εργασία ή να ελέγξεις ξανά.',
  'book.import.review.title': 'Τι διαβάσαμε',
  'book.import.review.from': 'Από το «{filename}»',
  'book.import.review.selectAll': 'Διάλεξε όλα',
  'book.import.review.selectNone': 'Διάλεξε κανένα',
  'book.import.review.confirm': {
    one: 'Πρόσθεσε {count} κράτηση',
    other: 'Πρόσθεσε {count} κρατήσεις',
  },
  'book.import.review.confirmNone': 'Διάλεξε μια κράτηση για να προστεθεί',
  'book.import.review.cancel': 'Ακύρωση',
  'book.import.review.needsReview': 'Θέλει μια ματιά',
  'book.import.review.needsReviewHint':
    'Κάποια πεδία δεν ήταν στο έγγραφο. Άνοιξε την κράτηση αφού την προσθέσεις.',
  'book.import.review.noPrice': 'Δεν διαβάστηκε τιμή',
  'book.import.review.noPriceHint':
    'Το έγγραφο δεν έλεγε καθαρά καμία, γι’ αυτό έμεινε άδεια αντί να μαντευτεί.',
  'book.import.review.untitled': 'Κράτηση χωρίς τίτλο',
  'book.import.empty.title': 'Δεν βρήκαμε κράτηση σ’ αυτό το αρχείο',
  'book.import.empty.body':
    'Το «{filename}» δεν είχε τίποτα που να μοιάζει με επιβεβαίωση. Δοκίμασε άλλο αρχείο, ή πρόσθεσε την κράτηση με το χέρι.',
  'book.import.failed.title': 'Το «{filename}» δεν διαβάστηκε',
  'book.import.failed.body':
    'Το αρχείο άνοιξε αλλά δεν βγήκε τίποτα από αυτό. Δοκίμασε άλλο αρχείο, ή πρόσθεσε την κράτηση με το χέρι.',
  'book.import.failed.retry': 'Δοκίμασε άλλο αρχείο',
  'book.import.uploadFailed': 'Το «{filename}» δεν ανέβηκε',
  'book.import.uploadRetry': 'Δοκίμασε πάλι',
  'book.import.actionFailed': 'Δοκίμασε ξανά σε λίγο.',
  'book.import.toast.added': {
    one: 'Μία κράτηση προστέθηκε',
    other: '{count} κρατήσεις προστέθηκαν',
  },
  'book.import.partial.title': 'Προστέθηκαν {written} από {total} κρατήσεις',
  'book.import.partial.body':
    'Οι υπόλοιπες μένουν διαλεγμένες. Η επόμενη προσπάθεια γράφει μόνο αυτές.',
  'book.import.partial.retry': 'Πρόσθεσε τις υπόλοιπες',
  'book.journeyLink': 'Στην καρτέλα μεταφορών',
  'filter.all': 'Όλα',
  'book.remove.body':
    'Φεύγει από το χρονολόγιο για πάντα. Αν είναι μόνο ακυρωμένη, βάλε την κατάστασή της σε «Ακυρωμένη» για να κρατήσεις το αρχείο.',
  'book.remove.confirm': 'Αφαίρεση κράτησης',
  'book.menu.edit': 'Επεξεργασία κράτησης…',
  'book.menu.open': 'Άνοιγμα κράτησης',
  'book.noDate': 'Χωρίς ημερομηνία ακόμη',
  'book.until': 'Έως',
  'book.provider': 'Πάροχος',
  'book.where': 'Πού',
  'book.guests': 'Άτομα',
  'book.confirmation': 'Επιβεβαίωση',
  'book.undated': 'Δώσε τους ημερομηνία και μπαίνουν στο χρονολόγιο',
  statusOf: 'Κατάσταση του {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Χωρίς κατάσταση ακόμη',
  'book.statusChoice.pending': 'Σε εκκρεμότητα — περιμένουμε αυτούς',
  'book.dialog.addTitle': 'Πρόσθεσε κράτηση',
  'book.dialog.editTitle': 'Επεξεργασία αυτής της κράτησης',
  'book.dialog.typeLegend': 'Τι είδους κράτηση',
  'book.field.namePlaceholder': 'Ερμού 15',
  'book.field.priceHint': 'Άφησέ το κενό αν δεν έχει πληρωθεί ακόμη.',
  'book.field.confirmation': 'Κωδικός επιβεβαίωσης',
  'book.field.confirmationHint': 'Ο κωδικός που θα σου ζητήσουν στο γκισέ.',
  'book.field.day': 'Σύνδεση με μια μέρα',
  'book.field.dayHint':
    'Την καρφιτσώνει στο πρόγραμμα, ώστε να φαίνεται στο πλάνο.',
  'book.field.noDay': 'Εκτός προγράμματος',
  'book.field.link': 'Σύνδεσμος',
  'book.field.notesPlaceholder':
    'Κανονίστηκε αργή άφιξη. Ζήτα δωμάτιο μακριά από το ασανσέρ.',
  'book.action.add': 'Πρόσθεσε την κράτηση',
  'book.action.save': 'Αποθήκευση κράτησης',
  'book.action.saving': 'Αποθήκευση κράτησης σε εξέλιξη',
  'book.toast.added': 'Η κράτηση προστέθηκε',
  'book.toast.addedBody': 'Μπήκε στο χρονολόγιο.',
  'book.toast.addFailed': 'Η κράτηση δεν προστέθηκε',
  'book.toast.updated': 'Η κράτηση ενημερώθηκε',
  'book.toast.updateFailed': 'Η κράτηση δεν ενημερώθηκε',
  'book.toast.ledgerRefused': 'Αποθηκεύτηκε, αλλά δεν μπήκε στα έξοδα',
  'book.toast.ledgerRefusedBody':
    'Άνοιξε την κράτηση και αποθήκευσέ την ξανά για να προστεθεί η γραμμή κόστους της.',

  'book.emptyFacts':
    'Πέρα από το όνομα δεν υπάρχει ακόμη τίποτα. Άνοιξέ το για να προσθέσεις ώρα, τιμή και κωδικό επιβεβαίωσης.',
  'book.onItinerary': 'Στο πρόγραμμα: {day}',
  'book.dayNumber': 'Ημέρα {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Άλλο',
  'book.field.host': 'Ξενοδοχείο ή οικοδεσπότης',
  'book.field.restaurant': 'Όνομα εστιατορίου',
  'book.field.operator': 'Διοργανωτής',
  'book.field.issuer': 'Εκδόθηκε από',
  'book.field.carrier': 'Μεταφορέας',
  'book.field.address': 'Διεύθυνση',
  'book.field.meetingPoint': 'Σημείο συνάντησης',
  'book.field.venue': 'Χώρος',
  'book.field.fromTo': 'Από και προς',
  'book.field.checkIn': 'Άφιξη',
  'book.field.date': 'Ημερομηνία',
  'book.field.validOn': 'Ισχύει',
  'book.field.departs': 'Αναχώρηση',
  'book.field.checkOut': 'Αποχώρηση',
  'book.field.ends': 'Λήγει',
  'book.field.arrives': 'Άφιξη',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Μουσείο Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Ποιος το κρατά για σένα',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 δίκλινα',
  'book.example.restaurantTitle': 'Δείπνο στο Den',
  'book.example.activityTitle': 'teamLab Planets, 4 εισιτήρια',
  'book.example.tourTitle': 'Περίπατος στο δάσος μπαμπού του Arashiyama',
  'book.example.ticketTitle': 'Μουσείο Ghibli, είσοδος 10:00',
  'book.example.transportTitle': 'Nozomi 21 για Κιότο',
  'book.example.otherTitle': 'Τι έχεις κλείσει',
  'book.hint.accommodation':
    'Ένα ξενοδοχείο, ένα ryokan, ένα διαμέρισμα — όπου κι αν κοιμάσαι.',
  'book.hint.restaurant':
    'Ένα κλεισμένο τραπέζι. Η ώρα είναι αυτό που θα σου κρατήσουν.',
  'book.hint.activity': 'Ένα μάθημα, ένα λουτρό, μια κλεισμένη εμπειρία.',
  'book.hint.tour': 'Ένα μέρος, μια ώρα, κι ένας ξεναγός που περιμένει.',
  'book.hint.ticket':
    'Είσοδος με ώρα, πάσο μουσείου, ένας αγώνας. Κράτα τον κωδικό κοντά.',
  'book.hint.transport':
    'Μια κλεισμένη θέση. Ολόκληρες μετακινήσεις με κωδικούς πάνε στο {module}.',
  'book.hint.other': 'Ό,τι κρατείται στο όνομά σου και δεν ταιριάζει στα άλλα.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Βαλίτσα',
  'lists.kind.todo': 'Εκκρεμότητες',
  'lists.kind.shopping': 'Ψώνια',
  'lists.kind.documents': 'Έγγραφα',
  'lists.kind.fallback': 'Λίστα',
  'colour.none': 'Χωρίς χρώμα',
  'colour.pine': 'Πεύκο',
  'colour.inkBlue': 'Μπλε μελάνι',
  'colour.amber': 'Κεχριμπάρι',
  'colour.green': 'Πράσινο',
  'colour.red': 'Κόκκινο',
  'colour.slate': 'Σχιστόλιθος',
  'lists.toast.created': 'Η λίστα δημιουργήθηκε',
  'lists.toast.createdBody': 'Βάλε πρώτο αυτό που δεν πρέπει να ξεχάσεις.',
  'lists.toast.createFailed': 'Η λίστα δεν δημιουργήθηκε',
  'lists.toast.updated': 'Η λίστα ενημερώθηκε',
  'lists.toast.updateFailed': 'Η λίστα δεν ενημερώθηκε',
  'lists.error.weightLimit':
    'Το όριο βάρους είναι ακέραιος αριθμός γραμμαρίων.',
  'lists.dialog.editTitle': 'Επεξεργασία αυτής της λίστας',
  'lists.dialog.editBody':
    'Μετονόμασέ την, άλλαξε το είδος, ή δώσ’ την σε έναν ταξιδιώτη.',
  'lists.dialog.addBody':
    'Βαλίτσα, εκκρεμότητες, ψώνια και τα έγγραφα που δεν πρέπει να ξεχάσεις — καθένα με τη δική του λίστα.',
  'lists.action.new': 'Νέα λίστα',
  'lists.field.namePlaceholder': 'Χειραποσκευή',
  'lists.field.kind': 'Είδος',
  'lists.field.kindAria': 'Είδος λίστας',
  'lists.field.owner': 'Ανήκει σε',
  'lists.field.ownerHint': 'Τις κοινές λίστες τις τσεκάρει ο καθένας.',
  'lists.field.everyone': 'Όλοι στο ταξίδι',
  'lists.field.weightLimit': 'Όριο βάρους',
  'lists.field.weightLimitHint':
    'Γραμμάρια. Άφησέ το κενό αν δεν υπάρχει όριο να κρατήσεις.',
  'colour.legend': 'Χρώμα',
  'lists.action.saving': 'Αποθήκευση λίστας',
  'lists.action.save': 'Αποθήκευση της λίστας',
  'lists.action.create': 'Δημιουργία λίστας',
  'lists.item.toast.added': 'Το στοιχείο προστέθηκε',
  'lists.item.toast.addFailed': 'Το στοιχείο δεν προστέθηκε',
  'lists.item.toast.updated': 'Το στοιχείο ενημερώθηκε',
  'lists.item.toast.updateFailed': 'Το στοιχείο δεν ενημερώθηκε',
  'lists.item.error.quantity': 'Η ποσότητα είναι ακέραιος από 1 έως 999.',
  'lists.item.error.weight': 'Το βάρος είναι ακέραιος αριθμός γραμμαρίων.',
  'lists.item.dialog.editTitle': 'Επεξεργασία αυτού του στοιχείου',
  'lists.item.dialog.addTitle': 'Πρόσθεσε ένα στοιχείο',
  'lists.item.field.label': 'Στοιχείο',
  'lists.item.field.placeholder': 'Διαβατήριο',
  'field.category': 'Κατηγορία',
  'lists.item.field.priority': 'Προτεραιότητα',
  'lists.priorityChoice.high': 'Υψηλή — μην το ξεχάσεις',
  'lists.priorityChoice.low': 'Χαμηλή — αν υπάρχει χώρος',
  'lists.priorityChoice.normal': 'Κανονική',
  'lists.item.field.quantity': 'Ποσότητα',
  'lists.item.field.weight': 'Βάρος',
  'lists.item.field.weightHint': 'Γραμμάρια, ανά τεμάχιο.',
  'lists.item.field.owner': 'Ποιανού δουλειά είναι',
  'lists.item.owner.nobody': 'Κανένας συγκεκριμένα',
  'lists.item.action.saving': 'Αποθήκευση στοιχείου',
  'lists.item.action.save': 'Αποθήκευση του στοιχείου',
  'lists.item.action.add': 'Πρόσθεσε στη λίστα',
  'lists.template.loadError': 'Τα πρότυπα δεν φορτώθηκαν αυτή τη στιγμή.',
  'lists.template.toast.added': 'Προστέθηκε λίστα από πρότυπο',
  'lists.template.toast.addFailed': 'Το πρότυπο δεν εφαρμόστηκε',
  'lists.template.error.apply': 'Αυτό δεν εφαρμόστηκε',
  'lists.template.error.load': 'Τα πρότυπα δεν φόρτωσαν',
  'lists.template.empty.title': 'Κανένα πρότυπο ακόμη',
  'lists.template.empty.body':
    'Επιλέξτε «{menu}» σε μια λίστα και θα βρίσκεται εδώ για κάθε μελλοντικό ταξίδι.',
  'lists.template.applying': 'Εφαρμογή προτύπου',
  'lists.template.dialogTitle': 'Ξεκίνα από πρότυπο',
  'lists.template.loading': 'Φόρτωση προτύπων',
  'lists.template.apply': 'Εφαρμογή του προτύπου',
  'lists.template.from': 'Από πρότυπο',
  'lists.template.save.menu': 'Αποθήκευση ως πρότυπο',
  'lists.template.save.title': 'Αποθήκευση ως πρότυπο',
  'lists.template.save.disclosure':
    'Όλοι στον χώρο εργασίας σας θα μπορούν να δουν αυτό το πρότυπο, μαζί με το περιεχόμενό του, και να ξεκινήσουν μια λίστα από αυτό.',
  'lists.template.save.nameLabel': 'Όνομα προτύπου',
  'lists.template.save.submit': 'Αποθήκευση προτύπου',
  'lists.template.save.saving': 'Γίνεται αποθήκευση του προτύπου',
  'lists.template.save.toast': 'Το πρότυπο αποθηκεύτηκε',
  'lists.template.save.toastBody':
    'Αποθηκεύτηκε ως «{name}». Ξεκινήστε λίστα από αυτό με το «{from}» σε οποιοδήποτε ταξίδι.',
  'lists.template.save.toastFailed': 'Το πρότυπο δεν αποθηκεύτηκε',
  'lists.template.save.failed':
    'Το πρότυπο δεν αποθηκεύτηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'lists.template.save.forbidden':
    'Μόνο ο κάτοχος και οι συντάκτες του ταξιδιού μπορούν να αποθηκεύουν τις λίστες του ως πρότυπα.',
  'lists.template.save.conflict.title':
    'Ο χώρος εργασίας σας έχει ήδη πρότυπο με όνομα «{name}»',
  'lists.template.save.conflict.body':
    'Επιλέξτε άλλο όνομα ή κρατήστε και τα δύο αποθηκεύοντας αυτό ως «{suggested}».',
  'lists.template.save.conflict.copy': 'Αποθήκευση ως «{suggested}»',
  'lists.template.save.replace.action': 'Αντικατάσταση',
  'lists.template.save.replace.title': 'Αντικατάσταση της «{name}»;',
  'lists.template.save.replace.body':
    'Το πρότυπο αντικαθίσταται από αυτή τη λίστα για όλους στον χώρο εργασίας σας. Οι λίστες που έχουν ήδη δημιουργηθεί από αυτό δεν αλλάζουν. Αυτή η ενέργεια δεν αναιρείται.',
  'lists.template.save.replace.confirm': 'Αντικατάσταση προτύπου',
  'lists.template.save.replace.busy': 'Γίνεται αντικατάσταση του προτύπου',
  'lists.template.save.limit.templates':
    'Ο χώρος εργασίας σας κρατά το πολύ {max} πρότυπα. Διαγράψτε ένα που δεν χρησιμοποιείτε πια και μετά αποθηκεύστε αυτό.',
  'lists.template.save.limit.items':
    'Ένα πρότυπο περιέχει το πολύ {max} στοιχεία και αυτή η λίστα έχει περισσότερα.',
  'lists.template.delete.label': 'Διαγραφή του «{name}»',
  'lists.template.delete.title': 'Διαγραφή του «{name}»;',
  'lists.template.delete.body': {
    one: 'Το πρότυπο και το {value} στοιχείο του αφαιρούνται για όλους στον χώρο εργασίας σας. Οι λίστες που έχουν ήδη δημιουργηθεί από αυτό δεν αλλάζουν. Αυτή η ενέργεια δεν αναιρείται.',
    other:
      'Το πρότυπο και τα {value} στοιχεία του αφαιρούνται για όλους στον χώρο εργασίας σας. Οι λίστες που έχουν ήδη δημιουργηθεί από αυτό δεν αλλάζουν. Αυτή η ενέργεια δεν αναιρείται.',
  },
  'lists.template.delete.confirm': 'Διαγραφή προτύπου',
  'lists.template.delete.done': 'Το «{name}» διαγράφηκε.',
  'lists.template.delete.toastFailed': 'Το πρότυπο δεν διαγράφηκε',
  'lists.template.delete.failed':
    'Αυτό το πρότυπο δεν διαγράφηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'lists.template.delete.forbidden':
    'Μόνο το άτομο που το αποθήκευσε ή ένας διαχειριστής του χώρου εργασίας μπορεί να διαγράψει αυτό το πρότυπο.',
  'lists.template.rename.label': 'Μετονομασία του «{name}»',
  'lists.template.rename.title': 'Μετονομασία προτύπου',
  'lists.template.rename.body':
    'Όλοι στον χώρο εργασίας σας θα βλέπουν το νέο όνομα. Το περιεχόμενο του προτύπου μένει ως έχει.',
  'lists.template.rename.submit': 'Μετονομασία προτύπου',
  'lists.template.rename.saving': 'Μετονομασία του προτύπου',
  'lists.template.rename.done': 'Μετονομάστηκε σε «{name}».',
  'lists.template.rename.conflict':
    'Ο χώρος εργασίας σας έχει ήδη πρότυπο με όνομα «{name}». Επιλέξτε άλλο όνομα.',
  'lists.template.rename.toastFailed': 'Το πρότυπο δεν μετονομάστηκε',
  'lists.template.rename.failed':
    'Το πρότυπο δεν μετονομάστηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'lists.template.rename.forbidden':
    'Μόνο το άτομο που το αποθήκευσε ή ένας διαχειριστής του χώρου εργασίας μπορεί να μετονομάσει αυτό το πρότυπο.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Χωρίς ανάθεση',
  'lists.toast.listRemoved': 'Η λίστα αφαιρέθηκε',
  'lists.toast.listRemoveFailed': 'Η λίστα δεν αφαιρέθηκε',
  'lists.toast.itemRemoved': 'Το στοιχείο αφαιρέθηκε',
  'lists.toast.itemRemoveFailed': 'Το στοιχείο δεν αφαιρέθηκε',
  'lists.toast.reset': 'Η λίστα μηδενίστηκε',
  'lists.toast.resetBody':
    'Όλα ξετσεκαρίστηκαν και είναι έτοιμα για το επόμενο ταξίδι.',
  'lists.toast.resetFailed': 'Η λίστα δεν μηδενίστηκε',
  'lists.toast.tickFailed': 'Το τσεκ δεν αποθηκεύτηκε',
  'lists.toast.tickFailedBody': 'Το στοιχείο επέστρεψε όπως ήταν.',
  'lists.toast.tickPartlyFailedBody':
    'Αποθηκεύτηκαν μόνο μερικά στοιχεία. Τα υπόλοιπα είναι όπως ήταν.',
  'lists.toast.assignFailed': 'Η ανάθεση δεν αποθηκεύτηκε',
  'lists.toast.orderFailed': 'Η νέα σειρά δεν αποθηκεύτηκε',
  'lists.toast.orderFailedBody': 'Η λίστα επέστρεψε όπως ήταν.',
  'lists.filter.todo': 'Μένουν ακόμη',
  'lists.filter.done': 'Έτοιμο',
  'lists.scope.all': 'Όλες οι λίστες',
  'lists.scope.shared': 'Κοινές',
  'lists.scope.mine': 'Δικές μου',
  'lists.empty.mine.title': 'Καμία δική σου λίστα ακόμη',
  'lists.empty.shared.title': 'Καμία κοινή λίστα ακόμη',
  'lists.empty.mine.body':
    'Τη δική σου λίστα την τσεκάρεις μόνο εσύ — βολικό για όσα δεν χρειάζεται να δει κανείς άλλος.',
  'lists.empty.shared.body':
    'Την κοινή λίστα την τσεκάρει ο καθένας, ώστε δύο άτομα να μην πάρουν τον ίδιο αντάπτορα.',
  'lists.remove.list': 'Αφαίρεση λίστας',
  'lists.remove.item': 'Αφαίρεση στοιχείου',
  'lists.remove.itemBody': 'Φεύγει από αυτή τη λίστα. Τίποτα άλλο δεν αλλάζει.',
  'lists.menu.editList': 'Επεξεργασία λίστας…',
  'lists.menu.tickAll': 'Τσέκαρε όλα',
  'lists.menu.untickAll': 'Ξετσέκαρε όλα',
  'lists.menu.reset': 'Μηδενισμός για το επόμενο ταξίδι',
  'lists.menu.dragOrderLong': 'Αλλαγή σε σειρά που μπορείς να σύρεις',
  'lists.menu.groupAgain': 'Εμφάνιση ξανά σε ομάδες',
  'lists.menu.dragOrder': 'Αλλαγή σε συρόμενη σειρά',
  'lists.menu.groupByCategory': 'Εμφάνιση σε ομάδες',
  'lists.weight.packed': 'Πακεταρίστηκαν {weight}',
  'lists.weight.packedOver': 'Πακεταρίστηκαν {weight} — πάνω από το όριο',
  'lists.weight.packedOf': 'Πακεταρίστηκαν {weight} από {limit} επιτρεπόμενα',
  'lists.weight.packedOfOver':
    'Πακεταρίστηκαν {weight} από {limit} επιτρεπόμενα — πάνω από το όριο',
  'lists.progress.ticked': 'Τσεκαρίστηκαν {done} από {total}',
  'lists.items.empty.title': 'Αυτή η λίστα είναι κενή',
  'lists.items.empty.body':
    'Βάλε πρώτο αυτό που δεν πρέπει να ξεχάσεις — το πεδίο πιο κάτω είναι ο γρηγορότερος δρόμος.',
  'lists.items.doneEmpty.title': 'Τίποτα τσεκαρισμένο ακόμη',
  'lists.items.doneEmpty.body': 'Τσέκαρε κάτι και θα εμφανιστεί εδώ.',
  'lists.items.todoEmpty.title': 'Εδώ όλα είναι έτοιμα',
  'lists.items.todoEmpty.body':
    'Κάθε στοιχείο σε αυτή τη λίστα είναι τσεκαρισμένο. Άλλαξε σε «{label}» για να τα δεις.',
  'lists.category.other': 'Όλα τα υπόλοιπα',
  'lists.group.add': 'Προσθήκη ομάδας',
  'lists.group.addAria': 'Προσθήκη ομάδας στη λίστα {list}',
  'lists.group.dialog.addTitle': 'Προσθήκη ομάδας',
  'lists.group.field.name': 'Όνομα ομάδας',
  'lists.group.field.namePlaceholder': 'Ρούχα',
  'lists.group.error.name':
    'Το όνομα μιας ομάδας έχει από 1 έως 60 χαρακτήρες.',
  'lists.group.error.duplicate': 'Η λίστα έχει ήδη ομάδα με αυτό το όνομα.',
  'lists.group.error.ceiling': 'Μια λίστα χωράει έως {max} ομάδες.',
  'lists.item.error.ceiling': 'Μια λίστα χωράει έως {max} είδη.',
  'lists.group.toast.added': 'Η ομάδα προστέθηκε',
  'lists.group.toast.addFailed': 'Η ομάδα δεν προστέθηκε.',
  'lists.group.toast.addFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.dialog.renameTitle': 'Μετονομασία αυτής της ομάδας',
  'lists.group.dialog.save': 'Αποθήκευση ονόματος',
  'lists.group.menu.rename': 'Μετονομασία ομάδας…',
  'lists.group.menu.delete': 'Διαγραφή ομάδας',
  'lists.group.menu.up': 'Μετακίνηση πάνω',
  'lists.group.menu.down': 'Μετακίνηση κάτω',
  'lists.group.menu.tickAll': 'Τσέκαρε όλα σε αυτή την ομάδα',
  'lists.group.menu.untickAll': 'Ξετσέκαρε όλα σε αυτή την ομάδα',
  'lists.group.toast.moved':
    'Η ομάδα {name} είναι τώρα στη θέση {position} από {total}',
  'lists.group.toast.reorderFailed':
    'Η σειρά δεν αποθηκεύτηκε. Οι ομάδες είναι όπως πριν.',
  'lists.group.toast.reorderFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.toggle': 'Είδη στην ομάδα {name}',
  'lists.starter.action': 'Προσθήκη του βασικού συνόλου',
  'lists.starter.preview': {
    one: 'Έγγραφα, ρούχα, είδη υγιεινής, τεχνολογία και υγεία. Στοιχεία για αρχή: {count}.',
    other:
      'Έγγραφα, ρούχα, είδη υγιεινής, τεχνολογία και υγεία. Στοιχεία για αρχή: {count}.',
  },
  'lists.starter.toast': 'Το βασικό σύνολο προστέθηκε',
  'lists.starter.failed': 'Το βασικό σύνολο δεν προστέθηκε. Δεν άλλαξε τίποτα.',
  'lists.starter.group.documents': 'Έγγραφα',
  'lists.starter.group.clothing': 'Ρούχα',
  'lists.starter.group.toiletries': 'Είδη υγιεινής',
  'lists.starter.group.tech': 'Τεχνολογία',
  'lists.starter.group.health': 'Υγεία',
  'lists.starter.item.passport': 'Διαβατήριο ή ταυτότητα',
  'lists.starter.item.insurance': 'Ταξιδιωτική ασφάλιση',
  'lists.starter.item.tickets': 'Εισιτήρια και κρατήσεις',
  'lists.starter.item.cards': 'Κάρτες και μετρητά',
  'lists.starter.item.tshirts': 'Μπλουζάκια',
  'lists.starter.item.underwear': 'Εσώρουχα και κάλτσες',
  'lists.starter.item.jacket': 'Μπουφάν',
  'lists.starter.item.shoes': 'Άνετα παπούτσια',
  'lists.starter.item.toothbrush': 'Οδοντόβουρτσα και οδοντόκρεμα',
  'lists.starter.item.shampoo': 'Σαμπουάν και σαπούνι',
  'lists.starter.item.deodorant': 'Αποσμητικό',
  'lists.starter.item.sunscreen': 'Αντηλιακό',
  'lists.starter.item.charger': 'Φορτιστής κινητού',
  'lists.starter.item.powerbank': 'Power bank',
  'lists.starter.item.adapter': 'Αντάπτορας πρίζας',
  'lists.starter.item.headphones': 'Ακουστικά',
  'lists.starter.item.medication': 'Φάρμακα με συνταγή',
  'lists.starter.item.firstAid': 'Φαρμακείο πρώτων βοηθειών',
  'lists.starter.item.painkillers': 'Παυσίπονα',
  'lists.starter.item.sanitizer': 'Αντισηπτικό χεριών',
  'lists.group.remove.title': 'Διαγραφή της «{name}»;',
  'lists.group.remove.confirm': 'Διαγραφή ομάδας',
  'lists.group.remove.body': {
    one: 'Το {count} είδος της μένει στη λίστα, χωρίς ομάδα.',
    other: 'Τα {count} είδη της μένουν στη λίστα, χωρίς ομάδα.',
  },
  'lists.group.remove.bodyEmpty': 'Δεν έχει τίποτα μέσα.',
  'lists.group.toast.renamed': 'Η ομάδα μετονομάστηκε',
  'lists.group.toast.removed': 'Η ομάδα διαγράφηκε',
  'lists.group.toast.renameFailed':
    'Το νέο όνομα δεν αποθηκεύτηκε. Η ομάδα κρατά το παλιό της όνομα.',
  'lists.group.toast.renameFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.toast.removeFailed':
    'Η ομάδα δεν διαγράφηκε. Τα είδη της είναι εκεί που ήταν.',
  'lists.group.toast.removeFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.legacy.body':
    'Αυτές οι επικεφαλίδες δεν μπορούν ακόμη να μετονομαστούν ή να διαγραφούν.',
  'lists.group.legacy.action': 'Κάνε τες ομάδες',
  'lists.group.legacy.actionAria':
    'Μετατροπή των επικεφαλίδων της λίστας {list} σε ομάδες',
  'lists.group.legacy.done':
    'Τώρα μπορείς να τις μετονομάζεις, να τις διαγράφεις, να τις συμπτύσσεις, να μετακινείς είδη ανάμεσά τους και να ορίζεις ποιος τις πακετάρει.',
  'lists.group.people.title': 'Ποιος το πακετάρει',
  'lists.group.people.done': 'Τέλος',
  'lists.group.peopleAria': 'Διάλεξε ποιος πακετάρει «{name}», τώρα: {people}',
  'lists.group.peopleNone': 'Κανείς ακόμη',
  'lists.group.toast.peopleSaved': 'Αποθηκεύτηκε ποιος πακετάρει «{name}»',
  'lists.group.toast.peopleFailed':
    'Δεν αποθηκεύτηκε ποιος το πακετάρει. Δεν άλλαξε τίποτα.',
  'lists.group.toast.peopleFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.legacy.ceiling':
    'Μαζί με τις υπάρχουσες ομάδες θα ξεπερνούσαν το όριο των {max} ομάδων.',
  'lists.group.legacy.failed':
    'Οι επικεφαλίδες δεν μετατράπηκαν. Δεν άλλαξε τίποτα.',
  'lists.group.legacy.failedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.empty': 'Δεν υπάρχει ακόμη τίποτα σε αυτή την ομάδα',
  'lists.group.toast.itemAdded': 'Προστέθηκε: {name}',
  'lists.item.menu.moveTo': 'Μετακίνηση σε…',
  'lists.item.moveTo.title': 'Μετακίνηση του «{name}» σε',
  'lists.item.toast.moved': 'Το «{item}» μετακινήθηκε στην ομάδα {group}',
  'lists.item.toast.movedOut': 'Το «{item}» μετακινήθηκε στα «Όλα τα υπόλοιπα»',
  'lists.item.toast.moveFailed':
    'Η μετακίνηση δεν αποθηκεύτηκε. Το είδος γύρισε στη θέση του.',
  'lists.item.toast.moveFailedBody': 'Δοκιμάστε ξανά σε λίγο.',
  'lists.group.addItem': 'Προσθήκη είδους στην ομάδα {name}',
  'lists.item.field.group': 'Ομάδα',
  'lists.item.field.groupHint':
    'Προαιρετικό. Όσα δεν έχουν ομάδα μπαίνουν στα «Όλα τα υπόλοιπα».',
  'lists.item.field.groupNone': 'Χωρίς ομάδα',
  'lists.item.field.groupLegacy':
    'Τώρα είναι κάτω από το «{heading}», που δεν είναι ακόμη ομάδα.',
  'lists.items.empty.viewerBody':
    'Δεν έχει προστεθεί ακόμη τίποτα σε αυτή τη λίστα.',
  'lists.dnd.fallbackName': 'αυτό το στοιχείο',
  'lists.dnd.picked': 'Σηκώθηκε το {name}.',
  'lists.dnd.dropped': 'Αφέθηκε το {name}. Η νέα σειρά αποθηκεύεται.',
  'lists.dnd.cancelled': 'Ακυρώθηκε. Η σειρά παραμένει ίδια.',
  'lists.menu.editItem': 'Επεξεργασία στοιχείου…',
  'lists.quickAdd.placeholder': 'Γράψε ένα στοιχείο και πάτα Enter',
  'lists.quickAdd.aria': 'Πρόσθεσε ένα στοιχείο σε αυτή τη λίστα',
  'lists.quickAdd.detailsHint': 'Προσθήκη με βάρος, ομάδα ή υπεύθυνο',
  'lists.quickAdd.detailsAria':
    'Πρόσθεσε ένα στοιχείο με όλες τις λεπτομέρειες',
  'lists.show': 'Εμφάνιση',
  'lists.priority.high': 'Υψηλή',
  'lists.action.add': 'Πρόσθεσε',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} στοιχείο',
    other: '{count} στοιχεία',
  },
  'lists.template.copiedIn': {
    one: 'Αντιγράφηκε {count} στοιχείο, έτοιμο για τσεκάρισμα.',
    other: 'Αντιγράφηκαν {count} στοιχεία, έτοιμα για τσεκάρισμα.',
  },
  'lists.remove.listBody': {
    one: 'Η λίστα και το {count} στοιχείο της φεύγουν από αυτό το ταξίδι. Τα πρότυπα που έχεις αποθηκεύσει δεν αγγίζονται.',
    other:
      'Η λίστα και τα {count} στοιχεία της φεύγουν από αυτό το ταξίδι. Τα πρότυπα που έχεις αποθηκεύσει δεν αγγίζονται.',
  },

  'lists.item.dialog.body':
    'Όλα εκτός από το όνομα είναι προαιρετικά — το βάρος κάνει το σύνολο των αποσκευών αληθινό και η ομάδα βάζει το είδος κάτω από επικεφαλίδα.',
  'lists.template.dialogBody':
    'Ένα πρότυπο είναι μια λίστα που κράτησε ο χώρος εργασίας σας. Η εφαρμογή του το αντιγράφει ως νέα λίστα σε αυτό το ταξίδι — το πρωτότυπο μένει ανέγγιχτο.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Αφαίρεση του «{name}»;',
  actionsFor: 'Ενέργειες για {name}',
  'lists.dnd.reorder': 'Αναδιάταξη του {name}',
  'lists.action.untickItem': 'Ξετσέκαρε το {name}',
  'lists.action.tickOffItem': 'Τσέκαρε το {name}',
  'lists.item.assignAria': 'Ανάθεση του {name} σε κάποιον',
  'lists.item.reassignAria':
    'Το {item} είναι του/της {owner} — ανάθεσέ το αλλού',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Δώσε σε αυτή την κράτηση ένα όνομα που θα αναγνωρίσεις σε μια λίστα.',
  'error.titleLong': 'Κράτα το όνομα κάτω από 160 χαρακτήρες.',
  'book.error.required': 'Σε αυτή την κράτηση λείπει: {field}.',
  'book.error.timeNeedsDate': 'Μια ώρα χρειάζεται τη μέρα στην οποία πέφτει.',
  'book.error.endTimeNeedsDate':
    'Μια ώρα λήξης χρειάζεται τη μέρα στην οποία πέφτει.',
  'book.error.endsBeforeStart': 'Αυτό τελειώνει πριν αρχίσει.',
  'book.fieldName.checkInDay': 'ημέρα άφιξης',
  'book.fieldName.checkOutDay': 'ημέρα αναχώρησης',
  'book.stay.pickDay': 'Διάλεξε μέρα',
  'book.stay.nights': {
    one: '{count} νύχτα',
    other: '{count} νύχτες',
  },
  'book.stay.range': 'από {from} έως {to}',
  'book.stay.label': 'Διαμονή',
  'book.remove.keepsNights':
    'Οι νύχτες μένουν στο ταξίδι. Αφαιρείται μόνο η κράτηση.',
  'book.menu.removeWithStay': 'Αφαίρεση κράτησης και διαμονής',
  'book.removeStay.body':
    'Αφαιρούνται και η κράτηση και οι νύχτες που πληρώνει.',
  'book.toast.stayRemoved': 'Η κράτηση και η διαμονή αφαιρέθηκαν',
  'book.error.endTimeBeforeStart':
    'Η ώρα λήξης είναι πριν από την ώρα έναρξης.',
  'book.error.guests': 'Ο αριθμός ατόμων πρέπει να είναι ακέραιος έως 1000.',
  'error.price': 'Αυτό το ποσό δεν μπορούμε να το διαβάσουμε.',
  'book.error.url': 'Ένας σύνδεσμος πρέπει να ξεκινά με http:// ή https://.',
  'book.error.confirmationLong':
    'Αυτός ο κωδικός επιβεβαίωσης είναι πολύ μεγάλος για αποθήκευση.',
  'book.error.stopGone': 'Αυτή η στάση δεν ανήκει πια σε αυτό το ταξίδι.',
  'book.ledger.unlinked':
    'Η γραμμή κόστους αυτής της κράτησης θα παραμείνει στα έξοδα του ταξιδιού, χωρίς όμως να συνδέεται πια με την κράτηση.',
  'book.ledger.updated':
    'Η γραμμή κόστους αυτής της κράτησης θα γίνει {money}.',
  'book.ledger.needsDate':
    'Δώστε ημερομηνία στην κράτηση και το κόστος της θα μπει στα έξοδα του ταξιδιού.',
  'book.ledger.added':
    'Θα προστεθεί μια γραμμή {money} στα έξοδα αυτού του ταξιδιού.',
  'book.fieldName.provider': 'μεταφορέας',
  'book.fieldName.location': 'τόπος',
  'book.fieldName.confirmationNumber': 'κωδικός επιβεβαίωσης',
  'book.fieldName.link': 'σύνδεσμος',
  'book.fieldName.date': 'ημερομηνία',
  'book.fieldName.time': 'ώρα',
  'book.fieldName.endDate': 'ημερομηνία λήξης',
  'book.fieldName.endTime': 'ώρα λήξης',
  'book.fieldName.guests': 'αριθμός ατόμων',
  'book.fieldName.price': 'τιμή',
  'book.fieldName.stop': 'στάση',
  'book.field.stop': 'Συνδεδεμένη στάση',
  'book.field.stopHint': 'Σε ποια στάση του σχεδίου αφορά αυτή η κράτηση.',
  'book.field.stopHintEmpty':
    'Πρόσθεσε πρώτα ένα μέρος σε μια μέρα και μετά σύνδεσε την κράτηση με αυτό',
  'book.field.stopPlaceholder': 'Χωρίς στάση',
  'book.field.stopSearch': 'Αναζήτηση σε στάσεις και μέρες',
  'book.field.stopEmpty': 'Καμία στάση δεν ταιριάζει',
  'book.ledger.splitStale.title':
    'Αποθηκεύτηκε, αλλά η διαίρεση δεν βγαίνει πια',
  'book.ledger.splitStale.body':
    'Η κράτηση και η νέα τιμή της αποθηκεύτηκαν, αλλά ο τρόπος διαίρεσης αυτού του εξόδου δεν μπόρεσε να ακολουθήσει το νέο σύνολο. Άνοιξε το έξοδο στα Έξοδα και διόρθωσε τη διαίρεση.',
  'book.action.done': 'Τέλος',
  'book.copyConfirmation': 'ο κωδικός επιβεβαίωσης του {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Πτήση',
  'transports.mode.train': 'Τρένο',
  'transports.mode.bus': 'Λεωφορείο',
  'transports.mode.ferry': 'Πλοίο',
  'transports.mode.car': 'Αυτοκίνητο',
  'transports.mode.taxi': 'Ταξί',
  'transports.mode.transit': 'Συγκοινωνία',
  'transports.mode.metro': 'Μετρό',
  'transports.mode.tram': 'Τραμ',
  'transports.mode.bike': 'Ποδήλατο',
  'transports.mode.walk': 'Με τα πόδια',
  'transports.mode.other': 'Άλλο',
  'transports.mode.fallback': 'Μετακίνηση',
  'transports.rank.earliest': 'Νωρίτερη άφιξη',
  'transports.rank.fewestChanges': 'Λιγότερες αλλαγές',
  'transports.connection.findStop': 'Βρες στάση',
  'transports.connection.findStopSearch': 'ATH, Λαρίσης, Αθήνα…',
  'transports.connection.findStopEmpty':
    'Καμία στάση μ’ αυτό το όνομα στον κατάλογο.',
  'transports.connection.hideStops': 'Κρύψε τις στάσεις',
  'transports.connection.seeStops': 'Δες τις στάσεις',
  'transports.connection.saving': 'Αποθηκεύεται η σύνδεση',
  'transports.connection.use': 'Πάρε αυτή',
  'transports.connection.onFoot': 'Με τα πόδια',
  'transports.connection.service': 'Δρομολόγιο',
  'transports.connection.direct': 'απευθείας',
  'transports.connection.changes': {
    one: '{changes} αλλαγή',
    other: '{changes} αλλαγές',
  },
  'transports.connection.tooLong':
    'Αυτή η σύνδεση έχει πάνω από {max} σκέλη, περισσότερα απ’ όσα χωρά μία εγγραφή ταξιδιού. Ψάξε μικρότερη απόσταση και γράψε τα υπόλοιπα χωριστά.',
  'transports.connection.refusal.ceiling':
    'Δεν απομένουν αναζητήσεις αυτόν τον μήνα',
  'transports.connection.refusal.unconfigured':
    'Η αναζήτηση συνδέσεων είναι κλειστή σ’ αυτή την εγκατάσταση',
  'transports.connection.refusal.provider':
    'Η υπηρεσία δρομολογίων δεν απάντησε',
  'transports.connection.refusal.plan':
    'Η αναζήτηση συνδέσεων δεν ανήκει σ’ αυτό το πλάνο',
  'transports.connection.refusal.planBody':
    'Αναβάθμισε το πλάνο για να ψάχνεις δρομολόγια μέσα από ένα ταξίδι. Μια διαδρομή γράφεται πάντα και στο χέρι.',
  'transports.connection.refusal.ceilingBody':
    'Το μηνιαίο όριο των {ceiling} εξαντλήθηκε και ανανεώνεται την πρώτη του επόμενου μήνα. Μια διαδρομή γράφεται πάντα και στο χέρι.',
  'transports.connection.refusal.unconfiguredBody':
    'Δεν έχει ρυθμιστεί εδώ υπηρεσία δρομολογίων, οπότε δεν έγινε καμία αναζήτηση. Γράψε τη διαδρομή στο χέρι.',
  'transports.connection.refusal.providerBody':
    'Δεν γύρισε τίποτα για να δείξουμε. Δοκίμασε ξανά σε λίγο ή γράψε τη διαδρομή στο χέρι.',
  'transports.connection.invitation':
    'Δύο στάσεις και μια ημερομηνία, και τα δρομολόγια απαντούν. Τίποτα δεν αποθηκεύεται ώσπου να διαλέξεις.',
  'transports.connection.empty':
    'Δεν βρέθηκε σύνδεση ανάμεσα σ’ αυτές τις δύο στάσεις εκείνη την ημερομηνία. Δοκίμασε γειτονικό σταθμό ή διεύρυνε το φίλτρο.',
  'transports.connection.credit': 'Δεδομένα δρομολογίων από',
  'transports.connection.searchFailed': 'Η αναζήτηση δεν έτρεξε',
  'transports.connection.searchFailedBody': 'Δοκίμασε ξανά σε λίγο.',
  'transports.connection.saved': 'Η σύνδεση αποθηκεύτηκε',
  'transports.connection.replaced': 'Η διαδρομή αντικαταστάθηκε',
  'transports.connection.replacedBody':
    'Ο κωδικός κράτησης και η θέση μένουν ως έχουν.',
  'transports.connection.saveFailed': 'Η σύνδεση δεν αποθηκεύτηκε',
  'transports.connection.saveError': 'Αυτό δεν αποθηκεύτηκε',
  'transports.connection.fromHint':
    'Διάλεξε στάση — ένα δρομολόγιο ρωτιέται πού, όχι πώς λέγεται.',
  'transports.connection.toHint': 'Διάλεξε στάση από τον κατάλογο.',
  'transports.connection.timeHint':
    'Το δρομολόγιο απαντά με τις επόμενες αναχωρήσεις· αυτό κρίνει ποιες.',
  'transports.connection.onlyModes': 'Μόνο αυτά τα μέσα',
  'transports.connection.searching': 'Ψάχνω στα δρομολόγια',
  'transports.connection.search': 'Αναζήτηση συνδέσεων',
  'transports.connection.title': 'Από {from} σε {to}',
  'transports.status.idea': 'Ιδέα',
  'transports.status.pending': 'Σε εκκρεμότητα',
  'transports.status.confirmed': 'Επιβεβαιωμένο',
  'transports.status.completed': 'Ολοκληρωμένο',
  'transports.status.cancelled': 'Ακυρωμένο',
  'transports.end.fromAirport': 'Από αεροδρόμιο',
  'transports.end.toAirport': 'Προς αεροδρόμιο',
  'transports.end.fromPort': 'Από λιμάνι',
  'transports.end.toPort': 'Προς λιμάνι',
  'transports.end.fromStation': 'Από σταθμό',
  'transports.end.toStation': 'Προς σταθμό',
  'transports.end.from': 'Από',
  'transports.end.to': 'Προς',
  'transports.end.pickUp': 'Παραλαβή',
  'transports.end.dropOff': 'Παράδοση',
  'transports.end.departureDay': 'Ημέρα αναχώρησης',
  'transports.end.arrivalDay': 'Ημέρα άφιξης',
  'transports.end.pickUpDay': 'Ημέρα παραλαβής',
  'transports.end.returnDay': 'Ημέρα παράδοσης',
  'transports.dayNumber': 'Ημέρα {n}',
  'transports.error.titleEmpty':
    'Δώσε σε αυτή τη μετακίνηση ένα όνομα που θα αναγνωρίσεις σε μια λίστα.',
  'transports.error.date': 'Η ημερομηνία γράφεται ΕΕΕΕ-ΜΜ-ΗΗ.',
  'transports.error.time': 'Η ώρα γράφεται ΩΩ:ΛΛ σε 24ωρη μορφή.',
  'transports.error.departureNeedsDate':
    'Μια ώρα αναχώρησης χρειάζεται τη μέρα στην οποία πέφτει.',
  'transports.error.arrivalNeedsDate':
    'Μια ώρα άφιξης χρειάζεται τη μέρα στην οποία πέφτει.',
  'transports.error.code': 'Ένας κωδικός έχει 2 έως 8 γράμματα ή ψηφία.',
  'transports.error.distance':
    'Μια απόσταση είναι ένας αριθμός χιλιομέτρων, έως 100.000.',
  'transports.error.arrivesBeforeDeparts':
    'Αυτή η μετακίνηση φτάνει πριν αναχωρήσει.',
  'transports.error.timingHint':
    'Άλλαξε την ώρα στη μία από τις δύο, ώστε η μετακίνηση να προλαβαίνεται πραγματικά.',
  'transports.error.arrivalDayBeforeDeparture':
    'Η ημέρα άφιξης προηγείται της ημέρας αναχώρησης.',
  'transports.error.returnDayBeforePickUp':
    'Η ημέρα παράδοσης προηγείται της ημέρας παραλαβής.',
  'transports.field.noDay': 'Χωρίς ημέρα ακόμη',
  'transports.fill.legend': 'Πώς να το συμπληρώσετε',
  'transports.fill.manual': 'Γράψτε το μόνοι σας',
  'transports.fill.searchAgain': 'Νέα αναζήτηση',
  'transports.fill.search': 'Αναζήτηση ανταποκρίσεων',
  'transports.chain.unsplit': 'Ξανακάντε το ένα ταξίδι',
  'transports.field.arrivalDayHint':
    'Ένα ταξίδι που φτάνει το επόμενο πρωί το λέει εδώ.',
  'transports.chain.splitHint':
    'Αλλάζετε στη διαδρομή; Καταγράψτε κάθε μέρος με δικό του αριθμό δρομολογίου, αποβάθρα, θέση και ώρες.',
  'transports.chain.split': 'Χωρισμός σε σκέλη',
  'transports.chain.stopNumber': 'στάση {n}',
  'transports.chain.change': 'Αλλαγή {n}',
  'transports.chain.removeStation': 'Αφαίρεση {label}',
  'transports.chain.findStation': 'Βρες αεροδρόμιο ή σταθμό',
  'transports.chain.findStationFor': 'Βρες αεροδρόμιο ή σταθμό για {label}',
  'transports.chain.findPlaceholder': 'ATH, Ελ. Βενιζέλος, Αθήνα…',
  'transports.chain.findEmpty':
    'Καμία αντιστοιχία — γράψε τη στάση μόνος σου πιο κάτω.',
  'transports.chain.stopLabel': 'Στάση',
  'transports.chain.stopPlaceholder': 'Αθήνα Λαρίσης',
  'transports.chain.timezoneHint': 'Σε ποιο ρολόι διαβάζεται αυτή η στάση',
  'transports.chain.timezoneAt': 'Ζώνη ώρας στο {label}',
  'transports.chain.timezonePlaceholder': 'Δεν δηλώθηκε',
  'transports.chain.timezoneSearch': 'Τόκιο, Λισαβόνα, UTC…',
  'transports.chain.acrossClocks': '{gap} ανάμεσα σε δύο ρολόγια',
  'transports.chain.addStopAfter': 'Πρόσθεσε στάση μετά το {label}',
  'transports.chain.servicePlaceholder': 'IC 51',
  'transports.chain.leaves': 'Αναχωρεί από {label}',
  'transports.chain.reaches': 'Φτάνει στο {label}',
  'transports.chain.dayOfLeg': '{label} του σκέλους {n}',
  'transports.chain.formError': 'Αυτή η αλυσίδα δεν αποθηκεύεται',
  'transports.chain.atCap':
    'Μια αλυσίδα χωρά το πολύ {max} σκέλη — αυτό είναι όριο του τι κουβαλά μία αποθήκευση, όχι του πόσες αλλαγές έχει ένα ταξίδι.',
  'transports.chain.hint':
    'Πρόσθεσε στάση σε όποιο σκέλος θέλεις για μια αλλαγή τρένου· κάθε σκέλος κρατά τον δικό του αριθμό, αποβάθρα και θέση.',
  'transports.field.timezone': 'Ζώνη ώρας',
  'transports.field.platform': 'Αποβάθρα',
  'transports.chain.legNumber': 'Σκέλος {n}',
  'transports.chain.platform': 'Αποβάθρα {value}',
  'transports.chain.seat': 'Θέση {value}',
  'transports.chain.error.stopName':
    'Κάθε στάση χρειάζεται όνομα — εδώ κάνετε μετεπιβίβαση.',
  'transports.chain.error.stopNameLong':
    'Το όνομα μιας στάσης πρέπει να είναι κάτω από 200 χαρακτήρες.',
  'transports.chain.error.timezone': 'Επιλέξτε ζώνη ώρας από τη λίστα.',
  'transports.chain.error.tooManyLegs':
    'Μια αλυσίδα χωράει το πολύ {max} σκέλη.',
  'transports.bookingRefFor': 'ο κωδικός κράτησης του {title}',
  'transports.doorToDoor': 'Αυτό είναι {gap} από πόρτα σε πόρτα.',
  'transports.title.fromTo': '{operator} από {from} προς {to}',
  'transports.title.from': '{operator} από {from}',
  'transports.title.to': '{operator} προς {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Δεν υπάρχουν ώρες για σύγκριση',
  'transports.junction.unknown.detail':
    'Συμπλήρωσε ημερομηνία και ώρα στις δύο μετακινήσεις, και αυτή η μετεπιβίβαση θα ελεγχθεί για σένα.',
  'transports.junction.impossible.headline':
    'Αναχωρεί {gap} πριν φτάσει η προηγούμενη μετακίνηση',
  'transports.junction.impossible.detail':
    'Το «{to}» αναχωρεί πριν φτάσει το «{from}», άρα δεν προλαβαίνονται και τα δύο. Μετακίνησε το ένα.',
  'transports.junction.tight.headline': '{gap} για τη μετεπιβίβαση',
  'transports.junction.tight.detail':
    'Για {mode} χρειάζεται συνήθως περίπου {required}. Εδώ είναι στενά.',
  'transports.junction.tight.detailAt':
    'Για {mode} στο {place} χρειάζεται συνήθως περίπου {required}. Εδώ είναι στενά.',
  'transports.junction.ok.headline': '{gap} ενδιάμεσα',
  'transports.junction.ok.detail':
    'Φτάνει στο {landing} αλλά η επόμενη μετακίνηση φεύγει από το {boarding} — θα πρέπει να μεταφερθείς.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Η σημείωση κοινοποιήθηκε',
  'collab.note.toast.sharedBody': 'Όλοι στο ταξίδι τη βλέπουν τώρα.',
  'collab.note.toast.shareFailed': 'Η σημείωση δεν κοινοποιήθηκε',
  'collab.note.toast.updated': 'Η σημείωση ενημερώθηκε',
  'collab.note.toast.updateFailed': 'Η σημείωση δεν ενημερώθηκε',
  'collab.note.dialog.editTitle': 'Επεξεργασία αυτής της σημείωσης',
  'collab.note.dialog.addTitle': 'Νέα κοινή σημείωση',
  'collab.note.dialog.body':
    'Προτάσεις για εστιατόρια, κανόνες βίζας, ο κωδικός της εξώπορτας — όλα όσα πρέπει να θυμάται το ταξίδι, σε ένα μέρος.',
  'collab.note.field.title': 'Τίτλος',
  'collab.note.field.titlePlaceholder': 'Κωδικός εξώπορτας',
  'collab.note.field.body': 'Σημείωση',
  'collab.note.field.bodyPlaceholder':
    '4821 και μετά το δίεση. Το κουτί των κλειδιών είναι αριστερά από την πόρτα.',
  'collab.note.field.categoryHint':
    'Ομαδοποιεί τον πίνακα κάτω από ένα φίλτρο. Προαιρετικό.',
  'collab.note.field.categoryPlaceholder': 'Οργάνωση',
  'collab.note.field.pin': 'Καρφίτσωμα στην κορυφή του πίνακα',
  'collab.note.field.pinHint':
    'Οι καρφιτσωμένες σημειώσεις προηγούνται, ό,τι κι αν προστεθεί.',
  'collab.note.action.saving': 'Αποθήκευση σημείωσης',
  'collab.note.action.save': 'Αποθήκευση της σημείωσης',
  'collab.note.action.share': 'Κοινοποίηση της σημείωσης',
  'collab.poll.toast.opened': 'Η ψηφοφορία άνοιξε',
  'collab.poll.toast.openedBody': 'Όλοι στο ταξίδι μπορούν να ψηφίσουν.',
  'collab.poll.toast.openFailed': 'Η ψηφοφορία δεν άνοιξε',
  'collab.poll.dialog.addTitle': 'Νέα ψηφοφορία',
  'collab.poll.field.question': 'Ερώτηση',
  'collab.poll.field.questionPlaceholder': 'Πού τρώμε το τελευταίο βράδυ;',
  'collab.poll.field.optionsLegend': 'Επιλογές',
  'collab.poll.field.option': 'Απάντηση {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Ακόμη μία απάντηση',
  'collab.poll.action.addOption': 'Πρόσθεσε μια απάντηση',
  'collab.poll.action.removeOption': 'Αφαίρεση της απάντησης {n}',
  'collab.poll.field.multi': 'Να επιτρέπονται πολλές επιλογές',
  'collab.poll.field.multiHint':
    'Κλειστό σημαίνει μία ψήφος ο καθένας, και η αλλαγή γνώμης τη μετακινεί.',
  'collab.poll.action.opening': 'Άνοιγμα της ψηφοφορίας',
  'collab.poll.action.open': 'Άνοιγμα ψηφοφορίας',
  'collab.poll.error.tooFew':
    'Μια ψηφοφορία χρειάζεται τουλάχιστον δύο πράγματα για να διαλέξεις.',
  'collab.poll.error.duplicate':
    'Δύο απαντήσεις λένε το ίδιο. Δώσε στην καθεμιά τη δική της διατύπωση.',
  'collab.presence.viewingNow': 'βλέπουν τώρα',
  'collab.presence.unnamed': 'Μέλος χωρίς όνομα',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} ανοιχτή καρτέλα',
    other: '{name} — {count} ανοιχτές καρτέλες',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Συμφωνώ',
  'collab.reaction.love': 'Το λατρεύω',
  'collab.reaction.funny': 'Αστείο',
  'collab.reaction.celebrate': 'Γιορτάζουμε',
  'collab.reaction.thanks': 'Ευχαριστώ',
  'collab.reaction.looking': 'Κοιτάω',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, μαζί κι εσύ',
  'collab.thread.today': 'Σήμερα',
  'collab.thread.emptyBody':
    'Όλοι σε αυτό το ταξίδι μοιράζονται μία συνομιλία. Οι αποφάσεις που παίρνετε εδώ μένουν μαζί με το ταξίδι αντί να χάνονται σε ομαδικές συνομιλίες.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Ξεκίνα τη συζήτηση',
  'collab.thread.loadOlder': 'Φόρτωση παλαιότερων μηνυμάτων',
  'collab.thread.loadingOlder': 'Γίνεται φόρτωση παλαιότερων μηνυμάτων',
  'collab.thread.loadOlderFailed': 'Τα παλαιότερα μηνύματα δεν φορτώθηκαν',
  'collab.thread.retry': 'Δοκίμασε ξανά',
  'collab.thread.start': 'Εδώ ξεκινά η συζήτηση',
  'collab.thread.loadedEarlier': {
    one: 'Φορτώθηκε {earlier} προηγούμενο μήνυμα',
    other: 'Φορτώθηκαν {earlier} προηγούμενα μηνύματα',
  },
  'collab.thread.newFrom': 'Νέο μήνυμα από {name}',
  'collab.thread.newMany': {
    one: '{new} νέο μήνυμα',
    other: '{new} νέα μηνύματα',
  },
  'collab.toast.reactionFailed': 'Η αντίδραση δεν αποθηκεύτηκε',
  'collab.toast.messageDeleted': 'Το μήνυμα διαγράφηκε',
  'collab.toast.deleteFailed': 'Το μήνυμα δεν διαγράφηκε',
  'collab.toast.notSent': 'Δεν στάλθηκε',
  'collab.toast.notSentBody': 'Το μήνυμα δεν στάλθηκε. Δοκίμασε ξανά σε λίγο.',
  'collab.toast.messageUpdated': 'Το μήνυμα ενημερώθηκε',
  'collab.toast.editFailed': 'Η αλλαγή δεν αποθηκεύτηκε',
  'collab.message.deleteTitle': 'Διαγραφή αυτού του μηνύματος;',
  'collab.message.deleteBody':
    'Το κείμενο φεύγει από το νήμα. Οι απαντήσεις σε αυτό μένουν στη θέση τους.',
  'collab.message.delete': 'Διαγραφή μηνύματος',
  'collab.message.reply': 'Απάντηση',
  'collab.message.menuEdit': 'Επεξεργασία μηνύματος…',
  'collab.message.react': 'Αντίδραση σε αυτό το μήνυμα',
  'collab.message.edited': 'επεξεργασμένο',
  'collab.message.actionsFor': 'Ενέργειες για το μήνυμα του/της {name}',
  'collab.compose.editingYours': 'Επεξεργάζεσαι το μήνυμά σου',
  'collab.compose.replyingTo': 'Απάντηση σε {name}',
  'collab.compose.cancelReply': 'Ακύρωση απάντησης',
  'collab.compose.cancelEdit': 'Ακύρωση επεξεργασίας',
  'collab.compose.placeholder': 'Γράψε στο ταξίδι',
  'collab.compose.placeholderText': 'Πες κάτι στην ομάδα…',
  'collab.compose.editPlaceholder': 'Επεξεργασία του μηνύματός σου',
  'collab.compose.editPlaceholderText': 'Άλλαξε αυτό που είπες…',
  'collab.compose.send': 'Αποστολή μηνύματος',
  'collab.compose.savingEdit': 'Αποθήκευση της αλλαγής',
  'collab.compose.save': 'Αποθήκευση',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Πάτησε Enter για αποστολή, Shift και Enter για νέα γραμμή.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Πάτησε Escape για ακύρωση.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Χρησιμοποίησε το κουμπί αποστολής για να στείλεις το μήνυμα.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Δοκίμασε ξανά',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Οι αλλαγές σου παραμένουν στο πεδίο κειμένου. Έλεγξε τη σύνδεσή σου και δοκίμασε ξανά.',
  'collab.hint.sends': 'στέλνει',
  'collab.hint.addsLine': 'προσθέτει γραμμή',
  'collab.hint.cancels': 'ακυρώνει',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Η σημείωση αφαιρέθηκε',
  'collab.toast.noteRemoveFailed': 'Η σημείωση δεν αφαιρέθηκε',
  'collab.notes.empty.title': 'Καμία κοινή σημείωση',
  'collab.notes.empty.body':
    'Προτάσεις για εστιατόρια, κανόνες βίζας, ο κωδικός της εξώπορτας — όλα όσα πρέπει να θυμάται το ταξίδι.',
  'collab.notes.empty.action': 'Γράψε την πρώτη σημείωση',
  'collab.note.menu.edit': 'Επεξεργασία σημείωσης…',
  'collab.note.menu.unpin': 'Ξεκαρφίτσωμα',
  'collab.note.menu.pin': 'Καρφίτσωμα στην κορυφή',
  'collab.note.remove': 'Αφαίρεση σημείωσης',
  'collab.note.removeBody':
    'Η σημείωση φεύγει από τον πίνακα για όλους στο ταξίδι.',
  'collab.note.new': 'Νέα σημείωση',
  'collab.poll.toast.voteFailed': 'Η ψήφος σου δεν αποθηκεύτηκε',
  'collab.poll.toast.voteFailedBody': 'Η καταμέτρηση παραμένει ίδια.',
  'collab.poll.toast.closed': 'Η ψηφοφορία έκλεισε',
  'collab.poll.toast.closeFailed': 'Η ψηφοφορία δεν έκλεισε',
  'collab.poll.toast.removed': 'Η ψηφοφορία αφαιρέθηκε',
  'collab.poll.toast.removeFailed': 'Η ψηφοφορία δεν αφαιρέθηκε',
  'collab.polls.heading': 'Ψηφοφορίες',
  'collab.polls.empty.title': 'Καμία ανοιχτή ψηφοφορία',
  'collab.polls.empty.body':
    'Όταν η ομάδα δεν συμφωνεί σε εστιατόριο, βάλτε το σε ψηφοφορία και αφήστε την απάντηση να βρεθεί μόνη της.',
  'collab.polls.empty.action': 'Ρωτήστε την ομάδα',
  'collab.poll.menu.close': 'Κλείσιμο ψηφοφορίας',
  'collab.poll.remove': 'Αφαίρεση ψηφοφορίας',
  'collab.poll.removeTitle': 'Αφαίρεση αυτής της ψηφοφορίας;',
  'collab.poll.actionsFor': 'Ενέργειες για την ψηφοφορία «{question}»',
  'collab.badge.pinned': 'Καρφιτσωμένη',
  'collab.badge.closed': 'Κλειστή',
  'collab.badge.open': 'Ανοιχτή',
  'collab.badge.multi': 'Πολλαπλή επιλογή',
  'collab.badge.leading': 'Προηγείται',
  'collab.poll.removeBody': {
    one: 'Η «{question}» και η {count} ψήφος της αφαιρούνται για όλους.',
    other: 'Η «{question}» και οι {count} ψήφοι της αφαιρούνται για όλους.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} από {count} ψήφο',
    other: '{label} — {votes} από {count} ψήφους',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} από {count} ψήφο, μαζί με τη δική σου',
    other: '{label} — {votes} από {count} ψήφους, μαζί με τη δική σου',
  },
  'collab.poll.voteCount': {
    one: '{count} ψήφος',
    other: '{count} ψήφοι',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Δεν ήταν δυνατή η φόρτωση των αρχείων',
  'files.page.empty': 'Δεν υπάρχουν ακόμη συνημμένα',
  'files.page.summary': '{files} · {size} σε αυτό το ταξίδι',
  'files.page.thisTrip': 'Αυτό το ταξίδι',
  'files.page.workspaceStorage': 'Χώρος αποθήκευσης του χώρου εργασίας',
  'files.page.photosCaption': 'Εικόνες από αυτό το ταξίδι',
  'files.page.documents': 'Εισιτήρια και αποδείξεις',
  'files.page.documentsCaption':
    'Έτοιμα για τον έλεγχο στα σύνορα και το λογιστήριο',
  'files.count.filtered': '{shown} από {total}',
  'files.storage.meter': '{used} από {limit}',
  'files.storage.meterUnlimited': '{used} σε απεριόριστο χώρο',
  'files.storage.ofLimit': 'από {limit}',
  'files.storage.percentUsed': 'Χρήση {percent}%',
  'files.storage.unlimited': 'απεριόριστος',
  'files.error.missingTripFile': 'Αυτό το αρχείο δεν ανήκει σε αυτό το ταξίδι.',
  'files.error.missingCopy':
    'Λείπει το αποθηκευμένο αντίγραφο αυτού του αρχείου.',
  'files.reject.empty':
    'Το «{name}» είναι κενό, οπότε δεν υπάρχει τίποτα για αποθήκευση.',
  'files.reject.tooLarge':
    'Το μέγεθος του «{name}» είναι {size}. Το όριο ανά αρχείο είναι {limit}.',
  'files.reject.unsupportedType':
    'Ο χώρος εργασίας δεν δέχεται τον τύπο αρχείου του «{name}». Δοκιμάστε ένα PDF, μια εικόνα, ένα έγγραφο ή ένα αρχείο ημερολογίου.',
  'files.reject.quota':
    'Η αποθήκευση του «{name}» απαιτεί {size}, αλλά απομένουν μόνο {remaining} από τα {limit} του προγράμματός σας. Αφαιρέστε ένα αρχείο ή αναβαθμίστε το πρόγραμμα.',
  'files.count.attached': { one: '{count} αρχείο', other: '{count} αρχεία' },
  'files.kind.document': 'Έγγραφο',
  'files.kind.photo': 'Φωτογραφία',
  'files.kind.ticket': 'Εισιτήριο',
  'files.kind.receipt': 'Απόδειξη',
  'files.kind.map': 'Χάρτης',
  'files.kind.other': 'Άλλο',
  'files.kindChoice.ticket': 'Εισιτήριο ή κάρτα',
  'files.kindChoice.map': 'Χάρτης ή διαδρομή',
  'files.toast.removed': 'Το αρχείο αφαιρέθηκε',
  'files.toast.removeFailed': 'Το αρχείο δεν αφαιρέθηκε',
  'files.toast.downloadFailed': 'Η λήψη δεν ξεκίνησε',
  'files.toast.gone':
    'Αυτό το αρχείο δεν είναι πια διαθέσιμο σε αυτή την καρτέλα.',
  'files.toast.uploadFailed': 'Η μεταφόρτωση απέτυχε. Δοκίμασε ξανά.',
  'files.toast.updated': 'Το αρχείο ενημερώθηκε',
  'files.toast.updateFailed': 'Το αρχείο δεν ενημερώθηκε',
  'files.storage.full': 'Αυτός ο χώρος εργασίας έμεινε από αποθηκευτικό χώρο',
  'files.storage.used':
    'Χρησιμοποιούνται {used} από {limit}. Αφαίρεσε ένα αρχείο πιο κάτω, ή πήγαινε σε ανώτερο πλάνο, πριν προσθέσεις οτιδήποτε άλλο.',
  'files.storage.perFile': 'έως {size} το καθένα',
  'files.action.add': 'Πρόσθεσε αρχεία',
  'files.action.choose': 'Διάλεξε αρχεία',
  'files.action.upload': 'Ανέβασε αρχεία',
  'files.places.title': 'Αρχείο τοποθεσιών',
  'files.places.description':
    'Κατεβάστε τα μέρη αυτού του ταξιδιού ως GeoJSON ή GPX. Το GPX περιλαμβάνει μόνο μέρη με έγκυρες συντεταγμένες· το GeoJSON διατηρεί όλα τα μέρη.',
  'files.places.action': 'Λήψη τοποθεσιών (.geojson)',
  'files.places.gpxAction': 'Λήψη μερών (.gpx)',
  'files.places.gpxDone':
    'Το GPX κατέβηκε. Μέρη που παραλείφθηκαν χωρίς έγκυρες συντεταγμένες: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'Το GPX κατέβηκε χωρίς σημεία. Όλα τα μέρη παραλείφθηκαν επειδή δεν έχουν έγκυρες συντεταγμένες: {formattedCount}.',
  'files.places.empty':
    'Προσθέστε τοποθεσίες σε αυτό το ταξίδι για να τις κατεβάσετε.',
  'files.places.error':
    'Δεν ήταν δυνατή η προετοιμασία του αρχείου τοποθεσιών. Δοκιμάστε ξανά.',
  'files.places.pending': 'Προετοιμασία αρχείου τοποθεσιών…',
  'files.places.done': 'Το αρχείο τοποθεσιών λήφθηκε.',
  'files.calendar.live.action': 'Σύνδεσμος ενημερωμένου ημερολογίου',
  'files.calendar.live.title': 'Σύνδεσμος ενημερωμένου ημερολογίου',
  'files.calendar.warning':
    'Όποιος έχει αυτόν τον σύνδεσμο μπορεί να διαβάσει τοποθεσίες, ώρες, διευθύνσεις και σημειώσεις του ταξιδιού χωρίς λογαριασμό. Προστατέψτε τον σαν κωδικό.',
  'files.calendar.enable.action': 'Δημιουργία συνδέσμου',
  'files.calendar.link.once':
    'Αντέγραψέ τον τώρα - τον εμφανίζουμε μόνο μία φορά. Αν τον χάσεις, δημιούργησε νέο σύνδεσμο· ο παλιός θα πάψει να λειτουργεί.',
  'files.calendar.link.address': 'Διεύθυνση συνδέσμου',
  'files.calendar.link.copy': 'Αντιγραφή συνδέσμου',
  'files.calendar.link.copied': 'Ο σύνδεσμος αντιγράφηκε',
  'files.calendar.link.copyFailed':
    'Η αντιγραφή απέτυχε. Επιλέξτε τη διεύθυνση και αντιγράψτε τη χειροκίνητα.',
  'files.calendar.link.open': 'Άνοιγμα στην εφαρμογή ημερολογίου',
  'files.calendar.link.google': 'Προσθήκη στο Ημερολόγιο Google',
  'files.calendar.link.outlook': 'Προσθήκη στο Outlook',
  'files.calendar.link.done': 'Τέλος',
  'files.calendar.link.stays':
    'Αριθμοί επιβεβαίωσης, τιμές και αρχεία παραμένουν στο planned.travel.',
  'files.calendar.freshness':
    'Οι εφαρμογές ημερολογίου μπορεί να χρειαστούν αρκετές ώρες, μερικές φορές περισσότερο, για να εμφανίσουν μια αλλαγή.',
  'files.calendar.state.on': 'Ο σύνδεσμος ημερολογίου είναι ενεργός',
  'files.calendar.state.lastFetched':
    'Ένα ημερολόγιο έλεγξε τελευταία αυτόν τον σύνδεσμο {when}',
  'files.calendar.state.neverFetched': 'Δεν έχει ανακτηθεί ακόμη',
  'files.calendar.rotate.action': 'Δημιουργία νέου συνδέσμου',
  'files.calendar.rotate.confirmTitle': 'Να δημιουργηθεί νέος σύνδεσμος;',
  'files.calendar.rotate.confirmBody':
    'Ο παλιός σύνδεσμος παύει να λειτουργεί τώρα. Τα ημερολόγια που τον χρησιμοποιούν σταματούν να ενημερώνονται μέχρι να τους δώσεις τον νέο σύνδεσμο.',
  'files.calendar.rotate.busy': 'Δημιουργία νέου συνδέσμου…',
  'files.calendar.error.rotate':
    'Δεν μπορέσαμε να επιβεβαιώσουμε τη δημιουργία νέου συνδέσμου. Η τρέχουσα κατάσταση εμφανίζεται παρακάτω· δοκίμασε ξανά αν χρειάζεται.',
  'files.calendar.rotate.confirm': 'Δημιουργία νέου συνδέσμου',
  'files.calendar.off.action': 'Απενεργοποίηση',
  'files.calendar.off.confirmTitle':
    'Απενεργοποίηση αυτού του συνδέσμου ημερολογίου;',
  'files.calendar.off.confirmBody':
    'Ο σύνδεσμος παύει αμέσως να λειτουργεί. Τα ημερολόγια κρατούν τα υπάρχοντα συμβάντα αλλά δεν τα ενημερώνουν πλέον.',
  'files.calendar.off.confirm': 'Απενεργοποίηση',
  'files.calendar.off.busy': 'Απενεργοποίηση…',
  'files.calendar.closeGuard.title': 'Κλείσιμο χωρίς αντιγραφή του συνδέσμου;',
  'files.calendar.closeGuard.body':
    'Δεν μπορούμε να τον εμφανίσουμε ξανά. Θα πρέπει να δημιουργήσετε νέο.',
  'files.calendar.closeGuard.confirm': 'Κλείσιμο ούτως ή άλλως',
  'files.calendar.closeGuard.cancel': 'Διατήρηση ανοιχτού',
  'files.calendar.error.enable':
    'Δεν επιβεβαιώθηκε η δημιουργία του συνδέσμου. Η τρέχουσα κατάσταση φαίνεται παρακάτω. Αν είναι ενεργός αλλά δεν τον είδατε, απενεργοποιήστε τον και δημιουργήστε τον ξανά.',
  'files.calendar.error.off':
    'Δεν επιβεβαιώθηκε η απενεργοποίηση. Η τρέχουσα κατάσταση φαίνεται παρακάτω· δοκιμάστε ξανά αν χρειάζεται.',
  'files.calendar.error.load':
    'Δεν ήταν δυνατός ο έλεγχος του συνδέσμου ημερολογίου του ταξιδιού. Δοκιμάστε ξανά.',
  'files.calendar.retry': 'Δοκιμή ξανά',
  'files.calendar.off.confirmBodyUnused':
    'Αυτός ο σύνδεσμος δεν έχει χρησιμοποιηθεί ακόμη. Παύει αμέσως να λειτουργεί.',
  'files.calendar.link.fallback':
    'Αν δεν προστίθεται στο τηλέφωνο, ανοίξτε αυτήν τη σελίδα σε υπολογιστή.',
  'files.calendar.link.newTab': 'ανοίγει σε νέα καρτέλα',
  'files.calendar.title': 'Ημερολόγιο',
  'files.calendar.description':
    'Πάρε αυτό το ταξίδι στην εφαρμογή ημερολογίου που ήδη χρησιμοποιείς.',
  'files.calendar.download.action': 'Λήψη αρχείου ημερολογίου (.ics)',
  'files.calendar.download.hint':
    'Ένα στιγμιότυπο του ταξιδιού όπως είναι τώρα. Δεν ενημερώνεται.',
  'files.calendar.undated':
    'Αυτό το ταξίδι δεν έχει ακόμη ημερομηνίες, οπότε θα εμφανιστούν μόνο οι κρατήσεις και οι μετακινήσεις με ημερομηνία.',
  'files.calendar.download.error':
    'Δεν μπορέσαμε να ετοιμάσουμε το αρχείο. Δοκίμασε ξανά.',
  'files.calendar.timesNote':
    'Οι μετακινήσεις με ζώνη ώρας εμφανίζονται την ίδια στιγμή παντού. Όλα τα υπόλοιπα εμφανίζονται στην προγραμματισμένη ώρα ρολογιού, όπου κι αν βρίσκεται το ημερολόγιό σου.',
  'files.drop.active': 'Άφησέ το για μεταφόρτωση',
  'files.drop.pasteHint':
    'επικολλά μια αντιγραμμένη εικόνα ή στιγμιότυπο οθόνης',
  'files.reject.blockedType':
    'Το «{name}» δεν προστέθηκε: τα αρχεία XML και τα συμπιεσμένα SVG δεν αποθηκεύονται εδώ, για λόγους ασφαλείας. Αποθήκευσέ το ως PDF ή ως εικόνα και πρόσθεσε αυτό στη θέση του.',
  'files.drop.idle': 'Σύρε αρχεία εδώ',
  'files.empty.title': 'Κανένα αρχείο σε αυτό το ταξίδι',
  'files.empty.body':
    'Ό,τι αλλιώς θα έψαχνες σε ένα γραμματοκιβώτιο στο γκισέ του check-in βρίσκεται εδώ, δεμένο με το ταξίδι που αφορά.',
  'files.empty.hint':
    'Κάρτες επιβίβασης, επιβεβαιώσεις ξενοδοχείων, εισιτήρια, ασφαλιστικά έγγραφα και οι αποδείξεις που στηρίζουν τα έξοδά σου.',
  'files.heading': 'Συνημμένα',
  'files.tableCaption': 'Αρχεία συνδεδεμένα με αυτό το ταξίδι',
  'files.menu.download': 'Λήψη',
  'files.menu.rename': 'Μετονομασία και περιγραφή…',
  'files.menu.remove': 'Αφαίρεση αρχείου',
  'files.remove.body':
    'Το αρχείο διαγράφεται και από τον αποθηκευτικό χώρο και από το ταξίδι, και ελευθερώνονται {size}. Αυτό δεν αναιρείται.',
  'files.queue.clear': 'Καθάρισε τα ολοκληρωμένα',
  'files.column.file': 'Αρχείο',
  'files.column.size': 'Μέγεθος',
  'files.column.addedBy': 'Προστέθηκε από',
  'files.column.when': 'Πότε',
  'files.status.uploaded': 'Ανέβηκε',
  'files.status.failed': 'Απέτυχε',
  'files.status.cancelled': 'Ακυρώθηκε',
  'files.status.uploading': 'Ανεβαίνει',
  'files.status.waiting': 'Περιμένει',
  'files.error.nameEmpty':
    'Ένα αρχείο χρειάζεται ένα όνομα με το οποίο θα το βρεις.',
  'files.field.kindHint':
    'Καθορίζει κάτω από ποιο φίλτρο κάθεται και ποιο σύμβολο παίρνει.',
  'files.field.kindAria': 'Είδος αρχείου',
  'files.field.description': 'Περιγραφή',
  'files.field.descriptionPlaceholder':
    'Ασφαλιστήριο — καλύπτει όλη την παρέα, γραμμή αποζημιώσεων στη σελίδα 2.',
  'files.dialog.title': 'Στοιχεία αρχείου',
  'files.action.saving': 'Αποθήκευση αρχείου',
  'files.action.save': 'Αποθήκευση στοιχείων',
  'files.queue.someFailed': {
    one: '{count} αρχείο δεν ανέβηκε. Ο λόγος είναι σε κάθε γραμμή — τίποτα άλλο στην παρτίδα δεν επηρεάστηκε.',
    other:
      '{count} αρχεία δεν ανέβηκαν. Ο λόγος είναι σε κάθε γραμμή — τίποτα άλλο στην παρτίδα δεν επηρεάστηκε.',
  },

  'files.action.cancelUploadOf': 'Ακύρωση μεταφόρτωσης του {name}',
  'files.action.dismissOf': 'Απόρριψη του {name}',
  'files.status.downloadingOf': 'Λήψη του {name}',
  'files.status.uploadingOf': 'Μεταφόρτωση του {name}',
  'files.status.uploadingCount': {
    one: 'Μεταφόρτωση {count} αρχείου',
    other: 'Μεταφόρτωση {count} αρχείων',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - δημιουργήθηκε στις {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Η εξαγωγή είναι έτοιμη: {title}',
  'files.export.email.body': {
    one: 'Η εξαγωγή του ταξιδιού {title} είναι έτοιμη. Διατηρείται για {count} ημέρα.',
    other:
      'Η εξαγωγή του ταξιδιού {title} είναι έτοιμη. Διατηρείται για {count} ημέρες.',
  },
  'files.export.email.action': 'Μετάβαση στην εξαγωγή',
  'files.export.email.text':
    '{body}\n\n{limit}\n\nΜετάβαση στην εξαγωγή: {url}',
  'files.export.limit': {
    one: 'Ένα ταξίδι διατηρεί την {count} πιο πρόσφατη εξαγωγή του.',
    other: 'Ένα ταξίδι διατηρεί τις {count} πιο πρόσφατες εξαγωγές του.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Εξαγωγή του ταξιδιού',
  'files.export.description':
    'Ένα εκτυπώσιμο αντίγραφο του ταξιδιού: ημέρες, στάσεις, κρατήσεις, μεταφορές και διαμονές. Δώστε το σε κάποιον που δεν έχει λογαριασμό.',
  'files.export.kept': {
    one: 'Κάθε εξαγωγή διατηρείται για {count} ημέρα.',
    other: 'Κάθε εξαγωγή διατηρείται για {count} ημέρες.',
  },
  'files.export.empty.title': 'Δεν υπάρχουν εξαγωγές ακόμη',
  'files.export.empty.body':
    'Φτιάξτε ένα εκτυπώσιμο αντίγραφο του ταξιδιού για να το στείλετε σε κάποιον που δεν έχει λογαριασμό.',
  'files.export.empty.bodyViewer':
    'Ο ιδιοκτήτης ή ένας συντάκτης του ταξιδιού μπορεί να φτιάξει μία.',
  'files.export.format.pdf': 'Αρχείο PDF',
  'files.export.format.html': 'Εκτυπώσιμη σελίδα',
  'files.export.artifact': 'Εξαγωγή ταξιδιού, {date}',
  'files.export.download': 'Λήψη',
  'files.export.downloadLabelPdf': 'Λήψη του PDF που δημιουργήθηκε στις {date}',
  'files.export.downloadLabelHtml':
    'Λήψη της εκτυπώσιμης σελίδας που δημιουργήθηκε στις {date}',
  'files.export.error.list': 'Η λίστα εξαγωγών δεν φορτώθηκε.',
  'files.export.retry': 'Δοκιμάστε ξανά',
  'files.export.error.missing':
    'Αυτή η εξαγωγή δεν διατηρείται πια. Εξαγάγετε ξανά το ταξίδι.',
  'files.export.error.missingViewer': 'Αυτή η εξαγωγή δεν διατηρείται πια.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Η μεταφόρτωση ακυρώθηκε.',
  'files.error.badAnswer':
    'Ο διακομιστής έστειλε απάντηση που αυτός ο περιηγητής δεν μπόρεσε να διαβάσει.',
  'files.error.connection':
    'Η σύνδεση κόπηκε κατά τη μεταφόρτωση. Έλεγξε το δίκτυό σου και δοκίμασε ξανά.',
  'files.error.timeout': 'Η μεταφόρτωση έληξε. Δοκίμασε ξανά.',
  'files.error.refused': 'Ο διακομιστής αρνήθηκε τη μεταφόρτωση ({status}).',
  'files.error.downloadShape':
    'Η λήψη γύρισε σε μορφή που δεν μπορούσαμε να αποθηκεύσουμε.',
  'files.error.downloadFailed': 'Η λήψη απέτυχε ({status}).',
  'files.toast.uploadedOne': 'Το αρχείο ανέβηκε',
  'files.toast.uploadedManyBody': 'Προστέθηκαν {size} σε αυτό το ταξίδι.',
  'files.toast.failedOne': 'Εκείνο το αρχείο δεν ανέβηκε',
  'files.toast.failedManyBody': 'Η ουρά πιο κάτω λέει το γιατί για το καθένα.',
  'files.error.tooMany': {
    one: 'Μπορεί να προστεθεί μόνο {count} αρχείο τη φορά, οπότε το «{name}» έμεινε έξω. Ρίξ’ το ξανά μόνο του.',
    other:
      'Μπορούν να προστεθούν μόνο {count} αρχεία τη φορά, οπότε το «{name}» έμεινε έξω. Ρίξ’ το ξανά μόνο του.',
  },
  'files.toast.uploadedMany': {
    one: '{count} αρχείο ανέβηκε',
    other: '{count} αρχεία ανέβηκαν',
  },
  'files.toast.failedMany': {
    one: '{count} αρχείο δεν ανέβηκε',
    other: '{count} αρχεία δεν ανέβηκαν',
  },

  'files.export.request': 'Εξαγωγή ταξιδιού',
  'files.export.includeReferences': 'Συμπερίληψη κωδικών επιβεβαίωσης',
  'files.export.includeReferencesHint':
    'Μην το επιλέξετε αν στείλετε το αρχείο σε κάποιον εκτός του χώρου εργασίας.',
  'files.export.pending':
    'Η εξαγωγή ετοιμάζεται. Μπορείτε να φύγετε από τη σελίδα· το αρχείο θα εμφανιστεί στη λίστα όταν είναι έτοιμο.',
  'files.export.slow':
    'Αυτό διαρκεί περισσότερο από το συνηθισμένο. Το αρχείο θα εμφανιστεί εδώ όταν είναι έτοιμο. Αν όχι, εξαγάγετε ξανά.',
  'files.export.refresh': 'Ανανέωση',
  'files.export.ready': 'Η εξαγωγή σας είναι έτοιμη',
  'files.export.quota': {
    one: 'Το μηνιαίο όριο των {count} εξαγωγών του χώρου εξαντλήθηκε. Η μέτρηση αρχίζει ξανά στις {date}.',
    other:
      'Το μηνιαίο όριο των {count} εξαγωγών του χώρου εξαντλήθηκε. Η μέτρηση αρχίζει ξανά στις {date}.',
  },
  'files.export.error.request': 'Η εξαγωγή δεν ξεκίνησε',
  'files.export.error.requestBody':
    'Αυτή η προσπάθεια δεν μετρήθηκε. Δοκιμάστε ξανά σε λίγο.',
  'files.export.doc.overview': 'Επισκόπηση',
  'files.export.doc.timezone': 'Ζώνη ώρας',
  'files.export.doc.days': 'Ημέρες',
  'files.export.doc.day': {
    one: 'Ημέρα {count} - {date}',
    other: 'Ημέρα {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'Ημέρα {count}',
    other: 'Ημέρα {count}',
  },
  'files.export.doc.dayEmpty': 'Δεν υπάρχει ακόμη πρόγραμμα.',
  'files.export.doc.reservations': 'Κρατήσεις',
  'files.export.doc.transport': 'Μεταφορές',
  'files.export.doc.reference': 'Κωδ. {code}',
  'files.export.doc.route': '{from} προς {to}',
  'files.export.doc.stays': 'Πού μένουμε',
  'files.export.doc.nights': {
    one: 'Διανυκτερεύσεις: {count}',
    other: 'Διανυκτερεύσεις: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Δεν χωρούν όλες οι ημέρες σε ένα έγγραφο. Εμφανίζονται οι πρώτες {count} ημέρες.',
    other:
      'Δεν χωρούν όλες οι ημέρες σε ένα έγγραφο. Εμφανίζονται οι πρώτες {count} ημέρες.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Εμφανίζονται οι πρώτες {count} από {total}.',
    other: 'Εμφανίζονται οι πρώτες {count} από {total}.',
  },
  'files.export.notify': 'Στείλτε μου email όταν είναι έτοιμη',
  'files.export.viewer':
    'Μόνο οι ιδιοκτήτες και οι συντάκτες μπορούν να δημιουργήσουν εξαγωγές. Μπορείτε να κατεβάσετε τις υπάρχουσες.',
  'files.export.jump': 'Μετάβαση στις εξαγωγές',
  'files.export.fromLink': 'Από τον σύνδεσμό σας',
  'files.export.linkGone':
    'Αυτή η εξαγωγή δεν διατηρείται πλέον. Δημιουργήστε μια νέα παρακάτω.',
  'files.export.allowance': {
    one: 'Χρησιμοποιήθηκαν {used} από {count} εξαγωγή αυτόν τον μήνα',
    other: 'Χρησιμοποιήθηκαν {used} από {count} εξαγωγές αυτόν τον μήνα',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} εξαγωγή αυτόν τον μήνα',
    other: '{count} εξαγωγές αυτόν τον μήνα',
  },
  'files.export.linkGoneViewer': 'Αυτή η εξαγωγή δεν διατηρείται πια.',
  'files.calendar.tab.trip': 'Αυτό το ταξίδι',
  'files.calendar.tab.workspace': 'Τα ταξίδια μου',
  'files.calendar.workspace.warning':
    'Όποιος έχει αυτόν τον σύνδεσμο μπορεί χωρίς λογαριασμό να διαβάσει τα μη αρχειοθετημένα ταξίδια αυτού του χώρου στα οποία συμμετέχετε: τα {count} με τις πιο πρόσφατες ημερομηνίες έναρξης. Τα νέα ταξίδια εμφανίζονται αυτόματα. Προστατέψτε τον σαν κωδικό.',
  'files.calendar.workspace.nameNote':
    'Αυτός ο σύνδεσμος εμφανίζεται στο ημερολόγιό σας ως «planned.travel». Μετονομάστε τον αν έχετε περισσότερους από έναν.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Άδεια {year}',
  'vacay.allowance.daysLeft': {
    one: 'Απομένουν {value} ημέρα',
    other: 'Απομένουν {value} ημέρες',
  },
  'vacay.allowance.daysOver': {
    one: 'Υπέρβαση κατά {value} ημέρα',
    other: 'Υπέρβαση κατά {value} ημέρες',
  },
  'vacay.allowance.progress': 'Ημέρες που χρησιμοποιήθηκαν: {used} από {total}',
  'vacay.allowance.tile.days': 'Ημέρες',
  'vacay.allowance.tile.used': 'Χρήση',
  'vacay.allowance.tile.carried': 'Μεταφέρθηκαν',
  'vacay.allowance.tile.edit.days': 'Επεξεργασία: Ημέρες, τώρα {value}',
  'vacay.allowance.input.days': 'Η άδειά σας για το {year}',
  'vacay.allowance.input.invalid':
    'Εισάγετε έναν ακέραιο αριθμό από 0 έως 365.',
  'vacay.allowance.save': 'Αποθήκευση',
  'vacay.allowance.cancel': 'Ακύρωση',
  'vacay.allowance.saving': 'Γίνεται αποθήκευση…',
  'vacay.allowance.default.hint':
    'Προεπιλεγμένη άδεια. Επιλέξτε για να ορίσετε τη δική σας.',
  'vacay.allowance.saved': 'Η άδεια αποθηκεύτηκε.',
  'vacay.allowance.error.days': {
    one: 'Δεν ήταν δυνατή η αποθήκευση της άδειάς σας. Το {year} εξακολουθεί να δείχνει {value} ημέρα.',
    other:
      'Δεν ήταν δυνατή η αποθήκευση της άδειάς σας. Το {year} εξακολουθεί να δείχνει {value} ημέρες.',
  },
  'vacay.allowance.retry': 'Δοκιμάστε ξανά',
  'vacay.allowance.tile.edit.carried':
    'Επεξεργασία: Μεταφερθείσες ημέρες, τώρα {value}',
  'vacay.allowance.input.carried': 'Ημέρες που μεταφέρθηκαν στο {year}',
  'vacay.allowance.carried.from': 'Μεταφέρθηκαν από το {year}',
  'vacay.allowance.carried.opening':
    'Προέρχονται από πριν το {year}. Επιλέξτε για επεξεργασία.',
  'vacay.allowance.carried.off': 'Η μεταφορά είναι απενεργοποιημένη',
  'vacay.allowance.carried.wholeDays':
    'Στο επόμενο έτος μεταφέρονται μόνο ολόκληρες ημέρες· η μισή ημέρα που περισσεύει δεν μεταφέρεται.',
  'vacay.allowance.error.derived':
    'Οι ημέρες που μεταφέρθηκαν για το {year} υπολογίζονται πλέον από το {previousYear}, γι’ αυτό δεν μπορούν να επεξεργαστούν.',
  'vacay.allowance.error.carried': {
    one: 'Δεν ήταν δυνατή η αποθήκευση των ημερών που μεταφέρθηκαν. Το {year} εξακολουθεί να δείχνει {value} ημέρα.',
    other:
      'Δεν ήταν δυνατή η αποθήκευση των ημερών που μεταφέρθηκαν. Το {year} εξακολουθεί να δείχνει {value} ημέρες.',
  },
  'vacay.allowance.superseded': {
    one: 'Οι ημέρες που μεταφέρθηκαν για το {year} υπολογίζονται πλέον από το {previousYear}. Είχατε εισαγάγει {value} ημέρα.',
    other:
      'Οι ημέρες που μεταφέρθηκαν για το {year} υπολογίζονται πλέον από το {previousYear}. Είχατε εισαγάγει {value} ημέρες.',
  },
  'vacay.pending.loading': 'Φόρτωση',
  'vacay.error.title': 'Ο προγραμματιστής αδειών δεν φορτώθηκε',
  'vacay.year.previous': 'Προηγούμενο έτος',
  'vacay.year.next': 'Επόμενο έτος',
  'vacay.settings.open': 'Ρυθμίσεις προγράμματος αδειών',
  'vacay.settings.title': 'Ρυθμίσεις προγράμματος αδειών',
  'vacay.settings.description':
    'Πώς μεταφέρονται οι αχρησιμοποίητες ημέρες και πόσες ημέρες έχετε από προεπιλογή.',
  'vacay.settings.carryOver':
    'Μεταφορά αχρησιμοποίητων ημερών στο επόμενο έτος',
  'vacay.settings.carryOver.hint':
    'Αν το απενεργοποιήσετε, οι μεταφερόμενες ημέρες κρύβονται, αλλά δεν διαγράφονται.',
  'vacay.settings.defaultAllowance': 'Προεπιλεγμένη άδεια (ημέρες ανά έτος)',
  'vacay.settings.defaultAllowance.hint':
    'Ισχύει για τα έτη στα οποία δεν έχετε ορίσει δική σας άδεια.',
  'vacay.settings.save': 'Αποθήκευση ρυθμίσεων',
  'vacay.settings.cancel': 'Ακύρωση',
  'vacay.settings.saved': 'Οι ρυθμίσεις του προγράμματος αδειών αποθηκεύτηκαν.',
  'vacay.settings.error':
    'Δεν ήταν δυνατή η αποθήκευση των ρυθμίσεων του προγράμματος αδειών. Δεν άλλαξε τίποτα.',
  'collections.page.eyebrow': 'Συλλογή',
  'collections.page.all': 'Όλα',
  'collections.page.back': 'Όλες οι συλλογές',
  'collections.page.savedPlaces': {
    one: 'Αποθηκευμένα μέρη: {count}',
    other: 'Αποθηκευμένα μέρη: {count}',
  },
  'collections.page.loadErrorTitle': 'Δεν ήταν δυνατή η φόρτωση της συλλογής',
  'collections.index.eyebrow': 'Αποθηκευμένα μέρη',
  'collections.index.title': 'Συλλογές',
  'collections.index.intro':
    'Κρατήστε τα μέρη που βρίσκετε πριν ξέρετε σε ποιο ταξίδι ανήκουν',
  'collections.index.collectionCount': {
    one: '{count} συλλογή',
    other: '{count} συλλογές',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} αποθηκευμένο μέρος',
    other: '{count} αποθηκευμένα μέρη',
  },
  'collections.index.placeCount': {
    one: '{count} μέρος',
    other: '{count} μέρη',
  },
  'collections.index.emptyTitle': 'Δεν υπάρχουν συλλογές ακόμη',
  'collections.index.emptyBody':
    'Ένα εστιατόριο που πρότεινε ένας φίλος, ένα ξενοδοχείο που είδατε σε περιοδικό, μια πεζοπορία που θα κάνετε κάποτε. Οι συλλογές τα κρατούν όλα μέχρι να τα χρειαστεί ένα ταξίδι.',
  'collections.index.countriesTitle': 'Πού βρίσκονται',
  'collections.index.noCountriesTitle': 'Δεν υπάρχουν χώρες ακόμη',
  'collections.index.noCountriesBody':
    'Εδώ εμφανίζονται τα αποθηκευμένα μέρη που έχουν χώρα, με πρώτες τις χώρες με τα περισσότερα.',
  'collections.index.loadErrorTitle':
    'Δεν ήταν δυνατή η φόρτωση των συλλογών σας',
  'collections.status.idea': 'Ιδέα',
  'collections.status.shortlisted': 'Στην τελική λίστα',
  'collections.status.planned': 'Προγραμματισμένο',
  'collections.status.visited': 'Επισκεφθήκατε',
  'collections.status.rejected': 'Απορρίφθηκε',
  'collections.sharing.everyone': 'Όλοι σε αυτόν τον χώρο εργασίας',
  'collections.sharing.onlyYou': 'Μόνο εσείς',
  'collections.sharing.button': 'Αλλαγή του ποιος βλέπει αυτήν τη συλλογή',
  'collections.sharing.title': 'Ποιος βλέπει αυτήν τη συλλογή',
  'collections.sharing.everyone.body':
    'Τα μέλη μπορούν να δουν τη συλλογή και να προσθέσουν, να επεξεργαστούν και να επισημάνουν μέρη. Ο κάτοχος ή ένας διαχειριστής μπορεί να τα αφαιρέσει.',
  'collections.sharing.onlyYou.body':
    'Κανείς άλλος σε αυτόν τον χώρο εργασίας δεν μπορεί να δει αυτήν τη συλλογή ή τα μέρη της.',
  'collections.sharing.removers':
    'Μόνο ο κάτοχος ή ένας διαχειριστής μπορεί να αφαιρέσει μέρη ή να διαγράψει τη συλλογή.',
  'collections.sharing.warning': {
    one: '{count} μέρος που αποθήκευσε κάποιος άλλος δεν θα του είναι πλέον ορατό. Αν επαναφέρετε την κοινή χρήση, θα εμφανιστεί ξανά.',
    other:
      '{count} μέρη που αποθήκευσαν άλλοι δεν θα τους είναι πλέον ορατά. Αν επαναφέρετε την κοινή χρήση, θα εμφανιστούν ξανά.',
  },
  'collections.sharing.save': 'Αποθήκευση',
  'collections.sharing.saved': 'Η κοινή χρήση ενημερώθηκε.',
  'collections.sharing.failed':
    'Δεν ήταν δυνατή η αλλαγή του ποιος βλέπει τη συλλογή. Δεν άλλαξε τίποτα.',
  'collections.sharing.unconfirmed':
    'Δεν ήταν δυνατή η επιβεβαίωση της αποθήκευσης. Ελέγξτε τη συλλογή πριν δοκιμάσετε ξανά.',
  'collections.sharing.loadFailed':
    'Δεν ήταν δυνατή η φόρτωση των ρυθμίσεων κοινής χρήσης.',
  'collections.page.owner': 'Κάτοχος: {name}',
  'collections.page.ownerLeft': 'Κάτοχος: πρώην μέλος',
  'collections.empty.title': 'Δεν υπάρχουν αποθηκευμένα μέρη ακόμη',
  'collections.empty.body':
    'Προσθέστε μόνοι σας μια τοποθεσία ή προσθέστε τοποθεσίες από ένα από τα ταξίδια σας.',
  'collections.fromTrip.button': 'Προσθήκη από ταξίδι',
  'collections.fromTrip.title': 'Προσθήκη τοποθεσιών από ταξίδι',
  'collections.fromTrip.loading': 'Φόρτωση',
  'collections.fromTrip.tripsLoadFailed':
    'Δεν ήταν δυνατή η φόρτωση των ταξιδιών σας.',
  'collections.fromTrip.placesLoadFailed':
    'Δεν ήταν δυνατή η φόρτωση των τοποθεσιών αυτού του ταξιδιού.',
  'collections.fromTrip.noTrips':
    'Δεν έχετε ακόμη ταξίδια από τα οποία να προσθέσετε τοποθεσίες.',
  'collections.fromTrip.tripEmpty':
    'Αυτό το ταξίδι δεν έχει τοποθεσίες για προσθήκη.',
  'collections.fromTrip.back': 'Πίσω στα ταξίδια',
  'collections.fromTrip.placesTitle': 'Τοποθεσίες στο {trip}',
  'collections.fromTrip.alreadyIn': 'Ήδη σε αυτή τη συλλογή',
  'collections.fromTrip.addNone': 'Προσθήκη τοποθεσιών',
  'collections.fromTrip.noneTicked':
    'Επιλέξτε τις τοποθεσίες που θέλετε να προσθέσετε.',
  'collections.fromTrip.privateNote':
    'Αυτό το ταξίδι δεν είναι κοινόχρηστο με τον χώρο εργασίας σας, επομένως οι σημειώσεις και οι περιγραφές του δεν αντιγράφονται.',
  'collections.fromTrip.addedNone': 'Δεν προστέθηκε καμία τοποθεσία.',
  'collections.fromTrip.failed':
    'Δεν ήταν δυνατή η προσθήκη αυτών των τοποθεσιών. Δεν προστέθηκε τίποτα.',
  'collections.fromTrip.unconfirmed':
    'Δεν ήταν δυνατή η επιβεβαίωση της προσθήκης των τοποθεσιών. Ελέγξτε τη συλλογή πριν δοκιμάσετε ξανά.',
  'collections.saveTo.button': 'Αποθήκευση σε άλλες συλλογές',
  'collections.saveTo.title': 'Αποθήκευση σε άλλες συλλογές',
  'collections.saveTo.loadFailed':
    'Δεν ήταν δυνατή η φόρτωση των συλλογών σας.',
  'collections.saveTo.empty':
    'Δεν έχετε άλλη συλλογή όπου να αποθηκεύσετε αυτή την τοποθεσία.',
  'collections.saveTo.alreadySaved': 'Ήδη αποθηκευμένο',
  'collections.saveTo.saveNone': 'Αποθήκευση',
  'collections.saveTo.noneChecked':
    'Επιλέξτε τις συλλογές στις οποίες θα γίνει η αποθήκευση.',
  'collections.saveTo.failed':
    'Δεν ήταν δυνατή η αποθήκευση αυτής της τοποθεσίας. Δεν αποθηκεύτηκε τίποτα.',
  'collections.saveTo.unconfirmed':
    'Δεν ήταν δυνατή η επιβεβαίωση της αποθήκευσης της τοποθεσίας. Ελέγξτε τις συλλογές σας πριν δοκιμάσετε ξανά.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} μέρος',
    other: '{count} μέρη',
  },
  'collections.fromTrip.capped': {
    one: '{count} επιλεγμένα, το μέγιστο που μπορείτε να προσθέσετε ταυτόχρονα',
    other:
      '{count} επιλεγμένα, το μέγιστο που μπορείτε να προσθέσετε ταυτόχρονα',
  },
  'collections.fromTrip.footer': {
    one: 'Θα προστεθεί {count} μέρος',
    other: 'Θα προστεθούν {count} μέρη',
  },
  'collections.fromTrip.add': {
    one: 'Προσθήκη {count} μέρους',
    other: 'Προσθήκη {count} μερών',
  },
  'collections.fromTrip.added': {
    one: 'Προστέθηκε {count} μέρος.',
    other: 'Προστέθηκαν {count} μέρη.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} υπήρχε ήδη.',
    other: '{count} υπήρχαν ήδη.',
  },
  'collections.saveTo.cap': {
    one: 'Ένα μέρος μπορεί να αποθηκευτεί το πολύ σε {count} συλλογή ταυτόχρονα.',
    other:
      'Ένα μέρος μπορεί να αποθηκευτεί το πολύ σε {count} συλλογές ταυτόχρονα.',
  },
  'collections.saveTo.save': {
    one: 'Αποθήκευση σε {count} συλλογή',
    other: 'Αποθήκευση σε {count} συλλογές',
  },
  'collections.saveTo.saved': {
    one: 'Αποθηκεύτηκε σε {count} συλλογή.',
    other: 'Αποθηκεύτηκε σε {count} συλλογές.',
  },
  'collections.bulk.region': 'Επιλεγμένα μέρη',
  'collections.bulk.selected': {
    one: '{count} επιλεγμένο',
    other: '{count} επιλεγμένα',
  },
  'collections.bulk.select': 'Επιλογή: {name}',
  'collections.bulk.cap': {
    one: '{count} επιλεγμένο - το μέγιστο που μπορείτε να επεξεργαστείτε ταυτόχρονα.',
    other:
      '{count} επιλεγμένα - το μέγιστο που μπορείτε να επεξεργαστείτε ταυτόχρονα.',
  },
  'collections.bulk.status': 'Ορισμός κατάστασης',
  'collections.bulk.label': 'Προσθήκη ετικέτας',
  'collections.bulk.noLabels': 'Δεν υπάρχουν ακόμη ετικέτες',
  'collections.bulk.labelFull': {
    one: '{count} μέρος έχει ήδη το μέγιστο αριθμό ετικετών. Δεν άλλαξε τίποτα.',
    other:
      '{count} μέρη έχουν ήδη το μέγιστο αριθμό ετικετών. Δεν άλλαξε τίποτα.',
  },
  'collections.bulk.copy': 'Αντιγραφή σε άλλες συλλογές',
  'collections.bulk.remove': 'Αφαίρεση',
  'collections.bulk.clear': 'Εκκαθάριση επιλογής',
  'collections.bulk.removeConfirm': {
    one: 'Αφαίρεση {count} μέρους από αυτή τη συλλογή; Αυτό δεν αναιρείται.',
    other: 'Αφαίρεση {count} μερών από αυτή τη συλλογή; Αυτό δεν αναιρείται.',
  },
  'collections.bulk.removeConfirmButton': 'Αφαίρεση',
  'collections.bulk.removed': {
    one: 'Αφαιρέθηκε {count} μέρος.',
    other: 'Αφαιρέθηκαν {count} μέρη.',
  },
  'collections.bulk.statusSet': {
    one: 'Η κατάσταση {status} ορίστηκε για {count} μέρος.',
    other: 'Η κατάσταση {status} ορίστηκε για {count} μέρη.',
  },
  'collections.bulk.labelAdded': {
    one: 'Η ετικέτα {label} προστέθηκε σε {count} μέρος.',
    other: 'Η ετικέτα {label} προστέθηκε σε {count} μέρη.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} μέρος δεν ταιριάζει πλέον σε αυτό το φίλτρο.',
    other: '{count} μέρη δεν ταιριάζουν πλέον σε αυτό το φίλτρο.',
  },
  'collections.bulk.removeFailed':
    'Δεν ήταν δυνατή η αφαίρεση αυτών των μερών. Δεν άλλαξε τίποτα. Μπορείτε να δοκιμάσετε ξανά.',
  'collections.bulk.statusFailed':
    'Δεν ήταν δυνατή η αλλαγή της κατάστασης. Δεν άλλαξε τίποτα. Μπορείτε να δοκιμάσετε ξανά.',
  'collections.bulk.labelFailed':
    'Δεν ήταν δυνατή η προσθήκη της ετικέτας. Δεν άλλαξε τίποτα. Μπορείτε να δοκιμάσετε ξανά.',
  'collections.bulk.unconfirmed':
    'Δεν ήταν δυνατή η επιβεβαίωση του αποτελέσματος. Ελέγξτε τη συλλογή πριν δοκιμάσετε ξανά.',
  'collections.filtered.title': 'Τίποτα δεν ταιριάζει σε αυτό το φίλτρο',
  'collections.filtered.body':
    'Επιλέξτε άλλη κατάσταση ή καταργήστε τις ετικέτες με τις οποίες φιλτράρετε.',
  'collections.filtered.reset': 'Επαναφορά φίλτρων',
  'collections.filtered.showing': {
    one: 'Εμφανιζόμενα αποθηκευμένα μέρη: {count}',
    other: 'Εμφανιζόμενα αποθηκευμένα μέρη: {count}',
  },
  'collections.map.label': 'Χάρτης των τοποθεσιών σε αυτή τη συλλογή',
  'collections.map.toggle': 'Χάρτης',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Προσθήκη θέσης στο {name}',
  'collections.map.openFailed':
    'Δεν μπορέσαμε να ανοίξουμε αυτή την τοποθεσία.',
  'collections.list.showMore': 'Εμφάνιση περισσότερων',
  'collections.list.loading': 'Φόρτωση περισσότερων τοποθεσιών',
  'collections.list.retry': 'Δοκιμάστε ξανά',
  'collections.list.loadFailed':
    'Δεν μπορέσαμε να φορτώσουμε περισσότερες τοποθεσίες.',
  'collections.map.empty': {
    one: 'Τοποθεσίες χωρίς θέση ακόμη: {count}',
    other: 'Τοποθεσίες χωρίς θέση ακόμη: {count}',
  },
  'collections.map.partial': {
    one: 'Τοποθεσίες εκτός χάρτη: {count}',
    other: 'Τοποθεσίες εκτός χάρτη: {count}',
  },
  'collections.map.truncated': {
    one: 'Πρώτες καρφίτσες που εμφανίζονται: {count}',
    other: 'Πρώτες καρφίτσες που εμφανίζονται: {count}',
  },
  'collections.list.loaded': {
    one: 'Επιπλέον τοποθεσίες που φορτώθηκαν: {count}',
    other: 'Επιπλέον τοποθεσίες που φορτώθηκαν: {count}',
  },
  'collections.filters.statusGroup': 'Φιλτράρισμα κατά κατάσταση',
  'collections.labels.filterGroup': 'Φιλτράρισμα κατά ετικέτα',
  'collections.labels.panel': 'Ετικέτες αυτής της συλλογής',
  'collections.filtered.hidden': {
    one: 'Αποθηκευμένα μέρη που κρύβονται από το φίλτρο: {count}',
    other: 'Αποθηκευμένα μέρη που κρύβονται από το φίλτρο: {count}',
  },
  'collections.labels.manage': 'Διαχείριση ετικετών',
  'collections.labels.count': {
    one: '{count} ετικέτα',
    other: '{count} ετικέτες',
  },
  'collections.manager.title': 'Ετικέτες',
  'collections.manager.description': {
    one: 'Ομαδοποιήστε τα μέρη αυτής της συλλογής. Κάθε μέρος μπορεί να έχει έως {count} ετικέτα.',
    other:
      'Ομαδοποιήστε τα μέρη αυτής της συλλογής. Κάθε μέρος μπορεί να έχει έως {count} ετικέτες.',
  },
  'collections.manager.empty.title': 'Δεν υπάρχουν ετικέτες ακόμη',
  'collections.manager.empty.body':
    'Η ετικέτα είναι μια δική σας λέξη, όπως «brunch» ή «βροχερή μέρα», που μπορείτε να βάλετε σε οποιοδήποτε μέρος.',
  'collections.manager.name': 'Όνομα ετικέτας',
  'collections.manager.colour': 'Χρώμα',
  'collections.manager.add': 'Προσθήκη ετικέτας',
  'collections.manager.rename': 'Μετονομασία: {name}',
  'collections.manager.save': 'Αποθήκευση',
  'collections.manager.cancel': 'Άκυρο',
  'collections.manager.colourOf': 'Χρώμα ετικέτας: {name}',
  'collections.manager.duplicate':
    'Υπάρχει ήδη ετικέτα με αυτό το όνομα σε αυτή τη συλλογή.',
  'collections.manager.limit': {
    one: 'Αυτή η συλλογή έχει ήδη {count} ετικέτα, το μέγιστο δυνατό.',
    other: 'Αυτή η συλλογή έχει ήδη {count} ετικέτες, το μέγιστο δυνατό.',
  },
  'collections.manager.deleteLabel': 'Διαγραφή: {name}',
  'collections.manager.deleteBody': {
    one: 'Η ετικέτα {name} υπάρχει σε {count} αποθηκευμένο μέρος. Με τη διαγραφή θα αφαιρεθεί από αυτό· το μέρος παραμένει.',
    other:
      'Η ετικέτα {name} υπάρχει σε {count} αποθηκευμένα μέρη. Με τη διαγραφή θα αφαιρεθεί από αυτά· τα μέρη παραμένουν.',
  },
  'collections.manager.deleteConfirm': 'Διαγραφή ετικέτας',
  'collections.manager.deleteCancel': 'Διατήρηση ετικέτας',
  'collections.manager.saved': 'Η ετικέτα αποθηκεύτηκε',
  'collections.manager.deleted': 'Η ετικέτα διαγράφηκε',
  'collections.manager.error':
    'Η αλλαγή στην ετικέτα δεν επιβεβαιώθηκε. Ελέγξτε τις ετικέτες πριν δοκιμάσετε ξανά.',
  'collections.manager.retry': 'Δοκιμάστε ξανά',
  'collections.manager.nameRequired': 'Δώστε ένα όνομα στην ετικέτα.',
  'collections.manager.nameTooLong': {
    one: 'Μέγιστο μήκος ονόματος ετικέτας σε χαρακτήρες: {count}',
    other: 'Μέγιστο μήκος ονόματος ετικέτας σε χαρακτήρες: {count}',
  },
  'collections.placeLabels.button': 'Ετικέτες',
  'collections.placeLabels.trigger': 'Ετικέτες για {place}',
  'collections.placeLabels.hiddenNow':
    'Το {place} δεν ταιριάζει πλέον στο φίλτρο ετικετών και κρύβεται',
  'collections.placeLabels.none':
    'Δεν υπάρχουν ετικέτες ακόμη. Δημιουργήστε μία από τη «Διαχείριση ετικετών».',
  'collections.placeLabels.full': {
    one: 'Ένα μέρος μπορεί να έχει έως {count} ετικέτα.',
    other: 'Ένα μέρος μπορεί να έχει έως {count} ετικέτες.',
  },
  'collections.placeLabels.saved': 'Οι ετικέτες του {place} ενημερώθηκαν',
  'collections.placeLabels.error':
    'Οι ετικέτες του {place} δεν επιβεβαιώθηκαν. Ελέγξτε τις πριν δοκιμάσετε ξανά.',
  'collections.placeLabels.retry': 'Δοκιμάστε ξανά',
  'collections.card.noLocation': 'Δεν καταγράφηκε τοποθεσία',
  'collections.card.noPrice': 'Δεν αναφέρεται τιμή',
  'collections.card.website': 'Ιστότοπος',
  'collections.actions.trigger': 'Ενέργειες για {name}',
  'collections.actions.edit': 'Επεξεργασία λεπτομερειών',
  'collections.actions.delete': 'Διαγραφή συλλογής…',
  'collections.edit.title': 'Επεξεργασία συλλογής',
  'collections.edit.name': 'Όνομα',
  'collections.edit.description': 'Περιγραφή',
  'collections.edit.colour': 'Χρώμα',
  'collections.edit.submit': 'Αποθήκευση αλλαγών',
  'collections.edit.saving': 'Αποθήκευση',
  'collections.edit.cancel': 'Άκυρο',
  'collections.edit.saved': 'Η συλλογή ενημερώθηκε',
  'collections.edit.errorTitle': 'Δεν ήταν δυνατή η αποθήκευση',
  'collections.edit.error':
    'Η αποθήκευση δεν επιβεβαιώθηκε. Ελέγξτε τη συλλογή πριν δοκιμάσετε ξανά.',
  'collections.edit.nameRequired': 'Δώστε ένα όνομα στη συλλογή.',
  'collections.edit.nameTooLong': {
    one: 'Μέγιστο μήκος ονόματος σε χαρακτήρες: {count}',
    other: 'Μέγιστο μήκος ονόματος σε χαρακτήρες: {count}',
  },
  'collections.edit.currentColour': 'Τρέχον χρώμα',
  'collections.discard.title': 'Να απορριφθούν οι αλλαγές;',
  'collections.discard.confirm': 'Απόρριψη',
  'collections.discard.keep': 'Συνέχεια επεξεργασίας',
  'collections.add.button': 'Προσθήκη τοποθεσίας',
  'collections.add.title': 'Προσθήκη τοποθεσίας',
  'collections.add.name': 'Όνομα',
  'collections.add.city': 'Πόλη',
  'collections.add.country': 'Χώρα',
  'collections.add.address': 'Διεύθυνση',
  'collections.add.website': 'Ιστότοπος',
  'collections.add.phone': 'Τηλέφωνο',
  'collections.add.notes': 'Σημειώσεις',
  'collections.add.price': 'Τιμή',
  'collections.add.currency': 'Νόμισμα',
  'collections.add.position': 'Θέση (προαιρετικά)',
  'collections.add.position.hint':
    'Επικολλήστε μια θέση από έναν χάρτη: συμπληρώνονται και τα δύο πεδία.',
  'collections.add.latitude': 'Γεωγραφικό πλάτος',
  'collections.add.longitude': 'Γεωγραφικό μήκος',
  'collections.add.position.pair':
    'Εισαγάγετε και το γεωγραφικό πλάτος και το μήκος ή αφήστε και τα δύο κενά.',
  'collections.add.name.required': 'Εισαγάγετε ένα όνομα.',
  'collections.add.name.tooLong': {
    one: 'Χρησιμοποιήστε το πολύ {count} χαρακτήρες.',
    other: 'Χρησιμοποιήστε το πολύ {count} χαρακτήρες.',
  },
  'collections.add.price.invalid': 'Εισαγάγετε έγκυρη τιμή.',
  'collections.add.currency.required': 'Επιλέξτε νόμισμα για αυτή την τιμή.',
  'collections.add.website.invalid':
    'Εισαγάγετε διεύθυνση ιστού που ξεκινά με https://.',
  'collections.add.latitude.range':
    'Το γεωγραφικό πλάτος πρέπει να είναι από -90 έως 90.',
  'collections.add.longitude.range':
    'Το γεωγραφικό μήκος πρέπει να είναι από -180 έως 180.',
  'collections.add.save': 'Αποθήκευση τοποθεσίας',
  'collections.add.saved': 'Η τοποθεσία {name} προστέθηκε σε αυτή τη συλλογή.',
  'collections.add.failed':
    'Δεν ήταν δυνατή η αποθήκευση αυτής της τοποθεσίας. Τα στοιχεία σας παραμένουν εδώ.',
  'collections.add.unconfirmed':
    'Δεν ήταν δυνατό να επιβεβαιωθεί ότι η τοποθεσία αποθηκεύτηκε. Ελέγξτε τη συλλογή πριν την προσθέσετε ξανά.',
  'collections.sheet.close': 'Κλείσιμο',
  'collections.sheet.edit': 'Επεξεργασία',
  'collections.sheet.cancelEdit': 'Ακύρωση επεξεργασίας',
  'collections.sheet.remove': 'Αφαίρεση τοποθεσίας',
  'collections.sheet.removeHint':
    'Μόνο ο/η {owner} ή ένας διαχειριστής μπορεί να αφαιρέσει τοποθεσίες.',
  'collections.sheet.removeHintAdminOnly':
    'Μόνο ένας διαχειριστής μπορεί να αφαιρέσει τοποθεσίες.',
  'collections.sheet.save': 'Αποθήκευση αλλαγών',
  'collections.sheet.notes': 'Σημειώσεις',
  'collections.sheet.noNotes': 'Δεν υπάρχουν σημειώσεις ακόμη',
  'collections.sheet.phone': 'Τηλέφωνο',
  'collections.sheet.website': 'Ιστότοπος',
  'collections.sheet.savedBy': 'Αποθηκεύτηκε από {name}',
  'collections.sheet.provenance': 'Αποθηκεύτηκε από {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Αποθηκεύτηκε από {trip}',
  'collections.sheet.provenance.unknown': 'Αποθηκεύτηκε από ένα ταξίδι',
  'collections.sheet.saved': 'Οι αλλαγές αποθηκεύτηκαν.',
  'collections.sheet.failed':
    'Δεν ήταν δυνατή η αποθήκευση των αλλαγών. Τα στοιχεία σας παραμένουν εδώ.',
  'collections.sheet.unconfirmed':
    'Δεν ήταν δυνατό να επιβεβαιωθεί ότι οι αλλαγές αποθηκεύτηκαν. Ελέγξτε την τοποθεσία πριν προσπαθήσετε ξανά.',
  'collections.sheet.removeConfirm':
    'Να αφαιρεθεί η τοποθεσία {name} από αυτή τη συλλογή; Δεν μπορεί να αναιρεθεί.',
  'collections.sheet.removeConfirmButton': 'Αφαίρεση',
  'collections.sheet.removed':
    'Η τοποθεσία {name} αφαιρέθηκε από αυτή τη συλλογή.',
  'collections.sheet.removeFailed':
    'Δεν ήταν δυνατή η αφαίρεση αυτής της τοποθεσίας. Δεν άλλαξε τίποτα.',
  'collections.sheet.removeUnconfirmed':
    'Δεν ήταν δυνατό να επιβεβαιωθεί ότι η τοποθεσία αφαιρέθηκε. Ελέγξτε τη συλλογή.',
  'collections.delete.title': 'Διαγραφή του {name};',
  'collections.delete.loading': 'Φόρτωση περιεχομένου συλλογής',
  'collections.delete.loadErrorTitle':
    'Δεν ήταν δυνατός ο έλεγχος της συλλογής',
  'collections.delete.loadError':
    'Δεν ήταν δυνατή η ανάγνωση της τρέχουσας συλλογής. Δοκιμάστε ξανά.',
  'collections.delete.retry': 'Δοκιμάστε ξανά',
  'collections.delete.places': {
    one: 'Αποθηκευμένα μέρη: {count}',
    other: 'Αποθηκευμένα μέρη: {count}',
  },
  'collections.delete.labels': {
    one: 'Ετικέτες: {count}',
    other: 'Ετικέτες: {count}',
  },
  'collections.delete.irreversible':
    'Αυτό δεν αναιρείται. Τα αποθηκευμένα μέρη και οι ετικέτες διαγράφονται μαζί με τη συλλογή. Τα μέρη στα ταξίδια σας δεν επηρεάζονται.',
  'collections.delete.typeName':
    'Πληκτρολογήστε το όνομα της συλλογής για διαγραφή.',
  'collections.delete.nameLabel': 'Όνομα συλλογής',
  'collections.delete.nameNeeded':
    'Αυτή η συλλογή περιέχει πλέον αποθηκευμένα μέρη. Πληκτρολογήστε το όνομά της για διαγραφή.',
  'collections.delete.confirm': 'Διαγραφή συλλογής',
  'collections.delete.deleting': 'Γίνεται διαγραφή',
  'collections.delete.cancel': 'Άκυρο',
  'collections.delete.deleted': 'Η συλλογή διαγράφηκε',
  'collections.delete.error':
    'Η διαγραφή δεν επιβεβαιώθηκε. Ελέγξτε τη συλλογή και δοκιμάστε ξανά.',
  'collections.statusPicker.trigger':
    '{place}: κατάσταση {status}. Αλλαγή κατάστασης',
  'collections.statusPicker.legend': 'Κατάσταση του {place}',
  'collections.statusPicker.saved': '{place}: η κατάσταση ορίστηκε σε {status}',
  'collections.statusPicker.hiddenNow':
    'Το {place} έχει πλέον κατάσταση {status} και κρύβεται από το φίλτρο',
  'collections.statusPicker.error':
    'Η κατάσταση του {place} δεν επιβεβαιώθηκε. Ελέγξτε την πριν δοκιμάσετε ξανά.',
  'collections.statusPicker.retry': 'Δοκιμάστε ξανά',

  'collections.edit.retry': 'Δοκιμάστε ξανά',
  'files.readOnly.title': 'Αρχεία μόνο για ανάγνωση',
  'files.readOnly.role':
    'Μόνο οι ιδιοκτήτες και οι συντάκτες του ταξιδιού μπορούν να ανεβάζουν, να μετονομάζουν ή να διαγράφουν αρχεία. Μπορείς ακόμα να τα κατεβάζεις.',
  'files.readOnly.archived':
    'Αυτό το ταξίδι είναι αρχειοθετημένο, οπότε τα αρχεία είναι μόνο για ανάγνωση. Μπορείτε ακόμη να τα κατεβάσετε. Επαναφέρετε το ταξίδι για να τα αλλάξετε.',
  'lists.readOnly.role':
    'Μπορείτε να διαβάσετε αυτές τις λίστες. Μόνο ο ιδιοκτήτης του ταξιδιού και οι συντάκτες μπορούν να τις αλλάξουν.',
  'lists.readOnly.archived':
    'Αυτό το ταξίδι είναι αρχειοθετημένο, οπότε οι λίστες είναι μόνο για ανάγνωση. Επαναφέρετε το ταξίδι για να τις αλλάξετε.',
  'vacay.kind.vacation': 'Άδεια',
  'vacay.kind.half_day': 'Μισή ημέρα άδειας',
  'vacay.kind.sick': 'Αναρρωτική άδεια',
  'vacay.kind.remote': 'Εργασία εξ αποστάσεως',
  'vacay.kind.holiday': 'Επίσημη αργία',
  'vacay.kind.other': 'Άλλο',
  'vacay.kind.cost.full': 'Χρησιμοποιεί 1 ημέρα από το υπόλοιπό σας',
  'vacay.kind.cost.half': 'Χρησιμοποιεί μισή ημέρα από το υπόλοιπό σας',
  'vacay.kind.cost.none': 'Δεν χρησιμοποιεί το υπόλοιπό σας',
  'vacay.day.clear': 'Καθαρισμός ημέρας',
  'vacay.day.choose': 'Επιλέξτε είδος απουσίας',
  'vacay.day.retry': 'Δοκιμάστε ξανά',
  'vacay.day.title': 'Σήμανση {date}',
  'vacay.day.cleared': 'Η {date} καθαρίστηκε.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Ο ελεύθερος χρόνος μου: τα Σαββατοκύριακα είναι αποκλεισμένα σε αυτό το πλάνο.',
  'vacay.day.blocked.company':
    'Ο ελεύθερος χρόνος μου: οι εταιρικές αργίες είναι αποκλεισμένες σε αυτό το πλάνο.',
  'vacay.day.failed':
    'Δεν αποθηκεύτηκε η {date}. Εμφανίζεται η τελευταία αποθηκευμένη καταχώριση.',
  'vacay.grid.empty': 'Καμία σήμανση το {year}',
  'vacay.grid.gesture': 'Επιλέξτε μια ημέρα για να σημειώσετε απουσία.',
  'vacay.grid.today': 'Μετάβαση στο σήμερα',
  'vacay.grid.start': 'Μετάβαση στην αρχή του έτους',
  'vacay.grid.help':
    'Τα βέλη αλλάζουν ημέρα ή εβδομάδα, τα Page Up και Page Down μήνα, τα Home και End οδηγούν στα άκρα της εβδομάδας. Επιλέξτε ημέρα.',
  'vacay.grid.others': 'Άλλοι απόντες ταξιδιώτες: {value}',
  'vacay.legend.title': 'Υπόμνημα',
  'vacay.legend.company': 'Εταιρική αργία',
  'vacay.legend.other': 'Κάποιος άλλος απουσιάζει',
  'vacay.legend.weekend': 'Σαββατοκύριακο',
  'collections.leave.title': 'Έξοδος χωρίς αποθήκευση;',
  'collections.leave.body': 'Οι αλλαγές στη συλλογή σας θα χαθούν.',
  'collections.leave.stay': 'Παραμονή',
  'collections.leave.discard': 'Απόρριψη και έξοδος',
  'lists.page.error': 'Οι λίστες δεν φορτώθηκαν',
  'lists.page.noItems': 'Δεν υπάρχουν στοιχεία ακόμα',
  'lists.page.packedOf': '{done} από {total} συσκευασμένα',
  'lists.stat.packed': 'Συσκευασμένα',
  'lists.stat.ofTotal': 'από {total}',
  'lists.stat.nothingYet': 'Δεν υπάρχει τίποτα στις λίστες ακόμα',
  'lists.stat.percentOfEverything': '{percent} από όλα',
  'lists.stat.lists': 'Λίστες',
  'lists.stat.sharedList': {
    one: '{count} κοινή λίστα',
    other: '{count} κοινές λίστες',
  },
  'lists.stat.packWeight': 'Βάρος αποσκευών',
  'lists.stat.noWeights': 'Δεν έχει καταγραφεί βάρος',
  'lists.stat.heaviest': 'το βαρύτερο: {name}',
  'lists.stat.stillOpen': 'Ακόμα ανοιχτά',
  'lists.stat.everythingPacked': 'Όλα συσκευασμένα',
  'lists.stat.waitingToBeTicked': 'Στοιχεία που περιμένουν να σημειωθούν',
  'lists.progress.everything': 'Όλα, σε όλες τις λίστες',
} satisfies TranslationOf<typeof En>

export default messages
