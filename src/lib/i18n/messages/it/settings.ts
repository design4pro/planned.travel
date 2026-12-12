/**
 * Everything the settings module says, in Italian.
 *
 * Authored from `../en/settings.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Register.** «Tu», as everywhere else in the Italian catalogue.
 *
 * **Plural.** `Intl.PluralRules('it')` reports `one`, `many` and `other`;
 * `many` is CLDR's branch for the millions and inflects like `other`.
 *
 * **Length is load-bearing here.** Two controls on these screens truncate: the
 * hint under each section link, and the trigger of every regional select. Each
 * `nav.*.hint` therefore stays inside the English one's width, and
 * `regional.workspaceDefault` leads with «Predefinito» rather than a full
 * translation of «workspace default».
 *
 * **Currency names are lower case**, as Italian writes them, and the ISO code
 * beside them is derived in the route rather than translated.
 *
 * **Plan names are words, not proper nouns.** `Solo` and `Crew` name a way of
 * travelling, so Italian says «In solitaria» and «In gruppo»; the stable
 * identifier is the plan id in `src/lib/plans.ts`, which no reader ever sees.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Cronologia delle versioni',
  'nav.releases.hint': 'Scopri i miglioramenti',
  'releases.title': 'Cronologia delle versioni',
  'releases.description':
    'Miglioramenti e correzioni pubblicati su planned.travel.',
  'releases.version': 'Versione {version}',
  'releases.shipped': 'Pubblicata il {date}',
  'releases.updated': 'Note aggiornate il {date}',
  'releases.features': 'Miglioramenti',
  'releases.fixes': 'Correzioni',
  'releases.empty.title': 'Ancora nessuna nota di rilascio',
  'releases.empty.body':
    'Qui appariranno i miglioramenti e le correzioni pubblicati.',
  'releases.error':
    'Impossibile caricare la cronologia delle versioni. Riprova.',
  'releases.olderError':
    'Impossibile caricare le versioni precedenti. L’elenco attuale rimane disponibile.',
  'releases.retry': 'Riprova',
  'releases.loading': 'Caricamento della cronologia delle versioni…',
  'releases.older': 'Mostra versioni precedenti',
  'releases.fallback': 'Queste note sono disponibili in inglese.',
  'releases.loaded': {
    one: 'Versioni precedenti caricate: {value}.',
    many: 'Versioni precedenti caricate: {value}.',
    other: 'Versioni precedenti caricate: {value}.',
  },

  'workspace.invite.invite': 'Invita',
  'workspace.invite.resend': 'Invia di nuovo',
  'workspace.invite.revoke': 'Revoca',
  'workspace.invite.confirm': 'Revoca l’invito',
  'workspace.invite.expired': 'Scaduto',
  'workspace.invite.by': 'Invito da {name}',
  'workspace.invite.sent': 'Invito inviato',
  'workspace.invite.revoked': 'Invito revocato',
  'workspace.invite.delivery':
    'Invito salvato, ma l’invio non è riuscito. Invialo di nuovo.',
  'workspace.invite.duplicate':
    'Esiste già un invito in sospeso. Invialo di nuovo.',
  'workspace.invite.existing':
    'Questa persona fa già parte dello spazio di lavoro.',
  'workspace.invite.failed':
    'Invito non disponibile. Aggiorna la lista e riprova.',
  'workspace.invite.reload': 'Aggiorna gli inviti',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Account personale',
  'page.title': 'Impostazioni',
  'page.description':
    'Tutto su di te, sul tuo spazio di lavoro e su come si comporta planned.travel',
  'page.error': 'Le impostazioni non si sono caricate',

  'nav.label': 'Sezioni delle impostazioni',
  'nav.profile': 'Profilo',
  'nav.profile.hint': 'Tu, le date e il denaro',
  'nav.language': 'Lingua',
  'nav.language.hint': 'La lingua di ogni schermata',
  'nav.appearance': 'Aspetto',
  'nav.appearance.hint': 'Tema, movimento e mappa',
  'nav.security': 'Sicurezza',
  'nav.security.hint': 'Password, due passaggi, chiavi',
  'nav.notifications': 'Notifiche',
  'nav.notifications.hint': 'Posta, e-mail e telefono',
  'nav.workspace': 'Spazio di lavoro',
  'nav.workspace.hint': 'Membri e valori comuni',
  'nav.admin': 'Console dello spazio di lavoro',
  'nav.admin.hint': 'Membri, inviti e attività recenti',
  'nav.billing': 'Fatturazione',
  'nav.billing.hint': 'Piano, posti e fatture',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Salva le modifiche',
  'error.retryBody':
    'Non è andato perso niente. Controlla la connessione e riprova.',
  'role.owner': 'Proprietario',
  'role.admin': 'Amministratore',
  'role.member': 'Membro',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Predefinito — {value}',
  'regional.currency.AUD': 'dollaro australiano',
  'regional.currency.CAD': 'dollaro canadese',
  'regional.currency.CHF': 'franco svizzero',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'sterlina britannica',
  'regional.currency.JPY': 'yen giapponese',
  'regional.currency.PLN': 'zloty polacco',
  'regional.currency.SEK': 'corona svedese',
  'regional.currency.USD': 'dollaro statunitense',
  'regional.distance.metric': 'Chilometri',
  'regional.distance.imperial': 'Miglia',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Il tuo profilo non si è caricato',
  'profile.account.title': 'Il tuo account',
  'profile.account.description':
    'Il nome e l’email arrivano dall’account con cui entri.',
  'profile.email.verified': 'Email verificata',
  'profile.email.unverified': 'Email non verificata',
  'profile.twoFactor.on': 'Due passaggi attivi',
  'profile.figure.workspace': 'Spazio di lavoro',
  'profile.figure.role': 'Ruolo',
  'profile.figure.joined': 'Membro dal',
  'profile.figure.joinedUnknown': 'Non registrato',
  'profile.regional.title': 'Date, denaro e unità',
  'profile.regional.description':
    'Queste scelte valgono per te soltanto e hanno la meglio su quelle dello spazio di lavoro. Se ne lasci una com’è, segue lo spazio.',
  'profile.regional.saving': 'Salvataggio delle tue preferenze',
  'profile.regional.saved': 'Le tue preferenze sono salvate',
  'profile.regional.saveFailed': 'Le tue preferenze non sono state salvate',
  'profile.language.label': 'Lingua',
  'profile.language.hint':
    'Si sceglie su una schermata sua, dove ogni lingua è scritta nel proprio alfabeto.',
  'profile.language.action': 'Cambia',
  'profile.timezone.label': 'Fuso orario',
  'profile.timezone.hint':
    'Gli orari di partenza e di arrivo sono mostrati su questo fuso.',
  'profile.currency.label': 'Valuta',
  'profile.currency.hint':
    'I viaggi nuovi partono con questa valuta; ogni viaggio può cambiarla.',
  'profile.dateFormat.label': 'Formato della data',
  'profile.weekStart.label': 'La settimana comincia di',
  'profile.weekStart.hint':
    'Vale per ogni calendario, compresa la griglia annuale delle vacanze.',
  'profile.distance.label': 'Distanza',

  /* --------------------------------------------------------------- language */
  'language.error': 'Le tue impostazioni di lingua non si sono caricate',
  'language.section.title': 'Lingua',
  'language.section.description':
    'Ogni schermata, ogni pulsante e ogni data si leggono nella lingua che scegli qui — ventitré, ognuna scritta nel proprio alfabeto.',
  'language.label': 'Scegli una lingua',
  'language.followWorkspace': 'Segui lo spazio di lavoro',
  'language.state.yours': 'La tua lingua',
  'language.state.workspace': 'La dà lo spazio di lavoro',
  'language.state.hint.override':
    'È una tua scelta. Vale solo per te, su ogni dispositivo da cui entri.',
  'language.state.hint.workspace':
    'Non hai una lingua tua, quindi leggi quella impostata sullo spazio di lavoro. Un proprietario o un amministratore può cambiarla in Spazio di lavoro.',
  'language.saved': 'planned.travel adesso parla {language}',
  'language.saveFailed': 'La tua lingua non è cambiata',
  'language.saveFailedBody':
    'Non è andato perso niente e stai ancora leggendo {language}. Controlla la connessione, poi scegli di nuovo.',
  'language.reload.title': 'La tua lingua è salvata',
  'language.reload.body':
    'Questa pagina non è riuscita a passare del tutto a {language}. Ricaricala per leggere il prodotto nella lingua nuova.',
  'language.sample.title': 'Come si leggeranno date e numeri',
  'language.sample.description':
    'Gli stessi tre valori, scritti come li scrive questa lingua.',
  'language.sample.date': 'Una data',
  'language.sample.number': 'Un numero',
  'language.sample.money': 'Un importo',
  'language.legal':
    'Le condizioni e l’informativa sulla privacy sono pubblicate solo in inglese. Tutto il resto del prodotto è tradotto.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Disposizione',
  'appearance.layout.label': 'Disposizione ampia',
  'appearance.layout.hint':
    'Usa tutta la larghezza dell’app e allinea i widget della panoramica al prossimo viaggio. Salvata solo in questo browser.',
  'appearance.error': 'L’aspetto non si è caricato',
  'appearance.theme.title': 'Tema',
  'appearance.theme.description':
    'Tutti e due i temi sono disegnati, non invertiti. Scegli quello che leggi più comodamente.',
  'appearance.theme.light': 'Chiaro',
  'appearance.theme.lightHint': 'Carta calda, tutto il giorno',
  'appearance.theme.dark': 'Scuro',
  'appearance.theme.darkHint': 'Carbone caldo, mai nero',
  'appearance.theme.system': 'Sistema',
  'appearance.theme.systemHint': 'Segui il dispositivo',
  'appearance.theme.showing': 'Adesso vedi la tavolozza {palette}.',
  'appearance.theme.showingSystem':
    'Adesso vedi la tavolozza {palette}, come il tuo dispositivo.',
  'appearance.palette.light': 'chiara',
  'appearance.palette.dark': 'scura',
  'appearance.motion.title': 'Movimento e mappe',
  'appearance.motion.label': 'Riduci il movimento',
  'appearance.motion.hint':
    'Riduce le animazioni di ingresso a una semplice dissolvenza. L’impostazione di riduzione del movimento del tuo sistema è sempre rispettata.',
  'appearance.map.label': 'Stile della mappa',
  'appearance.map.hint':
    'La mappa di base usata dal pianificatore e dalla mappa del mondo.',
  'appearance.map.workspace': 'Segui lo spazio di lavoro',
  'appearance.map.workspaceHint':
    'La scelta del proprietario dello spazio di lavoro.',
  'appearance.map.auto': 'Automatico',
  'appearance.map.autoHint': 'Segue il tuo tema chiaro o scuro.',
  'appearance.map.paper': 'Carta',
  'appearance.map.paperHint': 'Calda e chiara, qualunque tema tu stia usando.',
  'appearance.map.charcoal': 'Carbone',
  'appearance.map.charcoalHint':
    'Calda e scura, qualunque tema tu stia usando.',
  'appearance.map.quiet': 'Discreta',
  'appearance.map.quietHint':
    'Senza nomi di strade, così i tuoi segnaposti si leggono per primi.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Su uno schermo condiviso',
  'appearance.privacy.codesLabel':
    'Nascondi i codici di conferma finché non li chiedo',
  'appearance.privacy.codesHint':
    'I riferimenti di prenotazione e i numeri di conferma restano mascherati nella scrivania delle prenotazioni e nei trasporti finché non ci fai clic o non li tocchi, e tornano mascherati quando passi ad altro. I prezzi non vengono mai nascosti.',
  'appearance.saveFailed': 'Questa modifica non è stata salvata',
  'appearance.saveFailedBody':
    'Qui si vede, ma il prossimo dispositivo da cui entri non ce l’avrà.',

  /* --------------------------------------------------------------- security */
  'security.error': 'La sicurezza non si è caricata',
  'security.unverified.title': 'Il tuo indirizzo email non è ancora verificato',
  'security.unverified.body':
    'Le reimpostazioni della password e gli inviti ai viaggi vanno a {email}. Verificarlo è ciò che dimostra che l’indirizzo è tuo.',
  'security.unverified.action': 'Manda di nuovo il link',
  'security.signin.title': 'Accesso',
  'security.signin.description':
    'Come dimostri che sei tu. La verifica in due passaggi e le chiavi d’accesso sono entrambe più solide di una password da sola.',
  'security.email.label': 'Indirizzo email',
  'security.email.verified': 'Verificato',
  'security.email.unverified': 'Non verificato',
  'security.password.label': 'La tua password',
  'security.password.hint':
    'Cambiala quando vuoi — ti mandiamo un link usa e getta invece di chiederti quella vecchia.',
  'security.password.action': 'Cambia la password',
  'security.twoFactor.label': 'Verifica in due passaggi',
  'security.twoFactor.onHint':
    'Viene chiesto un codice dall’app quando accedi con e-mail e password, a meno che questo browser sia attendibile.',
  'security.twoFactor.offHint':
    'Aggiungi un codice di sei cifre da un’app di autenticazione sopra alla password.',
  'security.twoFactor.on': 'Attiva',
  'security.twoFactor.off': 'Non attiva',
  'security.twoFactor.manage': 'Gestisci',
  'security.twoFactor.enable': 'Attiva ora',
  'security.passkeys.label': 'Chiavi d’accesso',
  'security.passkeys.hint':
    'Entra con l’impronta, il volto o una chiave di sicurezza, senza scrivere niente.',
  'security.passkeys.action': 'Gestisci le chiavi d’accesso',
  'security.session.title': 'Questa sessione',
  'security.session.description': 'Il browser in cui stai leggendo.',
  'security.session.label': 'Sei entrato come',
  'security.session.expires': 'Scade {date}',
  'security.session.expiresSoon': 'a breve',
  'security.session.noExpiry': 'Nessuna scadenza registrata',
  'security.signOut.label': 'Esci',
  'security.signOut.hint':
    'Chiude questa sessione e ti riporta alla pagina di accesso. Gli altri dispositivi restano collegati.',
  'security.signOut.pending': 'Uscita in corso',
  'security.signOut.failed': 'Non sei uscito',
  'security.signOut.failedBody': 'Controlla la connessione e riprova.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Le impostazioni delle notifiche non si sono caricate',
  'notifications.title': 'Notifiche',
  'notifications.description':
    'Ogni interruttore vale solo per te. Spegnerne uno non impedisce mai che la cosa accada: impedisce solo che te la raccontiamo.',
  'notifications.caption': 'Quali notifiche arrivano su quale canale',
  'notifications.event': 'Evento',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Questa preferenza non è stata salvata',
  'notifications.saveFailedBody':
    'L’interruttore è tornato dov’era. Controlla la connessione e riprova.',
  'notifications.channel.in_app': 'Nell’app',
  'notifications.channel.in_app.hint': 'La campanella della barra in alto',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'All’indirizzo con cui entri',
  'notifications.channel.push': 'Sul telefono',
  'notifications.channel.push.hint': 'Sui dispositivi dove l’hai permesso',
  'notifications.event.trip.invited': 'Inviti ai viaggi',
  'notifications.event.trip.invited.hint':
    'Qualcuno ti aggiunge a un viaggio che sta organizzando.',
  'notifications.event.trip.updated': 'Modifiche al programma',
  'notifications.event.trip.updated.hint':
    'Un giorno, una tappa o una data si sposta su un viaggio in cui sei.',
  'notifications.event.trip.starting_soon': 'Promemoria di partenza',
  'notifications.event.trip.starting_soon.hint':
    'Un richiamo nei giorni prima che il viaggio cominci.',
  'notifications.event.reservation.reminder': 'Promemoria delle prenotazioni',
  'notifications.event.reservation.reminder.hint':
    'Si avvicina un soggiorno, un tavolo o un biglietto.',
  'notifications.event.expense.added': 'Spese nuove',
  'notifications.event.expense.added.hint':
    'Qualcuno registra soldi spesi su un viaggio condiviso.',
  'notifications.event.expense.settled': 'Conti saldati',
  'notifications.event.expense.settled.hint':
    'Un saldo di cui facevi parte è stato pagato.',
  'notifications.event.list.assigned': 'Voci assegnate',
  'notifications.event.list.assigned.hint':
    'Qualcosa di una lista dei bagagli o delle cose da fare diventa tuo.',
  'notifications.event.collab.message': 'Conversazione del viaggio',
  'notifications.event.collab.message.hint':
    'Nuovi messaggi in un viaggio che stai facendo.',
  'notifications.event.organization.invited': 'Inviti agli spazi',
  'notifications.event.organization.invited.hint':
    'Ti invitano in uno spazio di lavoro.',

  'notifications.event.billing.plan_changed': 'Modifiche all’abbonamento',
  'notifications.event.billing.plan_changed.hint':
    'Il tuo spazio di lavoro passa a un altro piano.',
  'notifications.event.billing.invoice_paid': 'Ricevute di pagamento',
  'notifications.event.billing.invoice_paid.hint':
    'Una fattura del tuo spazio di lavoro è stata pagata.',
  'notifications.event.billing.payment_failed': 'Problemi di pagamento',
  'notifications.event.billing.payment_failed.hint':
    'Un addebito per il tuo spazio di lavoro non è riuscito.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Lo spazio di lavoro non si è caricato',
  'workspace.summary.description': 'Piano {plan} · creazione {date}',
  'workspace.summary.createdRecently': 'da poco',
  'workspace.summary.billingAction': 'Piano e fatturazione',
  'workspace.seats.label': 'Posti usati',
  'workspace.seats.value': '{used} su {limit}',
  'workspace.seats.note':
    'Gli inviti in sospeso occupano un posto, così uno spazio non può mai superare il piano che paga.',
  'workspace.seatsFull.title': 'Tutti i posti di questo piano sono occupati',
  'workspace.seatsFull.body':
    '{members} e {invitations} riempiono tutti i {limit} posti.',
  'workspace.seatsFull.action': 'Aggiungi posti',
  'workspace.members.count': {
    one: '{value} membro',
    many: '{value} membri',
    other: '{value} membri',
  },
  'workspace.invitations.count': {
    one: '{value} invito in sospeso',
    many: '{value} inviti in sospeso',
    other: '{value} inviti in sospeso',
  },
  'workspace.members.title': 'Membri',
  'workspace.members.description':
    'Tutte le persone che vedono i viaggi, le spese e i file di questo spazio.',
  'workspace.members.tableLabel': 'Membri di questo spazio di lavoro',
  'workspace.members.person': 'Persona',
  'workspace.members.role': 'Ruolo',
  'workspace.members.joined': 'Iscrizione',
  'workspace.invitations.title': 'Inviti',
  'workspace.invitations.description':
    'Persone invitate che non sono ancora entrate.',
  'workspace.invitations.emptyTitle': 'Nessun invito in sospeso',
  'workspace.invitations.emptyBody':
    'Tutte le persone invitate in questo spazio sono già entrate.',
  'workspace.invitations.expires': 'Scade {date}',
  'workspace.invitations.expiresSoon': 'a breve',
  'workspace.defaults.title': 'Valori comuni',
  'workspace.defaults.description':
    'Con che cosa partono un viaggio nuovo e un membro nuovo. Chiunque può cambiarli per sé nel proprio profilo.',
  'workspace.defaults.readOnly': 'Sola lettura',
  'workspace.defaults.saving': 'Salvataggio dei valori comuni',
  'workspace.defaults.saved': 'I valori comuni sono salvati',
  'workspace.defaults.saveFailed': 'I valori comuni non sono stati salvati',
  'workspace.defaults.saveFailedBody':
    'Possono cambiarli solo un proprietario o un amministratore. Controlla la connessione, poi riprova.',
  'workspace.currency.label': 'Valuta predefinita',
  'workspace.currency.hint': 'I viaggi nuovi vengono messi a budget in questa.',
  'workspace.language.label': 'Lingua',
  'workspace.language.hint':
    'Che cosa legge un membro che non ha scelto una lingua sua.',
  'workspace.timezone.label': 'Fuso orario',
  'workspace.dateFormat.label': 'Formato della data',
  'workspace.weekStart.label': 'La settimana comincia di',
  'workspace.distance.label': 'Distanza',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'La fatturazione non si è caricata',
  'billing.loading': 'Caricamento del piano e delle ricevute',
  'billing.status.none': 'Nessun abbonamento',
  'billing.status.trialing': 'Prova',
  'billing.status.active': 'Attivo',
  'billing.status.past_due': 'Pagamento non riuscito',
  'billing.status.unpaid': 'Non pagato',
  'billing.status.paused': 'In pausa',
  'billing.status.canceled': 'Disdetto',
  'billing.status.incomplete': 'Incompleto',
  'billing.status.incomplete_expired': 'Scaduto',

  'billing.return.pending': 'Verifica della modifica del piano',
  'billing.return.checking': 'Verifica dello stato di fatturazione',
  'billing.return.confirmed': 'Piano confermato',
  'billing.return.scheduled': 'Modifica del piano programmata',
  'billing.return.delayed': 'La conferma richiede più tempo',
  'billing.return.body':
    'Aggiorna per verificare di nuovo. Se la modifica resta senza conferma, contatta l’assistenza.',
  'billing.return.scheduledBody':
    'La modifica sarà effettiva dal {date}. Fino ad allora resta attivo il piano attuale. Questo non conferma le modifiche al numero di posti.',

  'billing.checkout.cancelledTitle': 'Pagamento annullato',
  'billing.checkout.cancelledBody':
    'Non è stato addebitato niente e il tuo piano non è cambiato.',
  'billing.portal.backTitle': 'Di ritorno da Polar',
  'billing.portal.backBody':
    'Quello che hai cambiato lì arriva qui appena Polar lo conferma.',
  'billing.refresh': 'Aggiorna',
  'billing.readOnly.title': 'Sei un membro di questo spazio di lavoro',
  'billing.readOnly.body':
    'Solo un proprietario o un amministratore può cambiare l’abbonamento. Per te, qui sotto è tutto in sola lettura.',

  'billing.hero.label': 'Piano attuale',
  'billing.hero.endsAtPeriod': 'Finisce alla chiusura del periodo',
  'billing.hero.perYear': '/ anno',
  'billing.hero.perMonth': '/ mese',
  'billing.hero.freeAllowance': '{trips} viaggi, un viaggiatore',
  'billing.hero.perSeatLine': '{seats} membri × {price}',
  'billing.hero.singleTraveller': 'Un viaggiatore',
  'billing.price.free': 'Gratis',
  'billing.provider.opening': 'Apertura di Polar',
  'billing.renewal.trialEndsToday':
    'La prova finisce oggi. Il primo addebito segue, a meno che non disdica prima.',
  'billing.renewal.trialEndsIn': {
    one: 'La prova finisce fra {value} giorno e poi arriva il primo addebito, a meno che non disdica prima.',
    many: 'La prova finisce fra {value} giorni e poi arriva il primo addebito, a meno che non disdica prima.',
    other:
      'La prova finisce fra {value} giorni e poi arriva il primo addebito, a meno che non disdica prima.',
  },
  'billing.renewal.trialEnded': 'La prova è finita.',
  'billing.renewal.endsNoDate':
    'Questo piano è impostato per finire e non si rinnoverà.',
  'billing.renewal.endsOn':
    'Questo piano finisce in data {date}. Non viene cancellato niente: i moduli a pagamento si bloccano, tutto qui.',
  'billing.renewal.pastDue':
    'L’ultimo pagamento non è andato a buon fine. Aggiorna la carta per non perdere i moduli a pagamento.',
  'billing.renewal.unpaid':
    'Questo abbonamento non è pagato e i moduli a pagamento sono chiusi.',
  'billing.renewal.paused':
    'Questo abbonamento è in pausa. Riprendilo quando sei di nuovo pronto a partire.',
  'billing.renewal.lapsed':
    'Scegli un piano qui sotto per riaprire prenotazioni e diario.',
  'billing.renewal.incomplete':
    'Polar aspetta ancora la conferma di questo pagamento.',
  'billing.renewal.free':
    'Due viaggi alla volta, offerti. Cambia piano quando ti staranno stretti.',
  'billing.renewal.auto': 'Si rinnova da solo.',
  'billing.renewal.renewsOn': 'Prossimo rinnovo: {date}.',

  'billing.usage.title': 'Utilizzo',
  'billing.usage.description':
    'Contato in tempo reale, così nessun indicatore è vecchio. I limiti seguono il piano in vigore adesso.',
  'billing.quota.seats': 'Membri',
  'billing.quota.trips': 'Viaggi',
  'billing.quota.storageBytes': 'Spazio',
  'billing.quota.unlimited': 'Illimitato',
  'billing.quota.places': 'Luoghi',
  'billing.quota.placesHint': 'In tutti i viaggi di questo spazio di lavoro',
  'billing.quota.exhausted.places': 'La quota di luoghi è esaurita',
  'billing.quota.over.places': 'Limite di luoghi superato di {value}',
  'billing.quota.noLimit': 'Questo piano non pone limiti',
  'billing.quota.used': '{quota} in uso',
  'billing.quota.value': '{used} su {limit}',
  'billing.quota.over.seats': {
    one: '{value} posto oltre il limite di questo piano',
    many: '{value} posti oltre il limite di questo piano',
    other: '{value} posti oltre il limite di questo piano',
  },
  'billing.quota.over.trips': {
    one: '{value} viaggio oltre il limite di questo piano',
    many: '{value} viaggi oltre il limite di questo piano',
    other: '{value} viaggi oltre il limite di questo piano',
  },
  'billing.quota.over.storage': '{value} oltre il limite di questo piano',
  'billing.quota.exhausted.seats':
    'Tutti i posti di questo piano sono occupati',
  'billing.quota.exhausted.trips':
    'Tutti gli spazi per i viaggi di questo piano sono in uso',
  'billing.quota.exhausted.storage': 'Lo spazio di questo piano è pieno',
  'billing.quota.left': 'Restano {value}',

  'billing.plans.title': 'Piani',
  'billing.plans.description':
    'Cambia piano quando vuoi. Un passaggio a un piano superiore si calcola al giorno; una riduzione aspetta la fine del periodo già pagato.',
  'billing.interval.label': 'Periodo di fatturazione',
  'billing.interval.monthly': 'Mensile',
  'billing.interval.yearly': 'Annuale',
  'billing.plan.free.name': 'Gratuito',
  'billing.plan.free.tagline': 'Organizza i tuoi prossimi due viaggi',
  'billing.plan.free.feature.trips':
    'Due viaggi alla volta e fino a 150 luoghi',
  'billing.plan.free.feature.itinerary': 'Itinerario giorno per giorno e mappa',
  'billing.plan.free.feature.lists': 'Liste dei bagagli e budget semplici',
  'billing.plan.free.feature.atlas':
    'La mappa del mondo che segna dove sei stato',
  'billing.plan.solo.name': 'In solitaria',
  'billing.plan.solo.tagline': 'Per chi organizza tutto da sé',
  'billing.plan.solo.feature.trips': 'Viaggi e luoghi illimitati',
  'billing.plan.solo.feature.modules':
    'Tutti i moduli — prenotazioni, diario, budget, bagagli',
  'billing.plan.solo.feature.storage': '5 GB per foto e documenti',
  'billing.plan.solo.feature.export': 'Esportazione in PDF e nel calendario',
  'billing.plan.crew.name': 'In gruppo',
  'billing.plan.crew.tagline': 'Per famiglie, amici e squadre piccole',
  'billing.plan.crew.feature.members': 'Fino a dieci membri, pagati a persona',
  'billing.plan.crew.feature.realtime':
    'Collaborazione in tempo reale, cursori compresi',
  'billing.plan.crew.feature.everything':
    'Viaggi e luoghi illimitati e tutti i moduli',
  'billing.plan.crew.feature.storage':
    'Spazio condiviso per le foto e i documenti di tutti',

  'billing.plan.current': 'Piano attuale',
  'billing.plan.currentBadge': 'Attuale',
  'billing.plan.popular': 'Il più scelto',
  'billing.plan.switchYearly': 'Passa all’annuale',
  'billing.plan.switchMonthly': 'Passa al mensile',
  'billing.plan.upgradeTo': 'Sali a {plan}',
  'billing.plan.changeTo': 'Cambia in {plan}',
  'billing.plan.perMemberMonth': '/ membro / mese',
  'billing.plan.perMonth': '/ mese',
  'billing.plan.alwaysFree': 'Sempre gratuito, senza carta',
  'billing.plan.billedYearly': '{amount} fatturati all’anno',
  'billing.plan.billedMonthly': '{amount} fatturati al mese',
  'billing.plan.members': 'Membri',
  'billing.plan.membersHint': 'Cambialo quando vuoi — la fattura segue.',
  'billing.plan.seatOption': {
    one: '{value} membro',
    many: '{value} membri',
    other: '{value} membri',
  },

  'billing.invoices.number': 'Fattura',
  'billing.invoices.date': 'Data',
  'billing.invoices.amount': 'Importo',
  'billing.invoices.status': 'Stato',
  'billing.invoice.paid': 'Pagata',
  'billing.invoice.draft': 'Bozza',
  'billing.invoice.void': 'Annullata',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Il fornitore di pagamento ha rifiutato la richiesta. Riprova tra un momento.',
  'billing.failure.reference': 'Riferimento per l’assistenza: {reference}',
  'billing.failure.forbidden':
    'Il tuo ruolo non consente questa operazione sulla fatturazione di questo spazio di lavoro. Chiedi a un proprietario o a un amministratore.',
  'billing.failure.providerRefused':
    'Polar non ha accettato la modifica. Confronta il numero di posti con i tuoi membri, poi riprova o usa il portale di fatturazione.',
  'billing.failure.rateLimited':
    'Polar è molto occupato in questo momento. Non è stato modificato nulla. Riprova tra un minuto.',
  'billing.failure.notConnected':
    'La fatturazione non è ancora collegata in questa distribuzione, quindi non è stato modificato nulla. Contatta l’assistenza.',
  'billing.failure.orderNotInvoiceable':
    'Polar non può emettere una fattura per questo ordine. Se mancano il nome o l’indirizzo di fatturazione, aggiungili nel portale di fatturazione e riprova; altrimenti contatta l’assistenza.',
  'billing.discount.toggle': 'Hai un codice promozionale?',
  'billing.discount.label': 'Codice promozionale',
  'billing.discount.hint': 'Verrà applicato al piano che sceglierai.',
  'billing.discount.hintCurrent':
    'Applicalo al tuo piano attuale o scegli un piano qui sotto.',
  'billing.discount.applyCurrent': 'Applica al piano attuale',
  'billing.discount.applying': 'Applicazione del codice…',
  'billing.discount.invalidFormat': 'I codici hanno da 3 a 64 lettere e cifre.',
  'billing.discount.rejected.invalid':
    'Questo codice non è valido. Controllalo e riprova.',
  'billing.discount.rejected.rateLimited':
    'Troppi codici provati. Riprova tra un’ora.',
  'billing.discount.rejected.notApplicable':
    'Questo codice non si applica a questo piano.',
  'billing.discount.rejected.busy':
    'Al momento non è possibile verificare i codici. Riprova tra un minuto.',
  'billing.discount.nextRenewal':
    'Il codice promozionale si applica dal prossimo rinnovo.',
  'billing.discount.appliedTitle': 'Codice promozionale applicato',
  'billing.hero.manage': 'Gestisci la fatturazione',
  'billing.hero.manageHint':
    'Carte, indirizzo di fatturazione, partita IVA, ricevute e disdetta stanno su Polar, che emette la fattura.',
  'billing.hero.manageHintNone':
    'Non esiste ancora un profilo di fatturazione. Scegliendo un piano a pagamento qui sotto se ne crea uno, e da allora il portale si apre.',
  'billing.portal.opening': 'Apertura del portale di fatturazione',
  'billing.plan.notApplied': 'Questa modifica non è stata applicata',
  'billing.plan.cancelInPortal': 'Disdici nel portale',
  'billing.plan.seatsOverMax': {
    one: 'Questo spazio ha {members} membri e {plan} ne fattura al massimo {max}. Rimuovi {value} membro prima di cambiare.',
    many: 'Questo spazio ha {members} membri e {plan} ne fattura al massimo {max}. Rimuovi {value} membri prima di cambiare.',
    other:
      'Questo spazio ha {members} membri e {plan} ne fattura al massimo {max}. Rimuovi {value} membri prima di cambiare.',
  },
  'billing.plan.seatsBelowMembers':
    'Hai {members} membri. Scegli almeno altrettanti posti: Polar rifiuta un abbonamento con meno posti che assegnazioni.',
  'billing.orders.title': 'Ordini',
  'billing.orders.description':
    'Ogni ordine di questo spazio, dal più recente.',
  'billing.orders.receipts': 'Tutte le ricevute',
  'billing.orders.unavailableTitle': 'Gli ordini non si caricano',
  'billing.orders.unavailableBody':
    'Polar non ha risposto in tempo per lo storico. Tutto quanto sopra è aggiornato: riprova tra un momento o leggi il registro completo nel portale di fatturazione.',
  'billing.orders.emptyTitle': 'Nessun ordine',
  'billing.orders.emptyCustomer':
    'La prima fattura compare qui appena si chiude un periodo di fatturazione.',
  'billing.orders.emptyNoCustomer':
    'A questo spazio non è mai stato addebitato nulla. Scegli un piano a pagamento e le fatture si raccoglieranno qui.',
  'billing.orders.tableLabel': 'Storico degli ordini',
  'billing.orders.document': 'Documento',
  'billing.orders.dateUnknown': 'Data ignota',
  'billing.order.pending': 'In sospeso',
  'billing.order.refunded': 'Rimborsato',
  'billing.order.partiallyRefunded': 'Rimborsato in parte',
  'billing.order.noInvoiceDraft': 'Nessuna fattura finché l’ordine è una bozza',
  'billing.order.preparing': 'In preparazione',
  'billing.order.renderingHint':
    'Polar sta ancora generando la fattura {number}. Il download torna tra pochi secondi.',
  'billing.order.fetching': 'Recupero della fattura',
  'billing.order.generating': 'Polar sta preparando la fattura',
  'billing.order.pdfLabel': 'Fattura {number} in PDF',
  'billing.order.stillWritingTitle':
    'Polar sta ancora scrivendo quella fattura',
  'billing.order.stillWritingBody':
    'La fattura {number} è in generazione. Il download torna da sé tra pochi secondi.',
  'billing.order.openFailed': 'Quella fattura non si è aperta',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Account personale',
  'passkeys.page.title': 'Chiavi d’accesso',
  'passkeys.page.description':
    'Una chiave d’accesso ti permette di entrare con l’impronta, il volto o una chiave di sicurezza, senza scrivere niente.',
  'passkeys.page.back': 'Torna a sicurezza',
  'passkeys.list.label': 'Le tue chiavi d’accesso',
  'passkeys.add.action': 'Aggiungi una chiave d’accesso',
  'passkeys.add.loading': 'In attesa del tuo dispositivo',
  'passkeys.add.added': 'Chiave d’accesso aggiunta',
  'passkeys.add.dismissed': 'Nessuna chiave d’accesso è stata aggiunta',
  'passkeys.add.exists':
    'Questo dispositivo ha già una chiave d’accesso per il tuo account',
  'passkeys.add.failed': 'La chiave d’accesso non è stata aggiunta. Riprova.',
  'passkeys.add.stale':
    'Per la tua sicurezza, gestire le chiavi d’accesso richiede un accesso recente. Se scegli «Accedi di nuovo», la sessione corrente verrà chiusa e poi ti porteremo alla pagina di accesso.',
  'passkeys.error.sessionEnded':
    'La tua sessione è terminata. Accedi di nuovo per continuare a gestire le tue chiavi d’accesso.',
  'passkeys.signInAgain': 'Accedi di nuovo',
  'passkeys.add.limit':
    'Hai raggiunto il limite di {value} chiavi d’accesso. Rimuovine una per aggiungerne un’altra.',
  'passkeys.add.unsupported':
    'Questo browser non può creare chiavi d’accesso. Prova con un altro browser o dispositivo.',
  'passkeys.empty.title': 'Ancora nessuna chiave d’accesso',
  'passkeys.empty.body':
    'Aggiungine una e potrai entrare con l’impronta, il volto o una chiave di sicurezza, senza scrivere niente.',
  'passkeys.row.fallbackName': 'Chiave d’accesso · aggiunta il {date}',
  'passkeys.row.added': 'Aggiunta il {date}',
  'passkeys.row.lastUsed': 'Ultimo utilizzo: {date}',
  'passkeys.row.neverUsed': 'Non ancora usata per entrare',
  'passkeys.badge.synced': 'Sincronizzata',
  'passkeys.badge.singleDevice': 'Solo su un dispositivo',
  'passkeys.error.title': 'Le tue chiavi d’accesso non si sono caricate',
  'passkeys.error.retry': 'Riprova',
  'passkeys.error.rateLimited': 'Troppi tentativi. Riprova tra qualche minuto.',
  'passkeys.error.generic': 'Controlla la connessione e riprova.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Rinomina {name}',
  'passkeys.rename.fieldLabel': 'Dai un nome a questa chiave d’accesso',
  'passkeys.rename.placeholder': 'Dalle un nome, ad esempio Telefono di lavoro',
  'passkeys.rename.saving': 'Salvataggio del nome',
  'passkeys.rename.saved': 'Nome salvato',
  'passkeys.rename.cancel': 'Annulla',
  'passkeys.rename.save': 'Salva',
  'passkeys.rename.failed': 'Il nome non è stato salvato. Riprova.',
  'passkeys.rename.missing':
    'Il nome non è stato salvato. Ricarica la pagina e controlla l’elenco delle passkey.',
  'passkeys.rename.unknown':
    'Non è stato possibile confermare il salvataggio. Ricarica la pagina e controlla l’elenco delle passkey.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Rimuovi {name}',
  'passkeys.delete.title': 'Rimuovere questa chiave d’accesso?',
  'passkeys.delete.body':
    'Non potrai più accedere a questo account con {name}.',
  'passkeys.delete.password': 'La tua password',
  'passkeys.delete.passwordHint': 'Inserisci la tua password per confermare.',
  'passkeys.delete.unnamed': 'questa passkey senza nome',
  'passkeys.delete.savedEntry':
    'Una voce salvata potrebbe rimanere sul dispositivo o nel gestore delle password.',
  'passkeys.delete.confirmOnly':
    'Puoi continuare a usare gli altri metodi di accesso configurati. Per rimuovere una passkey devi aver effettuato l’accesso di recente. Se la sessione è meno recente, dovrai accedere di nuovo.',
  'passkeys.delete.impersonated':
    'Non puoi rimuovere una passkey mentre agisci per conto di un altro account.',
  'passkeys.delete.refreshed':
    'Questa passkey non era disponibile. L’elenco è stato aggiornato.',
  'passkeys.delete.unknown':
    'Non è stato possibile confermare la rimozione. L’elenco delle passkey è stato aggiornato.',
  'passkeys.delete.confirm': 'Rimuovi la chiave d’accesso',
  'passkeys.delete.cancel': 'Annulla',
  'passkeys.delete.wrongPassword': 'Questa password non è corretta.',
  'passkeys.delete.stale':
    'Per la tua sicurezza, rimuovere una chiave d’accesso richiede un accesso recente. Se scegli «Accedi di nuovo», la sessione corrente verrà chiusa e poi ti porteremo alla pagina di accesso.',
  'passkeys.delete.removed': 'Chiave d’accesso rimossa',
  'passkeys.delete.failed': 'La chiave d’accesso non è stata rimossa. Riprova.',
  'passkeys.delete.removing': 'Rimozione della chiave d’accesso',
  'passkeys.delete.passwordRequired':
    'Inserisci la tua password per rimuovere questa chiave d’accesso.',
  'workspace.departure.leave': 'Lascia lo spazio di lavoro',
  'workspace.departure.remove': 'Rimuovi membro',
  'workspace.departure.title': 'Terminare l’appartenenza a {workspace}?',
  'workspace.departure.body':
    '{name} perderà l’accesso a {workspace}. Il suo account e i viaggi e i registri dei costi conservati rimarranno.',
  'workspace.departure.cancel': 'Annulla',
  'workspace.departure.pending': 'Chiusura dell’appartenenza…',
  'workspace.departure.lastOwner':
    'Assegna il ruolo di proprietario a un altro membro prima di uscire o rimuovere questo proprietario.',
  'workspace.departure.notPermitted':
    'Il tuo ruolo attuale non consente di rimuovere questo membro. Aggiorna l’elenco dei membri prima di riprovare.',
  'workspace.departure.notFound':
    'Questa persona non è più membro di questo spazio di lavoro.',
  'workspace.departure.impersonated':
    'Interrompi la rappresentazione di un altro utente prima di modificare l’appartenenza allo spazio di lavoro.',
  'workspace.departure.failed':
    'Non è stato possibile confermare il risultato. Ricarica lo spazio di lavoro prima di riprovare.',
  'workspace.departure.removed': 'Membro rimosso',
  'workspace.departure.reload': 'Ricarica spazio di lavoro',
  'workspace.departure.activationFailed':
    'Hai lasciato questo spazio di lavoro. Apri il prossimo per continuare.',
  'workspace.departure.recover': 'Apri il prossimo spazio',
  'twoFactor.back': 'Torna alla sicurezza',
  'twoFactor.title': 'Autenticazione a due fattori',
  'twoFactor.description':
    'Aggiungi un secondo passaggio quando accedi con e-mail e password.',
  'twoFactor.error':
    'Non è stato possibile caricare le impostazioni dei due fattori.',
  'twoFactor.steps.label': 'Configura i due fattori',
  'twoFactor.steps.password': 'Conferma la tua identità',
  'twoFactor.steps.key': 'Aggiungila alla tua app di autenticazione',
  'twoFactor.steps.confirm': 'Inserisci un codice',
  'twoFactor.steps.state.done': 'Completato',
  'twoFactor.steps.state.current': 'Passaggio attuale',
  'twoFactor.steps.state.todo': 'Non iniziato',
  'twoFactor.password.label': 'La tua password',
  'twoFactor.password.hint':
    'La chiediamo di nuovo prima di cambiare il modo in cui accedi.',
  'twoFactor.password.submit': 'Continua',
  'twoFactor.password.pending': 'Configurazione in corso',
  'twoFactor.password.invalid': 'La password non è corretta.',
  'twoFactor.key.intro':
    "Aggiungi questa nuova chiave all'app di autenticazione, poi conferma un codice. Il metodo di accesso attuale non cambia fino alla conferma.",
  'twoFactor.key.matrixLabel':
    'Codice di configurazione. La stessa chiave è disponibile come testo',
  'twoFactor.key.matrixFailed':
    'Non è stato possibile generare un codice per questa chiave. Inserisci la chiave di configurazione nella tua app.',
  'twoFactor.key.label': 'Chiave di configurazione',
  'twoFactor.key.copy': 'Copia chiave',
  'twoFactor.key.copied': 'Chiave copiata',
  'twoFactor.key.copyFailed':
    'Il browser non ha copiato la chiave. Selezionala e copiala manualmente.',
  'twoFactor.key.open': 'Apri nella tua app di autenticazione',
  'twoFactor.key.startOver': 'Ricomincia',
  'twoFactor.key.startOverHint':
    'Annullare questa configurazione non cambia il metodo di accesso attuale.',
  'twoFactor.key.next': 'L’ho aggiunta',
  'twoFactor.code.label': 'Codice dell’app',
  'twoFactor.code.submit': 'Attiva i due fattori',
  'twoFactor.code.pending': 'Verifica in corso',
  'twoFactor.code.invalid':
    'Il codice non corrisponde. Controlla l’ora sul telefono e inserisci il codice più recente dell’app.',
  'twoFactor.rateLimited.title': 'Troppi tentativi ravvicinati',
  'twoFactor.rateLimited.password':
    'Attendi che questa azione sia di nuovo disponibile, poi riprova. I dati inseriti sono stati conservati.',
  'twoFactor.rateLimited.code':
    'Attendi che questa azione sia di nuovo disponibile, poi riprova. I dati inseriti sono stati conservati.',
  'twoFactor.codes.title': 'I tuoi codici di riserva',
  'twoFactor.codes.body':
    'Ogni codice funziona una volta se perdi il telefono. Vengono mostrati solo ora: conservali al sicuro.',
  'twoFactor.codes.copyAll': 'Copia tutti',
  'twoFactor.codes.copied': 'Codici di riserva copiati',
  'twoFactor.codes.download': 'Scarica come file di testo',
  'twoFactor.codes.copyFailed':
    'Il browser non ha copiato i codici. Selezionali e copiali manualmente.',
  'twoFactor.codes.stored': 'Ho conservato questi codici di riserva',
  'twoFactor.codes.done': 'Fatto',
  'twoFactor.codes.gate': 'Seleziona la casella per continuare.',
  'twoFactor.codes.lost':
    'Se lasci prima questa pagina, puoi creare un nuovo gruppo qui e quello precedente smetterà di funzionare.',
  'twoFactor.codes.leave.title': 'Uscire senza conservare i codici?',
  'twoFactor.codes.leave.body':
    'I codici di riserva vengono mostrati una sola volta. Se esci ora, puoi crearne un nuovo gruppo qui e quello precedente smetterà di funzionare.',
  'twoFactor.codes.leave.stay': 'Resta qui',
  'twoFactor.codes.leave.go': 'Esci',
  'twoFactor.on.title': 'I due fattori sono attivi',
  'twoFactor.codes.remaining': {
    one: '{value} codice di riserva rimasto',
    many: '{value} codici di riserva rimasti',
    other: '{value} codici di riserva rimasti',
  },
  'twoFactor.codes.none':
    'Non hai più codici di riserva. Genera un nuovo set finché puoi usare la tua app di autenticazione.',
  'twoFactor.codes.failed':
    'Non siamo riusciti a controllare i tuoi codici di riserva. Riprova.',
  'twoFactor.codes.checking': 'Controllo dei tuoi codici di riserva',
  'twoFactor.codes.generate': 'Genera nuovi codici di riserva',
  'twoFactor.codes.stale':
    'Accedi di nuovo per vedere quanti codici di riserva ti restano.',
  'twoFactor.on.badge': 'Attivi',
  'twoFactor.on.body':
    'Chiediamo un codice dall’app quando accedi con e-mail e password, a meno che questo browser sia attendibile. L’accesso con Google, Apple o una passkey non richiede un codice.',
  'twoFactor.replace.action': 'Sostituisci i codici di riserva',
  'twoFactor.replace.title': 'Sostituire i tuoi codici di riserva?',
  'twoFactor.replace.body':
    'Riceverai un nuovo gruppo. Quello attuale smetterà di funzionare appena continui.',
  'twoFactor.replace.confirm': 'Sostituisci',
  'twoFactor.replace.pending': 'Sostituzione in corso',
  'twoFactor.nopassword.title': 'Prima imposta una password',
  'twoFactor.nopassword.body':
    'I due fattori richiedono una password per questo account. La pagina seguente chiede l’e-mail e invia un link per impostarla. Verrai disconnesso ovunque. Accedi di nuovo e torna qui.',
  'twoFactor.nopassword.action': 'Imposta una password',
  'twoFactor.setup.pending': 'Verifica in corso',
  'twoFactor.off.action': 'Disattiva l’autenticazione a due fattori',
  'twoFactor.off.title': 'Disattivare l’autenticazione a due fattori?',
  'twoFactor.off.body':
    'Chiunque conosca la tua password potrà accedere senza codice.',
  'twoFactor.off.confirm': 'Disattiva',
  'twoFactor.off.pending': 'Disattivazione',
  'twoFactor.off.cancel': 'Mantieni attiva',
  'security.other.label': 'Disconnetti gli altri dispositivi',
  'security.other.description':
    'Gli altri dispositivi dovranno accedere di nuovo. Le connessioni si chiudono in modo asincrono; browser attendibili, Google, Apple e passkey restano disponibili.',
  'security.other.committed':
    'Gli altri dispositivi sono disconnessi. Questo dispositivo resta connesso.',
  'security.other.refused':
    'Questa operazione non ha apportato modifiche. Accedi di nuovo e conferma entro cinque minuti.',
  'security.other.unknown':
    'Il risultato è sconosciuto. Controlla lo stato prima di avviare un’altra operazione.',
  'security.other.pending':
    'Le altre sessioni sono revocate. La chiusura delle connessioni potrebbe richiedere più tempo.',
  'security.other.check': 'Controlla stato',
  'twoFactor.security.effect':
    'Questa modifica disconnette gli altri dispositivi e rimuove l’attendibilità precedente dei browser. Questo dispositivo riceve una nuova sessione.',
  'twoFactor.security.currentStep':
    'Usa il codice attuale dell’autenticatore. Attendi un nuovo codice se lo hai già usato per una modifica di sicurezza.',
  'twoFactor.security.invalidProof':
    'Il codice non è valido o è già stato usato. Inserisci un nuovo codice dell’autenticatore o un codice di backup inutilizzato.',
  'twoFactor.security.replace': 'Sostituisci autenticatore',
  'twoFactor.security.codesLost':
    'La modifica è completata, ma i nuovi codici di backup non possono essere mostrati di nuovo. Accedi nuovamente per controllare le impostazioni.',
  'twoFactor.security.changed': 'Le impostazioni di sicurezza sono cambiate.',
  'twoFactor.security.fresh':
    'Accedi nuovamente e conferma la modifica di sicurezza entro cinque minuti.',
  'twoFactor.security.expired':
    'Questa configurazione è scaduta. Ricomincia; l’autenticatore attivo non è cambiato.',
  'twoFactor.security.stale':
    'Lo stato di sicurezza è cambiato. Ricaricalo prima di un’altra modifica.',
  'twoFactor.security.upgrade':
    'Aggiorna la pagina per usare i nuovi controlli di sicurezza.',
  'twoFactor.security.unavailable':
    'Le modifiche di sicurezza non sono disponibili. Ricarica per verificare di nuovo.',
  'workspace.delete.email.deleted': 'Spazio di lavoro eliminato',
  'workspace.delete.email.receipt':
    '{name} è stato eliminato definitivamente. Il tuo account resta attivo.',
  'workspace.delete.email.refused': 'Eliminazione dello spazio rifiutata',
  'workspace.delete.email.refusal': 'Impossibile eliminare {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Non è stato possibile verificare la fatturazione. Riprova.',
  'workspace.delete.email.live-subscription':
    'Un abbonamento in corso impedisce l’eliminazione.',
  'workspace.delete.email.has-other-members':
    'Altri membri appartengono ancora a questo spazio.',
  'workspace.delete.email.footer':
    'Hai richiesto l’eliminazione di questo spazio di lavoro.',

  'taxonomy.title': 'Categorie dei luoghi',
  'taxonomy.description': 'Organizza i luoghi di questo spazio di lavoro.',
  'taxonomy.addCategory': 'Aggiungi categoria',
  'taxonomy.readOnly':
    'Proprietari e amministratori dello spazio possono gestire le categorie.',
  'taxonomy.empty':
    'Nessuna categoria ancora. I luoghi possono restare senza categoria.',
  'taxonomy.placeCount': 'Luoghi: {count}',
  'taxonomy.moveUp': 'Sposta {name} in alto',
  'taxonomy.moveDown': 'Sposta {name} in basso',
  'taxonomy.rename': 'Rinomina {name}',
  'taxonomy.delete': 'Elimina {name}',
  'taxonomy.deleteTitle': 'Eliminare la categoria {name}?',
  'taxonomy.deleteImpact': 'Luoghi che resteranno senza categoria: {count}.',
  'taxonomy.deletePreserves':
    'I luoghi saranno conservati. Il numero può cambiare mentre altri modificano. Anche i luoghi salvati con questa categoria resteranno senza categoria.',
  'taxonomy.loadFailed': 'Impossibile caricare le categorie. Riprova.',
  'taxonomy.unknownOutcome': 'Verifica del salvataggio della modifica.',
  'taxonomy.reconcileFailed':
    'Impossibile confermare lo stato salvato. Ricarica prima di riprovare.',
  'taxonomy.stale':
    'Le categorie sono cambiate durante la modifica. Controlla l’elenco aggiornato.',
  'taxonomy.permissionChanged':
    'I tuoi permessi nello spazio sono cambiati. Puoi ancora vedere le categorie.',
  'taxonomy.usage': '{used} spazi per categorie e tag utilizzati su {limit}',
  'taxonomy.unlimited':
    'Spazi per categorie e tag utilizzati: {used}. Nessun limite.',
  'taxonomy.limitReached':
    'Limite di categorie e tag raggiunto. Rimuovi una voce inutilizzata prima di aggiungerne un’altra.',
  'taxonomy.moved': '{name} è stato spostato.',
  'taxonomy.saved': 'Categoria salvata.',
  'taxonomy.deleted': 'Categoria eliminata. I luoghi sono stati conservati.',
  'taxonomy.reload': 'Ricarica',
  'taxonomy.review':
    'Controlla l’elenco aggiornato prima di riprovare. La bozza è conservata.',
  'taxonomy.colourInvalid':
    'Inserisci un colore esadecimale, ad esempio #3b82f6.',
  'taxonomy.categoryRemoved':
    'Questa categoria è stata rimossa. Scegline un’altra o lascia il luogo senza categoria.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Manuale',
  'help.eyebrow': 'Manuale',
  'help.title': 'Usare planned.travel',
  'help.description': 'Come si collegano le schermate, in parole semplici.',
  'help.search.label': 'Trova un articolo dal titolo',
  'help.search.placeholder': 'Cerca per titolo',
  'help.search.count': {
    one: '{count} articolo',
    many: '{count} articoli',
    other: '{count} articoli',
  },
  'help.search.clear': 'Cancella ricerca',
  'help.empty.title': 'Nessun risultato',
  'help.empty.body':
    'Prova con una parola più corta, oppure cancella la ricerca per vedere tutti gli articoli.',
  'help.contents': 'Indice',
  'help.contents.label': 'Indice del manuale',
  'help.next': 'Avanti: {title}',
  'help.anchor.copy': 'Copia il link alla sezione {section}',
  'help.anchor.copied': 'Link copiato',
  'help.anchor.failed':
    'Non è stato possibile copiare il link. La barra degli indirizzi ora punta a questa sezione.',
  'help.notFound.title': 'Questo articolo non esiste',
  'help.notFound.body':
    'Il link potrebbe essere vecchio o scritto male. Il manuale ha l’elenco aggiornato.',
  'help.notFound.back': 'Torna al manuale',
  'help.error': 'Il manuale non si è caricato',
  'help.article.getting-started.title': 'Primi passi',
  'help.article.getting-started.summary':
    'Il tuo spazio di lavoro, il primo viaggio e dove si trova ogni cosa.',
  'help.article.getting-started.intro':
    'planned.travel tiene un viaggio in un unico posto: le giornate, le prenotazioni, la valigia e i soldi.',
  'help.article.getting-started.workspace.heading':
    'Il tuo spazio di lavoro e i tuoi viaggi',
  'help.article.getting-started.workspace.body':
    'Tutto ciò che organizzi sta in uno spazio di lavoro, e ogni viaggio appartiene a uno solo. Un viaggio nuovo è visibile solo ai suoi membri finché non se ne cambia la visibilità.',
  'help.article.getting-started.workspace.switch':
    'Lavori in uno spazio di lavoro alla volta. Il menu dell’account elenca quelli di cui fai parte, così puoi passare da uno all’altro o crearne un altro.',
  'help.article.getting-started.trip.heading': 'Cominciare un viaggio',
  'help.article.getting-started.trip.open.title': 'Apri i tuoi viaggi',
  'help.article.getting-started.trip.open.detail':
    'Scegli I miei viaggi nella navigazione, poi Tutti i viaggi. Se non hai ancora viaggi, la prima schermata ti propone di cominciarne uno.',
  'help.article.getting-started.trip.new.title': 'Scegli Nuovo viaggio',
  'help.article.getting-started.trip.new.detail':
    'Dai un nome al viaggio. Non serve altro: destinazione, date e valuta del budget possono aspettare.',
  'help.article.getting-started.trip.create.title': 'Crea il viaggio',
  'help.article.getting-started.trip.create.detail':
    'Scegli Crea viaggio. Se hai inserito le date, da queste nasce il programma giorno per giorno.',
  'help.article.getting-started.trip.undated.title': 'Ancora senza date?',
  'help.article.getting-started.trip.undated.body':
    'Un viaggio senza date ha comunque giornate numerate, quindi puoi cominciare a organizzarlo prima di prenotare qualsiasi cosa.',
  'help.article.getting-started.around.heading': 'Orientarsi',
  'help.article.getting-started.around.body':
    'Quattro sezioni sono sempre nella navigazione, in alto su uno schermo largo e in basso sul telefono:',
  'help.article.getting-started.around.trips':
    'I miei viaggi: ciò che sta per arrivare e tutti i viaggi che stai organizzando.',
  'help.article.getting-started.around.vacay':
    'Vacanze: i giorni in cui sei via, a confronto con quelli di tutti gli altri.',
  'help.article.getting-started.around.atlas':
    'Mappa del mondo: una cartina dei Paesi in cui sei stato.',
  'help.article.getting-started.around.journey':
    'Diario: un diario di viaggio costruito a partire dai tuoi viaggi.',
  'help.article.getting-started.around.tabs':
    'Dentro un viaggio, le schede sono Programma, Spostamenti, Prenotazioni, Liste, Spese, File e Gruppo.',
  'help.article.getting-started.around.menu':
    'Il menu dell’account, dietro la tua foto, contiene Impostazioni, Piano e fatturazione e questo manuale.',
  'help.article.getting-started.next.heading': 'Dove andare adesso',
  'help.article.getting-started.next.trips.label': 'I tuoi viaggi',
  'help.article.getting-started.next.trips.description':
    'Guarda tutti i viaggi o cominciane uno nuovo.',
  'help.article.getting-started.next.settings.label': 'Impostazioni',
  'help.article.getting-started.next.settings.description':
    'Profilo, lingua, aspetto e notifiche.',
  'help.article.planning-a-trip-day-by-day.title':
    'Pianificare un viaggio giorno per giorno',
  'help.article.planning-a-trip-day-by-day.summary':
    'Aggiungi luoghi, assegna loro un giorno e tieni accanto note e spostamenti.',
  'help.article.planning-a-trip-day-by-day.intro':
    'La scheda Programma di un viaggio lo presenta un giorno alla volta, accanto a una mappa e a un pannello con i luoghi che hai raccolto.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Giorni e tappe',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Ogni giorno contiene un unico elenco nell’ordine in cui lo seguirai: tappe, note e spostamenti. Una tappa è un luogo che hai messo in un giorno.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Un luogo senza giorno aspetta nel pannello Luoghi finché non gliene assegni uno.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Chi può modificare il programma',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Il proprietario del viaggio e chi ha il ruolo di editor possono modificarlo. Tutti gli altri possono leggerlo, e un viaggio archiviato è in sola lettura.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Aggiungere un luogo',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Scegli Aggiungi un luogo',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Si apre un modulo per il nuovo luogo.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Dagli un nome',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Per cominciare basta un nome. La posizione puoi impostarla più tardi.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Scegli un giorno o lascialo non pianificato',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Con un giorno diventa una tappa di quel giorno. Senza, resta nel pannello Luoghi.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Per partire invece dalla mappa, apri il menu accanto ad Aggiungi un luogo, scegli Posizionalo sulla mappa e indica il punto.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Spostare le cose tra i giorni',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Trascina una tappa o una nota dalla maniglia per riordinarla o spostarla in un altro giorno. Il menu di una tappa offre anche Sposta in un altro giorno e Riporta tra i non pianificati.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Un luogo può comparire una sola volta in un giorno, e una nota appartiene sempre a un giorno.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Con il focus su una maniglia di riordino: solleva l’elemento, spostalo con i tasti freccia, poi premi di nuovo per rilasciarlo. Escape lo rimette al suo posto.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Tappe con un orario',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Se una nuova posizione contraddice l’orario di un elemento, prima ti viene chiesta conferma. Spostandolo, l’orario viene cancellato.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Note',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Scegli Aggiungi una nota in un giorno per tutto ciò che non è un luogo, come un promemoria per ritirare i biglietti.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Il giorno mostra l’unica riga della nota. Puoi aggiungere dettagli più lunghi, un orario e un’icona.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Prenotazioni e spostamenti nella giornata',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Seleziona un giorno per vederne insieme alloggi, note e prenotazioni. Da lì puoi aggiungere un alloggio.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Gli spostamenti che aggiungi nella scheda Spostamenti compaiono nei giorni in cui avvengono. Il giorno di uno spostamento dipende dalle sue date, quindi modificale in quella scheda.',
  'help.article.getting-started.next.planning.label':
    'Pianificare un viaggio giorno per giorno',
  'help.article.getting-started.next.planning.description':
    'Aggiungi luoghi, ordina le giornate e tieni delle note.',
  'help.article.money-and-who-owes-what.title': 'Soldi e chi deve cosa',
  'help.article.money-and-who-owes-what.summary':
    'Annota quanto costa un viaggio, dividilo e guarda chi deve soldi a chi.',
  'help.article.money-and-who-owes-what.intro':
    'Apri un viaggio e scegli Spese. Lì trovi le spese del viaggio, con quanto ciascuno deve e quanto gli è dovuto.',
  'help.article.money-and-who-owes-what.expense.heading':
    'Registrare una spesa',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Scegli Aggiungi spesa',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Il pulsante è in alto nella scheda Spese.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Indica per cosa era',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Dalle un nome e un importo. Puoi anche impostare categoria e data e aggiungere una nota.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Scegli chi ha pagato',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pagato da parte da Ancora nessuno. Scegli chi ha pagato, così gli altri gli devono la loro parte, poi scegli Aggiungi spesa.',
  'help.article.money-and-who-owes-what.expense.change':
    'Puoi modificare o eliminare una spesa dalla sua riga. L’eliminazione non si può annullare.',
  'help.article.money-and-who-owes-what.split.heading': 'Dividerla',
  'help.article.money-and-who-owes-what.split.body':
    'Una spesa nuova è divisa in parti uguali tra tutti i partecipanti al viaggio. Togli la spunta a chi non c’entra, oppure scegli un altro modo di dividerla.',
  'help.article.money-and-who-owes-what.split.equal':
    'In parti uguali: chi è incluso paga la stessa cifra.',
  'help.article.money-and-who-owes-what.split.exact':
    'Esatto: scrivi quanto deve ciascuno, e gli importi devono dare il totale.',
  'help.article.money-and-who-owes-what.split.shares':
    'Quote: dai un peso alla divisione, per esempio 2 quote per una coppia e 1 per ciascuno degli altri.',
  'help.article.money-and-who-owes-what.split.percent':
    'Percentuale: assegni a ciascuno una percentuale, e la somma deve fare 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Valute',
  'help.article.money-and-who-owes-what.currency.budget':
    'Ogni viaggio ha una valuta del budget, scelta quando viene creato. Totali e saldi sono in quella valuta.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Se hai pagato in un’altra valuta, sceglila nella spesa e inserisci quanto è risultato nella valuta del budget secondo l’estratto conto. Vengono conservati entrambi gli importi, e il cambio tra loro non si muove quando cambiano le quotazioni. Se il viaggio ha già un cambio per quella valuta, il modulo suggerisce un importo che puoi modificare.',
  'help.article.money-and-who-owes-what.currency.display':
    'La Valuta di visualizzazione aggiunge una seconda cifra approssimativa nella valuta che scegli, solo per te. Una cifra senza un cambio registrato è indicata come Non convertito.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Cambiare la valuta del budget',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Può farlo solo il proprietario del viaggio, dalla scheda Spese. Il proprietario conferma un unico cambio, e totali e saldi vengono convertiti con quello.',
  'help.article.money-and-who-owes-what.settle.heading': 'Saldare i conti',
  'help.article.money-and-who-owes-what.settle.body':
    'Saldo conti suggerisce chi deve pagare chi perché tutti siano pari. Saldi mostra la situazione di ciascuno.',
  'help.article.money-and-who-owes-what.settle.record':
    'Quando qualcuno ha pagato, scegli Salda accanto al suggerimento, controlla i dati e registra il pagamento. Per qualsiasi altro pagamento, scegli Aggiungi pagamento.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Un pagamento non si può modificare. Se è sbagliato, eliminalo e registralo di nuovo.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Non si muove denaro',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Registrare un pagamento aggiorna solo i saldi. I soldi li invii tu, per esempio con un bonifico o in contanti.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Chi può modificare le spese',
  'help.article.money-and-who-owes-what.roles.write':
    'I proprietari e gli editor del viaggio possono aggiungere, modificare ed eliminare spese e registrare pagamenti.',
  'help.article.money-and-who-owes-what.roles.read':
    'I lettori, e i membri dello spazio di lavoro che vedono il viaggio senza farne parte, possono leggere le spese ma non modificarle. In un viaggio archiviato nessuno può modificarle finché non viene ripristinato.',
  'help.article.getting-started.next.money.label': 'Soldi e chi deve cosa',
  'help.article.getting-started.next.money.description':
    'Registra le spese, dividile e salda i conti.',
  'help.article.packing-lists.title': 'Liste per la valigia',
  'help.article.packing-lists.summary':
    'Crea liste per la valigia e cose da fare, spuntale e copia un viaggio.',
  'help.article.packing-lists.intro':
    'Apri un viaggio e scegli Liste. Lì trovi le liste per la valigia e le cose da fare del viaggio.',
  'help.article.packing-lists.packs.heading': 'Valigia e cose da fare',
  'help.article.packing-lists.packs.add.title': 'Scegli Nuova lista',
  'help.article.packing-lists.packs.add.detail':
    'Il pulsante è in cima alla scheda Liste.',
  'help.article.packing-lists.packs.shape.title': 'Di’ a cosa serve la lista',
  'help.article.packing-lists.packs.shape.detail':
    'Dalle un nome e scegli il tipo: Valigia, Da fare, Spesa o Documenti. In Appartiene a, lascia Tutti quelli in viaggio o scegli una persona.',
  'help.article.packing-lists.packs.items.title': 'Aggiungi le voci',
  'help.article.packing-lists.packs.items.detail':
    'Scrivi una voce nel campo sotto la lista e premi Enter. Il pulsante accanto al campo apre il modulo completo, dove indicare un peso, un gruppo o un responsabile.',
  'help.article.packing-lists.packs.groups':
    'Scegli Aggiungi un gruppo per mettere le voci sotto titoli come Abbigliamento. Una lista per la valigia vuota offre anche Aggiungi il set iniziale, con le cose più comuni da cui partire.',
  'help.article.packing-lists.packs.templates':
    'Per riusare una lista, scegli Salva come modello nel suo menu. Tutti nel tuo spazio di lavoro vedono il modello, e Da un modello ne aggiunge una nuova lista a un viaggio.',
  'help.article.packing-lists.packs.roles.title': 'Chi può modificare le liste',
  'help.article.packing-lists.packs.roles.body':
    'Il proprietario e gli editor del viaggio possono modificare le liste. Gli altri che vedono il viaggio possono leggerle. In un viaggio archiviato nessuno può modificarle finché non viene ripristinato.',
  'help.article.packing-lists.ticking.heading': 'Spuntare le voci',
  'help.article.packing-lists.ticking.body':
    'Spunta la casella accanto a una voce quando è in valigia o fatta. Chiunque apra la lista vede la stessa spunta, e la barra di avanzamento si muove.',
  'help.article.packing-lists.ticking.filters':
    'Ancora da fare e Fatto filtrano le voci in base alla spunta. Condivise mostra le liste di tutti quelli in viaggio, Mie quelle che ti appartengono.',
  'help.article.packing-lists.ticking.all':
    'Il menu di una lista ha Spunta tutto, Dispunta tutto e Azzera per il prossimo viaggio, che mantiene le voci e toglie le spunte.',
  'help.article.packing-lists.copy.heading': 'Copiare un viaggio',
  'help.article.packing-lists.copy.body':
    'In I miei viaggi, apri il menu di un viaggio e scegli Copia. Dai un nome alla copia, imposta le date o scegli Copia senza date, poi scegli Copia il viaggio. Chiunque veda un viaggio può copiarlo, e la copia è sua.',
  'help.article.packing-lists.copy.carries':
    'Vengono copiati giorni, luoghi, note e liste, tranne quelle delle cose da fare. Una lista copiata arriva senza spunte e senza persone assegnate.',
  'help.article.packing-lists.copy.stays.title': 'Cosa non viene copiato',
  'help.article.packing-lists.copy.stays.body':
    'Prenotazioni, trasporti, soggiorni, spese, file e persone del viaggio non vengono copiati.',
  'help.article.getting-started.next.packing.label': 'Liste per la valigia',
  'help.article.getting-started.next.packing.description':
    'Fai la valigia, spunta le voci e copia un viaggio.',
  'help.article.sharing-a-trip.title': 'Condividere un viaggio',
  'help.article.sharing-a-trip.summary':
    'Aggiungi persone a un viaggio, scegli cosa possono fare e decidi chi può vederlo.',
  'help.article.sharing-a-trip.intro':
    'Condividi, in alto in un viaggio, apre la schermata Persone. Mostra chi partecipa e chi può trovare il viaggio.',
  'help.article.sharing-a-trip.members.heading':
    'I membri del viaggio e i loro ruoli',
  'help.article.sharing-a-trip.members.body':
    'Un membro del viaggio è una persona con un account che ne fa parte. Ogni membro ha un solo ruolo.',
  'help.article.sharing-a-trip.members.owner':
    'Proprietario: fa tutto ciò che fa chi può modificare, e in più cambia i dati del viaggio, lo archivia o lo elimina e gestisce le persone.',
  'help.article.sharing-a-trip.members.editor':
    'Può modificare: cambia il programma e le spese e partecipa alla conversazione, alle note e ai sondaggi del viaggio.',
  'help.article.sharing-a-trip.members.viewer':
    'Può visualizzare: legge il viaggio, spese e conversazione comprese, ma non modifica nulla.',
  'help.article.sharing-a-trip.members.add':
    'Per aggiungere qualcuno, un proprietario va in Aggiungi qualcuno, trova una persona dello spazio di lavoro, sceglie un ruolo in Partecipa come e poi Aggiungi al viaggio.',
  'help.article.sharing-a-trip.members.change':
    'Un proprietario può cambiare il ruolo di un membro o rimuoverlo dall’elenco. Un viaggio può avere più proprietari.',
  'help.article.sharing-a-trip.members.link':
    'Un proprietario può anche creare un link d’invito. Chi fa parte dello spazio di lavoro e lo apre può partecipare con il permesso di visualizzare o modificare, mai come proprietario. Sostituendo o disattivando il link, le copie già inviate smettono di funzionare.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Qualcuno fuori dallo spazio di lavoro',
  'help.article.sharing-a-trip.members.workspace.body':
    'Solo le persone del tuo spazio di lavoro possono diventare membri di un viaggio. Prima un proprietario o un amministratore dello spazio invita la nuova persona dalle Impostazioni.',
  'help.article.sharing-a-trip.guests.heading': 'Ospiti',
  'help.article.sharing-a-trip.guests.body':
    'Un ospite è qualcuno che viaggia con te e non ha un account. È soltanto un nome: non può accedere e non riceve notifiche.',
  'help.article.sharing-a-trip.guests.add':
    'Per aggiungerlo, un proprietario scrive un nome in Viaggiano con te e sceglie Aggiungi un ospite. Due ospiti di un viaggio non possono avere lo stesso nome, e un viaggio ne accoglie fino a 50.',
  'help.article.sharing-a-trip.guests.manage':
    'Un proprietario può rinominare o rimuovere un ospite. Se poi quella persona partecipa come membro, un proprietario può unire l’ospite a quel membro. L’operazione non si può annullare.',
  'help.article.sharing-a-trip.visibility.heading': 'Chi può vedere un viaggio',
  'help.article.sharing-a-trip.visibility.private':
    'Un viaggio nuovo è privato: lo vedono solo i suoi membri.',
  'help.article.sharing-a-trip.visibility.workspace':
    'In Chi può trovare questo viaggio, un proprietario può attivare Visibile a tutti nello spazio di lavoro. Allora tutti possono aprirlo e leggerlo, ma il programma lo modificano solo i proprietari e chi può modificare.',
  'help.article.sharing-a-trip.leaving.heading': 'Uscire da un viaggio',
  'help.article.sharing-a-trip.leaving.body':
    'Ogni membro può uscire: nella schermata Persone, scegli Esci da questo viaggio accanto al tuo nome e conferma.',
  'help.article.sharing-a-trip.leaving.private':
    'Ciò che hai aggiunto resta nel viaggio. Non puoi più aprire un viaggio privato, a meno che non ti aggiungano di nuovo. Se il viaggio è visibile allo spazio di lavoro, puoi ancora leggerlo.',
  'help.article.sharing-a-trip.leaving.costs':
    'Uscire non cancella la tua parte nelle spese: le tue quote restano e il denaro non ancora saldato rimane nei saldi.',
  'help.article.sharing-a-trip.leaving.owner.title': 'L’ultimo proprietario',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Un viaggio mantiene sempre almeno un proprietario. Se sei l’unico, nomina prima qualcun altro.',
  'help.article.getting-started.next.sharing.label': 'Condividere un viaggio',
  'help.article.getting-started.next.sharing.description':
    'Aggiungi persone, assegna ruoli e scegli chi vede il viaggio.',
  'help.article.your-account-and-security.title':
    'Il tuo account e la sicurezza',
  'help.article.your-account-and-security.summary':
    'Il profilo, l’aspetto e le notifiche, l’accesso e il tuo spazio di lavoro.',
  'help.article.your-account-and-security.intro':
    '«Impostazioni», nel menu dell’account, raccoglie le opzioni del tuo account e del tuo spazio di lavoro.',
  'help.article.your-account-and-security.profile.heading': 'Il tuo profilo',
  'help.article.your-account-and-security.profile.body':
    '«Profilo» mostra il tuo nome, il tuo indirizzo e-mail e il tuo ruolo nello spazio di lavoro. Nome ed e-mail vengono dall’account con cui accedi.',
  'help.article.your-account-and-security.profile.regional':
    'In «Date, denaro e unità» puoi scegliere fuso orario, valuta, formato della data, primo giorno della settimana e unità di distanza. Ciò che resta sul valore predefinito segue lo spazio di lavoro. Scegli «Salva le modifiche» per mantenere le tue scelte.',
  'help.article.your-account-and-security.preferences.heading':
    'Lingua, aspetto e notifiche',
  'help.article.your-account-and-security.preferences.language':
    'In «Lingua» scegli la lingua in cui leggi il prodotto. La scelta vale solo per te, su ogni dispositivo da cui accedi. «Segui lo spazio di lavoro» ti riporta alla lingua dello spazio di lavoro.',
  'help.article.your-account-and-security.preferences.appearance':
    'In «Aspetto» puoi:',
  'help.article.your-account-and-security.preferences.theme':
    'Scegliere il tema «Chiaro», «Scuro» o «Sistema». «Sistema» segue il dispositivo.',
  'help.article.your-account-and-security.preferences.layout':
    'Attivare «Disposizione ampia» per usare tutta la larghezza dell’app. Viene salvato solo in questo browser.',
  'help.article.your-account-and-security.preferences.motion':
    'Attivare «Riduci il movimento» per attenuare le animazioni.',
  'help.article.your-account-and-security.preferences.map':
    'Scegliere in «Stile della mappa» la mappa del pianificatore e dell’atlante.',
  'help.article.your-account-and-security.preferences.codes':
    'Attivare «Nascondi i codici di conferma finché non li chiedo» per tenere nascosti i codici di conferma di prenotazioni e trasporti finché non ne clicchi o tocchi uno.',
  'help.article.your-account-and-security.preferences.notifications':
    'In «Notifiche» ogni tipo di evento ha i suoi interruttori, tra cui «Nell’app» ed «E-mail». Valgono solo per te: disattivarne uno cambia ciò che ti viene comunicato, non ciò che succede.',
  'help.article.your-account-and-security.security.heading':
    'Accesso e sicurezza',
  'help.article.your-account-and-security.security.body':
    '«Sicurezza» mostra se il tuo indirizzo e-mail è verificato e come accedi.',
  'help.article.your-account-and-security.security.password':
    'Per impostare una nuova password, scegli «Cambia la password» e poi «Chiedi un link nuovo». Ricevi per e-mail un link che funziona una sola volta e scade dopo un’ora.',
  'help.article.your-account-and-security.security.two-factor':
    '«Verifica in due passaggi» chiede un codice da un’app di autenticazione quando accedi con e-mail e password. Scegli «Attiva ora», conferma la password, aggiungi la chiave di configurazione all’app e inserisci il codice che mostra.',
  'help.article.your-account-and-security.security.passkeys':
    'In «Gestisci le chiavi d’accesso» aggiungi, rinomini e rimuovi le passkey, con cui accedi usando l’impronta, il volto o una chiave di sicurezza.',
  'help.article.your-account-and-security.security.backup.title':
    'Conserva i codici di backup',
  'help.article.your-account-and-security.security.backup.body':
    'Quando attivi la verifica in due passaggi ricevi dei codici di backup, mostrati solo in quel momento. Ognuno funziona una volta se non puoi usare l’app di autenticazione.',
  'help.article.your-account-and-security.security.sessions':
    '«Esci» chiude la sessione in questo browser, mentre gli altri dispositivi restano collegati. Per disconnetterli, scegli «Disconnetti gli altri dispositivi» quando è disponibile.',
  'help.article.your-account-and-security.workspace.heading':
    'Il tuo spazio di lavoro',
  'help.article.your-account-and-security.workspace.body':
    'Uno spazio di lavoro ha i propri viaggi, luoghi e persone. Se fai parte di più spazi, passa dall’uno all’altro dal menu dell’account.',
  'help.article.your-account-and-security.workspace.settings':
    '«Spazio di lavoro», in «Impostazioni», mostra i membri e i loro ruoli, i posti occupati e gli inviti in sospeso. In «Valori comuni» un proprietario o amministratore dello spazio imposta valuta, lingua, fuso orario, formato della data, primo giorno della settimana e unità di distanza con cui partono i membri.',
  'help.article.your-account-and-security.workspace.invite':
    'Per invitare qualcuno, un proprietario o amministratore apre «Amministrazione» nel menu dell’account e poi «Membri».',
  'help.article.your-account-and-security.workspace.leave':
    'Per uscire, scegli «Lascia lo spazio di lavoro» accanto al tuo nome nell’elenco dei membri e conferma. Perdi l’accesso allo spazio di lavoro. Il tuo account resta, come pure i viaggi e le registrazioni delle spese dello spazio.',
  'help.article.your-account-and-security.workspace.owner.title':
    'L’ultimo proprietario',
  'help.article.your-account-and-security.workspace.owner.body':
    'Uno spazio di lavoro mantiene sempre almeno un proprietario. Se sei l’unico, non puoi uscire.',
  'help.article.getting-started.next.account.label':
    'Il tuo account e la sicurezza',
  'help.article.getting-started.next.account.description':
    'Imposta lingua e tema, gestisci l’accesso e guarda il tuo spazio di lavoro.',
  'help.article.keyboard-shortcuts.title': 'Scorciatoie da tastiera',
  'help.article.keyboard-shortcuts.summary':
    'I tasti che funzionano quando scrivi in una conversazione, sposti elementi nel planner e usi la mappa e le sue liste.',
  'help.article.keyboard-shortcuts.intro':
    'Queste sono tutte le scorciatoie da tastiera del prodotto. Nessuna funziona ovunque: ognuna vale solo dove è descritta.',
  'help.article.keyboard-shortcuts.conv.heading':
    'Scrivere in una conversazione',
  'help.article.keyboard-shortcuts.conv.body':
    'Nella casella del messaggio di una conversazione, su un dispositivo con mouse o trackpad:',
  'help.article.keyboard-shortcuts.conv.send': 'Invia il messaggio.',
  'help.article.keyboard-shortcuts.conv.line': 'Aggiunge una nuova riga.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Annulla mentre modifichi un messaggio o rispondi a uno.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Su un touchscreen Invio aggiunge una riga. Usa il pulsante di invio per inviare.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Spostare elementi nel planner',
  'help.article.keyboard-shortcuts.planner.body':
    'Ogni tappa, nota e trasporto di un giorno ha una maniglia di riordino. Con una maniglia a fuoco:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Solleva l’elemento e, finché è tenuto, lo rilascia sul giorno su cui si trova. Invio fa lo stesso.',
  'help.article.keyboard-shortcuts.planner.move':
    'Sposta l’elemento tenuto su e giù per l’itinerario e tra i giorni.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Rimette l’elemento tenuto dove si trovava.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Quando non si tiene nulla, prima smette di posizionare uno spillo sulla mappa, poi cancella la selezione.',
  'help.article.keyboard-shortcuts.map.heading': 'La mappa e le sue liste',
  'help.article.keyboard-shortcuts.map.list':
    'Nell’atlante, la lista dei paesi è un’unica sosta per il tasto Tab. Con un paese della lista a fuoco:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Si sposta su e giù per la lista, un paese alla volta.',
  'help.article.keyboard-shortcuts.map.page':
    'Sale di cinque paesi. Page Down scende di cinque.',
  'help.article.keyboard-shortcuts.map.home':
    'Va al primo paese. End va all’ultimo.',
  'help.article.keyboard-shortcuts.map.type':
    'Digitare l’inizio del nome di un paese porta a quel paese.',
  'help.article.keyboard-shortcuts.map.bars':
    'Il filtro per categorie sopra una mappa e i controlli della mappa sono barre degli strumenti. Con un pulsante di una di esse a fuoco:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Si sposta tra i pulsanti: lungo il filtro, oppure su e giù tra i controlli.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Va al primo pulsante. End va all’ultimo.',
  'help.article.getting-started.next.shortcuts.label':
    'Scorciatoie da tastiera',
  'help.article.getting-started.next.shortcuts.description':
    'Scopri quali tasti scrivono, spostano e scorrono per te.',
  'help.article.plans-and-billing.title': 'Piani e fatturazione',
  'help.article.plans-and-billing.summary':
    'Leggi il piano e i limiti del tuo spazio di lavoro, cambia piano e gestisci il pagamento.',
  'help.article.plans-and-billing.intro':
    'Un piano appartiene a uno spazio di lavoro, non a una persona. Tutto si trova nella schermata «Fatturazione» delle Impostazioni.',
  'help.article.plans-and-billing.read.heading':
    'Leggere il piano e i suoi limiti',
  'help.article.plans-and-billing.read.body':
    'In alto la schermata indica il piano attuale e se si rinnova o termina. Sotto, l’utilizzo mostra quanto di ogni limite lo spazio ha usato: membri, viaggi, archiviazione e luoghi.',
  'help.article.plans-and-billing.read.live':
    'L’utilizzo è contato in tempo reale e segue il piano in vigore. Un indicatore dice quando il limite è esaurito e quando il piano non ha limite.',
  'help.article.plans-and-billing.read.role.title':
    'Solo proprietari e amministratori possono modificare',
  'help.article.plans-and-billing.read.role.body':
    'Se sei membro dello spazio di lavoro, puoi leggere la schermata «Fatturazione» ma non modificarla.',
  'help.article.plans-and-billing.change.heading': 'Cambiare piano',
  'help.article.plans-and-billing.change.interval.title':
    'Scegliere mensile o annuale',
  'help.article.plans-and-billing.change.interval.detail':
    'Usa il selettore «Periodo di fatturazione» sopra i piani.',
  'help.article.plans-and-billing.change.members.title': 'Impostare i membri',
  'help.article.plans-and-billing.change.members.detail':
    'Su un piano fatturato per membro, scegli prima il numero di membri. Non può essere inferiore alle persone già presenti nello spazio.',
  'help.article.plans-and-billing.change.choose.title': 'Scegliere il piano',
  'help.article.plans-and-billing.change.choose.detail':
    'Premi il pulsante del piano che vuoi. A seconda della modifica, passi da Polar per pagare oppure la modifica viene applicata e torni qui.',
  'help.article.plans-and-billing.change.confirm':
    'La schermata conferma poi il nuovo piano, oppure indica che la modifica è programmata e la data in cui scatta. Se è ancora in attesa, usa «Aggiorna».',
  'help.article.plans-and-billing.change.code':
    'Hai un codice promozionale? Apri «Hai un codice promozionale?» sopra i piani e inseriscilo. Si applica dal prossimo rinnovo.',
  'help.article.plans-and-billing.pay.heading': 'Gestire il pagamento',
  'help.article.plans-and-billing.pay.body':
    '«Gestisci la fatturazione» apre il portale di fatturazione di Polar, il nostro fornitore di pagamenti. Carta, indirizzo di fatturazione e ricevute si gestiscono lì, come anche la disdetta.',
  'help.article.plans-and-billing.pay.none':
    'Finché uno spazio non sceglie un piano a pagamento non ha un profilo di fatturazione e «Gestisci la fatturazione» è disattivato. Scegliere un piano a pagamento ne crea uno.',
  'help.article.plans-and-billing.pay.orders':
    '«Ordini», più in basso nella schermata, elenca gli ordini dello spazio, dal più recente.',
  'help.article.plans-and-billing.pay.failed':
    'Se l’ultimo pagamento non è andato a buon fine, lo dice il blocco del piano in alto. Aggiorna la carta nel portale.',
  'help.article.getting-started.next.billing.label': 'Piani e fatturazione',
  'help.article.getting-started.next.billing.description':
    'Leggi il piano e i limiti, cambia piano e gestisci il pagamento.',
} satisfies TranslationOf<typeof En>

export default messages
