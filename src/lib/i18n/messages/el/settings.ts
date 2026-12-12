/**
 * Everything the settings module says, in Greek.
 *
 * Made from `../en/settings.ts` and from nothing else. `docs/SPEC.md` §1 and
 * §8.9 forbid deriving a catalogue from the reference project's AGPL
 * translations, so every sentence here was written against our English source.
 *
 * **A plan's name is a word, not a mark.** `billing.plan.<id>.name` is
 * translated like any other noun here, because the id — `free`, `solo`, `crew`
 * — is what `src/lib/plans.ts`, Polar and the invoice carry, and no reader ever
 * sees it. `Polar`, `PDF` and `Face ID` stay as they are: a company, a format
 * and a trademark.
 *
 * **A language is never named in English**, and never named here either: all
 * twenty-three come from the frozen registry in `src/lib/i18n/locales.ts`, so no
 * key below spells one. Currency *names* are translated; the ISO code beside
 * them is derived in the route.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'Ιστορικό εκδόσεων',
  'nav.releases.hint': 'Δείτε τις βελτιώσεις',
  'releases.title': 'Ιστορικό εκδόσεων',
  'releases.description':
    'Βελτιώσεις και διορθώσεις που κυκλοφόρησαν στο planned.travel.',
  'releases.version': 'Έκδοση {version}',
  'releases.shipped': 'Κυκλοφόρησε στις {date}',
  'releases.updated': 'Οι σημειώσεις ενημερώθηκαν στις {date}',
  'releases.features': 'Βελτιώσεις',
  'releases.fixes': 'Διορθώσεις',
  'releases.empty.title': 'Δεν υπάρχουν ακόμη σημειώσεις έκδοσης',
  'releases.empty.body':
    'Εδώ θα εμφανίζονται οι δημοσιευμένες βελτιώσεις και διορθώσεις.',
  'releases.error':
    'Δεν ήταν δυνατή η φόρτωση του ιστορικού εκδόσεων. Δοκιμάστε ξανά.',
  'releases.olderError':
    'Δεν ήταν δυνατή η φόρτωση παλαιότερων εκδόσεων. Η τρέχουσα λίστα παραμένει διαθέσιμη.',
  'releases.retry': 'Δοκιμάστε ξανά',
  'releases.loading': 'Φόρτωση ιστορικού εκδόσεων…',
  'releases.older': 'Εμφάνιση παλαιότερων εκδόσεων',
  'releases.fallback': 'Αυτές οι σημειώσεις είναι διαθέσιμες στα αγγλικά.',
  'releases.loaded': {
    one: 'Παλαιότερες εκδόσεις που φορτώθηκαν: {value}.',
    other: 'Παλαιότερες εκδόσεις που φορτώθηκαν: {value}.',
  },

  'workspace.invite.invite': 'Πρόσκληση',
  'workspace.invite.resend': 'Επαναποστολή',
  'workspace.invite.revoke': 'Ανάκληση',
  'workspace.invite.confirm': 'Ανάκληση πρόσκλησης',
  'workspace.invite.expired': 'Έληξε',
  'workspace.invite.by': 'Πρόσκληση από {name}',
  'workspace.invite.sent': 'Η πρόσκληση στάλθηκε',
  'workspace.invite.revoked': 'Η πρόσκληση ανακλήθηκε',
  'workspace.invite.delivery':
    'Η πρόσκληση αποθηκεύτηκε, αλλά η αποστολή email απέτυχε. Στείλτε την ξανά.',
  'workspace.invite.duplicate':
    'Υπάρχει ήδη εκκρεμής πρόσκληση. Στείλτε την ξανά.',
  'workspace.invite.existing':
    'Αυτό το άτομο είναι ήδη μέλος του χώρου εργασίας.',
  'workspace.invite.failed':
    'Η πρόσκληση δεν είναι διαθέσιμη. Ανανεώστε τη λίστα και δοκιμάστε ξανά.',
  'workspace.invite.reload': 'Ανανέωση προσκλήσεων',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Λογαριασμός',
  'page.title': 'Ρυθμίσεις',
  'page.description':
    'Όλα για εσάς, τον χώρο εργασίας σας και τη συμπεριφορά του planned.travel',
  'page.error': 'Οι ρυθμίσεις δεν φόρτωσαν',

  'nav.label': 'Ενότητες ρυθμίσεων',
  'nav.profile': 'Προφίλ',
  'nav.profile.hint': 'Εσείς, ημερομηνίες και ποσά',
  'nav.language': 'Γλώσσα',
  'nav.language.hint': 'Η γλώσσα που μιλά κάθε οθόνη',
  'nav.appearance': 'Εμφάνιση',
  'nav.appearance.hint': 'Θέμα, κίνηση και χάρτης',
  'nav.security': 'Ασφάλεια',
  'nav.security.hint': 'Κωδικός, δύο παράγοντες, κλειδιά',
  'nav.notifications': 'Ειδοποιήσεις',
  'nav.notifications.hint': 'Εισερχόμενα, email και κινητό',
  'nav.workspace': 'Χώρος εργασίας',
  'nav.workspace.hint': 'Μέλη και κοινές προεπιλογές',
  'nav.admin': 'Κονσόλα χώρου εργασίας',
  'nav.admin.hint': 'Μέλη, προσκλήσεις και πρόσφατη δραστηριότητα',
  'nav.billing': 'Χρεώσεις',
  'nav.billing.hint': 'Πλάνο, θέσεις και αποδείξεις',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Αποθήκευση αλλαγών',
  'error.retryBody':
    'Τίποτα δεν χάθηκε. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'role.owner': 'Ιδιοκτήτης',
  'role.admin': 'Διαχειριστής',
  'role.member': 'Μέλος',

  /* -------------------------------------------------- regional option labels */
  /* The trigger this sits in truncates at 206px. Measured against its own
     computed font: the literal genitive «Του χώρου εργασίας» reached 220px on
     the longest sample date, past even English's own 217px. «Κοινή προεπιλογή»
     is the phrase this catalogue already uses for the same idea in
     `nav.workspace.hint`, and it lands at 206px. */
  'regional.workspaceDefault': 'Κοινή προεπιλογή — {value}',
  'regional.currency.AUD': 'Δολάριο Αυστραλίας',
  'regional.currency.CAD': 'Δολάριο Καναδά',
  'regional.currency.CHF': 'Φράγκο Ελβετίας',
  'regional.currency.EUR': 'Ευρώ',
  'regional.currency.GBP': 'Λίρα Αγγλίας',
  'regional.currency.JPY': 'Γιεν Ιαπωνίας',
  'regional.currency.PLN': 'Ζλότι Πολωνίας',
  'regional.currency.SEK': 'Κορόνα Σουηδίας',
  'regional.currency.USD': 'Δολάριο ΗΠΑ',
  'regional.distance.metric': 'Χιλιόμετρα',
  'regional.distance.imperial': 'Μίλια',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Το προφίλ σας δεν φόρτωσε',
  'profile.account.title': 'Ο λογαριασμός σας',
  'profile.account.description':
    'Το όνομα και το email σας έρχονται από τον λογαριασμό με τον οποίο συνδέεστε.',
  'profile.email.verified': 'Email επιβεβαιωμένο',
  'profile.email.unverified': 'Email μη επιβεβαιωμένο',
  'profile.twoFactor.on': 'Δύο παράγοντες ενεργοί',
  'profile.figure.workspace': 'Χώρος εργασίας',
  'profile.figure.role': 'Ρόλος',
  'profile.figure.joined': 'Μέλος από',
  'profile.figure.joinedUnknown': 'Δεν έχει καταγραφεί',
  'profile.regional.title': 'Ημερομηνίες, ποσά και μονάδες',
  'profile.regional.description':
    'Αυτά υπερισχύουν των προεπιλογών του χώρου εργασίας μόνο για εσάς. Αφήστε ένα στην προεπιλογή και ακολουθεί τον χώρο εργασίας.',
  'profile.regional.saving': 'Αποθηκεύονται οι προτιμήσεις σας',
  'profile.regional.saved': 'Οι προτιμήσεις σας αποθηκεύτηκαν',
  'profile.regional.saveFailed': 'Οι προτιμήσεις σας δεν αποθηκεύτηκαν',
  'profile.language.label': 'Γλώσσα',
  'profile.language.hint':
    'Επιλέγεται σε δική της οθόνη, όπου κάθε γλώσσα είναι γραμμένη στη δική της γραφή.',
  'profile.language.action': 'Αλλαγή',
  'profile.timezone.label': 'Ζώνη ώρας',
  'profile.timezone.hint':
    'Οι ώρες αναχώρησης και άφιξης εμφανίζονται με βάση αυτήν.',
  'profile.currency.label': 'Νόμισμα',
  'profile.currency.hint':
    'Τα νέα ταξίδια ξεκινούν σε αυτό το νόμισμα· κάθε ταξίδι μπορεί να το αλλάξει.',
  'profile.dateFormat.label': 'Μορφή ημερομηνίας',
  'profile.weekStart.label': 'Η εβδομάδα ξεκινά',
  'profile.weekStart.hint':
    'Ισχύει για κάθε ημερολόγιο, μαζί με το ετήσιο πλέγμα των αδειών.',
  'profile.distance.label': 'Απόσταση',

  /* --------------------------------------------------------------- language */
  'language.error': 'Οι ρυθμίσεις γλώσσας δεν φόρτωσαν',
  'language.section.title': 'Γλώσσα',
  'language.section.description':
    'Κάθε οθόνη, κάθε κουμπί και κάθε ημερομηνία διαβάζεται στη γλώσσα που διαλέγετε εδώ — είκοσι τρεις γλώσσες, καθεμιά γραμμένη στη δική της γραφή.',
  'language.label': 'Διαλέξτε γλώσσα',
  'language.followWorkspace': 'Ακολούθησε τον χώρο εργασίας',
  'language.state.yours': 'Η γλώσσα σας',
  'language.state.workspace': 'Από τον χώρο εργασίας',
  'language.state.hint.override':
    'Δική σας επιλογή. Ισχύει μόνο για εσάς, σε κάθε συσκευή από την οποία συνδέεστε.',
  'language.state.hint.workspace':
    'Δεν έχετε δική σας γλώσσα, οπότε διαβάζετε ό,τι έχει ρυθμιστεί στον χώρο εργασίας. Ένας ιδιοκτήτης ή διαχειριστής μπορεί να το αλλάξει από την ενότητα Χώρος εργασίας.',
  'language.saved': 'Το planned.travel μιλά τώρα {language}',
  'language.saveFailed': 'Η γλώσσα σας δεν άλλαξε',
  'language.saveFailedBody':
    'Τίποτα δεν χάθηκε και συνεχίζετε να διαβάζετε {language}. Ελέγξτε τη σύνδεσή σας και διαλέξτε ξανά.',
  'language.reload.title': 'Η γλώσσα σας αποθηκεύτηκε',
  'language.reload.body':
    'Αυτή η σελίδα δεν πρόλαβε να γυρίσει στα {language}. Φορτώστε την ξανά για να διαβάσετε το προϊόν στη νέα σας γλώσσα.',
  'language.sample.title': 'Πώς θα διαβάζονται ημερομηνίες και αριθμοί',
  'language.sample.description':
    'Οι ίδιες τρεις τιμές, γραμμένες όπως τις γράφει αυτή η γλώσσα.',
  'language.sample.date': 'Μια ημερομηνία',
  'language.sample.number': 'Ένας αριθμός',
  'language.sample.money': 'Ένα ποσό',
  'language.legal':
    'Οι όροι και η δήλωση απορρήτου δημοσιεύονται μόνο στα αγγλικά. Όλα τα άλλα στο προϊόν είναι μεταφρασμένα.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Διάταξη',
  'appearance.layout.label': 'Ευρεία διάταξη',
  'appearance.layout.hint':
    'Χρησιμοποιήστε όλο το πλάτος της εφαρμογής και ευθυγραμμίστε τα γραφικά στοιχεία του πίνακα με το επόμενο ταξίδι. Αποθηκεύεται μόνο σε αυτό το πρόγραμμα περιήγησης.',
  'appearance.error': 'Η εμφάνιση δεν φόρτωσε',
  'appearance.theme.title': 'Θέμα',
  'appearance.theme.description':
    'Και τα δύο θέματα είναι σχεδιασμένα, όχι αντεστραμμένα. Διαλέξτε αυτό που διαβάζετε πιο άνετα.',
  'appearance.theme.light': 'Φωτεινό',
  'appearance.theme.lightHint': 'Ζεστό χαρτί, όλη μέρα',
  'appearance.theme.dark': 'Σκούρο',
  'appearance.theme.darkHint': 'Ζεστό ανθρακί, ποτέ μαύρο',
  'appearance.theme.system': 'Σύστημα',
  'appearance.theme.systemHint': 'Ακολουθεί τη συσκευή',
  'appearance.theme.showing': 'Τώρα εμφανίζεται η {palette} παλέτα.',
  'appearance.theme.showingSystem':
    'Τώρα εμφανίζεται η {palette} παλέτα, ακολουθώντας τη συσκευή σας.',
  'appearance.palette.light': 'φωτεινή',
  'appearance.palette.dark': 'σκούρα',
  'appearance.motion.title': 'Κίνηση και χάρτες',
  'appearance.motion.label': 'Λιγότερη κίνηση',
  'appearance.motion.hint':
    'Περιορίζει τις κινήσεις εισόδου σε ένα απλό σβήσιμο. Η αντίστοιχη ρύθμιση του λειτουργικού σας τηρείται πάντα κι αυτή.',
  'appearance.map.label': 'Στιλ χάρτη',
  'appearance.map.hint': 'Ο βασικός χάρτης στον σχεδιασμό και στον άτλαντα.',
  'appearance.map.workspace': 'Ακολούθησε τον χώρο εργασίας',
  'appearance.map.workspaceHint':
    'Ό,τι έχει επιλέξει ο ιδιοκτήτης του χώρου εργασίας.',
  'appearance.map.auto': 'Αυτόματο',
  'appearance.map.autoHint': 'Ακολουθεί το φωτεινό ή σκούρο θέμα σου.',
  'appearance.map.paper': 'Χαρτί',
  'appearance.map.paperHint': 'Ζεστό και φωτεινό, σε όποιο θέμα κι αν είσαι.',
  'appearance.map.charcoal': 'Ανθρακί',
  'appearance.map.charcoalHint': 'Ζεστό και σκούρο, σε όποιο θέμα κι αν είσαι.',
  'appearance.map.quiet': 'Ήσυχο',
  'appearance.map.quietHint':
    'Χωρίς ονόματα δρόμων, ώστε να ξεχωρίζουν πρώτες οι πινέζες σου.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Σε κοινόχρηστη οθόνη',
  'appearance.privacy.codesLabel':
    'Απόκρυψη των κωδικών επιβεβαίωσης μέχρι να τους ζητήσω',
  'appearance.privacy.codesHint':
    'Οι κωδικοί κράτησης και οι αριθμοί επιβεβαίωσης παραμένουν καλυμμένοι στις κρατήσεις και στις μετακινήσεις, μέχρι να κάνετε κλικ ή να τους πατήσετε, και καλύπτονται ξανά μόλις προχωρήσετε αλλού. Οι τιμές δεν κρύβονται ποτέ.',
  'appearance.saveFailed': 'Η αλλαγή δεν αποθηκεύτηκε',
  'appearance.saveFailedBody':
    'Φαίνεται εδώ, αλλά η επόμενη συσκευή από την οποία θα συνδεθείτε δεν θα την έχει.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Η ασφάλεια δεν φόρτωσε',
  'security.unverified.title': 'Το email σας δεν έχει επιβεβαιωθεί ακόμη',
  'security.unverified.body':
    'Οι επαναφορές κωδικού και οι προσκλήσεις σε ταξίδια στέλνονται στο {email}. Η επιβεβαίωση είναι αυτό που αποδεικνύει ότι η διεύθυνση είναι δική σας.',
  'security.unverified.action': 'Στείλτε ξανά τον σύνδεσμο',
  'security.signin.title': 'Σύνδεση',
  'security.signin.description':
    'Πώς αποδεικνύετε ότι είστε εσείς. Οι δύο παράγοντες και τα κλειδιά πρόσβασης είναι και τα δύο ισχυρότερα από έναν κωδικό μόνο.',
  'security.email.label': 'Διεύθυνση email',
  'security.email.verified': 'Επιβεβαιωμένη',
  'security.email.unverified': 'Μη επιβεβαιωμένη',
  'security.password.label': 'Κωδικός',
  'security.password.hint':
    'Αλλάξτε τον όποτε θέλετε — θα λάβετε σύνδεσμο μιας χρήσης αντί να σας ζητηθεί ο παλιός.',
  'security.password.action': 'Αλλαγή κωδικού',
  'security.twoFactor.label': 'Ταυτοποίηση δύο παραγόντων',
  'security.twoFactor.onHint':
    'Ζητείται κωδικός από την εφαρμογή όταν συνδέεστε με email και κωδικό πρόσβασης, εκτός αν εμπιστεύεστε αυτό το πρόγραμμα περιήγησης.',
  'security.twoFactor.offHint':
    'Προσθέστε έναν εξαψήφιο κωδικό από εφαρμογή ταυτοποίησης πάνω από τον κωδικό σας.',
  'security.twoFactor.on': 'Ενεργό',
  'security.twoFactor.off': 'Ανενεργό',
  'security.twoFactor.manage': 'Διαχείριση',
  'security.twoFactor.enable': 'Ενεργοποίηση',
  'security.passkeys.label': 'Κλειδιά πρόσβασης',
  'security.passkeys.hint':
    'Συνδεθείτε με το δακτυλικό αποτύπωμα, το πρόσωπό σας ή ένα κλειδί ασφαλείας, χωρίς να πληκτρολογήσετε τίποτα.',
  'security.passkeys.action': 'Διαχείριση κλειδιών πρόσβασης',
  'security.session.title': 'Αυτή η συνεδρία',
  'security.session.description':
    'Το πρόγραμμα περιήγησης στο οποίο τα διαβάζετε αυτά.',
  'security.session.label': 'Συνδεδεμένοι ως',
  'security.session.expires': 'Λήγει {date}',
  'security.session.expiresSoon': 'σύντομα',
  'security.session.noExpiry': 'Δεν έχει καταγραφεί λήξη',
  'security.signOut.label': 'Αποσύνδεση',
  'security.signOut.hint':
    'Τερματίζει αυτή τη συνεδρία και σας γυρίζει στη σελίδα σύνδεσης. Οι άλλες συσκευές μένουν συνδεδεμένες.',
  'security.signOut.pending': 'Αποσυνδέεστε',
  'security.signOut.failed': 'Δεν αποσυνδεθήκατε',
  'security.signOut.failedBody': 'Ελέγξτε τη σύνδεσή σας και ξαναδοκιμάστε.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Οι ρυθμίσεις ειδοποιήσεων δεν φόρτωσαν',
  'notifications.title': 'Ειδοποιήσεις',
  'notifications.description':
    'Κάθε διακόπτης ισχύει μόνο για εσάς. Κλείνοντας έναν δεν σταματά το γεγονός — σταματά μόνο το να σας το πούμε.',
  'notifications.caption': 'Ποιες ειδοποιήσεις φτάνουν σε κάθε κανάλι',
  'notifications.event': 'Γεγονός',
  'notifications.switch': '{event} μέσω {channel}',
  'notifications.saveFailed': 'Η προτίμηση δεν αποθηκεύτηκε',
  'notifications.saveFailedBody':
    'Ο διακόπτης γύρισε πίσω. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'notifications.channel.in_app': 'Στην εφαρμογή',
  'notifications.channel.in_app.hint': 'Το κουδούνι στην πάνω μπάρα',
  'notifications.channel.email': 'Ηλ. ταχυδρομείο',
  'notifications.channel.email.hint': 'Στέλνεται στη διεύθυνση σύνδεσής σας',
  'notifications.channel.push': 'Στη συσκευή',
  'notifications.channel.push.hint': 'Στις συσκευές όπου το επιτρέψατε',
  'notifications.event.trip.invited': 'Προσκλήσεις σε ταξίδια',
  'notifications.event.trip.invited.hint':
    'Κάποιος σας προσθέτει σε ταξίδι που σχεδιάζει.',
  'notifications.event.trip.updated': 'Αλλαγές προγράμματος',
  'notifications.event.trip.updated.hint':
    'Μια ημέρα, μια στάση ή μια ημερομηνία μετακινείται σε ταξίδι σας.',
  'notifications.event.trip.starting_soon': 'Υπενθυμίσεις αναχώρησης',
  'notifications.event.trip.starting_soon.hint':
    'Ένα σκούντημα τις ημέρες πριν ξεκινήσει ένα ταξίδι.',
  'notifications.event.reservation.reminder': 'Υπενθυμίσεις κρατήσεων',
  'notifications.event.reservation.reminder.hint':
    'Μια διαμονή, ένα τραπέζι ή ένα εισιτήριο πλησιάζει.',
  'notifications.event.expense.added': 'Νέα έξοδα',
  'notifications.event.expense.added.hint':
    'Κάποιος καταγράφει χρήματα σε κοινό ταξίδι.',
  'notifications.event.expense.settled': 'Εξοφλημένα υπόλοιπα',
  'notifications.event.expense.settled.hint':
    'Ένα υπόλοιπο στο οποίο συμμετείχατε πληρώθηκε.',
  'notifications.event.list.assigned': 'Ανατεθειμένα στοιχεία',
  'notifications.event.list.assigned.hint':
    'Κάτι σε λίστα αποσκευών ή εκκρεμοτήτων γίνεται δικό σας.',
  'notifications.event.collab.message': 'Συνομιλία ταξιδιού',
  'notifications.event.collab.message.hint':
    'Νέα μηνύματα σε ταξίδι στο οποίο ταξιδεύετε.',
  'notifications.event.organization.invited': 'Προσκλήσεις σε χώρο εργασίας',
  'notifications.event.organization.invited.hint':
    'Σας προσκαλούν σε χώρο εργασίας.',

  'notifications.event.billing.plan_changed': 'Αλλαγές συνδρομής',
  'notifications.event.billing.plan_changed.hint':
    'Ο χώρος εργασίας σας αλλάζει πλάνο.',
  'notifications.event.billing.invoice_paid': 'Αποδείξεις πληρωμής',
  'notifications.event.billing.invoice_paid.hint':
    'Εξοφλήθηκε τιμολόγιο του χώρου εργασίας σας.',
  'notifications.event.billing.payment_failed': 'Προβλήματα πληρωμής',
  'notifications.event.billing.payment_failed.hint':
    'Μια χρέωση του χώρου εργασίας σας δεν ολοκληρώθηκε.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Ο χώρος εργασίας δεν φόρτωσε',
  'workspace.summary.description': 'Πλάνο {plan} · δημιουργήθηκε {date}',
  'workspace.summary.createdRecently': 'πρόσφατα',
  'workspace.summary.billingAction': 'Πλάνο και χρεώσεις',
  'workspace.seats.label': 'Θέσεις σε χρήση',
  'workspace.seats.value': '{used} από {limit}',
  'workspace.seats.note':
    'Οι ανοιχτές προσκλήσεις μετρούν στις θέσεις σας, ώστε ένας χώρος εργασίας να μην ξεπερνά ποτέ το πλάνο που πληρώνει.',
  'workspace.seatsFull.title':
    'Όλες οι θέσεις αυτού του πλάνου είναι πιασμένες',
  'workspace.seatsFull.body':
    '{members} και {invitations} γεμίζουν και τις {limit} θέσεις.',
  'workspace.seatsFull.action': 'Προσθήκη θέσεων',
  'workspace.members.count': {
    one: '{value} μέλος',
    other: '{value} μέλη',
  },
  'workspace.invitations.count': {
    one: '{value} πρόσκληση σε εκκρεμότητα',
    other: '{value} προσκλήσεις σε εκκρεμότητα',
  },
  'workspace.members.title': 'Μέλη',
  'workspace.members.description':
    'Όλοι όσοι βλέπουν τα ταξίδια, τα χρήματα και τα αρχεία αυτού του χώρου εργασίας.',
  'workspace.members.tableLabel': 'Μέλη αυτού του χώρου εργασίας',
  'workspace.members.person': 'Πρόσωπο',
  'workspace.members.role': 'Ρόλος',
  'workspace.members.joined': 'Εντάχθηκε',
  'workspace.invitations.title': 'Προσκλήσεις',
  'workspace.invitations.description':
    'Όσοι έχουν προσκληθεί αλλά δεν έχουν μπει ακόμη.',
  'workspace.invitations.emptyTitle': 'Καμία ανοιχτή πρόσκληση',
  'workspace.invitations.emptyBody':
    'Όλοι όσοι προσκλήθηκαν σε αυτόν τον χώρο έχουν ήδη μπει.',
  'workspace.invitations.expires': 'Λήγει {date}',
  'workspace.invitations.expiresSoon': 'σύντομα',
  'workspace.defaults.title': 'Κοινές προεπιλογές',
  'workspace.defaults.description':
    'Με τι ξεκινά ένα νέο ταξίδι και ένα νέο μέλος. Ο καθένας μπορεί να τις αλλάξει για τον εαυτό του στο προφίλ του.',
  'workspace.defaults.readOnly': 'Μόνο ανάγνωση',
  'workspace.defaults.saving': 'Αποθηκεύονται οι προεπιλογές του χώρου',
  'workspace.defaults.saved': 'Οι προεπιλογές του χώρου αποθηκεύτηκαν',
  'workspace.defaults.saveFailed': 'Οι προεπιλογές του χώρου δεν αποθηκεύτηκαν',
  'workspace.defaults.saveFailedBody':
    'Μόνο ιδιοκτήτης ή διαχειριστής μπορεί να τις αλλάξει. Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  'workspace.currency.label': 'Προεπιλεγμένο νόμισμα',
  'workspace.currency.hint': 'Τα νέα ταξίδια προϋπολογίζονται σε αυτό.',
  'workspace.language.label': 'Γλώσσα',
  'workspace.language.hint':
    'Τι διαβάζει ένα μέλος που δεν έχει διαλέξει δική του γλώσσα.',
  'workspace.timezone.label': 'Ζώνη ώρας',
  'workspace.dateFormat.label': 'Μορφή ημερομηνίας',
  'workspace.weekStart.label': 'Η εβδομάδα ξεκινά',
  'workspace.distance.label': 'Απόσταση',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Οι χρεώσεις δεν φόρτωσαν',
  'billing.loading': 'Φορτώνει το πλάνο και οι αποδείξεις του',
  'billing.status.none': 'Καμία συνδρομή',
  'billing.status.trialing': 'Δοκιμή',
  'billing.status.active': 'Ενεργή',
  'billing.status.past_due': 'Η πληρωμή απέτυχε',
  'billing.status.unpaid': 'Απλήρωτη',
  'billing.status.paused': 'Σε παύση',
  'billing.status.canceled': 'Ακυρωμένη',
  'billing.status.incomplete': 'Ημιτελής',
  'billing.status.incomplete_expired': 'Έληξε',

  'billing.return.pending': 'Έλεγχος αλλαγής προγράμματος',
  'billing.return.checking': 'Έλεγχος κατάστασης χρέωσης',
  'billing.return.confirmed': 'Το πρόγραμμα επιβεβαιώθηκε',
  'billing.return.scheduled': 'Η αλλαγή προγράμματος προγραμματίστηκε',
  'billing.return.delayed': 'Η επιβεβαίωση καθυστερεί',
  'billing.return.body':
    'Κάντε ανανέωση για νέο έλεγχο. Αν η αλλαγή παραμένει ανεπιβεβαίωτη, επικοινωνήστε με την υποστήριξη.',
  'billing.return.scheduledBody':
    'Η αλλαγή ισχύει από {date}. Το τρέχον πρόγραμμά σας παραμένει ενεργό μέχρι τότε. Αυτό δεν επιβεβαιώνει αλλαγές στον αριθμό θέσεων.',

  'billing.checkout.cancelledTitle': 'Η πληρωμή ακυρώθηκε',
  'billing.checkout.cancelledBody':
    'Δεν χρεώθηκε τίποτα και το πλάνο σας δεν άλλαξε.',
  'billing.portal.backTitle': 'Επιστροφή από το Polar',
  'billing.portal.backBody':
    'Ό,τι αλλάξατε εκεί φτάνει εδώ μόλις το επιβεβαιώσει το Polar.',
  'billing.refresh': 'Ανανέωση',
  'billing.readOnly.title': 'Είστε μέλος αυτού του χώρου εργασίας',
  'billing.readOnly.body':
    'Μόνο ιδιοκτήτης ή διαχειριστής αλλάζει τη συνδρομή. Όλα τα παρακάτω είναι μόνο για ανάγνωση για εσάς.',

  'billing.hero.label': 'Τρέχον πλάνο',
  'billing.hero.endsAtPeriod': 'Λήγει στο κλείσιμο της περιόδου',
  'billing.hero.perYear': '/ έτος',
  'billing.hero.perMonth': '/ μήνα',
  'billing.hero.freeAllowance': '{trips} ταξίδια, ένας ταξιδιώτης',
  'billing.hero.perSeatLine': '{seats} μέλη × {price}',
  'billing.hero.singleTraveller': 'Ένας ταξιδιώτης',
  'billing.price.free': 'Δωρεάν',
  'billing.provider.opening': 'Ανοίγει το Polar',
  'billing.renewal.trialEndsToday':
    'Η δοκιμαστική περίοδος λήγει σήμερα. Η πρώτη χρέωση ακολουθεί, εκτός αν ακυρώσεις πριν από τότε.',
  'billing.renewal.trialEndsIn': {
    one: 'Η δοκιμαστική περίοδος λήγει σε {value} ημέρα και μετά ακολουθεί η πρώτη χρέωση, εκτός αν ακυρώσεις πριν.',
    other:
      'Η δοκιμαστική περίοδος λήγει σε {value} ημέρες και μετά ακολουθεί η πρώτη χρέωση, εκτός αν ακυρώσεις πριν.',
  },
  'billing.renewal.trialEnded': 'Η δοκιμή σας έληξε.',
  'billing.renewal.endsNoDate':
    'Αυτό το πλάνο είναι ρυθμισμένο να λήξει και δεν θα ανανεωθεί.',
  'billing.renewal.endsOn':
    'Αυτό το πλάνο λήγει στις {date}. Τίποτα δεν διαγράφεται — οι επί πληρωμή ενότητες απλώς κλειδώνουν.',
  'billing.renewal.pastDue':
    'Η τελευταία πληρωμή δεν πέρασε. Ενημερώστε την κάρτα σας για να μη χάσετε τις επί πληρωμή ενότητες.',
  'billing.renewal.unpaid':
    'Αυτή η συνδρομή είναι απλήρωτη και οι επί πληρωμή ενότητες είναι κλειδωμένες.',
  'billing.renewal.paused':
    'Αυτή η συνδρομή είναι σε παύση. Συνεχίστε την όποτε είστε έτοιμοι να ταξιδέψετε ξανά.',
  'billing.renewal.lapsed':
    'Διαλέξτε πλάνο παρακάτω για να ξεκλειδώσετε ξανά κρατήσεις και χρονικό.',
  'billing.renewal.incomplete':
    'Το Polar περιμένει ακόμη επιβεβαίωση αυτής της πληρωμής.',
  'billing.renewal.free':
    'Δύο ταξίδια μαζί, κερασμένα. Αναβαθμίστε όποτε σας μικρύνει.',
  'billing.renewal.auto': 'Ανανεώνεται αυτόματα.',
  'billing.renewal.renewsOn': 'Ανανεώνεται στις {date}.',

  'billing.usage.title': 'Χρήση',
  'billing.usage.description':
    'Μετριέται ζωντανά, ώστε κανένας δείκτης να μην είναι παλιός. Τα όρια ακολουθούν το πλάνο που ισχύει τώρα.',
  'billing.quota.seats': 'Μέλη',
  'billing.quota.trips': 'Ταξίδια',
  'billing.quota.storageBytes': 'Αποθηκευτικός χώρος',
  'billing.quota.unlimited': 'Χωρίς όριο',
  'billing.quota.places': 'Μέρη',
  'billing.quota.placesHint': 'Σε όλα τα ταξίδια αυτού του χώρου εργασίας',
  'billing.quota.exhausted.places': 'Το όριο μερών έχει εξαντληθεί',
  'billing.quota.over.places': 'Υπέρβαση του ορίου μερών κατά {value}',
  'billing.quota.noLimit': 'Κανένα όριο σε αυτό το πλάνο',
  'billing.quota.used': '{quota} σε χρήση',
  'billing.quota.value': '{used} από {limit}',
  'billing.quota.over.seats': {
    one: '{value} θέση πάνω από το όριο αυτού του πλάνου',
    other: '{value} θέσεις πάνω από το όριο αυτού του πλάνου',
  },
  'billing.quota.over.trips': {
    one: '{value} θυρίδα ταξιδιού πάνω από το όριο αυτού του πλάνου',
    other: '{value} θυρίδες ταξιδιού πάνω από το όριο αυτού του πλάνου',
  },
  'billing.quota.over.storage': '{value} πάνω από το όριο αυτού του πλάνου',
  'billing.quota.exhausted.seats':
    'Όλες οι θέσεις αυτού του πλάνου είναι πιασμένες',
  'billing.quota.exhausted.trips':
    'Όλες οι θυρίδες ταξιδιών αυτού του πλάνου είναι σε χρήση',
  'billing.quota.exhausted.storage':
    'Ο αποθηκευτικός χώρος αυτού του πλάνου είναι γεμάτος',
  'billing.quota.left': 'απομένουν {value}',

  'billing.plans.title': 'Πλάνα',
  'billing.plans.description':
    'Αλλάξτε πλάνο όποτε θέλετε. Οι αναβαθμίσεις υπολογίζονται αναλογικά με την ημέρα· μια υποβάθμιση περιμένει να τελειώσει η περίοδος που έχετε πληρώσει.',
  'billing.interval.label': 'Περίοδος χρέωσης',
  'billing.interval.monthly': 'Μηνιαία',
  'billing.interval.yearly': 'Ετήσια',
  'billing.plan.free.name': 'Δωρεάν',
  'billing.plan.free.tagline': 'Σχεδιάστε τα δύο επόμενα ταξίδια σας',
  'billing.plan.free.feature.trips': 'Δύο ταξίδια μαζί και έως 150 μέρη',
  'billing.plan.free.feature.itinerary':
    'Πρόγραμμα ημέρα προς ημέρα και χάρτης',
  'billing.plan.free.feature.lists':
    'Λίστες αποσκευών και απλοί προϋπολογισμοί',
  'billing.plan.free.feature.atlas':
    'Ο παγκόσμιος χάρτης που κρατά πού έχετε πάει',
  'billing.plan.solo.name': 'Ατομικό',
  'billing.plan.solo.tagline': 'Για τον ταξιδιώτη που σχεδιάζει τα πάντα',
  'billing.plan.solo.feature.trips': 'Απεριόριστα ταξίδια και μέρη',
  'billing.plan.solo.feature.modules':
    'Κάθε ενότητα σχεδιασμού — κρατήσεις, χρονικό, προϋπολογισμοί, αποσκευές',
  'billing.plan.solo.feature.storage': '5 GB για φωτογραφίες και έγγραφα',
  'billing.plan.solo.feature.export': 'Εξαγωγή σε PDF και σε ημερολόγιο',
  'billing.plan.crew.name': 'Ομαδικό',
  'billing.plan.crew.tagline': 'Για οικογένειες, φίλους και μικρές ομάδες',
  'billing.plan.crew.feature.members': 'Έως δέκα μέλη, με χρέωση κατά άτομο',
  'billing.plan.crew.feature.realtime':
    'Συνεργασία σε πραγματικό χρόνο με ζωντανούς δείκτες',
  'billing.plan.crew.feature.everything':
    'Απεριόριστα ταξίδια και μέρη και όλες οι ενότητες',
  'billing.plan.crew.feature.storage':
    'Κοινός χώρος για τις φωτογραφίες και τα έγγραφα όλων',

  'billing.plan.current': 'Τρέχον πλάνο',
  'billing.plan.currentBadge': 'Τρέχον',
  'billing.plan.popular': 'Δημοφιλές',
  'billing.plan.switchYearly': 'Αλλαγή σε ετήσιο',
  'billing.plan.switchMonthly': 'Αλλαγή σε μηνιαίο',
  'billing.plan.upgradeTo': 'Αναβάθμιση σε {plan}',
  'billing.plan.changeTo': 'Αλλαγή σε {plan}',
  'billing.plan.perMemberMonth': '/ μέλος / μήνα',
  'billing.plan.perMonth': '/ μήνα',
  'billing.plan.alwaysFree': 'Πάντα δωρεάν, χωρίς κάρτα',
  'billing.plan.billedYearly': '{amount} με ετήσια χρέωση',
  'billing.plan.billedMonthly': '{amount} με μηνιαία χρέωση',
  'billing.plan.members': 'Μέλη',
  'billing.plan.membersHint': 'Αλλάξτε τα όποτε θέλετε — η χρέωση ακολουθεί.',
  'billing.plan.seatOption': {
    one: '{value} μέλος',
    other: '{value} μέλη',
  },

  'billing.invoices.number': 'Τιμολόγιο',
  'billing.invoices.date': 'Ημερομηνία',
  'billing.invoices.amount': 'Ποσό',
  'billing.invoices.status': 'Κατάσταση',
  'billing.invoice.paid': 'Πληρωμένο',
  'billing.invoice.draft': 'Πρόχειρο',
  'billing.invoice.void': 'Άκυρο',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Ο πάροχος πληρωμών απέρριψε το αίτημα. Δοκίμασε ξανά σε λίγο.',
  'billing.failure.reference': 'Αναφορά για την υποστήριξη: {reference}',
  'billing.failure.forbidden':
    'Ο ρόλος σας δεν το επιτρέπει στην τιμολόγηση αυτού του χώρου εργασίας. Ζητήστε το από έναν ιδιοκτήτη ή διαχειριστή.',
  'billing.failure.providerRefused':
    'Το Polar δεν δέχτηκε αυτή την αλλαγή. Συγκρίνετε τον αριθμό θέσεων με τα μέλη σας και δοκιμάστε ξανά ή χρησιμοποιήστε την πύλη τιμολόγησης.',
  'billing.failure.rateLimited':
    'Το Polar είναι πολυάσχολο αυτή τη στιγμή. Τίποτα δεν άλλαξε. Δοκιμάστε ξανά σε ένα λεπτό.',
  'billing.failure.notConnected':
    'Η τιμολόγηση δεν έχει συνδεθεί ακόμη σε αυτή την εγκατάσταση, οπότε τίποτα δεν άλλαξε. Επικοινωνήστε με την υποστήριξη.',
  'billing.failure.orderNotInvoiceable':
    'Το Polar δεν μπορεί να εκδώσει τιμολόγιο για αυτή την παραγγελία. Αν λείπει το όνομα ή η διεύθυνση τιμολόγησης, προσθέστε τα στην πύλη τιμολόγησης και δοκιμάστε ξανά· διαφορετικά επικοινωνήστε με την υποστήριξη.',
  'billing.discount.toggle': 'Έχετε κωδικό προσφοράς;',
  'billing.discount.label': 'Κωδικός προσφοράς',
  'billing.discount.hint': 'Εφαρμόζεται στο πρόγραμμα που θα επιλέξετε.',
  'billing.discount.hintCurrent':
    'Εφαρμόστε τον στο τρέχον πρόγραμμά σας ή επιλέξτε ένα πρόγραμμα παρακάτω.',
  'billing.discount.applyCurrent': 'Εφαρμογή στο τρέχον πρόγραμμα',
  'billing.discount.applying': 'Εφαρμογή κωδικού…',
  'billing.discount.invalidFormat':
    'Οι κωδικοί έχουν 3 έως 64 γράμματα και ψηφία.',
  'billing.discount.rejected.invalid':
    'Ο κωδικός δεν είναι έγκυρος. Ελέγξτε τον και δοκιμάστε ξανά.',
  'billing.discount.rejected.rateLimited':
    'Δοκιμάστηκαν πάρα πολλοί κωδικοί. Δοκιμάστε ξανά σε μία ώρα.',
  'billing.discount.rejected.notApplicable':
    'Ο κωδικός δεν ισχύει για αυτό το πρόγραμμα.',
  'billing.discount.rejected.busy':
    'Οι κωδικοί δεν μπορούν να ελεγχθούν τώρα. Δοκιμάστε ξανά σε ένα λεπτό.',
  'billing.discount.nextRenewal':
    'Ο κωδικός προσφοράς ισχύει από την επόμενη ανανέωση.',
  'billing.discount.appliedTitle': 'Ο κωδικός προσφοράς εφαρμόστηκε',
  'billing.hero.manage': 'Διαχείριση χρεώσεων',
  'billing.hero.manageHint':
    'Κάρτες, διεύθυνση χρέωσης, ΑΦΜ, αποδείξεις και ακύρωση βρίσκονται στην Polar, που εκδίδει το παραστατικό.',
  'billing.hero.manageHintNone':
    'Δεν υπάρχει ακόμη προφίλ χρέωσης. Επιλέγοντας ένα πληρωμένο πρόγραμμα παρακάτω δημιουργείται ένα, και από τότε ανοίγει η πύλη.',
  'billing.portal.opening': 'Ανοίγει η πύλη χρεώσεων',
  'billing.plan.notApplied': 'Η αλλαγή δεν εφαρμόστηκε',
  'billing.plan.cancelInPortal': 'Ακύρωση στην πύλη',
  'billing.plan.seatsOverMax': {
    one: 'Αυτός ο χώρος έχει {members} μέλη και το {plan} χρεώνει το πολύ {max}. Αφαίρεσε {value} μέλος πριν αλλάξεις.',
    other:
      'Αυτός ο χώρος έχει {members} μέλη και το {plan} χρεώνει το πολύ {max}. Αφαίρεσε {value} μέλη πριν αλλάξεις.',
  },
  'billing.plan.seatsBelowMembers':
    'Έχεις {members} μέλη. Διάλεξε τουλάχιστον τόσες θέσεις — η Polar απορρίπτει συνδρομή με λιγότερες θέσεις από αναθέσεις.',
  'billing.orders.title': 'Παραγγελίες',
  'billing.orders.description':
    'Κάθε παραγγελία αυτού του χώρου, από την πιο πρόσφατη.',
  'billing.orders.receipts': 'Όλες οι αποδείξεις',
  'billing.orders.unavailableTitle': 'Οι παραγγελίες δεν φορτώνουν',
  'billing.orders.unavailableBody':
    'Η Polar δεν απάντησε εγκαίρως για το ιστορικό. Όλα τα παραπάνω είναι ενημερωμένα — δοκίμασε σε λίγο ή δες το πλήρες αρχείο στην πύλη χρεώσεων.',
  'billing.orders.emptyTitle': 'Καμία παραγγελία ακόμη',
  'billing.orders.emptyCustomer':
    'Το πρώτο παραστατικό εμφανίζεται εδώ μόλις κλείσει μια περίοδος χρέωσης.',
  'billing.orders.emptyNoCustomer':
    'Αυτός ο χώρος δεν χρεώθηκε ποτέ. Διάλεξε ένα πληρωμένο πρόγραμμα και τα παραστατικά θα συγκεντρώνονται εδώ.',
  'billing.orders.tableLabel': 'Ιστορικό παραγγελιών',
  'billing.orders.document': 'Έγγραφο',
  'billing.orders.dateUnknown': 'Άγνωστη ημερομηνία',
  'billing.order.pending': 'Σε εκκρεμότητα',
  'billing.order.refunded': 'Επιστράφηκε',
  'billing.order.partiallyRefunded': 'Επιστράφηκε εν μέρει',
  'billing.order.noInvoiceDraft':
    'Κανένα παραστατικό όσο η παραγγελία είναι πρόχειρη',
  'billing.order.preparing': 'Ετοιμάζεται',
  'billing.order.renderingHint':
    'Η Polar δημιουργεί ακόμη το παραστατικό {number}. Η λήψη επιστρέφει σε λίγα δευτερόλεπτα.',
  'billing.order.fetching': 'Λήψη του παραστατικού',
  'billing.order.generating': 'Η Polar ετοιμάζει το παραστατικό',
  'billing.order.pdfLabel': 'Παραστατικό {number} σε PDF',
  'billing.order.stillWritingTitle': 'Η Polar γράφει ακόμη αυτό το παραστατικό',
  'billing.order.stillWritingBody':
    'Το παραστατικό {number} δημιουργείται. Η λήψη επιστρέφει από μόνη της σε λίγα δευτερόλεπτα.',
  'billing.order.openFailed': 'Αυτό το παραστατικό δεν άνοιξε',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Λογαριασμός',
  'passkeys.page.title': 'Κλειδιά πρόσβασης',
  'passkeys.page.description':
    'Ένα κλειδί πρόσβασης σάς επιτρέπει να συνδεθείτε με το δακτυλικό αποτύπωμα, το πρόσωπό σας ή ένα κλειδί ασφαλείας, χωρίς να πληκτρολογήσετε τίποτα.',
  'passkeys.page.back': 'Πίσω στην ασφάλεια',
  'passkeys.list.label': 'Τα κλειδιά πρόσβασής σας',
  'passkeys.add.action': 'Προσθήκη κλειδιού πρόσβασης',
  'passkeys.add.loading': 'Αναμονή για τη συσκευή σας',
  'passkeys.add.added': 'Το κλειδί πρόσβασης προστέθηκε',
  'passkeys.add.dismissed': 'Δεν προστέθηκε κανένα κλειδί πρόσβασης',
  'passkeys.add.exists':
    'Αυτή η συσκευή έχει ήδη κλειδί πρόσβασης για τον λογαριασμό σας',
  'passkeys.add.failed': 'Το κλειδί πρόσβασης δεν προστέθηκε. Δοκιμάστε ξανά.',
  'passkeys.add.stale':
    'Για την ασφάλειά σας, η διαχείριση των κλειδιών πρόσβασης απαιτεί πρόσφατη σύνδεση. Αν επιλέξετε «Σύνδεση ξανά», θα αποσυνδεθείτε πρώτα και στη συνέχεια θα μεταφερθείτε στη σελίδα σύνδεσης.',
  'passkeys.error.sessionEnded':
    'Η συνεδρία σας έληξε. Συνδεθείτε ξανά για να συνεχίσετε τη διαχείριση των κλειδιών πρόσβασης.',
  'passkeys.signInAgain': 'Σύνδεση ξανά',
  'passkeys.add.limit':
    'Φτάσατε το όριο των {value} κλειδιών πρόσβασης. Αφαιρέστε ένα για να προσθέσετε άλλο.',
  'passkeys.add.unsupported':
    'Αυτό το πρόγραμμα περιήγησης δεν μπορεί να δημιουργήσει κλειδιά πρόσβασης. Δοκιμάστε άλλο πρόγραμμα ή άλλη συσκευή.',
  'passkeys.empty.title': 'Κανένα κλειδί πρόσβασης ακόμη',
  'passkeys.empty.body':
    'Προσθέστε ένα και θα συνδέεστε με το δακτυλικό αποτύπωμα, το πρόσωπό σας ή ένα κλειδί ασφαλείας, χωρίς να πληκτρολογείτε τίποτα.',
  'passkeys.row.fallbackName': 'Κλειδί πρόσβασης · προστέθηκε στις {date}',
  'passkeys.row.added': 'Προστέθηκε στις {date}',
  'passkeys.row.lastUsed': 'Τελευταία χρήση: {date}',
  'passkeys.row.neverUsed': 'Δεν έχει χρησιμοποιηθεί ακόμη για σύνδεση',
  'passkeys.badge.synced': 'Συγχρονισμένο',
  'passkeys.badge.singleDevice': 'Μόνο σε μία συσκευή',
  'passkeys.error.title': 'Τα κλειδιά πρόσβασής σας δεν φορτώθηκαν',
  'passkeys.error.retry': 'Δοκιμή ξανά',
  'passkeys.error.rateLimited':
    'Πάρα πολλές προσπάθειες. Δοκιμάστε ξανά σε λίγα λεπτά.',
  'passkeys.error.generic': 'Ελέγξτε τη σύνδεσή σας και δοκιμάστε ξανά.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Μετονομασία του {name}',
  'passkeys.rename.fieldLabel': 'Δώστε όνομα σε αυτό το κλειδί πρόσβασης',
  'passkeys.rename.placeholder': 'Δώστε του όνομα, π.χ. Κινητό εργασίας',
  'passkeys.rename.saving': 'Αποθήκευση του ονόματος',
  'passkeys.rename.saved': 'Το όνομα αποθηκεύτηκε',
  'passkeys.rename.cancel': 'Ακύρωση',
  'passkeys.rename.save': 'Αποθήκευση',
  'passkeys.rename.failed': 'Το όνομα δεν αποθηκεύτηκε. Δοκίμασε ξανά.',
  'passkeys.rename.missing':
    'Το όνομα δεν αποθηκεύτηκε. Φόρτωσε ξανά τη σελίδα και έλεγξε τη λίστα κλειδιών πρόσβασης.',
  'passkeys.rename.unknown':
    'Δεν ήταν δυνατή η επιβεβαίωση της αποθήκευσης. Φόρτωσε ξανά τη σελίδα και έλεγξε τη λίστα με τα κλειδιά πρόσβασης.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Αφαίρεση του {name}',
  'passkeys.delete.title': 'Να αφαιρεθεί αυτό το κλειδί πρόσβασης;',
  'passkeys.delete.body':
    'Δεν θα μπορείς πλέον να συνδέεσαι σε αυτόν τον λογαριασμό με το {name}.',
  'passkeys.delete.password': 'Κωδικός πρόσβασης',
  'passkeys.delete.passwordHint':
    'Εισαγάγετε τον κωδικό πρόσβασής σας για επιβεβαίωση.',
  'passkeys.delete.unnamed': 'κλειδί πρόσβασης χωρίς όνομα',
  'passkeys.delete.savedEntry':
    'Μια αποθηκευμένη καταχώριση μπορεί να παραμείνει στη συσκευή σου ή στη διαχείριση κωδικών πρόσβασης.',
  'passkeys.delete.confirmOnly':
    'Μπορείς να συνεχίσεις να χρησιμοποιείς τις άλλες μεθόδους σύνδεσης που έχεις ρυθμίσει. Η αφαίρεση απαιτεί πρόσφατη σύνδεση. Αν η συνεδρία σου είναι παλαιότερη, θα χρειαστεί να συνδεθείς ξανά.',
  'passkeys.delete.impersonated':
    'Δεν μπορείς να αφαιρέσεις κλειδί πρόσβασης όσο ενεργείς ως άλλος λογαριασμός.',
  'passkeys.delete.refreshed':
    'Αυτό το κλειδί πρόσβασης δεν ήταν διαθέσιμο. Η λίστα ανανεώθηκε.',
  'passkeys.delete.unknown':
    'Δεν ήταν δυνατή η επιβεβαίωση της αφαίρεσης. Η λίστα κλειδιών πρόσβασης ανανεώθηκε.',
  'passkeys.delete.confirm': 'Αφαίρεση κλειδιού πρόσβασης',
  'passkeys.delete.cancel': 'Ακύρωση',
  'passkeys.delete.wrongPassword':
    'Αυτός ο κωδικός πρόσβασης δεν είναι σωστός.',
  'passkeys.delete.stale':
    'Για την ασφάλειά σας, η αφαίρεση ενός κλειδιού πρόσβασης απαιτεί πρόσφατη σύνδεση. Αν επιλέξετε «Σύνδεση ξανά», θα αποσυνδεθείτε πρώτα και στη συνέχεια θα μεταφερθείτε στη σελίδα σύνδεσης.',
  'passkeys.delete.removed': 'Το κλειδί πρόσβασης αφαιρέθηκε',
  'passkeys.delete.failed':
    'Το κλειδί πρόσβασης δεν αφαιρέθηκε. Δοκιμάστε ξανά.',
  'passkeys.delete.removing': 'Αφαίρεση του κλειδιού πρόσβασης',
  'passkeys.delete.passwordRequired':
    'Εισαγάγετε τον κωδικό πρόσβασής σας για να αφαιρέσετε αυτό το κλειδί πρόσβασης.',
  'workspace.departure.leave': 'Αποχώρηση από τον χώρο εργασίας',
  'workspace.departure.remove': 'Αφαίρεση μέλους',
  'workspace.departure.title': 'Λήξη συμμετοχής στο {workspace};',
  'workspace.departure.body':
    'Το μέλος {name} θα χάσει την πρόσβαση στο {workspace}. Ο λογαριασμός του και τα διατηρημένα ταξίδια και αρχεία εξόδων θα παραμείνουν.',
  'workspace.departure.cancel': 'Ακύρωση',
  'workspace.departure.pending': 'Λήξη συμμετοχής…',
  'workspace.departure.lastOwner':
    'Ορίστε άλλο μέλος ως ιδιοκτήτη πριν αποχωρήσετε ή αφαιρέσετε αυτόν τον ιδιοκτήτη.',
  'workspace.departure.notPermitted':
    'Ο τρέχων ρόλος σας δεν επιτρέπει την αφαίρεση αυτού του μέλους. Ανανεώστε τη λίστα μελών πριν προσπαθήσετε ξανά.',
  'workspace.departure.notFound':
    'Αυτό το άτομο δεν είναι πλέον μέλος αυτού του χώρου εργασίας.',
  'workspace.departure.impersonated':
    'Σταματήστε την προσωποποίηση πριν αλλάξετε τη συμμετοχή στον χώρο εργασίας.',
  'workspace.departure.failed':
    'Δεν ήταν δυνατή η επιβεβαίωση του αποτελέσματος. Φορτώστε ξανά τον χώρο εργασίας πριν προσπαθήσετε ξανά.',
  'workspace.departure.removed': 'Το μέλος αφαιρέθηκε',
  'workspace.departure.reload': 'Επαναφόρτωση χώρου εργασίας',
  'workspace.departure.activationFailed':
    'Αποχωρήσατε από αυτόν τον χώρο εργασίας. Ανοίξτε τον επόμενο για να συνεχίσετε.',
  'workspace.departure.recover': 'Άνοιγμα επόμενου χώρου',
  'twoFactor.back': 'Επιστροφή στην ασφάλεια',
  'twoFactor.title': 'Έλεγχος ταυτότητας δύο παραγόντων',
  'twoFactor.description':
    'Προσθέστε ένα δεύτερο βήμα όταν συνδέεστε με email και κωδικό πρόσβασης.',
  'twoFactor.error': 'Δεν φορτώθηκαν οι ρυθμίσεις δύο παραγόντων.',
  'twoFactor.steps.label': 'Ρύθμιση δύο παραγόντων',
  'twoFactor.steps.password': 'Επιβεβαιώστε την ταυτότητά σας',
  'twoFactor.steps.key': 'Προσθέστε το στην εφαρμογή ελέγχου ταυτότητας',
  'twoFactor.steps.confirm': 'Εισαγάγετε έναν κωδικό',
  'twoFactor.steps.state.done': 'Ολοκληρώθηκε',
  'twoFactor.steps.state.current': 'Τρέχον βήμα',
  'twoFactor.steps.state.todo': 'Δεν ξεκίνησε',
  'twoFactor.password.label': 'Ο κωδικός πρόσβασής σας',
  'twoFactor.password.hint':
    'Τον ζητάμε ξανά πριν αλλάξουμε τον τρόπο σύνδεσης.',
  'twoFactor.password.submit': 'Συνέχεια',
  'twoFactor.password.pending': 'Γίνεται ρύθμιση',
  'twoFactor.password.invalid': 'Αυτός ο κωδικός πρόσβασης δεν είναι σωστός.',
  'twoFactor.key.intro':
    'Προσθέστε αυτό το νέο κλειδί στην εφαρμογή επαλήθευσης και επιβεβαιώστε έναν κωδικό. Η τρέχουσα μέθοδος σύνδεσης δεν αλλάζει μέχρι την επιβεβαίωση.',
  'twoFactor.key.matrixLabel':
    'Κωδικός ρύθμισης. Το ίδιο κλειδί είναι διαθέσιμο ως κείμενο',
  'twoFactor.key.matrixFailed':
    'Δεν μπορέσαμε να δημιουργήσουμε κωδικό για αυτό το κλειδί. Εισαγάγετε το κλειδί ρύθμισης στην εφαρμογή σας.',
  'twoFactor.key.label': 'Κλειδί ρύθμισης',
  'twoFactor.key.copy': 'Αντιγραφή κλειδιού',
  'twoFactor.key.copied': 'Το κλειδί αντιγράφηκε',
  'twoFactor.key.copyFailed':
    'Το πρόγραμμα περιήγησης δεν αντέγραψε το κλειδί. Επιλέξτε το και αντιγράψτε το μη αυτόματα.',
  'twoFactor.key.open': 'Άνοιγμα στην εφαρμογή ελέγχου ταυτότητας',
  'twoFactor.key.startOver': 'Έναρξη από την αρχή',
  'twoFactor.key.startOverHint':
    'Η απόρριψη αυτής της ρύθμισης δεν αλλάζει την τρέχουσα μέθοδο σύνδεσης.',
  'twoFactor.key.next': 'Το πρόσθεσα',
  'twoFactor.code.label': 'Κωδικός από την εφαρμογή',
  'twoFactor.code.submit': 'Ενεργοποίηση δύο παραγόντων',
  'twoFactor.code.pending': 'Γίνεται έλεγχος',
  'twoFactor.code.invalid':
    'Ο κωδικός δεν ταιριάζει. Ελέγξτε την ώρα του κινητού και εισαγάγετε τον πιο πρόσφατο κωδικό της εφαρμογής.',
  'twoFactor.rateLimited.title': 'Πάρα πολλές προσπάθειες σε λίγο χρόνο',
  'twoFactor.rateLimited.password':
    'Περιμένετε μέχρι να γίνει ξανά διαθέσιμη αυτή η ενέργεια και δοκιμάστε πάλι. Όσα πληκτρολογήσατε δεν χάθηκαν.',
  'twoFactor.rateLimited.code':
    'Περιμένετε μέχρι να γίνει ξανά διαθέσιμη αυτή η ενέργεια και δοκιμάστε πάλι. Όσα πληκτρολογήσατε δεν χάθηκαν.',
  'twoFactor.codes.title': 'Οι εφεδρικοί κωδικοί σας',
  'twoFactor.codes.body':
    'Κάθε κωδικός λειτουργεί μία φορά αν χάσετε το κινητό. Εμφανίζονται μόνο τώρα, οπότε φυλάξτε τους με ασφάλεια.',
  'twoFactor.codes.copyAll': 'Αντιγραφή όλων',
  'twoFactor.codes.copied': 'Οι εφεδρικοί κωδικοί αντιγράφηκαν',
  'twoFactor.codes.download': 'Λήψη ως αρχείο κειμένου',
  'twoFactor.codes.copyFailed':
    'Το πρόγραμμα περιήγησης δεν αντέγραψε τους κωδικούς. Επιλέξτε τους και αντιγράψτε τους μη αυτόματα.',
  'twoFactor.codes.stored': 'Αποθήκευσα αυτούς τους εφεδρικούς κωδικούς',
  'twoFactor.codes.done': 'Τέλος',
  'twoFactor.codes.gate': 'Επιλέξτε το πλαίσιο για συνέχεια.',
  'twoFactor.codes.lost':
    'Αν φύγετε πρώτα από αυτή τη σελίδα, μπορείτε να δημιουργήσετε νέο σύνολο εδώ. Το παλιό θα πάψει να λειτουργεί.',
  'twoFactor.codes.leave.title': 'Έξοδος χωρίς αποθήκευση των κωδικών;',
  'twoFactor.codes.leave.body':
    'Οι εφεδρικοί κωδικοί εμφανίζονται μόνο μία φορά. Αν φύγετε τώρα, μπορείτε να δημιουργήσετε νέο σύνολο εδώ. Το παλιό θα πάψει να λειτουργεί.',
  'twoFactor.codes.leave.stay': 'Παραμονή εδώ',
  'twoFactor.codes.leave.go': 'Έξοδος',
  'twoFactor.on.title': 'Οι δύο παράγοντες είναι ενεργοί',
  'twoFactor.codes.remaining': {
    one: 'Απομένει {value} εφεδρικός κωδικός',
    other: 'Απομένουν {value} εφεδρικοί κωδικοί',
  },
  'twoFactor.codes.none':
    'Δεν σας έχουν μείνει εφεδρικοί κωδικοί. Δημιουργήστε νέο σετ όσο μπορείτε ακόμη να χρησιμοποιείτε την εφαρμογή ταυτοποίησής σας.',
  'twoFactor.codes.failed':
    'Δεν μπορέσαμε να ελέγξουμε τους εφεδρικούς κωδικούς σας. Δοκιμάστε ξανά.',
  'twoFactor.codes.checking': 'Έλεγχος των εφεδρικών κωδικών σας',
  'twoFactor.codes.generate': 'Δημιουργία νέων εφεδρικών κωδικών',
  'twoFactor.codes.stale':
    'Συνδεθείτε ξανά για να δείτε πόσοι εφεδρικοί κωδικοί σας απομένουν.',
  'twoFactor.on.badge': 'Ενεργοί',
  'twoFactor.on.body':
    'Ζητάμε κωδικό από την εφαρμογή όταν συνδέεστε με email και κωδικό πρόσβασης, εκτός αν εμπιστεύεστε αυτό το πρόγραμμα περιήγησης. Η σύνδεση με Google, Apple ή κλειδί πρόσβασης δεν ζητά κωδικό.',
  'twoFactor.replace.action': 'Αντικατάσταση εφεδρικών κωδικών',
  'twoFactor.replace.title': 'Αντικατάσταση των εφεδρικών κωδικών σας;',
  'twoFactor.replace.body':
    'Θα λάβετε νέο σύνολο. Το τρέχον παύει να λειτουργεί μόλις συνεχίσετε.',
  'twoFactor.replace.confirm': 'Αντικατάσταση',
  'twoFactor.replace.pending': 'Γίνεται αντικατάσταση',
  'twoFactor.nopassword.title': 'Ορίστε πρώτα κωδικό πρόσβασης',
  'twoFactor.nopassword.body':
    'Οι δύο παράγοντες απαιτούν κωδικό πρόσβασης σε αυτόν τον λογαριασμό. Η επόμενη σελίδα ζητά το email σας και στέλνει σύνδεσμο για να τον ορίσετε. Αυτό σας αποσυνδέει παντού. Συνδεθείτε ξανά και επιστρέψτε εδώ.',
  'twoFactor.nopassword.action': 'Ορισμός κωδικού πρόσβασης',
  'twoFactor.setup.pending': 'Έλεγχος',
  'twoFactor.off.action': 'Απενεργοποίηση ελέγχου δύο παραγόντων',
  'twoFactor.off.title': 'Απενεργοποίηση ελέγχου δύο παραγόντων;',
  'twoFactor.off.body':
    'Όποιος γνωρίζει τον κωδικό πρόσβασής σας θα μπορεί να συνδεθεί χωρίς κωδικό επαλήθευσης.',
  'twoFactor.off.confirm': 'Απενεργοποίηση',
  'twoFactor.off.pending': 'Γίνεται απενεργοποίηση',
  'twoFactor.off.cancel': 'Διατήρηση ενεργού',
  'security.other.label': 'Αποσύνδεση άλλων συσκευών',
  'security.other.description':
    'Οι άλλες συσκευές θα χρειαστούν νέα σύνδεση. Οι συνδέσεις κλείνουν ασύγχρονα· τα έμπιστα προγράμματα περιήγησης, το Google, η Apple και τα κλειδιά πρόσβασης παραμένουν διαθέσιμα.',
  'security.other.committed':
    'Οι άλλες συσκευές αποσυνδέθηκαν. Αυτή η συσκευή παραμένει συνδεδεμένη.',
  'security.other.refused':
    'Αυτή η ενέργεια δεν έκανε αλλαγές. Συνδεθείτε ξανά και επιβεβαιώστε εντός πέντε λεπτών.',
  'security.other.unknown':
    'Το αποτέλεσμα είναι άγνωστο. Ελέγξτε την κατάσταση πριν ξεκινήσετε άλλη ενέργεια.',
  'security.other.pending':
    'Οι άλλες συνεδρίες ανακλήθηκαν. Οι συνδέσεις μπορεί να αργήσουν να κλείσουν.',
  'security.other.check': 'Έλεγχος κατάστασης',
  'twoFactor.security.effect':
    'Αυτή η αλλαγή αποσυνδέει τις άλλες συσκευές και καταργεί την προηγούμενη εμπιστοσύνη στα προγράμματα περιήγησης. Αυτή η συσκευή λαμβάνει νέα συνεδρία.',
  'twoFactor.security.currentStep':
    'Χρησιμοποιήστε τον τρέχοντα κωδικό της εφαρμογής. Περιμένετε νέο κωδικό αν τον χρησιμοποιήσατε ήδη για αλλαγή ασφαλείας.',
  'twoFactor.security.invalidProof':
    'Ο κωδικός είναι άκυρος ή έχει ήδη χρησιμοποιηθεί. Εισαγάγετε νέο κωδικό της εφαρμογής ή αχρησιμοποίητο εφεδρικό κωδικό.',
  'twoFactor.security.replace': 'Αντικατάσταση εφαρμογής επαλήθευσης',
  'twoFactor.security.codesLost':
    'Η αλλαγή ολοκληρώθηκε, αλλά οι νέοι εφεδρικοί κωδικοί δεν μπορούν να εμφανιστούν ξανά. Συνδεθείτε ξανά για να ελέγξετε τις ρυθμίσεις.',
  'twoFactor.security.changed': 'Οι ρυθμίσεις ασφαλείας άλλαξαν.',
  'twoFactor.security.fresh':
    'Συνδεθείτε ξανά και επιβεβαιώστε την αλλαγή ασφαλείας μέσα σε πέντε λεπτά.',
  'twoFactor.security.expired':
    'Η ρύθμιση έληξε. Ξεκινήστε ξανά· η ενεργή εφαρμογή επαλήθευσης δεν άλλαξε.',
  'twoFactor.security.stale':
    'Η κατάσταση ασφαλείας άλλαξε. Φορτώστε την ξανά πριν από άλλη αλλαγή.',
  'twoFactor.security.upgrade':
    'Ανανεώστε τη σελίδα για τους νέους ελέγχους ασφαλείας.',
  'twoFactor.security.unavailable':
    'Οι αλλαγές ασφαλείας δεν είναι διαθέσιμες. Φορτώστε ξανά για επανέλεγχο.',
  'workspace.delete.email.deleted': 'Ο χώρος εργασίας διαγράφηκε',
  'workspace.delete.email.receipt':
    'Ο χώρος {name} διαγράφηκε οριστικά. Ο λογαριασμός σας παραμένει ενεργός.',
  'workspace.delete.email.refused': 'Η διαγραφή του χώρου απορρίφθηκε',
  'workspace.delete.email.refusal':
    'Δεν ήταν δυνατή η διαγραφή του χώρου {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Δεν ήταν δυνατή η επαλήθευση της χρέωσης. Δοκιμάστε ξανά.',
  'workspace.delete.email.live-subscription':
    'Μια τρέχουσα συνδρομή εμποδίζει τη διαγραφή.',
  'workspace.delete.email.has-other-members':
    'Άλλα μέλη εξακολουθούν να ανήκουν σε αυτόν τον χώρο.',
  'workspace.delete.email.footer':
    'Ζητήσατε τη διαγραφή αυτού του χώρου εργασίας.',

  'taxonomy.title': 'Κατηγορίες τόπων',
  'taxonomy.description': 'Οργανώστε τους τόπους σε αυτόν τον χώρο εργασίας.',
  'taxonomy.addCategory': 'Προσθήκη κατηγορίας',
  'taxonomy.readOnly':
    'Οι ιδιοκτήτες και οι διαχειριστές του χώρου μπορούν να διαχειρίζονται κατηγορίες.',
  'taxonomy.empty':
    'Δεν υπάρχουν ακόμη κατηγορίες. Οι τόποι μπορούν να μείνουν χωρίς κατηγορία.',
  'taxonomy.placeCount': 'Τόποι: {count}',
  'taxonomy.moveUp': 'Μετακίνηση του {name} πάνω',
  'taxonomy.moveDown': 'Μετακίνηση του {name} κάτω',
  'taxonomy.rename': 'Μετονομασία του {name}',
  'taxonomy.delete': 'Διαγραφή του {name}',
  'taxonomy.deleteTitle': 'Διαγραφή της κατηγορίας {name};',
  'taxonomy.deleteImpact': 'Τόποι που θα μείνουν χωρίς κατηγορία: {count}.',
  'taxonomy.deletePreserves':
    'Οι τόποι θα διατηρηθούν. Ο αριθμός μπορεί να αλλάξει όσο επεξεργάζονται άλλοι. Οι αποθηκευμένοι τόποι αυτής της κατηγορίας θα μείνουν επίσης χωρίς κατηγορία.',
  'taxonomy.loadFailed':
    'Δεν ήταν δυνατή η φόρτωση των κατηγοριών. Δοκιμάστε ξανά.',
  'taxonomy.unknownOutcome': 'Έλεγχος αν αποθηκεύτηκε η αλλαγή σας.',
  'taxonomy.reconcileFailed':
    'Δεν ήταν δυνατή η επιβεβαίωση της αποθήκευσης. Επαναφορτώστε πριν δοκιμάσετε ξανά.',
  'taxonomy.stale':
    'Οι κατηγορίες άλλαξαν κατά την επεξεργασία. Ελέγξτε την τρέχουσα λίστα.',
  'taxonomy.permissionChanged':
    'Η άδειά σας στον χώρο άλλαξε. Μπορείτε ακόμη να βλέπετε τις κατηγορίες.',
  'taxonomy.usage': 'Χρήση {used} από {limit} θέσεις κατηγοριών και ετικετών',
  'taxonomy.unlimited':
    'Θέσεις κατηγοριών και ετικετών σε χρήση: {used}. Χωρίς όριο.',
  'taxonomy.limitReached':
    'Επιτεύχθηκε το όριο κατηγοριών και ετικετών. Αφαιρέστε μια αχρησιμοποίητη εγγραφή πριν προσθέσετε άλλη.',
  'taxonomy.moved': 'Η κατηγορία {name} μετακινήθηκε.',
  'taxonomy.saved': 'Η κατηγορία αποθηκεύτηκε.',
  'taxonomy.deleted': 'Η κατηγορία διαγράφηκε. Οι τόποι διατηρήθηκαν.',
  'taxonomy.reload': 'Επαναφόρτωση',
  'taxonomy.review':
    'Ελέγξτε την τρέχουσα λίστα πριν δοκιμάσετε ξανά. Το πρόχειρό σας διατηρείται.',
  'taxonomy.colourInvalid': 'Εισαγάγετε δεκαεξαδικό χρώμα, όπως #3b82f6.',
  'taxonomy.categoryRemoved':
    'Αυτή η κατηγορία αφαιρέθηκε. Επιλέξτε άλλη ή αφήστε τον τόπο χωρίς κατηγορία.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Οδηγός',
  'help.eyebrow': 'Οδηγός',
  'help.title': 'Πώς να χρησιμοποιείτε το planned.travel',
  'help.description': 'Πώς συνδέονται οι οθόνες μεταξύ τους, με απλά λόγια.',
  'help.search.label': 'Βρείτε ένα άρθρο από τον τίτλο του',
  'help.search.placeholder': 'Αναζήτηση με τίτλο',
  'help.search.count': {
    one: '{count} άρθρο',
    other: '{count} άρθρα',
  },
  'help.search.clear': 'Απαλοιφή αναζήτησης',
  'help.empty.title': 'Δεν βρέθηκε κάτι σχετικό',
  'help.empty.body':
    'Δοκιμάστε μια πιο σύντομη λέξη ή απαλείψτε την αναζήτηση για να δείτε όλα τα άρθρα.',
  'help.contents': 'Περιεχόμενα',
  'help.contents.label': 'Περιεχόμενα του οδηγού',
  'help.next': 'Επόμενο: {title}',
  'help.anchor.copy': 'Αντιγραφή συνδέσμου προς την ενότητα {section}',
  'help.anchor.copied': 'Ο σύνδεσμος αντιγράφηκε',
  'help.anchor.failed':
    'Δεν ήταν δυνατή η αντιγραφή του συνδέσμου. Η γραμμή διευθύνσεων δείχνει πλέον σε αυτήν την ενότητα.',
  'help.notFound.title': 'Αυτό το άρθρο δεν υπάρχει',
  'help.notFound.body':
    'Ο σύνδεσμος μπορεί να είναι παλιός ή λανθασμένος. Η τρέχουσα λίστα βρίσκεται στον οδηγό.',
  'help.notFound.back': 'Πίσω στον οδηγό',
  'help.error': 'Ο οδηγός δεν φορτώθηκε',
  'help.article.getting-started.title': 'Τα πρώτα βήματα',
  'help.article.getting-started.summary':
    'Ο χώρος εργασίας σας, το πρώτο σας ταξίδι και πού βρίσκεται το καθετί.',
  'help.article.getting-started.intro':
    'Το planned.travel κρατά ένα ταξίδι σε ένα μέρος: τις ημέρες, τις κρατήσεις, τις αποσκευές και τα χρήματα.',
  'help.article.getting-started.workspace.heading':
    'Ο χώρος εργασίας και τα ταξίδια σας',
  'help.article.getting-started.workspace.body':
    'Ό,τι σχεδιάζετε βρίσκεται σε έναν χώρο εργασίας, και κάθε ταξίδι ανήκει σε έναν ακριβώς. Ένα νέο ταξίδι είναι ιδιωτικό για τα μέλη του μέχρι να αλλάξει η ορατότητά του.',
  'help.article.getting-started.workspace.switch':
    'Εργάζεστε σε έναν χώρο εργασίας κάθε φορά. Το μενού λογαριασμού εμφανίζει όσους ανήκετε, ώστε να αλλάζετε μεταξύ τους ή να δημιουργήσετε νέο.',
  'help.article.getting-started.trip.heading': 'Ξεκινώντας ένα ταξίδι',
  'help.article.getting-started.trip.open.title': 'Ανοίξτε τα ταξίδια σας',
  'help.article.getting-started.trip.open.detail':
    'Επιλέξτε «Τα ταξίδια μου» στην πλοήγηση και μετά «Όλα τα ταξίδια». Αν δεν έχετε ακόμη ταξίδια, η πρώτη οθόνη σας προτείνει να ξεκινήσετε ένα.',
  'help.article.getting-started.trip.new.title': 'Επιλέξτε «Νέο ταξίδι»',
  'help.article.getting-started.trip.new.detail':
    'Δώστε ένα όνομα στο ταξίδι. Δεν χρειάζεται τίποτε άλλο: ο προορισμός, οι ημερομηνίες και το νόμισμα προϋπολογισμού μπορούν να περιμένουν.',
  'help.article.getting-started.trip.create.title': 'Δημιουργήστε το ταξίδι',
  'help.article.getting-started.trip.create.detail':
    'Επιλέξτε «Δημιουργία ταξιδιού». Αν βάλατε ημερομηνίες, από αυτές φτιάχνεται το πρόγραμμα ημέρα προς ημέρα.',
  'help.article.getting-started.trip.undated.title':
    'Δεν έχετε ακόμη ημερομηνίες;',
  'help.article.getting-started.trip.undated.body':
    'Και ένα ταξίδι χωρίς ημερομηνίες έχει αριθμημένες ημέρες, οπότε μπορείτε να αρχίσετε τον σχεδιασμό πριν κλείσετε οτιδήποτε.',
  'help.article.getting-started.around.heading': 'Πώς να προσανατολιστείτε',
  'help.article.getting-started.around.body':
    'Τέσσερις ενότητες βρίσκονται πάντα στην πλοήγηση, στο πάνω μέρος μιας πλατιάς οθόνης και στο κάτω μέρος ενός κινητού:',
  'help.article.getting-started.around.trips':
    'Τα ταξίδια μου: τι έρχεται και κάθε ταξίδι που σχεδιάζετε.',
  'help.article.getting-started.around.vacay':
    'Άδειες: οι ημέρες που λείπετε, δίπλα στις ημέρες όλων των άλλων.',
  'help.article.getting-started.around.atlas':
    'Άτλαντας: ένας χάρτης με τις χώρες όπου έχετε πάει.',
  'help.article.getting-started.around.journey':
    'Χρονικό: ένα ταξιδιωτικό ημερολόγιο από τα ταξίδια σας.',
  'help.article.getting-started.around.tabs':
    'Μέσα σε ένα ταξίδι, οι καρτέλες είναι Πρόγραμμα, Μετακινήσεις, Κρατήσεις, Λίστες, Κόστη, Αρχεία και Ομάδα.',
  'help.article.getting-started.around.menu':
    'Το μενού λογαριασμού, πίσω από τη φωτογραφία σας, περιέχει τις «Ρυθμίσεις», το «Πλάνο και χρεώσεις» και αυτόν τον οδηγό.',
  'help.article.getting-started.next.heading': 'Πού να πάτε μετά',
  'help.article.getting-started.next.trips.label': 'Τα ταξίδια σας',
  'help.article.getting-started.next.trips.description':
    'Δείτε όλα τα ταξίδια ή ξεκινήστε ένα νέο.',
  'help.article.getting-started.next.settings.label': 'Ρυθμίσεις',
  'help.article.getting-started.next.settings.description':
    'Το προφίλ σας, η γλώσσα, η εμφάνιση και οι ειδοποιήσεις.',
  'help.article.planning-a-trip-day-by-day.title':
    'Σχεδιασμός ταξιδιού ημέρα προς ημέρα',
  'help.article.planning-a-trip-day-by-day.summary':
    'Προσθέστε τοποθεσίες, δώστε τους μια ημέρα και κρατήστε δίπλα τους σημειώσεις και μετακινήσεις.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Η καρτέλα «Πρόγραμμα» ενός ταξιδιού το παρουσιάζει ημέρα προς ημέρα, δίπλα σε έναν χάρτη και έναν πίνακα με τις τοποθεσίες που έχετε συγκεντρώσει.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Ημέρες και στάσεις',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Κάθε ημέρα έχει μία λίστα με τη σειρά που θα ακολουθήσετε: στάσεις, σημειώσεις και μετακινήσεις. Στάση είναι μια τοποθεσία που έχετε βάλει σε μια ημέρα.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Μια τοποθεσία χωρίς ημέρα περιμένει στον πίνακα «Τοποθεσίες» μέχρι να της δώσετε μία.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Ποιος μπορεί να αλλάξει το πρόγραμμα',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Ο ιδιοκτήτης του ταξιδιού και οι συντάκτες μπορούν να το αλλάξουν. Όλοι οι άλλοι μπορούν να το διαβάσουν, ενώ ένα αρχειοθετημένο ταξίδι είναι μόνο για ανάγνωση.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Προσθήκη τοποθεσίας',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Επιλέξτε «Προσθήκη τοποθεσίας»',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Ανοίγει μια φόρμα για τη νέα τοποθεσία.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Δώστε της όνομα',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Ένα όνομα αρκεί για αρχή. Τη θέση της μπορείτε να την ορίσετε αργότερα.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Διαλέξτε ημέρα ή αφήστε τη χωρίς προγραμματισμό',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Με ημέρα, γίνεται στάση σε αυτήν. Χωρίς ημέρα, μένει στον πίνακα «Τοποθεσίες».',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Για να ξεκινήσετε από τον χάρτη, ανοίξτε το μενού δίπλα στην «Προσθήκη τοποθεσίας», επιλέξτε «Τοποθέτηση στον χάρτη» και διαλέξτε το σημείο.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Μετακίνηση στοιχείων μεταξύ ημερών',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Σύρετε μια στάση ή μια σημείωση από τη λαβή της για να αλλάξετε τη σειρά της ή να τη μεταφέρετε σε άλλη ημέρα. Το μενού μιας στάσης προσφέρει επίσης τις επιλογές «Μετακίνηση σε άλλη ημέρα» και «Επιστροφή στα μη προγραμματισμένα».',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Μια τοποθεσία μπορεί να εμφανίζεται μόνο μία φορά σε μια ημέρα, και μια σημείωση ανήκει πάντα σε κάποια ημέρα.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Με την εστίαση σε μια λαβή αναδιάταξης: σηκώστε το στοιχείο, μετακινήστε το με τα πλήκτρα βέλους και πατήστε ξανά για να το αφήσετε. Το Escape το επαναφέρει στη θέση του.',
  'help.article.planning-a-trip-day-by-day.move.timed.title': 'Στάσεις με ώρα',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Αν μια νέα θέση έρχεται σε αντίθεση με την ώρα ενός στοιχείου, ερωτάστε πρώτα. Η μετακίνησή του σβήνει την ώρα.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Σημειώσεις',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Επιλέξτε «Προσθήκη σημείωσης» σε μια ημέρα για οτιδήποτε δεν είναι τοποθεσία, όπως μια υπενθύμιση να παραλάβετε τα εισιτήρια.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Στην ημέρα εμφανίζεται η μία γραμμή της σημείωσης. Μπορείτε να προσθέσετε περισσότερες λεπτομέρειες, ώρα και εικονίδιο.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Κρατήσεις και μετακινήσεις μέσα στην ημέρα',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Επιλέξτε μια ημέρα για να δείτε μαζί τις διαμονές, τις σημειώσεις και τις κρατήσεις της. Από εκεί μπορείτε να προσθέσετε διαμονή.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Οι μετακινήσεις που προσθέτετε στην καρτέλα «Μετακινήσεις» εμφανίζονται στις ημέρες που γίνονται. Η ημέρα μιας μετακίνησης προκύπτει από τις ημερομηνίες της, οπότε αλλάξτε τες σε εκείνη την καρτέλα.',
  'help.article.getting-started.next.planning.label':
    'Σχεδιασμός ταξιδιού ημέρα προς ημέρα',
  'help.article.getting-started.next.planning.description':
    'Προσθέστε τοποθεσίες, βάλτε τις ημέρες σας σε σειρά και κρατήστε σημειώσεις.',
  'help.article.money-and-who-owes-what.title': 'Χρήματα και ποιος χρωστάει τι',
  'help.article.money-and-who-owes-what.summary':
    'Καταγράψτε τι κοστίζει ένα ταξίδι, μοιράστε το και δείτε ποιος χρωστάει σε ποιον.',
  'help.article.money-and-who-owes-what.intro':
    'Ανοίξτε ένα ταξίδι και επιλέξτε Κόστη. Εκεί βρίσκονται τα έξοδα του ταξιδιού, με το τι χρωστάει και τι του χρωστούν στον καθένα.',
  'help.article.money-and-who-owes-what.expense.heading': 'Καταγραφή εξόδου',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Επιλέξτε Προσθήκη εξόδου',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Το κουμπί είναι στο πάνω μέρος της καρτέλας Κόστη.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Πείτε για τι ήταν',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Δώστε όνομα και ποσό. Μπορείτε επίσης να ορίσετε κατηγορία και ημερομηνία και να προσθέσετε σημείωση.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Επιλέξτε ποιος πλήρωσε',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Το πεδίο Πλήρωσε ξεκινά με την τιμή Κανείς ακόμη. Διαλέξτε το άτομο που πλήρωσε, ώστε να του χρωστούν οι άλλοι, και μετά επιλέξτε Προσθήκη εξόδου.',
  'help.article.money-and-who-owes-what.expense.change':
    'Μπορείτε να επεξεργαστείτε ή να διαγράψετε ένα έξοδο από τη γραμμή του. Η διαγραφή δεν αναιρείται.',
  'help.article.money-and-who-owes-what.split.heading': 'Μοίρασμα',
  'help.article.money-and-who-owes-what.split.body':
    'Ένα νέο έξοδο μοιράζεται ισόποσα σε όλους στο ταξίδι. Ξεμαρκάρετε όποιον δεν αφορά ή διαλέξτε άλλον τρόπο μοιρασιάς.',
  'help.article.money-and-who-owes-what.split.equal':
    'Ισόποσα: όλοι όσοι συμπεριλαμβάνονται πληρώνουν το ίδιο.',
  'help.article.money-and-who-owes-what.split.exact':
    'Ακριβώς: γράφετε τι χρωστάει ο καθένας, και τα ποσά πρέπει να δίνουν το σύνολο.',
  'help.article.money-and-who-owes-what.split.shares':
    'Μερίδες: δίνετε βάρος στη μοιρασιά, για παράδειγμα 2 μερίδες για ένα ζευγάρι και 1 για κάθε άλλον.',
  'help.article.money-and-who-owes-what.split.percent':
    'Ποσοστό: δίνετε σε καθέναν ένα ποσοστό, και τα ποσοστά πρέπει να δίνουν 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Νομίσματα',
  'help.article.money-and-who-owes-what.currency.budget':
    'Κάθε ταξίδι έχει νόμισμα προϋπολογισμού, που επιλέγεται όταν δημιουργείται. Τα σύνολα και τα υπόλοιπα είναι σε αυτό.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Αν πληρώσατε σε άλλο νόμισμα, διαλέξτε το στο έξοδο και γράψτε πόσο ήταν στο νόμισμα προϋπολογισμού σύμφωνα με το αντίγραφο κίνησης. Κρατούνται και τα δύο ποσά, και η ισοτιμία μεταξύ τους δεν αλλάζει όταν αλλάζουν οι ισοτιμίες της αγοράς. Αν το ταξίδι έχει ήδη ισοτιμία για αυτό το νόμισμα, η φόρμα προτείνει ποσό που μπορείτε να αλλάξετε.',
  'help.article.money-and-who-owes-what.currency.display':
    'Το Νόμισμα εμφάνισης προσθέτει ένα δεύτερο, κατά προσέγγιση ποσό σε νόμισμα της επιλογής σας, μόνο για εσάς. Ποσό χωρίς καταγεγραμμένη ισοτιμία σημειώνεται ως Χωρίς μετατροπή.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Αλλαγή νομίσματος προϋπολογισμού',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Μόνο ο ιδιοκτήτης του ταξιδιού μπορεί να το κάνει, από την καρτέλα Κόστη. Επιβεβαιώνει μία ισοτιμία, και με αυτήν μετατρέπονται τα σύνολα και τα υπόλοιπα.',
  'help.article.money-and-who-owes-what.settle.heading':
    'Τακτοποίηση λογαριασμών',
  'help.article.money-and-who-owes-what.settle.body':
    'Η Τακτοποίηση προτείνει ποιος πρέπει να πληρώσει ποιον ώστε να είναι όλοι πάτσι. Τα Υπόλοιπα δείχνουν πού βρίσκεται ο καθένας.',
  'help.article.money-and-who-owes-what.settle.record':
    'Όταν κάποιος πληρώσει, επιλέξτε Τακτοποίηση δίπλα στην πρόταση, ελέγξτε τα στοιχεία και καταγράψτε την πληρωμή. Για οποιαδήποτε άλλη πληρωμή, επιλέξτε Προσθήκη πληρωμής.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Μια πληρωμή δεν επεξεργάζεται. Αν είναι λάθος, διαγράψτε την και καταγράψτε την ξανά.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Δεν μετακινούνται χρήματα',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Η καταγραφή πληρωμής ενημερώνει μόνο τα υπόλοιπα. Τα χρήματα τα στέλνετε εσείς, για παράδειγμα με τραπεζική μεταφορά ή μετρητά.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Ποιος μπορεί να αλλάξει τα κόστη',
  'help.article.money-and-who-owes-what.roles.write':
    'Οι ιδιοκτήτες και οι συντάκτες του ταξιδιού μπορούν να προσθέτουν, να επεξεργάζονται και να διαγράφουν έξοδα και να καταγράφουν πληρωμές.',
  'help.article.money-and-who-owes-what.roles.read':
    'Οι αναγνώστες, και τα μέλη του χώρου εργασίας που βλέπουν το ταξίδι χωρίς να συμμετέχουν, μπορούν να διαβάζουν τα κόστη αλλά όχι να τα αλλάζουν. Σε αρχειοθετημένο ταξίδι δεν μπορεί να τα αλλάξει κανείς μέχρι να επαναφερθεί.',
  'help.article.getting-started.next.money.label':
    'Χρήματα και ποιος χρωστάει τι',
  'help.article.getting-started.next.money.description':
    'Καταγράψτε κόστη, μοιράστε τα και τακτοποιηθείτε.',
  'help.article.packing-lists.title': 'Λίστες βαλίτσας',
  'help.article.packing-lists.summary':
    'Φτιάξτε λίστες βαλίτσας και εκκρεμοτήτων, τσεκάρετε και αντιγράψτε ένα ταξίδι.',
  'help.article.packing-lists.intro':
    'Ανοίξτε ένα ταξίδι και επιλέξτε Λίστες. Εκεί βρίσκονται οι λίστες βαλίτσας και οι εκκρεμότητες του ταξιδιού.',
  'help.article.packing-lists.packs.heading': 'Βαλίτσα και εκκρεμότητες',
  'help.article.packing-lists.packs.add.title': 'Επιλέξτε Νέα λίστα',
  'help.article.packing-lists.packs.add.detail':
    'Το κουμπί βρίσκεται στο πάνω μέρος της καρτέλας Λίστες.',
  'help.article.packing-lists.packs.shape.title':
    'Ορίστε σε τι χρησιμεύει η λίστα',
  'help.article.packing-lists.packs.shape.detail':
    'Δώστε της όνομα και διαλέξτε είδος: Βαλίτσα, Εκκρεμότητες, Ψώνια ή Έγγραφα. Στο Ανήκει σε, αφήστε το Όλοι στο ταξίδι ή διαλέξτε ένα άτομο.',
  'help.article.packing-lists.packs.items.title': 'Προσθέστε αντικείμενα',
  'help.article.packing-lists.packs.items.detail':
    'Γράψτε ένα αντικείμενο στο πεδίο κάτω από τη λίστα και πατήστε Enter. Το κουμπί δίπλα στο πεδίο ανοίγει την πλήρη φόρμα, όπου ορίζετε βάρος, ομάδα ή υπεύθυνο.',
  'help.article.packing-lists.packs.groups':
    'Με την Προσθήκη ομάδας βάζετε τα αντικείμενα κάτω από επικεφαλίδες, όπως Ρούχα. Μια άδεια λίστα βαλίτσας προσφέρει επίσης την Προσθήκη του βασικού συνόλου, με συνηθισμένα πράγματα για αρχή.',
  'help.article.packing-lists.packs.templates':
    'Για να ξαναχρησιμοποιήσετε μια λίστα, επιλέξτε Αποθήκευση ως πρότυπο στο μενού της. Όλοι στον χώρο εργασίας σας βλέπουν το πρότυπο, και το Από πρότυπο προσθέτει από αυτό μια νέα λίστα σε ένα ταξίδι.',
  'help.article.packing-lists.packs.roles.title':
    'Ποιος μπορεί να αλλάξει τις λίστες',
  'help.article.packing-lists.packs.roles.body':
    'Ο κάτοχος και οι συντάκτες του ταξιδιού μπορούν να αλλάξουν τις λίστες. Οι υπόλοιποι που βλέπουν το ταξίδι μπορούν να τις διαβάσουν. Σε αρχειοθετημένο ταξίδι δεν τις αλλάζει κανείς μέχρι να αποκατασταθεί.',
  'help.article.packing-lists.ticking.heading': 'Τσεκάρισμα',
  'help.article.packing-lists.ticking.body':
    'Τσεκάρετε το κουτάκι δίπλα σε ένα αντικείμενο όταν το πακετάρετε ή το ολοκληρώσετε. Όλοι όσοι ανοίγουν τη λίστα βλέπουν το ίδιο τσεκ, και η μπάρα προόδου προχωρά.',
  'help.article.packing-lists.ticking.filters':
    'Τα Μένουν ακόμη και Έτοιμο φιλτράρουν τα αντικείμενα ανάλογα με το τσεκ. Το Κοινές δείχνει τις λίστες για όλους στο ταξίδι και το Δικές μου όσες σας ανήκουν.',
  'help.article.packing-lists.ticking.all':
    'Το μενού μιας λίστας έχει τα Τσέκαρε όλα, Ξετσέκαρε όλα και Μηδενισμός για το επόμενο ταξίδι, που κρατά τα αντικείμενα και αφαιρεί τα τσεκ.',
  'help.article.packing-lists.copy.heading': 'Αντιγραφή ταξιδιού',
  'help.article.packing-lists.copy.body':
    'Στα Τα ταξίδια μου, ανοίξτε το μενού ενός ταξιδιού και επιλέξτε Αντιγραφή. Ονομάστε το αντίγραφο, ορίστε ημερομηνίες ή επιλέξτε Αντιγραφή χωρίς ημερομηνίες και μετά Αντιγραφή ταξιδιού. Όποιος βλέπει ένα ταξίδι μπορεί να το αντιγράψει, και το αντίγραφο είναι δικό του.',
  'help.article.packing-lists.copy.carries':
    'Μεταφέρονται οι ημέρες, τα μέρη, οι σημειώσεις και οι λίστες, εκτός από τις λίστες εκκρεμοτήτων. Μια αντιγραμμένη λίστα έρχεται χωρίς τσεκ και χωρίς ανατεθειμένα άτομα.',
  'help.article.packing-lists.copy.stays.title': 'Τι δεν αντιγράφεται',
  'help.article.packing-lists.copy.stays.body':
    'Δεν αντιγράφονται οι κρατήσεις, οι μετακινήσεις, οι διαμονές, τα έξοδα, τα αρχεία και τα άτομα του ταξιδιού.',
  'help.article.getting-started.next.packing.label': 'Λίστες βαλίτσας',
  'help.article.getting-started.next.packing.description':
    'Φτιάξτε βαλίτσα, τσεκάρετε και αντιγράψτε ένα ταξίδι.',
  'help.article.sharing-a-trip.title': 'Κοινή χρήση ταξιδιού',
  'help.article.sharing-a-trip.summary':
    'Προσθέστε άτομα σε ένα ταξίδι, ορίστε τι μπορούν να κάνουν και ποιοι το βλέπουν.',
  'help.article.sharing-a-trip.intro':
    'Η Κοινή χρήση, στο πάνω μέρος ενός ταξιδιού, ανοίγει την οθόνη Άτομα. Δείχνει ποιοι συμμετέχουν και ποιοι μπορούν να βρουν το ταξίδι.',
  'help.article.sharing-a-trip.members.heading':
    'Τα μέλη του ταξιδιού και οι ρόλοι τους',
  'help.article.sharing-a-trip.members.body':
    'Μέλος του ταξιδιού είναι ένα άτομο με λογαριασμό που συμμετέχει σε αυτό. Κάθε μέλος έχει έναν ρόλο.',
  'help.article.sharing-a-trip.members.owner':
    'Ιδιοκτήτης: κάνει ό,τι και ο συντάκτης, και επιπλέον αλλάζει τα στοιχεία του ταξιδιού, το αρχειοθετεί ή το διαγράφει και διαχειρίζεται τα άτομα.',
  'help.article.sharing-a-trip.members.editor':
    'Συντάκτης: αλλάζει το πρόγραμμα και τα έξοδα και συμμετέχει στη συζήτηση, στις σημειώσεις και στις ψηφοφορίες του ταξιδιού.',
  'help.article.sharing-a-trip.members.viewer':
    'Αναγνώστης: διαβάζει το ταξίδι, μαζί με τα έξοδα και τη συζήτηση, χωρίς να αλλάζει τίποτα.',
  'help.article.sharing-a-trip.members.add':
    'Για να προσθέσει κάποιον, ένας ιδιοκτήτης πηγαίνει στην Προσθήκη ατόμου, βρίσκει ένα άτομο του χώρου εργασίας, επιλέγει ρόλο στο Συμμετέχει ως και μετά Προσθήκη στο ταξίδι.',
  'help.article.sharing-a-trip.members.change':
    'Ένας ιδιοκτήτης μπορεί να αλλάξει τον ρόλο ενός μέλους ή να το αφαιρέσει από τη λίστα. Ένα ταξίδι μπορεί να έχει πολλούς ιδιοκτήτες.',
  'help.article.sharing-a-trip.members.link':
    'Ένας ιδιοκτήτης μπορεί επίσης να δημιουργήσει σύνδεσμο πρόσκλησης. Όσοι ανήκουν στον χώρο εργασίας και τον ανοίξουν μπορούν να συμμετάσχουν ως αναγνώστες ή συντάκτες, ποτέ ως ιδιοκτήτες. Αν ο σύνδεσμος αντικατασταθεί ή απενεργοποιηθεί, τα αντίγραφα που έχουν ήδη σταλεί παύουν να λειτουργούν.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Κάποιος εκτός του χώρου εργασίας',
  'help.article.sharing-a-trip.members.workspace.body':
    'Μέλη ενός ταξιδιού μπορούν να γίνουν μόνο άτομα του χώρου εργασίας σας. Ένας ιδιοκτήτης ή διαχειριστής του χώρου προσκαλεί πρώτα το νέο άτομο από τις Ρυθμίσεις.',
  'help.article.sharing-a-trip.guests.heading': 'Καλεσμένοι',
  'help.article.sharing-a-trip.guests.body':
    'Καλεσμένος είναι κάποιος που ταξιδεύει μαζί σας χωρίς λογαριασμό. Είναι μόνο ένα όνομα: δεν μπορεί να συνδεθεί και δεν λαμβάνει ειδοποιήσεις.',
  'help.article.sharing-a-trip.guests.add':
    'Για να προσθέσει έναν, ο ιδιοκτήτης γράφει ένα όνομα στο Ταξιδεύουν μαζί σου και επιλέγει Προσθήκη καλεσμένου. Δύο καλεσμένοι του ίδιου ταξιδιού δεν μπορούν να έχουν το ίδιο όνομα, και ένα ταξίδι χωρά έως 50 καλεσμένους.',
  'help.article.sharing-a-trip.guests.manage':
    'Ένας ιδιοκτήτης μπορεί να μετονομάσει ή να αφαιρέσει έναν καλεσμένο. Αν το άτομο γίνει αργότερα μέλος, ο ιδιοκτήτης μπορεί να συγχωνεύσει τον καλεσμένο με αυτό το μέλος. Αυτό δεν αναιρείται.',
  'help.article.sharing-a-trip.visibility.heading': 'Ποιοι βλέπουν ένα ταξίδι',
  'help.article.sharing-a-trip.visibility.private':
    'Ένα νέο ταξίδι είναι ιδιωτικό: το βλέπουν μόνο τα μέλη του.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Στο Ποιοι μπορούν να βρουν αυτό το ταξίδι, ένας ιδιοκτήτης μπορεί να ενεργοποιήσει το Ορατό σε όλους στον χώρο εργασίας. Τότε όλοι εκεί μπορούν να το ανοίξουν και να το διαβάσουν, αλλά το πρόγραμμα το αλλάζουν μόνο ιδιοκτήτες και συντάκτες.',
  'help.article.sharing-a-trip.leaving.heading': 'Αποχώρηση από ταξίδι',
  'help.article.sharing-a-trip.leaving.body':
    'Κάθε μέλος μπορεί να αποχωρήσει: στην οθόνη Άτομα, επιλέξτε Αποχώρηση από το ταξίδι δίπλα στο όνομά σας και επιβεβαιώστε.',
  'help.article.sharing-a-trip.leaving.private':
    'Ό,τι προσθέσατε μένει στο ταξίδι. Ένα ιδιωτικό ταξίδι δεν μπορείτε πια να το ανοίξετε, εκτός αν σας προσθέσουν ξανά. Αν το ταξίδι είναι ορατό στον χώρο εργασίας, μπορείτε ακόμη να το διαβάζετε.',
  'help.article.sharing-a-trip.leaving.costs':
    'Η αποχώρηση δεν σβήνει τη συμμετοχή σας στα έξοδα: τα μερίδιά σας διατηρούνται και τα ποσά που δεν έχουν τακτοποιηθεί μένουν στα υπόλοιπα.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Ο τελευταίος ιδιοκτήτης',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Ένα ταξίδι έχει πάντα τουλάχιστον έναν ιδιοκτήτη. Αν είστε ο μόνος, κάντε πρώτα ιδιοκτήτη κάποιον άλλον.',
  'help.article.getting-started.next.sharing.label': 'Κοινή χρήση ταξιδιού',
  'help.article.getting-started.next.sharing.description':
    'Προσθέστε άτομα, δώστε ρόλους και ορίστε ποιοι βλέπουν το ταξίδι.',
  'help.article.your-account-and-security.title':
    'Ο λογαριασμός σας και η ασφάλεια',
  'help.article.your-account-and-security.summary':
    'Το προφίλ, η εμφάνιση και οι ειδοποιήσεις, η σύνδεση και ο χώρος εργασίας σας.',
  'help.article.your-account-and-security.intro':
    'Η ενότητα «Ρυθμίσεις», στο μενού λογαριασμού, συγκεντρώνει τις επιλογές του λογαριασμού και του χώρου εργασίας σας.',
  'help.article.your-account-and-security.profile.heading': 'Το προφίλ σας',
  'help.article.your-account-and-security.profile.body':
    'Η ενότητα «Προφίλ» δείχνει το όνομα, το email και τον ρόλο σας στον χώρο εργασίας. Το όνομα και το email προέρχονται από τον λογαριασμό με τον οποίο συνδέεστε.',
  'help.article.your-account-and-security.profile.regional':
    'Στο «Ημερομηνίες, ποσά και μονάδες» μπορείτε να επιλέξετε δική σας ζώνη ώρας, νόμισμα, μορφή ημερομηνίας, πρώτη ημέρα της εβδομάδας και μονάδα απόστασης. Ό,τι μένει στην προεπιλογή ακολουθεί τον χώρο εργασίας. Επιλέξτε «Αποθήκευση αλλαγών» για να κρατήσετε τις επιλογές σας.',
  'help.article.your-account-and-security.preferences.heading':
    'Γλώσσα, εμφάνιση και ειδοποιήσεις',
  'help.article.your-account-and-security.preferences.language':
    'Στην ενότητα «Γλώσσα» επιλέξτε τη γλώσσα στην οποία διαβάζετε το προϊόν. Η επιλογή ισχύει μόνο για εσάς, σε κάθε συσκευή όπου συνδέεστε. Το «Ακολούθησε τον χώρο εργασίας» σας επιστρέφει στη γλώσσα του χώρου εργασίας.',
  'help.article.your-account-and-security.preferences.appearance':
    'Στην ενότητα «Εμφάνιση» μπορείτε:',
  'help.article.your-account-and-security.preferences.theme':
    'Να επιλέξετε το θέμα «Φωτεινό», «Σκούρο» ή «Σύστημα». Το «Σύστημα» ακολουθεί τη συσκευή σας.',
  'help.article.your-account-and-security.preferences.layout':
    'Να ενεργοποιήσετε το «Ευρεία διάταξη» για να χρησιμοποιείται όλο το πλάτος της εφαρμογής. Αποθηκεύεται μόνο σε αυτό το πρόγραμμα περιήγησης.',
  'help.article.your-account-and-security.preferences.motion':
    'Να ενεργοποιήσετε το «Λιγότερη κίνηση» για πιο ήπιες κινήσεις.',
  'help.article.your-account-and-security.preferences.map':
    'Να διαλέξετε στο «Στιλ χάρτη» τον χάρτη του σχεδιαστή και του άτλαντα.',
  'help.article.your-account-and-security.preferences.codes':
    'Να ενεργοποιήσετε το «Απόκρυψη των κωδικών επιβεβαίωσης μέχρι να τους ζητήσω», ώστε οι κωδικοί επιβεβαίωσης σε κρατήσεις και μεταφορές να μένουν κρυμμένοι ώσπου να πατήσετε έναν.',
  'help.article.your-account-and-security.preferences.notifications':
    'Στην ενότητα «Ειδοποιήσεις» κάθε είδος συμβάντος έχει δικούς του διακόπτες, όπως «Στην εφαρμογή» και «Ηλ. ταχυδρομείο». Ισχύουν μόνο για εσάς: αν κλείσετε έναν, αλλάζει το τι μαθαίνετε, όχι το τι συμβαίνει.',
  'help.article.your-account-and-security.security.heading':
    'Σύνδεση και ασφάλεια',
  'help.article.your-account-and-security.security.body':
    'Η ενότητα «Ασφάλεια» δείχνει αν το email σας είναι επαληθευμένο και πώς συνδέεστε.',
  'help.article.your-account-and-security.security.password':
    'Για νέο κωδικό πρόσβασης, επιλέξτε «Αλλαγή κωδικού» και μετά «Ζητήστε νέο σύνδεσμο». Θα λάβετε με email έναν σύνδεσμο που λειτουργεί μία φορά και λήγει σε μία ώρα.',
  'help.article.your-account-and-security.security.two-factor':
    'Η επιλογή «Ταυτοποίηση δύο παραγόντων» ζητά κωδικό από εφαρμογή ελέγχου ταυτότητας όταν συνδέεστε με email και κωδικό πρόσβασης. Επιλέξτε «Ενεργοποίηση», επιβεβαιώστε τον κωδικό σας, προσθέστε το κλειδί ρύθμισης στην εφαρμογή και πληκτρολογήστε τον κωδικό που δείχνει.',
  'help.article.your-account-and-security.security.passkeys':
    'Στο «Διαχείριση κλειδιών πρόσβασης» προσθέτετε, μετονομάζετε και αφαιρείτε κλειδιά πρόσβασης, με τα οποία συνδέεστε με δακτυλικό αποτύπωμα, πρόσωπο ή κλειδί ασφαλείας.',
  'help.article.your-account-and-security.security.backup.title':
    'Φυλάξτε τους εφεδρικούς κωδικούς',
  'help.article.your-account-and-security.security.backup.body':
    'Όταν ενεργοποιείτε τον έλεγχο δύο παραγόντων, λαμβάνετε εφεδρικούς κωδικούς που εμφανίζονται μόνο τότε. Καθένας λειτουργεί μία φορά αν δεν μπορείτε να χρησιμοποιήσετε την εφαρμογή.',
  'help.article.your-account-and-security.security.sessions':
    'Το «Αποσύνδεση» τερματίζει τη συνεδρία σε αυτό το πρόγραμμα περιήγησης, ενώ οι άλλες συσκευές μένουν συνδεδεμένες. Για να τις αποσυνδέσετε, επιλέξτε «Αποσύνδεση άλλων συσκευών» όπου προσφέρεται.',
  'help.article.your-account-and-security.workspace.heading':
    'Ο χώρος εργασίας σας',
  'help.article.your-account-and-security.workspace.body':
    'Ένας χώρος εργασίας έχει δικά του ταξίδια, μέρη και άτομα. Αν ανήκετε σε περισσότερους, αλλάζετε από το μενού λογαριασμού.',
  'help.article.your-account-and-security.workspace.settings':
    'Η ενότητα «Χώρος εργασίας», στις «Ρυθμίσεις», δείχνει τα μέλη και τους ρόλους τους, τις θέσεις σε χρήση και τις εκκρεμείς προσκλήσεις. Στο «Κοινές προεπιλογές», ένας ιδιοκτήτης ή διαχειριστής του χώρου ορίζει νόμισμα, γλώσσα, ζώνη ώρας, μορφή ημερομηνίας, πρώτη ημέρα της εβδομάδας και μονάδα απόστασης με τα οποία ξεκινούν τα μέλη.',
  'help.article.your-account-and-security.workspace.invite':
    'Για να προσκαλέσει κάποιον, ένας ιδιοκτήτης ή διαχειριστής ανοίγει το «Διαχείριση» στο μενού λογαριασμού και μετά το «Μέλη».',
  'help.article.your-account-and-security.workspace.leave':
    'Για να αποχωρήσετε, επιλέξτε «Αποχώρηση από τον χώρο εργασίας» δίπλα στο όνομά σας στη λίστα μελών και επιβεβαιώστε. Χάνετε την πρόσβαση στον χώρο εργασίας. Ο λογαριασμός σας παραμένει, όπως και τα ταξίδια και οι εγγραφές εξόδων του χώρου.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Ο τελευταίος ιδιοκτήτης',
  'help.article.your-account-and-security.workspace.owner.body':
    'Ένας χώρος εργασίας έχει πάντα τουλάχιστον έναν ιδιοκτήτη. Αν είστε ο μόνος, δεν μπορείτε να αποχωρήσετε.',
  'help.article.getting-started.next.account.label':
    'Ο λογαριασμός σας και η ασφάλεια',
  'help.article.getting-started.next.account.description':
    'Ρυθμίστε γλώσσα και θέμα, διαχειριστείτε τη σύνδεση και δείτε τον χώρο εργασίας σας.',
  'help.article.keyboard-shortcuts.title': 'Συντομεύσεις πληκτρολογίου',
  'help.article.keyboard-shortcuts.summary':
    'Τα πλήκτρα που λειτουργούν όταν γράφετε σε μια συζήτηση, μετακινείτε στοιχεία στον προγραμματιστή και χρησιμοποιείτε τον χάρτη και τις λίστες του.',
  'help.article.keyboard-shortcuts.intro':
    'Αυτές είναι όλες οι συντομεύσεις πληκτρολογίου του προϊόντος. Καμία δεν λειτουργεί παντού: κάθε μία ισχύει μόνο εκεί όπου περιγράφεται.',
  'help.article.keyboard-shortcuts.conv.heading': 'Γράφοντας σε μια συζήτηση',
  'help.article.keyboard-shortcuts.conv.body':
    'Στο πλαίσιο μηνύματος μιας συζήτησης, σε συσκευή με ποντίκι ή trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Στέλνει το μήνυμα.',
  'help.article.keyboard-shortcuts.conv.line': 'Προσθέτει μια νέα γραμμή.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Ακυρώνει όσο επεξεργάζεστε ένα μήνυμα ή απαντάτε σε ένα.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Σε οθόνη αφής, το Enter προσθέτει γραμμή. Για αποστολή χρησιμοποιήστε το κουμπί αποστολής.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Μετακίνηση στοιχείων στον προγραμματιστή',
  'help.article.keyboard-shortcuts.planner.body':
    'Κάθε στάση, σημείωση και μεταφορά μιας ημέρας έχει μια λαβή αναδιάταξης. Με εστιασμένη λαβή:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Σηκώνει το στοιχείο και, όσο κρατιέται, το αφήνει στην ημέρα πάνω από την οποία βρίσκεται. Το Enter κάνει το ίδιο.',
  'help.article.keyboard-shortcuts.planner.move':
    'Μετακινεί το κρατημένο στοιχείο πάνω και κάτω στο δρομολόγιο και ανάμεσα στις ημέρες.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Επαναφέρει το κρατημένο στοιχείο εκεί που ήταν.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Όταν δεν κρατιέται τίποτα, πρώτα σταματά την τοποθέτηση καρφίτσας στον χάρτη και μετά καθαρίζει την επιλογή.',
  'help.article.keyboard-shortcuts.map.heading': 'Ο χάρτης και οι λίστες του',
  'help.article.keyboard-shortcuts.map.list':
    'Στον άτλαντα, η λίστα χωρών είναι μία στάση για το πλήκτρο Tab. Με εστιασμένη μια χώρα της λίστας:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Κινείται πάνω και κάτω στη λίστα, μία χώρα τη φορά.',
  'help.article.keyboard-shortcuts.map.page':
    'Ανεβαίνει πέντε χώρες. Το Page Down κατεβαίνει πέντε.',
  'help.article.keyboard-shortcuts.map.home':
    'Πηγαίνει στην πρώτη χώρα. Το End στην τελευταία.',
  'help.article.keyboard-shortcuts.map.type':
    'Η πληκτρολόγηση της αρχής του ονόματος μιας χώρας μεταβαίνει σε αυτήν.',
  'help.article.keyboard-shortcuts.map.bars':
    'Το φίλτρο κατηγοριών πάνω από έναν χάρτη και τα χειριστήρια του χάρτη είναι γραμμές εργαλείων. Με εστιασμένο ένα κουμπί σε μία από αυτές:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Μετακινείται ανάμεσα στα κουμπιά: κατά μήκος του φίλτρου ή πάνω και κάτω στα χειριστήρια.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Πηγαίνει στο πρώτο κουμπί. Το End στο τελευταίο.',
  'help.article.getting-started.next.shortcuts.label':
    'Συντομεύσεις πληκτρολογίου',
  'help.article.getting-started.next.shortcuts.description':
    'Δείτε ποια πλήκτρα γράφουν, μετακινούν και περιηγούνται για εσάς.',
  'help.article.plans-and-billing.title': 'Πλάνα και χρέωση',
  'help.article.plans-and-billing.summary':
    'Δες το πλάνο και τα όρια του χώρου εργασίας, άλλαξε πλάνο και διαχειρίσου την πληρωμή.',
  'help.article.plans-and-billing.intro':
    'Ένα πλάνο ανήκει σε χώρο εργασίας, όχι σε άτομο. Όλα βρίσκονται στην οθόνη «Χρεώσεις» των Ρυθμίσεων.',
  'help.article.plans-and-billing.read.heading':
    'Ανάγνωση του πλάνου και των ορίων του',
  'help.article.plans-and-billing.read.body':
    'Η κορυφή της οθόνης δείχνει το τρέχον πλάνο και αν ανανεώνεται ή λήγει. Από κάτω, η χρήση δείχνει πόσο από κάθε όριο έχει καταναλώσει ο χώρος: μέλη, ταξίδια, αποθήκευση και μέρη.',
  'help.article.plans-and-billing.read.live':
    'Η χρήση μετριέται ζωντανά και ακολουθεί το πλάνο που ισχύει τώρα. Ένας μετρητής λέει πότε εξαντλείται το όριό του και πότε το πλάνο δεν έχει όριο.',
  'help.article.plans-and-billing.read.role.title':
    'Μόνο οι ιδιοκτήτες και οι διαχειριστές μπορούν να αλλάξουν κάτι',
  'help.article.plans-and-billing.read.role.body':
    'Αν είσαι μέλος του χώρου εργασίας, μπορείς να διαβάσεις την οθόνη «Χρεώσεις» αλλά όχι να την αλλάξεις.',
  'help.article.plans-and-billing.change.heading': 'Αλλαγή πλάνου',
  'help.article.plans-and-billing.change.interval.title':
    'Επίλεξε μηνιαία ή ετήσια',
  'help.article.plans-and-billing.change.interval.detail':
    'Χρησιμοποίησε τον διακόπτη «Περίοδος χρέωσης» πάνω από τα πλάνα.',
  'help.article.plans-and-billing.change.members.title': 'Όρισε τα μέλη',
  'help.article.plans-and-billing.change.members.detail':
    'Σε πλάνο που χρεώνεται ανά μέλος, επίλεξε πρώτα τον αριθμό των μελών. Δεν μπορεί να είναι μικρότερος από τα άτομα που ήδη υπάρχουν στον χώρο.',
  'help.article.plans-and-billing.change.choose.title': 'Επίλεξε το πλάνο',
  'help.article.plans-and-billing.change.choose.detail':
    'Πάτησε το κουμπί του πλάνου που θες. Ανάλογα με την αλλαγή, πας στην Polar για να πληρώσεις ή η αλλαγή εφαρμόζεται και επιστρέφεις εδώ.',
  'help.article.plans-and-billing.change.confirm':
    'Η οθόνη επιβεβαιώνει μετά το νέο πλάνο ή λέει ότι η αλλαγή είναι προγραμματισμένη και πότε ισχύει. Αν περιμένει ακόμη, χρησιμοποίησε «Ανανέωση».',
  'help.article.plans-and-billing.change.code':
    'Έχεις κωδικό προσφοράς; Άνοιξε «Έχετε κωδικό προσφοράς;» πάνω από τα πλάνα και γράψ’ τον. Ισχύει από την επόμενη ανανέωση.',
  'help.article.plans-and-billing.pay.heading': 'Διαχείριση πληρωμής',
  'help.article.plans-and-billing.pay.body':
    'Το «Διαχείριση χρεώσεων» ανοίγει την πύλη χρέωσης της Polar, του παρόχου πληρωμών μας. Εκεί διαχειρίζεσαι κάρτα, διεύθυνση χρέωσης και αποδείξεις, καθώς και την ακύρωση.',
  'help.article.plans-and-billing.pay.none':
    'Όσο ένας χώρος δεν έχει επιλέξει επί πληρωμή πλάνο, δεν έχει προφίλ χρέωσης και το «Διαχείριση χρεώσεων» είναι απενεργοποιημένο. Η επιλογή επί πληρωμή πλάνου το δημιουργεί.',
  'help.article.plans-and-billing.pay.orders':
    'Το «Παραγγελίες», πιο κάτω στην οθόνη, παραθέτει τις παραγγελίες του χώρου, τις νεότερες πρώτα.',
  'help.article.plans-and-billing.pay.failed':
    'Αν η τελευταία πληρωμή δεν πέρασε, το λέει το μπλοκ του πλάνου στην κορυφή. Ενημέρωσε την κάρτα σου στην πύλη.',
  'help.article.getting-started.next.billing.label': 'Πλάνα και χρέωση',
  'help.article.getting-started.next.billing.description':
    'Δες το πλάνο και τα όρια, άλλαξε πλάνο και διαχειρίσου την πληρωμή.',
} satisfies TranslationOf<typeof En>

export default messages
