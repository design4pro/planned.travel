/**
 * The trip modules' own copy, in it.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plurale.** `one` · `many` · `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} di {total}',
  'files.preview.download': 'Scarica {name}',
  'files.preview.loading': 'Caricamento dell’anteprima',
  'files.preview.missing': 'La copia salvata non è disponibile.',
  'files.preview.failed':
    'Impossibile caricare l’anteprima. Riprova o scarica il file.',
  'files.preview.previous': 'Immagine precedente',
  'files.preview.next': 'Immagine successiva',
  'vacay.page.eyebrow': 'Tempo libero',
  'vacay.page.title': 'Ferie',
  'vacay.page.description':
    'Pianifica i giorni di assenza e confrontali con quelli degli altri',
  'vacay.people.title': 'Viaggiatori',
  'vacay.people.you': '{name} (tu)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Non impostato',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Connessione',
  'presence.connecting.body':
    'Stiamo entrando nella stanza dal vivo di questo viaggio.',
  'presence.live.title': 'Dal vivo',
  'presence.live.body':
    'Messaggi, note e voti arrivano qui man mano che nascono.',
  'presence.reconnecting.title': 'Riconnessione',
  'presence.reconnecting.body':
    'La connessione è caduta. Riproviamo: tutto quello che invii viene comunque salvato.',
  'presence.offline.title': 'Non dal vivo',
  'presence.offline.body':
    'Gli aggiornamenti dal vivo sono spenti. Si salva ancora tutto; ricarica o riprova per recuperare.',
  'presence.reconnect': 'Riconnetti',
  'presence.workspaceChanged.title':
    'Gli aggiornamenti in tempo reale si sono fermati',
  'presence.workspaceChanged.body':
    'Questa scheda appartiene a uno spazio di lavoro che è stato cambiato in un’altra scheda o finestra. Le modifiche fatte qui non verranno salvate.',
  'presence.workspaceChanged.discard':
    'Il testo che non hai inviato in questa scheda andrà perso.',
  'presence.workspaceChanged.confirm': 'Apri comunque',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Tutti gli spostamenti',
  'transports.empty.title': 'Ancora nessuno spostamento',
  'transports.empty.body':
    'Voli, treni, traghetti e il tragitto dall’aeroporto vivono qui, con i codici di prenotazione e i numeri di posto a portata di mano il giorno stesso — e ogni coincidenza verificata rispetto a quella prima.',
  'transports.empty.action': 'Aggiungi il primo spostamento',
  'transports.filtered.title': 'Nessuno spostamento di quel tipo',
  'transports.filtered.body':
    'Ogni spostamento di questo viaggio va in modo diverso. Torna a «{label}» per vederli tutti.',
  'transports.filtered.action': 'Mostra tutti gli spostamenti',
  'transports.alert.impossible.title': {
    one: 'Una coincidenza è impossibile',
    many: '{value} coincidenze sono impossibili',
    other: '{value} coincidenze sono impossibili',
  },
  'transports.alert.impossible.body':
    'Uno spostamento parte prima che arrivi quello precedente. I nodi qui sotto dicono quali e di quanto.',
  'transports.alert.tight.title': {
    one: 'Una coincidenza è stretta',
    many: '{value} coincidenze sono strette',
    other: '{value} coincidenze sono strette',
  },
  'transports.alert.tight.body':
    'Il tempo c’è, ma poco per il mezzo che devi prendere. I nodi qui sotto mostrano quanto ne lascia ciascuno.',
  'transports.badge.impossible': {
    one: '{value} coincidenza rotta',
    many: '{value} coincidenze rotte',
    other: '{value} coincidenze rotte',
  },
  'transports.badge.tight': {
    one: '{value} coincidenza stretta',
    many: '{value} coincidenze strette',
    other: '{value} coincidenze strette',
  },
  'transports.badge.ok': 'Ogni coincidenza tiene',
  'transports.remove.body':
    'Lo spostamento esce da questo viaggio per sempre, insieme al riferimento della prenotazione e al posto. Se è solo annullato, imposta invece il suo stato su Annullata.',
  'transports.remove.confirm': 'Rimuovi lo spostamento',
  'transports.menu.edit': 'Modifica lo spostamento…',
  'transports.field.service': 'Servizio',
  'transports.field.bookingRef': 'Riferimento prenotazione',
  'transports.field.seat': 'Posto',
  'transports.field.distance': 'Distanza',
  'transports.noTime': 'Ancora senza orario',
  'transports.toast.statusFailed.title': 'Lo stato non è cambiato',
  'transports.toast.statusFailed.body':
    'Lo spostamento è rimasto nello stato precedente.',
  'transports.refusal.gone':
    'Questo spostamento è stato eliminato mentre la finestra era aperta. Salva la bozza come nuovo spostamento o chiudi la finestra per vedere l’elenco aggiornato.',
  'transports.action.saveAsNew': 'Salva come nuovo spostamento',
  'transports.refusal.goneTitle': 'Questo spostamento non esiste più',
  'transports.error.saveFallback': 'Riprova fra un momento.',
  'transports.toast.removed': 'Spostamento rimosso',
  'transports.toast.removeFailed': 'Lo spostamento non è stato rimosso',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Aggiungi uno spostamento',
  'transports.dialog.editTitle': 'Modifica questo spostamento',
  'transports.dialog.description':
    'Voli, treni, traghetti e il tragitto dall’aeroporto. Gli orari sono quelli locali stampati sul biglietto.',
  'transports.form.modeLegend': 'Come viaggi',
  'transports.form.timingError': 'Controlla gli orari',
  'transports.field.namePlaceholder': 'ITA da FCO a HND',
  'transports.field.place': 'Luogo',
  'transports.field.code': 'Codice',
  'transports.field.date': 'Data',
  'transports.field.time': 'Partenza dopo le',
  'transports.field.departurePlaceholder': 'Roma Fiumicino',
  'transports.field.arrivalPlaceholder': 'Aeroporto di Tokyo-Haneda',
  'transports.field.carrier': 'Vettore',
  'transports.field.serviceNumber': 'Numero del servizio',
  'transports.field.bookingRefHint': 'Il codice che leggerai al banco.',
  'transports.field.notesPlaceholder':
    'Richiesto posto corridoio. Bagagli imbarcati fino a Kyoto.',
  'transports.action.add': 'Aggiungi lo spostamento',
  'transports.action.save': 'Salva lo spostamento',
  'transports.action.saving': 'Salvataggio dello spostamento',
  'transports.toast.added': 'Spostamento aggiunto',
  'transports.toast.addedBody': 'Ora è nell’ordine del viaggio.',
  'transports.toast.addFailed': 'Lo spostamento non è stato aggiunto',
  'transports.toast.updated': 'Spostamento aggiornato',
  'transports.toast.updateFailed': 'Lo spostamento non è stato aggiornato',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Nome',
  'field.time': 'Ora',
  'field.price': 'Prezzo',
  'field.notes': 'Note',
  'field.status': 'Stato',
  'form.saveError': 'Non è stato salvato',
  'action.cancel': 'Annulla',
  'action.showCode': 'Mostra {label}',
  'book.status.none': 'Senza stato',
  'book.status.pending': 'In attesa',
  'book.status.confirmed': 'Confermata',
  'book.status.completed': 'Conclusa',
  'book.status.cancelled': 'Annullata',
  'book.toast.statusFailed': 'Lo stato non è cambiato',
  'book.toast.statusFailedBody':
    'La prenotazione è rimasta nello stato precedente.',
  'book.toast.removed': 'Prenotazione rimossa',
  'book.toast.removeFailed': 'La prenotazione non è stata rimossa',
  'book.empty.title': 'Non è ancora stato prenotato nulla',
  'book.empty.body':
    'Alloggi, tavoli, visite e biglietti stanno qui — con il numero di conferma dove lo ritrovi alla porta, e la data che li mette sulla linea del tempo.',
  'book.empty.action': 'Aggiungi la prima prenotazione',
  'book.filtered.title': 'Ancora niente di quel tipo',
  'book.filtered.body':
    'Non c’è nulla prenotato tra i tipi che hai scelto. Togli il filtro per vedere il resto del banco.',
  'book.filtered.action': 'Togli il filtro',
  'book.panel.outstanding': 'Ancora da sistemare',
  'book.panel.outstandingEmpty':
    'Non resta nulla in sospeso — qui è tutto sistemato.',
  'book.panel.settled': 'Sistemato',
  'book.panel.settledEmpty':
    'Niente di sistemato ancora — è tutto ancora da rincorrere.',
  'book.import.badge': 'Importazione non controllata',
  'book.import.hint':
    'Importato da una conferma. Aprilo e salvalo per segnarlo come controllato.',
  'book.import.action': 'Importa',
  'book.import.title': 'Importa prenotazioni da un file',
  'book.import.description':
    'Lascia qui una conferma e la leggiamo noi. Niente entra nel viaggio prima che tu l’abbia vista.',
  'book.import.drop.idle': 'Lascia i file qui, oppure scegli',
  'book.import.drop.active': 'Rilascia per aggiungere',
  'book.import.drop.formats':
    'PDF, email salvata, pagina web, foto, Word, Excel, file di calendario o export JSON.',
  'book.import.drop.limits':
    'Fino a {files} file per volta, ciascuno fino a {size}.',
  'book.import.drop.browse': 'Scegli i file',
  'book.import.refused.format':
    '«{filename}» non è un file che questa importazione sa leggere. Legge un PDF, un’email salvata, una pagina web, una foto, un documento Word o Excel, un file di calendario o un export JSON.',
  'book.import.refused.tooMany':
    'Solo {files} file per volta. Il resto non è stato aggiunto.',
  'book.import.refused.tooLarge':
    '«{filename}» pesa {size}. Un’importazione legge file fino a {limit}.',
  'book.import.refused.empty':
    '«{filename}» è vuoto, quindi non c’è niente da leggere.',
  'book.import.ceiling.title':
    'Questo spazio ha letto tutte le sue conferme per questo mese',
  'book.import.ceiling.body':
    'Il piano include {ceiling} letture di file al mese e il credito si rinnova il primo. Una prenotazione a mano la puoi sempre aggiungere.',
  'book.import.ceiling.none':
    'Leggere un file di conferma non fa parte del piano di questo spazio',
  'book.import.ceiling.noneBody':
    'Passa a un piano superiore per farti leggere una conferma. Aggiungere una prenotazione a mano c’è sempre.',
  'book.import.widget.title': 'Stiamo leggendo le conferme',
  'book.import.widget.working': '{done} di {total} letti',
  'book.import.widget.file': 'Sto leggendo «{filename}»',
  'book.import.widget.done': {
    one: 'Una prenotazione pronta da controllare',
    many: '{count} prenotazioni pronte da controllare',
    other: '{count} prenotazioni pronte da controllare',
  },
  'book.import.widget.review': 'Controlla',
  'book.import.widget.failed': '«{filename}» non si è potuto leggere',
  'book.import.widget.stalled': 'Ci sta mettendo più del previsto',
  'book.import.widget.check': 'Guarda di nuovo',
  'book.import.widget.dismiss': 'Chiudi',
  'book.import.review.dismissWarning':
    'Ignorare «{filename}»? Le righe non confermate non saranno più accessibili da questo registro. Chiudere la revisione conserva l’attività. Se le righe non compaiono più, i dati temporanei potrebbero essere scaduti; puoi ignorare l’attività o controllare di nuovo.',
  'book.import.review.title': 'Cosa abbiamo letto',
  'book.import.review.from': 'Da «{filename}»',
  'book.import.review.selectAll': 'Seleziona tutto',
  'book.import.review.selectNone': 'Non selezionare niente',
  'book.import.review.confirm': {
    one: 'Aggiungi {count} prenotazione',
    many: 'Aggiungi {count} prenotazioni',
    other: 'Aggiungi {count} prenotazioni',
  },
  'book.import.review.confirmNone': 'Seleziona una prenotazione da aggiungere',
  'book.import.review.cancel': 'Annulla',
  'book.import.review.needsReview': 'Da guardare',
  'book.import.review.needsReviewHint':
    'Alcuni campi non erano nel documento. Apri la prenotazione dopo averla aggiunta.',
  'book.import.review.noPrice': 'Nessun prezzo letto',
  'book.import.review.noPriceHint':
    'Il documento non ne indicava uno chiaro, quindi è rimasto vuoto invece di essere indovinato.',
  'book.import.review.untitled': 'Prenotazione senza titolo',
  'book.import.empty.title':
    'In quel file non abbiamo trovato nessuna prenotazione',
  'book.import.empty.body':
    '«{filename}» non conteneva niente che somigli a una conferma. Prova un altro file, o aggiungi la prenotazione a mano.',
  'book.import.failed.title': '«{filename}» non si è potuto leggere',
  'book.import.failed.body':
    'Il file si è aperto ma non se n’è ricavato niente. Prova un altro file, o aggiungi la prenotazione a mano.',
  'book.import.failed.retry': 'Prova un altro file',
  'book.import.uploadFailed': '«{filename}» non è stato caricato',
  'book.import.uploadRetry': 'Riprova',
  'book.import.actionFailed': 'Riprova tra un momento.',
  'book.import.toast.added': {
    one: 'Una prenotazione aggiunta',
    many: '{count} prenotazioni aggiunte',
    other: '{count} prenotazioni aggiunte',
  },
  'book.import.partial.title':
    'Sono state aggiunte {written} prenotazioni su {total}',
  'book.import.partial.body':
    'Le altre restano selezionate. Aggiungendo di nuovo si scrivono solo quelle.',
  'book.import.partial.retry': 'Aggiungi le altre',
  'book.journeyLink': 'Nella scheda trasporti',
  'filter.all': 'Tutto',
  'book.remove.body':
    'Esce dalla linea del tempo per sempre. Se è solo annullata, imposta invece il suo stato su Annullata per conservare il record.',
  'book.remove.confirm': 'Rimuovi la prenotazione',
  'book.menu.edit': 'Modifica la prenotazione…',
  'book.menu.open': 'Apri la prenotazione',
  'book.noDate': 'Ancora senza data',
  'book.until': 'Fino al',
  'book.provider': 'Fornitore',
  'book.where': 'Dove',
  'book.guests': 'Persone',
  'book.confirmation': 'Conferma',
  'book.undated': 'Dai loro una data ed entrano nella linea del tempo',
  statusOf: 'Stato di {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Ancora senza stato',
  'book.statusChoice.pending': 'In attesa — tocca a loro',
  'book.dialog.addTitle': 'Aggiungi una prenotazione',
  'book.dialog.editTitle': 'Modifica questa prenotazione',
  'book.dialog.typeLegend': 'Che tipo di prenotazione',
  'book.field.namePlaceholder': 'Via Roma 15',
  'book.field.priceHint': 'Lascialo vuoto se non è ancora saldato.',
  'book.field.confirmation': 'Numero di conferma',
  'book.field.confirmationHint': 'Il codice che ti chiederanno al banco.',
  'book.field.day': 'Aggancia a un giorno',
  'book.field.dayHint': 'La fissa all’itinerario così compare nel programma.',
  'book.field.noDay': 'Fuori dall’itinerario',
  'book.field.link': 'Collegamento',
  'book.field.notesPlaceholder':
    'Concordato arrivo tardivo. Chiedere una camera lontano dall’ascensore.',
  'book.action.add': 'Aggiungi la prenotazione',
  'book.action.save': 'Salva la prenotazione',
  'book.action.saving': 'Salvataggio della prenotazione',
  'book.toast.added': 'Prenotazione aggiunta',
  'book.toast.addedBody': 'Ora è sulla linea del tempo.',
  'book.toast.addFailed': 'La prenotazione non è stata aggiunta',
  'book.toast.updated': 'Prenotazione aggiornata',
  'book.toast.updateFailed': 'La prenotazione non è stata aggiornata',
  'book.toast.ledgerRefused': 'Salvato, ma non aggiunto ai costi',
  'book.toast.ledgerRefusedBody':
    'Apri la prenotazione e salvala di nuovo per aggiungere la sua voce di costo.',

  'book.emptyFacts':
    'A parte il nome non c’è ancora nulla. Aprilo per aggiungere l’ora, il prezzo e il numero di conferma.',
  'book.onItinerary': 'Nell’itinerario: {day}',
  'book.dayNumber': 'Giorno {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Altro',
  'book.field.host': 'Hotel o host',
  'book.field.restaurant': 'Nome del ristorante',
  'book.field.operator': 'Operatore',
  'book.field.issuer': 'Emesso da',
  'book.field.carrier': 'Vettore',
  'book.field.address': 'Indirizzo',
  'book.field.meetingPoint': 'Punto d’incontro',
  'book.field.venue': 'Sede',
  'book.field.fromTo': 'Da e a',
  'book.field.checkIn': 'Check-in',
  'book.field.date': 'Data',
  'book.field.validOn': 'Valido il',
  'book.field.departs': 'Partenza',
  'book.field.checkOut': 'Check-out',
  'book.field.ends': 'Finisce',
  'book.field.arrives': 'Arrivo',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Museo Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Chi lo tiene per te',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 camere twin',
  'book.example.restaurantTitle': 'Cena al Den',
  'book.example.activityTitle': 'teamLab Planets, 4 biglietti',
  'book.example.tourTitle': 'Passeggiata nel bosco di bambù di Arashiyama',
  'book.example.ticketTitle': 'Museo Ghibli, ingresso alle 10:00',
  'book.example.transportTitle': 'Nozomi 21 per Kyoto',
  'book.example.otherTitle': 'Cosa hai prenotato',
  'book.hint.accommodation':
    'Un hotel, un ryokan, un appartamento — dove dormi.',
  'book.hint.restaurant':
    'Un tavolo prenotato. L’ora è ciò su cui ti aspettano.',
  'book.hint.activity': 'Un corso, un bagno pubblico, un’esperienza prenotata.',
  'book.hint.tour': 'Un posto, un’ora e una guida che aspetta.',
  'book.hint.ticket':
    'Un ingresso a orario, un pass per il museo, una partita. Tieni il codice a portata.',
  'book.hint.transport':
    'Un posto prenotato. Gli spostamenti completi con i codici vanno in {module}.',
  'book.hint.other': 'Qualsiasi cosa a tuo nome che non rientri nelle altre.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Valigia',
  'lists.kind.todo': 'Da fare',
  'lists.kind.shopping': 'Spesa',
  'lists.kind.documents': 'Documenti',
  'lists.kind.fallback': 'Lista',
  'colour.none': 'Nessun colore',
  'colour.pine': 'Pino',
  'colour.inkBlue': 'Blu inchiostro',
  'colour.amber': 'Ambra',
  'colour.green': 'Verde',
  'colour.red': 'Rosso',
  'colour.slate': 'Ardesia',
  'lists.toast.created': 'Lista creata',
  'lists.toast.createdBody': 'Aggiungi la prima cosa che non devi dimenticare.',
  'lists.toast.createFailed': 'La lista non è stata creata',
  'lists.toast.updated': 'Lista aggiornata',
  'lists.toast.updateFailed': 'La lista non è stata aggiornata',
  'lists.error.weightLimit': 'Un limite di peso è un numero intero di grammi.',
  'lists.dialog.editTitle': 'Modifica questa lista',
  'lists.dialog.editBody':
    'Rinominala, cambia il tipo di lista o affidala a un solo viaggiatore.',
  'lists.dialog.addBody':
    'Valigia, cose da fare, spesa e i documenti da non dimenticare: ognuno ha la sua lista.',
  'lists.action.new': 'Nuova lista',
  'lists.field.namePlaceholder': 'Bagaglio a mano',
  'lists.field.kind': 'Tipo',
  'lists.field.kindAria': 'Tipo di lista',
  'lists.field.owner': 'Appartiene a',
  'lists.field.ownerHint': 'Le liste condivise le spunta chiunque.',
  'lists.field.everyone': 'Tutti quelli in viaggio',
  'lists.field.weightLimit': 'Limite di peso',
  'lists.field.weightLimitHint':
    'Grammi. Lascia vuoto se non c’è alcun limite da rispettare.',
  'colour.legend': 'Colore',
  'lists.action.saving': 'Salvataggio della lista',
  'lists.action.save': 'Salva la lista',
  'lists.action.create': 'Crea la lista',
  'lists.item.toast.added': 'Voce aggiunta',
  'lists.item.toast.addFailed': 'La voce non è stata aggiunta',
  'lists.item.toast.updated': 'Voce aggiornata',
  'lists.item.toast.updateFailed': 'La voce non è stata aggiornata',
  'lists.item.error.quantity': 'Una quantità è un numero intero da 1 a 999.',
  'lists.item.error.weight': 'Un peso è un numero intero di grammi.',
  'lists.item.dialog.editTitle': 'Modifica questa voce',
  'lists.item.dialog.addTitle': 'Aggiungi una voce',
  'lists.item.field.label': 'Voce',
  'lists.item.field.placeholder': 'Passaporto',
  'field.category': 'Categoria',
  'lists.item.field.priority': 'Priorità',
  'lists.priorityChoice.high': 'Alta — da non dimenticare',
  'lists.priorityChoice.low': 'Bassa — se c’è spazio',
  'lists.priorityChoice.normal': 'Normale',
  'lists.item.field.quantity': 'Quantità',
  'lists.item.field.weight': 'Peso',
  'lists.item.field.weightHint': 'Grammi, per unità.',
  'lists.item.field.owner': 'Di chi è questo compito',
  'lists.item.owner.nobody': 'Nessuno in particolare',
  'lists.item.action.saving': 'Salvataggio della voce',
  'lists.item.action.save': 'Salva la voce',
  'lists.item.action.add': 'Aggiungi alla lista',
  'lists.template.loadError':
    'Al momento non è stato possibile caricare i modelli.',
  'lists.template.toast.added': 'Lista aggiunta da un modello',
  'lists.template.toast.addFailed': 'Il modello non è stato applicato',
  'lists.template.error.apply': 'Non è stato possibile applicarlo',
  'lists.template.error.load': 'I modelli non si sono caricati',
  'lists.template.empty.title': 'Ancora nessun modello',
  'lists.template.empty.body':
    'Scegli «{menu}» su una lista e sarà qui per ogni viaggio futuro.',
  'lists.template.applying': 'Applicazione del modello',
  'lists.template.dialogTitle': 'Parti da un modello',
  'lists.template.loading': 'Caricamento dei modelli',
  'lists.template.apply': 'Applica il modello',
  'lists.template.from': 'Da un modello',
  'lists.template.save.menu': 'Salva come modello',
  'lists.template.save.title': 'Salva come modello',
  'lists.template.save.disclosure':
    'Tutti nel tuo spazio potranno vedere questo modello, compreso ciò che contiene, e creare una lista a partire da esso.',
  'lists.template.save.nameLabel': 'Nome del modello',
  'lists.template.save.submit': 'Salva modello',
  'lists.template.save.saving': 'Salvataggio del modello',
  'lists.template.save.toast': 'Modello salvato',
  'lists.template.save.toastBody':
    'Salvato come «{name}». Crea una lista da esso con «{from}» in qualsiasi viaggio.',
  'lists.template.save.toastFailed': 'Il modello non è stato salvato',
  'lists.template.save.failed':
    'Il modello non è stato salvato. Controlla la connessione e riprova.',
  'lists.template.save.forbidden':
    'Solo il proprietario e gli editor del viaggio possono salvare le sue liste come modelli.',
  'lists.template.save.conflict.title':
    'Il tuo spazio ha già un modello chiamato «{name}»',
  'lists.template.save.conflict.body':
    'Scegli un altro nome, oppure tienili entrambi salvando questo come «{suggested}».',
  'lists.template.save.conflict.copy': 'Salva come «{suggested}»',
  'lists.template.save.replace.action': 'Sostituiscilo',
  'lists.template.save.replace.title': 'Sostituire «{name}»?',
  'lists.template.save.replace.body':
    'Il modello viene sostituito da questa lista per tutti nel tuo spazio di lavoro. Le liste già create da esso non cambiano. Non si può annullare.',
  'lists.template.save.replace.confirm': 'Sostituisci modello',
  'lists.template.save.replace.busy': 'Sostituzione del modello',
  'lists.template.save.limit.templates':
    'Il tuo spazio conserva al massimo {max} modelli. Elimina un modello che non usi più, poi salva questo.',
  'lists.template.save.limit.items':
    'Un modello contiene al massimo {max} voci, e questa lista ne ha di più.',
  'lists.template.delete.label': 'Elimina «{name}»',
  'lists.template.delete.title': 'Eliminare «{name}»?',
  'lists.template.delete.body': {
    one: 'Il modello e il suo {value} elemento vengono rimossi per tutti nel tuo spazio. Le liste già create a partire da esso restano invariate. Questa azione non può essere annullata.',
    many: 'Il modello e i suoi {value} elementi vengono rimossi per tutti nel tuo spazio. Le liste già create a partire da esso restano invariate. Questa azione non può essere annullata.',
    other:
      'Il modello e i suoi {value} elementi vengono rimossi per tutti nel tuo spazio. Le liste già create a partire da esso restano invariate. Questa azione non può essere annullata.',
  },
  'lists.template.delete.confirm': 'Elimina modello',
  'lists.template.delete.done': '«{name}» eliminato.',
  'lists.template.delete.toastFailed': 'Il modello non è stato eliminato',
  'lists.template.delete.failed':
    'Quel modello non è stato eliminato. Controlla la connessione e riprova.',
  'lists.template.delete.forbidden':
    'Solo chi lo ha salvato, o un amministratore dello spazio, può eliminare questo modello.',
  'lists.template.rename.label': 'Rinomina «{name}»',
  'lists.template.rename.title': 'Rinomina modello',
  'lists.template.rename.body':
    'Tutti nel tuo spazio vedranno il nuovo nome. Il contenuto del modello non cambia.',
  'lists.template.rename.submit': 'Rinomina modello',
  'lists.template.rename.saving': 'Ridenominazione del modello',
  'lists.template.rename.done': 'Rinominato in «{name}».',
  'lists.template.rename.conflict':
    'Il tuo spazio ha già un modello chiamato «{name}». Scegli un altro nome.',
  'lists.template.rename.toastFailed': 'Il modello non è stato rinominato',
  'lists.template.rename.failed':
    'Il modello non è stato rinominato. Controlla la connessione e riprova.',
  'lists.template.rename.forbidden':
    'Solo chi lo ha salvato, o un amministratore dello spazio, può rinominare questo modello.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Non assegnato',
  'lists.toast.listRemoved': 'Lista rimossa',
  'lists.toast.listRemoveFailed': 'La lista non è stata rimossa',
  'lists.toast.itemRemoved': 'Voce rimossa',
  'lists.toast.itemRemoveFailed': 'La voce non è stata rimossa',
  'lists.toast.reset': 'Lista azzerata',
  'lists.toast.resetBody':
    'Tutto è dispuntato e pronto per il prossimo viaggio.',
  'lists.toast.resetFailed': 'La lista non è stata azzerata',
  'lists.toast.tickFailed': 'La spunta non è stata salvata',
  'lists.toast.tickFailedBody': 'La voce è tornata com’era.',
  'lists.toast.tickPartlyFailedBody':
    'Solo alcune voci sono state salvate. Le altre sono com’erano.',
  'lists.toast.assignFailed': 'L’assegnazione non è stata salvata',
  'lists.toast.orderFailed': 'Il nuovo ordine non è stato salvato',
  'lists.toast.orderFailedBody': 'La lista è tornata com’era.',
  'lists.filter.todo': 'Ancora da fare',
  'lists.filter.done': 'Fatto',
  'lists.scope.all': 'Tutte le liste',
  'lists.scope.shared': 'Condivise',
  'lists.scope.mine': 'Mie',
  'lists.empty.mine.title': 'Ancora nessuna lista tua',
  'lists.empty.shared.title': 'Ancora nessuna lista condivisa',
  'lists.empty.mine.body':
    'Una lista tua la spunti solo tu: utile per le cose che nessun altro deve vedere.',
  'lists.empty.shared.body':
    'Una lista condivisa la spunta chiunque, così due persone non mettono in valigia lo stesso adattatore.',
  'lists.remove.list': 'Rimuovi la lista',
  'lists.remove.item': 'Rimuovi la voce',
  'lists.remove.itemBody': 'Esce da questa lista. Nient’altro cambia.',
  'lists.menu.editList': 'Modifica la lista…',
  'lists.menu.tickAll': 'Spunta tutto',
  'lists.menu.untickAll': 'Dispunta tutto',
  'lists.menu.reset': 'Azzera per il prossimo viaggio',
  'lists.menu.dragOrderLong': 'Passa a un ordine che puoi trascinare',
  'lists.menu.groupAgain': 'Mostra di nuovo a gruppi',
  'lists.menu.dragOrder': 'Passa a un ordine trascinabile',
  'lists.menu.groupByCategory': 'Mostra a gruppi',
  'lists.weight.packed': '{weight} in valigia',
  'lists.weight.packedOver': '{weight} in valigia — oltre il limite',
  'lists.weight.packedOf': '{weight} in valigia su {limit} consentiti',
  'lists.weight.packedOfOver':
    '{weight} in valigia su {limit} consentiti — oltre il limite',
  'lists.progress.ticked': '{done} su {total} spuntati',
  'lists.items.empty.title': 'Questa lista è vuota',
  'lists.items.empty.body':
    'Aggiungi la prima cosa che non devi dimenticare: il campo qui sotto è la via più rapida.',
  'lists.items.doneEmpty.title': 'Ancora nulla di spuntato',
  'lists.items.doneEmpty.body': 'Spunta qualcosa e comparirà qui.',
  'lists.items.todoEmpty.title': 'Qui è tutto fatto',
  'lists.items.todoEmpty.body':
    'Ogni voce di questa lista è spuntata. Passa a «{label}» per vederle.',
  'lists.category.other': 'Tutto il resto',
  'lists.group.add': 'Aggiungi un gruppo',
  'lists.group.addAria': 'Aggiungi un gruppo a {list}',
  'lists.group.dialog.addTitle': 'Aggiungi un gruppo',
  'lists.group.field.name': 'Nome del gruppo',
  'lists.group.field.namePlaceholder': 'Abbigliamento',
  'lists.group.error.name': 'Il nome di un gruppo va da 1 a 60 caratteri.',
  'lists.group.error.duplicate':
    'In questa lista c’è già un gruppo con questo nome.',
  'lists.group.error.ceiling': 'Una lista contiene fino a {max} gruppi.',
  'lists.item.error.ceiling': 'Una lista contiene fino a {max} elementi.',
  'lists.group.toast.added': 'Gruppo aggiunto',
  'lists.group.toast.addFailed': 'Il gruppo non è stato aggiunto.',
  'lists.group.toast.addFailedBody': 'Riprova tra un momento.',
  'lists.group.dialog.renameTitle': 'Rinomina questo gruppo',
  'lists.group.dialog.save': 'Salva nome',
  'lists.group.menu.rename': 'Rinomina gruppo…',
  'lists.group.menu.delete': 'Elimina gruppo',
  'lists.group.menu.up': 'Sposta su',
  'lists.group.menu.down': 'Sposta giù',
  'lists.group.menu.tickAll': 'Spunta tutto in questo gruppo',
  'lists.group.menu.untickAll': 'Dispunta tutto in questo gruppo',
  'lists.group.toast.moved': '{name} è ora in posizione {position} di {total}',
  'lists.group.toast.reorderFailed':
    'L’ordine non è stato salvato. I gruppi sono come prima.',
  'lists.group.toast.reorderFailedBody': 'Riprova tra un momento.',
  'lists.group.toggle': 'Elementi di {name}',
  'lists.starter.action': 'Aggiungi il set iniziale',
  'lists.starter.preview': {
    one: 'Documenti, abbigliamento, igiene, tecnologia e salute. Elementi da cui partire: {count}.',
    many: 'Documenti, abbigliamento, igiene, tecnologia e salute. Elementi da cui partire: {count}.',
    other:
      'Documenti, abbigliamento, igiene, tecnologia e salute. Elementi da cui partire: {count}.',
  },
  'lists.starter.toast': 'Set iniziale aggiunto',
  'lists.starter.failed':
    'Il set iniziale non è stato aggiunto. Non è cambiato nulla.',
  'lists.starter.group.documents': 'Documenti',
  'lists.starter.group.clothing': 'Abbigliamento',
  'lists.starter.group.toiletries': 'Igiene',
  'lists.starter.group.tech': 'Tecnologia',
  'lists.starter.group.health': 'Salute',
  'lists.starter.item.passport': 'Passaporto o carta d’identità',
  'lists.starter.item.insurance': 'Assicurazione di viaggio',
  'lists.starter.item.tickets': 'Biglietti e prenotazioni',
  'lists.starter.item.cards': 'Carte e contanti',
  'lists.starter.item.tshirts': 'Magliette',
  'lists.starter.item.underwear': 'Biancheria e calze',
  'lists.starter.item.jacket': 'Giacca',
  'lists.starter.item.shoes': 'Scarpe comode',
  'lists.starter.item.toothbrush': 'Spazzolino e dentifricio',
  'lists.starter.item.shampoo': 'Shampoo e sapone',
  'lists.starter.item.deodorant': 'Deodorante',
  'lists.starter.item.sunscreen': 'Crema solare',
  'lists.starter.item.charger': 'Caricabatterie del telefono',
  'lists.starter.item.powerbank': 'Power bank',
  'lists.starter.item.adapter': 'Adattatore di presa',
  'lists.starter.item.headphones': 'Cuffie',
  'lists.starter.item.medication': 'Farmaci con ricetta',
  'lists.starter.item.firstAid': 'Kit di primo soccorso',
  'lists.starter.item.painkillers': 'Antidolorifici',
  'lists.starter.item.sanitizer': 'Gel igienizzante',
  'lists.group.remove.title': 'Eliminare «{name}»?',
  'lists.group.remove.confirm': 'Elimina gruppo',
  'lists.group.remove.body': {
    one: 'L’elemento ({count}) che contiene resta nella lista, senza gruppo.',
    many: 'I {count} elementi che contiene restano nella lista, senza gruppo.',
    other: 'I {count} elementi che contiene restano nella lista, senza gruppo.',
  },
  'lists.group.remove.bodyEmpty': 'Non contiene nulla.',
  'lists.group.toast.renamed': 'Gruppo rinominato',
  'lists.group.toast.removed': 'Gruppo eliminato',
  'lists.group.toast.renameFailed':
    'Il nuovo nome non è stato salvato. Il gruppo mantiene quello vecchio.',
  'lists.group.toast.renameFailedBody': 'Riprova tra un momento.',
  'lists.group.toast.removeFailed':
    'Il gruppo non è stato eliminato. I suoi elementi sono dov’erano.',
  'lists.group.toast.removeFailedBody': 'Riprova tra un momento.',
  'lists.group.legacy.body':
    'Queste intestazioni non si possono ancora rinominare né eliminare.',
  'lists.group.legacy.action': 'Trasformale in gruppi',
  'lists.group.legacy.actionAria':
    'Trasforma in gruppi le intestazioni di {list}',
  'lists.group.legacy.done':
    'Ora puoi rinominarli, eliminarli, comprimerli, spostare elementi dall’uno all’altro e dire chi li prepara.',
  'lists.group.people.title': 'Chi lo prepara',
  'lists.group.people.done': 'Fatto',
  'lists.group.peopleAria': 'Scegli chi prepara {name}, ora: {people}',
  'lists.group.peopleNone': 'Nessuno per ora',
  'lists.group.toast.peopleSaved': 'Salvato chi prepara {name}',
  'lists.group.toast.peopleFailed':
    'Chi lo prepara non è stato salvato. Non è cambiato nulla.',
  'lists.group.toast.peopleFailedBody': 'Riprova tra un momento.',
  'lists.group.legacy.ceiling':
    'Insieme ai gruppi già presenti supererebbero il limite di {max} gruppi.',
  'lists.group.legacy.failed':
    'Le intestazioni non sono state trasformate. Non è cambiato nulla.',
  'lists.group.legacy.failedBody': 'Riprova tra un momento.',
  'lists.group.empty': 'Ancora niente in questo gruppo',
  'lists.group.toast.itemAdded': '{name} aggiunto',
  'lists.item.menu.moveTo': 'Sposta in…',
  'lists.item.moveTo.title': 'Sposta «{name}» in',
  'lists.item.toast.moved': '«{item}» spostato in {group}',
  'lists.item.toast.movedOut': '«{item}» spostato in «Tutto il resto»',
  'lists.item.toast.moveFailed':
    'Lo spostamento non è stato salvato. L’elemento è tornato dov’era.',
  'lists.item.toast.moveFailedBody': 'Riprova tra un momento.',
  'lists.group.addItem': 'Aggiungi un elemento a {name}',
  'lists.item.field.group': 'Gruppo',
  'lists.item.field.groupHint':
    'Facoltativo. Gli elementi senza gruppo finiscono in «Tutto il resto».',
  'lists.item.field.groupNone': 'Nessun gruppo',
  'lists.item.field.groupLegacy':
    'Ora è sotto «{heading}», che non è ancora un gruppo.',
  'lists.items.empty.viewerBody':
    'Non è ancora stato aggiunto niente a questa lista.',
  'lists.dnd.fallbackName': 'questa voce',
  'lists.dnd.picked': '{name} preso.',
  'lists.dnd.dropped': '{name} lasciato. Il nuovo ordine è in salvataggio.',
  'lists.dnd.cancelled': 'Annullato. L’ordine resta invariato.',
  'lists.menu.editItem': 'Modifica la voce…',
  'lists.quickAdd.placeholder': 'Scrivi una voce e premi Invio',
  'lists.quickAdd.aria': 'Aggiungi una voce a questa lista',
  'lists.quickAdd.detailsHint': 'Aggiungi con peso, gruppo o responsabile',
  'lists.quickAdd.detailsAria': 'Aggiungi una voce con tutti i dettagli',
  'lists.show': 'Mostra',
  'lists.priority.high': 'Alta',
  'lists.action.add': 'Aggiungi',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} voce',
    many: '{count} voci',
    other: '{count} voci',
  },
  'lists.template.copiedIn': {
    one: '{count} voce copiata, pronta da spuntare.',
    many: '{count} voci copiate, pronte da spuntare.',
    other: '{count} voci copiate, pronte da spuntare.',
  },
  'lists.remove.listBody': {
    one: 'La lista e la sua {count} voce escono da questo viaggio. I modelli salvati restano intatti.',
    many: 'La lista e le sue {count} voci escono da questo viaggio. I modelli salvati restano intatti.',
    other:
      'La lista e le sue {count} voci escono da questo viaggio. I modelli salvati restano intatti.',
  },

  'lists.item.dialog.body':
    'Tutto tranne il nome è facoltativo: il peso rende vero il totale del bagaglio e il gruppo mette l’elemento sotto un titolo.',
  'lists.template.dialogBody':
    'Un modello è una lista che il tuo spazio ha conservato. Applicarlo la copia come nuova lista in questo viaggio: l’originale resta intatto.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Rimuovere «{name}»?',
  actionsFor: 'Azioni per {name}',
  'lists.dnd.reorder': 'Riordina {name}',
  'lists.action.untickItem': 'Dispunta {name}',
  'lists.action.tickOffItem': 'Spunta {name}',
  'lists.item.assignAria': 'Assegna {name} a qualcuno',
  'lists.item.reassignAria': '{item} è di {owner} — riassegna',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Dai a questa prenotazione un nome che riconoscerai in un elenco.',
  'error.titleLong': 'Tieni il nome sotto i 160 caratteri.',
  'book.error.required': 'A questa prenotazione manca: {field}.',
  'book.error.timeNeedsDate': 'Un’ora ha bisogno del giorno in cui cade.',
  'book.error.endTimeNeedsDate':
    'Un’ora di fine ha bisogno del giorno in cui cade.',
  'book.error.endsBeforeStart': 'Questo finisce prima di iniziare.',
  'book.fieldName.checkInDay': 'giorno di check-in',
  'book.fieldName.checkOutDay': 'giorno di check-out',
  'book.stay.pickDay': 'Scegli un giorno',
  'book.stay.nights': {
    one: '{count} notte',
    many: '{count} notti',
    other: '{count} notti',
  },
  'book.stay.range': 'da {from} a {to}',
  'book.stay.label': 'Soggiorno',
  'book.remove.keepsNights':
    'Le notti restano nel viaggio. Viene rimossa solo la prenotazione.',
  'book.menu.removeWithStay': 'Rimuovi prenotazione e soggiorno',
  'book.removeStay.body':
    'Vengono rimosse sia la prenotazione sia le notti che paga.',
  'book.toast.stayRemoved': 'Prenotazione e soggiorno rimossi',
  'book.error.endTimeBeforeStart': 'L’ora di fine è prima dell’ora di inizio.',
  'book.error.guests':
    'Il numero di persone deve essere un intero fino a 1000.',
  'error.price': 'Questo importo non riusciamo a leggerlo.',
  'book.error.url': 'Un collegamento deve iniziare con http:// o https://.',
  'book.error.confirmationLong':
    'Questo numero di conferma è troppo lungo da salvare.',
  'book.error.stopGone': 'Quella fermata non fa più parte di questo viaggio.',
  'book.ledger.unlinked':
    'La voce di costo di questa prenotazione resterà nei costi del viaggio, ma non sarà più collegata alla prenotazione.',
  'book.ledger.updated':
    'La voce di costo di questa prenotazione diventerà {money}.',
  'book.ledger.needsDate':
    'Dai una data a questa prenotazione e il suo costo finirà nei costi del viaggio.',
  'book.ledger.added':
    'Ai costi di questo viaggio verrà aggiunta una voce da {money}.',
  'book.fieldName.provider': 'operatore',
  'book.fieldName.location': 'luogo',
  'book.fieldName.confirmationNumber': 'numero di conferma',
  'book.fieldName.link': 'collegamento',
  'book.fieldName.date': 'data',
  'book.fieldName.time': 'ora',
  'book.fieldName.endDate': 'data di fine',
  'book.fieldName.endTime': 'ora di fine',
  'book.fieldName.guests': 'numero di persone',
  'book.fieldName.price': 'prezzo',
  'book.fieldName.stop': 'fermata',
  'book.field.stop': 'Fermata collegata',
  'book.field.stopHint':
    'A quale fermata del piano si riferisce questa prenotazione.',
  'book.field.stopHintEmpty':
    'Aggiungi prima un luogo a un giorno, poi potrai collegarci questa prenotazione',
  'book.field.stopPlaceholder': 'Non legata a una fermata',
  'book.field.stopSearch': 'Cerca fra fermate e giorni',
  'book.field.stopEmpty': 'Nessuna fermata corrisponde',
  'book.ledger.splitStale.title': 'Salvato, ma la divisione non torna più',
  'book.ledger.splitStale.body':
    'La prenotazione e il suo nuovo prezzo sono salvati, ma la divisione di questa voce di costo non ha potuto seguire il nuovo totale. Apri la voce in Costi e correggi la divisione.',
  'book.action.done': 'Fatto',
  'book.copyConfirmation': 'il numero di conferma di {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Volo',
  'transports.mode.train': 'Treno',
  'transports.mode.bus': 'Autobus',
  'transports.mode.ferry': 'Traghetto',
  'transports.mode.car': 'Auto',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Mezzi',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tram',
  'transports.mode.bike': 'Bici',
  'transports.mode.walk': 'A piedi',
  'transports.mode.other': 'Altro',
  'transports.mode.fallback': 'Spostamento',
  'transports.rank.earliest': 'Arrivo più presto',
  'transports.rank.fewestChanges': 'Meno cambi',
  'transports.connection.findStop': 'Trova una fermata',
  'transports.connection.findStopSearch': 'FCO, Termini, Roma…',
  'transports.connection.findStopEmpty':
    'Nessuna fermata con quel nome nel catalogo.',
  'transports.connection.hideStops': 'Nascondi le fermate',
  'transports.connection.seeStops': 'Vedi le fermate',
  'transports.connection.saving': 'Salvataggio della connessione',
  'transports.connection.use': 'Prendi questa',
  'transports.connection.onFoot': 'A piedi',
  'transports.connection.service': 'Servizio',
  'transports.connection.direct': 'diretto',
  'transports.connection.changes': {
    one: '{changes} cambio',
    many: '{changes} cambi',
    other: '{changes} cambi',
  },
  'transports.connection.tooLong':
    'Questa connessione ha più di {max} tratte, più di quante ne tenga un singolo record di viaggio. Cerca un salto più corto e annota il resto a parte.',
  'transports.connection.refusal.ceiling':
    'Nessuna ricerca rimasta questo mese',
  'transports.connection.refusal.unconfigured':
    'La ricerca di connessioni è spenta su questo deployment',
  'transports.connection.refusal.provider': 'Il servizio orari non ha risposto',
  'transports.connection.refusal.plan':
    'La ricerca di connessioni non fa parte di questo piano',
  'transports.connection.refusal.planBody':
    'Passa a un altro piano per cercare gli orari da dentro un viaggio. Uno spostamento si può sempre annotare a mano.',
  'transports.connection.refusal.ceilingBody':
    'Il monte mensile di {ceiling} è esaurito e si rinnova il primo del mese prossimo. Uno spostamento si può sempre annotare a mano.',
  'transports.connection.refusal.unconfiguredBody':
    'Qui non è configurato nessun servizio orari, quindi non è stato cercato niente. Annota lo spostamento a mano.',
  'transports.connection.refusal.providerBody':
    'Non è tornato niente da mostrare. Riprova tra poco, oppure annota lo spostamento a mano.',
  'transports.connection.invitation':
    'Due fermate e una data, e l’orario risponde. Niente viene salvato finché non ne scegli una.',
  'transports.connection.empty':
    'Nessuna connessione trovata fra quelle due fermate in quella data. Prova una stazione vicina, o allarga il filtro dei modi.',
  'transports.connection.credit': 'Dati sugli orari forniti da',
  'transports.connection.searchFailed': 'La ricerca non è partita',
  'transports.connection.searchFailedBody': 'Riprova fra un momento.',
  'transports.connection.saved': 'Connessione salvata',
  'transports.connection.replaced': 'Percorso sostituito',
  'transports.connection.replacedBody':
    'Il codice di prenotazione e il posto restano intatti.',
  'transports.connection.saveFailed': 'La connessione non è stata salvata',
  'transports.connection.saveError': 'Non è stato salvato',
  'transports.connection.fromHint':
    'Scegli una fermata — a un orario si chiede dove, non come si chiama.',
  'transports.connection.toHint': 'Scegli una fermata dal catalogo.',
  'transports.connection.timeHint':
    'Un orario risponde con le prossime partenze, quindi questo decide quali.',
  'transports.connection.onlyModes': 'Solo questi modi',
  'transports.connection.searching': 'Cerco negli orari',
  'transports.connection.search': 'Cerca connessioni',
  'transports.connection.title': 'Da {from} a {to}',
  'transports.status.idea': 'Idea',
  'transports.status.pending': 'In attesa',
  'transports.status.confirmed': 'Confermata',
  'transports.status.completed': 'Fatta',
  'transports.status.cancelled': 'Annullata',
  'transports.end.fromAirport': 'Aeroporto di partenza',
  'transports.end.toAirport': 'Aeroporto di arrivo',
  'transports.end.fromPort': 'Porto di partenza',
  'transports.end.toPort': 'Porto di arrivo',
  'transports.end.fromStation': 'Stazione di partenza',
  'transports.end.toStation': 'Stazione di arrivo',
  'transports.end.from': 'Da',
  'transports.end.to': 'A',
  'transports.end.pickUp': 'Ritiro',
  'transports.end.dropOff': 'Riconsegna',
  'transports.end.departureDay': 'Giorno di partenza',
  'transports.end.arrivalDay': 'Giorno di arrivo',
  'transports.end.pickUpDay': 'Giorno di ritiro',
  'transports.end.returnDay': 'Giorno di riconsegna',
  'transports.dayNumber': 'Giorno {n}',
  'transports.error.titleEmpty':
    'Dai a questo spostamento un nome che riconoscerai in un elenco.',
  'transports.error.date': 'Una data si scrive AAAA-MM-GG.',
  'transports.error.time': 'Un’ora si scrive HH:MM su 24 ore.',
  'transports.error.departureNeedsDate':
    'Un’ora di partenza ha bisogno del giorno in cui cade.',
  'transports.error.arrivalNeedsDate':
    'Un’ora di arrivo ha bisogno del giorno in cui cade.',
  'transports.error.code': 'Un codice ha da 2 a 8 lettere o cifre.',
  'transports.error.distance':
    'Una distanza è un numero di chilometri, fino a 100.000.',
  'transports.error.arrivesBeforeDeparts':
    'Questo spostamento arriva prima di partire.',
  'transports.error.timingHint':
    'Sposta uno dei due orari, così lo spostamento si può davvero prendere.',
  'transports.error.arrivalDayBeforeDeparture':
    'Il giorno di arrivo precede il giorno di partenza.',
  'transports.error.returnDayBeforePickUp':
    'Il giorno di riconsegna precede il giorno di ritiro.',
  'transports.field.noDay': 'Ancora nessun giorno',
  'transports.fill.legend': 'Come compilare questo',
  'transports.fill.manual': 'Inseriscilo tu',
  'transports.fill.searchAgain': 'Cerca di nuovo',
  'transports.fill.search': 'Cerca coincidenze',
  'transports.chain.unsplit': 'Rimettilo come un unico viaggio',
  'transports.field.arrivalDayHint':
    'Un viaggio che arriva la mattina dopo lo dice qui.',
  'transports.chain.splitHint':
    'Cambio lungo il percorso? Registra ogni parte con il suo numero di servizio, binario, posto e orari.',
  'transports.chain.split': 'Dividi in tratte',
  'transports.chain.stopNumber': 'fermata {n}',
  'transports.chain.change': 'Cambio {n}',
  'transports.chain.removeStation': 'Rimuovi {label}',
  'transports.chain.findStation': 'Trova un aeroporto o una stazione',
  'transports.chain.findStationFor':
    'Trova un aeroporto o una stazione per {label}',
  'transports.chain.findPlaceholder': 'FCO, Fiumicino, Roma…',
  'transports.chain.findEmpty':
    'Nessuna corrispondenza — scrivi tu la fermata qui sotto.',
  'transports.chain.stopLabel': 'Fermata',
  'transports.chain.stopPlaceholder': 'Roma Termini',
  'transports.chain.timezoneHint': 'Su quale orologio va questa fermata',
  'transports.chain.timezoneAt': 'Fuso orario a {label}',
  'transports.chain.timezonePlaceholder': 'Non indicato',
  'transports.chain.timezoneSearch': 'Tokyo, Lisbona, UTC…',
  'transports.chain.acrossClocks': '{gap} fra due orologi',
  'transports.chain.addStopAfter': 'Aggiungi una fermata dopo {label}',
  'transports.chain.servicePlaceholder': 'FR 9512',
  'transports.chain.leaves': 'Parte da {label}',
  'transports.chain.reaches': 'Arriva a {label}',
  'transports.chain.dayOfLeg': '{label} della tratta {n}',
  'transports.chain.formError': 'Questa catena non si può salvare',
  'transports.chain.atCap':
    'Una catena tiene al massimo {max} tratte — è un limite di quel che un salvataggio porta, non di quanti cambi può avere un viaggio.',
  'transports.chain.hint':
    'Aggiungi una fermata su qualsiasi tratta per registrare un cambio di treno; ogni tratta tiene il suo numero, binario e posto.',
  'transports.field.timezone': 'Fuso orario',
  'transports.field.platform': 'Binario',
  'transports.chain.legNumber': 'Tratta {n}',
  'transports.chain.platform': 'Binario {value}',
  'transports.chain.seat': 'Posto {value}',
  'transports.chain.error.stopName':
    'Ogni fermata ha bisogno di un nome — è qui che cambi.',
  'transports.chain.error.stopNameLong':
    'Il nome di una fermata deve restare sotto i 200 caratteri.',
  'transports.chain.error.timezone': 'Scegli un fuso orario dall’elenco.',
  'transports.chain.error.tooManyLegs':
    'Una catena contiene al massimo {max} tratte.',
  'transports.bookingRefFor': 'il codice di prenotazione di {title}',
  'transports.doorToDoor': 'Sono {gap} porta a porta.',
  'transports.title.fromTo': '{operator} da {from} a {to}',
  'transports.title.from': '{operator} da {from}',
  'transports.title.to': '{operator} per {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Nessun orario da confrontare',
  'transports.junction.unknown.detail':
    'Metti data e ora su entrambi gli spostamenti e questo cambio verrà controllato per te.',
  'transports.junction.impossible.headline':
    'Parte {gap} prima che arrivi lo spostamento precedente',
  'transports.junction.impossible.detail':
    '«{to}» parte prima che arrivi «{from}», quindi non si possono prendere entrambe. Spostane una.',
  'transports.junction.tight.headline': '{gap} per il cambio',
  'transports.junction.tight.detail':
    'Per {mode} di solito serve circa {required}. Qui è stretto.',
  'transports.junction.tight.detailAt':
    'Per {mode} a {place} di solito serve circa {required}. Qui è stretto.',
  'transports.junction.ok.headline': '{gap} di margine',
  'transports.junction.ok.detail':
    'Arriva a {landing} ma lo spostamento successivo parte da {boarding} — bisognerà raggiungerlo.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Nota condivisa',
  'collab.note.toast.sharedBody': 'Tutti quelli in viaggio ora la vedono.',
  'collab.note.toast.shareFailed': 'La nota non è stata condivisa',
  'collab.note.toast.updated': 'Nota aggiornata',
  'collab.note.toast.updateFailed': 'La nota non è stata aggiornata',
  'collab.note.dialog.editTitle': 'Modifica questa nota',
  'collab.note.dialog.addTitle': 'Nuova nota condivisa',
  'collab.note.dialog.body':
    'Ristoranti consigliati, regole sui visti, il codice del portone: tutto quello che il viaggio intero deve ricordare, in un posto solo.',
  'collab.note.field.title': 'Titolo',
  'collab.note.field.titlePlaceholder': 'Codice del portone',
  'collab.note.field.body': 'Nota',
  'collab.note.field.bodyPlaceholder':
    '4821, poi il cancelletto. La cassetta delle chiavi è a sinistra della porta.',
  'collab.note.field.categoryHint':
    'Raggruppa la bacheca sotto un filtro. Facoltativo.',
  'collab.note.field.categoryPlaceholder': 'Logistica',
  'collab.note.field.pin': 'Fissa in cima alla bacheca',
  'collab.note.field.pinHint':
    'Le note fissate stanno davanti, qualunque cosa si aggiunga.',
  'collab.note.action.saving': 'Salvataggio della nota',
  'collab.note.action.save': 'Salva la nota',
  'collab.note.action.share': 'Condividi la nota',
  'collab.poll.toast.opened': 'Sondaggio aperto',
  'collab.poll.toast.openedBody': 'Tutti quelli in viaggio possono votare.',
  'collab.poll.toast.openFailed': 'Il sondaggio non è stato aperto',
  'collab.poll.dialog.addTitle': 'Nuovo sondaggio',
  'collab.poll.field.question': 'Domanda',
  'collab.poll.field.questionPlaceholder': 'Dove mangiamo l’ultima sera?',
  'collab.poll.field.optionsLegend': 'Scelte',
  'collab.poll.field.option': 'Risposta {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Un’altra risposta',
  'collab.poll.action.addOption': 'Aggiungi una risposta',
  'collab.poll.action.removeOption': 'Rimuovi la risposta {n}',
  'collab.poll.field.multi': 'Permetti di scegliere più di una',
  'collab.poll.field.multiHint':
    'Spento vuol dire un voto a testa, e cambiare idea lo sposta.',
  'collab.poll.action.opening': 'Apertura del sondaggio',
  'collab.poll.action.open': 'Apri il sondaggio',
  'collab.poll.error.tooFew':
    'Un sondaggio ha bisogno di almeno due cose fra cui scegliere.',
  'collab.poll.error.duplicate':
    'Due risposte dicono la stessa cosa. Dai a ognuna la sua formulazione.',
  'collab.presence.viewingNow': 'stanno guardando ora',
  'collab.presence.unnamed': 'Membro senza nome',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} scheda aperta',
    many: '{name} — {count} schede aperte',
    other: '{name} — {count} schede aperte',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'D’accordo',
  'collab.reaction.love': 'Mi piace',
  'collab.reaction.funny': 'Divertente',
  'collab.reaction.celebrate': 'Si festeggia',
  'collab.reaction.thanks': 'Grazie',
  'collab.reaction.looking': 'Sto guardando',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, te compreso',
  'collab.thread.today': 'Oggi',
  'collab.thread.emptyBody':
    'Tutti i partecipanti a questo viaggio condividono una conversazione. Le decisioni prese qui restano con il viaggio invece di disperdersi nelle chat di gruppo.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Inizia la conversazione',
  'collab.thread.loadOlder': 'Carica i messaggi precedenti',
  'collab.thread.loadingOlder': 'Caricamento dei messaggi precedenti',
  'collab.thread.loadOlderFailed':
    'I messaggi precedenti non sono stati caricati',
  'collab.thread.retry': 'Riprova',
  'collab.thread.start': 'Qui inizia la conversazione',
  'collab.thread.loadedEarlier': {
    one: '{earlier} messaggio precedente caricato',
    many: '{earlier} messaggi precedenti caricati',
    other: '{earlier} messaggi precedenti caricati',
  },
  'collab.thread.newFrom': 'Nuovo messaggio da {name}',
  'collab.thread.newMany': {
    one: '{new} nuovo messaggio',
    many: '{new} nuovi messaggi',
    other: '{new} nuovi messaggi',
  },
  'collab.toast.reactionFailed': 'La reazione non è stata salvata',
  'collab.toast.messageDeleted': 'Messaggio eliminato',
  'collab.toast.deleteFailed': 'Il messaggio non è stato eliminato',
  'collab.toast.notSent': 'Non inviato',
  'collab.toast.notSentBody':
    'Il messaggio non è stato inviato. Riprova fra un momento.',
  'collab.toast.messageUpdated': 'Messaggio aggiornato',
  'collab.toast.editFailed': 'La modifica non è stata salvata',
  'collab.message.deleteTitle': 'Eliminare questo messaggio?',
  'collab.message.deleteBody':
    'Il testo sparisce dal filo. Le risposte restano al loro posto.',
  'collab.message.delete': 'Elimina il messaggio',
  'collab.message.reply': 'Rispondi',
  'collab.message.menuEdit': 'Modifica il messaggio…',
  'collab.message.react': 'Reagisci a questo messaggio',
  'collab.message.edited': 'modificato',
  'collab.message.actionsFor': 'Azioni per il messaggio di {name}',
  'collab.compose.editingYours': 'Stai modificando il tuo messaggio',
  'collab.compose.replyingTo': 'Risposta a {name}',
  'collab.compose.cancelReply': 'Annulla la risposta',
  'collab.compose.cancelEdit': 'Annulla la modifica',
  'collab.compose.placeholder': 'Scrivi al viaggio',
  'collab.compose.placeholderText': 'Scrivi qualcosa al gruppo…',
  'collab.compose.editPlaceholder': 'Modifica il tuo messaggio',
  'collab.compose.editPlaceholderText': 'Cambia quello che hai detto…',
  'collab.compose.send': 'Invia il messaggio',
  'collab.compose.savingEdit': 'Salvataggio della modifica',
  'collab.compose.save': 'Salva',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Premi Invio per inviare, Maiusc e Invio per una nuova riga.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Premi Esc per annullare.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Usa il pulsante di invio per inviare il messaggio.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Riprova',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Le modifiche sono ancora nel campo di testo. Controlla la connessione e riprova.',
  'collab.hint.sends': 'invia',
  'collab.hint.addsLine': 'va a capo',
  'collab.hint.cancels': 'annulla',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Nota rimossa',
  'collab.toast.noteRemoveFailed': 'La nota non è stata rimossa',
  'collab.notes.empty.title': 'Nessuna nota condivisa',
  'collab.notes.empty.body':
    'Ristoranti consigliati, regole sui visti, il codice del portone: tutto quello che il viaggio intero deve ricordare.',
  'collab.notes.empty.action': 'Scrivi la prima nota',
  'collab.note.menu.edit': 'Modifica la nota…',
  'collab.note.menu.unpin': 'Sblocca',
  'collab.note.menu.pin': 'Fissa in cima',
  'collab.note.remove': 'Rimuovi la nota',
  'collab.note.removeBody':
    'La nota sparisce dalla bacheca per tutti quelli in viaggio.',
  'collab.note.new': 'Nuova nota',
  'collab.poll.toast.voteFailed': 'Il tuo voto non è stato salvato',
  'collab.poll.toast.voteFailedBody': 'Il conteggio resta invariato.',
  'collab.poll.toast.closed': 'Sondaggio chiuso',
  'collab.poll.toast.closeFailed': 'Il sondaggio non è stato chiuso',
  'collab.poll.toast.removed': 'Sondaggio rimosso',
  'collab.poll.toast.removeFailed': 'Il sondaggio non è stato rimosso',
  'collab.polls.heading': 'Sondaggi',
  'collab.polls.empty.title': 'Nessun sondaggio aperto',
  'collab.polls.empty.body':
    "Quando il gruppo non riesce a mettersi d'accordo su un ristorante, mettetelo ai voti e lasciate che la risposta si decida da sé.",
  'collab.polls.empty.action': 'Chiedi al gruppo',
  'collab.poll.menu.close': 'Chiudi il sondaggio',
  'collab.poll.remove': 'Rimuovi il sondaggio',
  'collab.poll.removeTitle': 'Rimuovere questo sondaggio?',
  'collab.poll.actionsFor': 'Azioni per il sondaggio «{question}»',
  'collab.badge.pinned': 'Fissata',
  'collab.badge.closed': 'Chiuso',
  'collab.badge.open': 'Aperto',
  'collab.badge.multi': 'Scelta multipla',
  'collab.badge.leading': 'In testa',
  'collab.poll.removeBody': {
    one: '«{question}» e il suo {count} voto spariscono per tutti.',
    many: '«{question}» e i suoi {count} voti spariscono per tutti.',
    other: '«{question}» e i suoi {count} voti spariscono per tutti.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} su {count} voto',
    many: '{label} — {votes} su {count} voti',
    other: '{label} — {votes} su {count} voti',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} su {count} voto, il tuo compreso',
    many: '{label} — {votes} su {count} voti, il tuo compreso',
    other: '{label} — {votes} su {count} voti, il tuo compreso',
  },
  'collab.poll.voteCount': {
    one: '{count} voto',
    many: '{count} voti',
    other: '{count} voti',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Non è stato possibile caricare i file',
  'files.page.empty': 'Nessun allegato per ora',
  'files.page.summary': '{files} · {size} per questo viaggio',
  'files.page.thisTrip': 'Questo viaggio',
  'files.page.workspaceStorage': 'Spazio di archiviazione dell’area di lavoro',
  'files.page.photosCaption': 'Immagini di questo viaggio',
  'files.page.documents': 'Biglietti e ricevute',
  'files.page.documentsCaption':
    'Pronti per il controllo di frontiera e la contabilità',
  'files.count.filtered': '{shown} di {total}',
  'files.storage.meter': '{used} su {limit}',
  'files.storage.meterUnlimited': '{used} su spazio illimitato',
  'files.storage.ofLimit': 'su {limit}',
  'files.storage.percentUsed': '{percent}% utilizzato',
  'files.storage.unlimited': 'illimitato',
  'files.error.missingTripFile': 'Quel file non fa parte di questo viaggio.',
  'files.error.missingCopy': 'Manca la copia salvata di questo file.',
  'files.reject.empty': '«{name}» è vuoto, quindi non c’è nulla da salvare.',
  'files.reject.tooLarge':
    '«{name}» occupa {size}. Il limite per ogni file è di {limit}.',
  'files.reject.unsupportedType':
    'Il tipo di file di «{name}» non è supportato in quest’area di lavoro. Prova un PDF, un’immagine, un documento o un file di calendario.',
  'files.reject.quota':
    'Per salvare «{name}» servono {size}, ma dei {limit} del tuo piano restano solo {remaining}. Elimina un file o passa a un piano superiore.',
  'files.count.attached': {
    one: '{count} file',
    many: '{count} file',
    other: '{count} file',
  },
  'files.kind.document': 'Documento',
  'files.kind.photo': 'Foto',
  'files.kind.ticket': 'Biglietto',
  'files.kind.receipt': 'Ricevuta',
  'files.kind.map': 'Mappa',
  'files.kind.other': 'Altro',
  'files.kindChoice.ticket': 'Biglietto o pass',
  'files.kindChoice.map': 'Mappa o percorso',
  'files.toast.removed': 'File rimosso',
  'files.toast.removeFailed': 'Il file non è stato rimosso',
  'files.toast.downloadFailed': 'Il download non è partito',
  'files.toast.gone': 'Il file non è più disponibile in questa scheda.',
  'files.toast.uploadFailed': 'Il caricamento è fallito. Riprova.',
  'files.toast.updated': 'File aggiornato',
  'files.toast.updateFailed': 'Il file non è stato aggiornato',
  'files.storage.full': 'Questo spazio di lavoro ha esaurito l’archiviazione',
  'files.storage.used':
    'Usati {used} su {limit}. Rimuovi un file qui sotto, o passa a un piano superiore, prima di aggiungere altro.',
  'files.storage.perFile': 'fino a {size} ciascuno',
  'files.action.add': 'Aggiungi file',
  'files.action.choose': 'Scegli i file',
  'files.action.upload': 'Carica i file',
  'files.places.title': 'File dei luoghi',
  'files.places.description':
    'Scarica i luoghi di questo viaggio in GeoJSON o GPX. GPX include solo luoghi con coordinate valide; GeoJSON conserva tutti i luoghi.',
  'files.places.action': 'Scarica i luoghi (.geojson)',
  'files.places.gpxAction': 'Scarica i luoghi (.gpx)',
  'files.places.gpxDone':
    'GPX scaricato. Luoghi omessi senza coordinate valide: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX scaricato senza punti. Tutti i luoghi sono stati omessi perché privi di coordinate valide: {formattedCount}.',
  'files.places.empty': 'Aggiungi luoghi a questo viaggio per scaricarli.',
  'files.places.error': 'Impossibile preparare il file dei luoghi. Riprova.',
  'files.places.pending': 'Preparazione del file dei luoghi…',
  'files.places.done': 'File dei luoghi scaricato.',
  'files.calendar.live.action': 'Link al calendario aggiornato',
  'files.calendar.live.title': 'Link al calendario aggiornato',
  'files.calendar.warning':
    'Chiunque abbia questo link può leggere luoghi, orari, indirizzi e note del viaggio senza un account. Proteggilo come una password.',
  'files.calendar.enable.action': 'Crea un link',
  'files.calendar.link.once':
    'Copialo ora - lo mostriamo solo una volta. Se lo perdi, crea un nuovo link; quello vecchio smetterà di funzionare.',
  'files.calendar.link.address': 'Indirizzo del link',
  'files.calendar.link.copy': 'Copia link',
  'files.calendar.link.copied': 'Link copiato',
  'files.calendar.link.copyFailed':
    'Impossibile copiare. Seleziona l’indirizzo e copialo manualmente.',
  'files.calendar.link.open': 'Apri nella tua app calendario',
  'files.calendar.link.google': 'Aggiungi a Google Calendar',
  'files.calendar.link.outlook': 'Aggiungi a Outlook',
  'files.calendar.link.done': 'Fatto',
  'files.calendar.link.stays':
    'Numeri di conferma, prezzi e file rimangono in planned.travel.',
  'files.calendar.freshness':
    'Le app calendario possono impiegare diverse ore, a volte di più, per mostrare una modifica.',
  'files.calendar.state.on': 'Il link al calendario è attivo',
  'files.calendar.state.lastFetched':
    'Un calendario ha controllato questo link l’ultima volta {when}',
  'files.calendar.state.neverFetched': 'Non ancora consultato',
  'files.calendar.rotate.action': 'Crea un nuovo link',
  'files.calendar.rotate.confirmTitle': 'Creare un nuovo link?',
  'files.calendar.rotate.confirmBody':
    'Il vecchio link smette di funzionare ora. I calendari che lo usano non si aggiornano più finché non fornisci loro il nuovo link.',
  'files.calendar.rotate.busy': 'Creazione di un nuovo link…',
  'files.calendar.error.rotate':
    'Non abbiamo potuto confermare la creazione di un nuovo link. Lo stato attuale è mostrato qui sotto; riprova se necessario.',
  'files.calendar.rotate.confirm': 'Crea un nuovo link',
  'files.calendar.off.action': 'Disattiva',
  'files.calendar.off.confirmTitle': 'Disattivare questo link al calendario?',
  'files.calendar.off.confirmBody':
    'Il link smette subito di funzionare. I calendari conservano gli eventi già ricevuti, ma non li aggiornano più.',
  'files.calendar.off.confirm': 'Disattiva',
  'files.calendar.off.busy': 'Disattivazione…',
  'files.calendar.closeGuard.title': 'Chiudere senza copiare il link?',
  'files.calendar.closeGuard.body':
    'Non possiamo mostrarlo di nuovo. Dovrai crearne uno nuovo.',
  'files.calendar.closeGuard.confirm': 'Chiudi comunque',
  'files.calendar.closeGuard.cancel': 'Mantieni aperto',
  'files.calendar.error.enable':
    'Impossibile confermare la creazione del link. Lo stato attuale è mostrato sotto. Se è attivo ma non l’hai mai visto, disattivalo e ricrealo.',
  'files.calendar.error.off':
    'Impossibile confermare la disattivazione del link. Lo stato attuale è mostrato sotto; riprova se necessario.',
  'files.calendar.error.load':
    'Impossibile verificare il link al calendario di questo viaggio. Riprova.',
  'files.calendar.retry': 'Riprova',
  'files.calendar.off.confirmBodyUnused':
    'Questo link non è ancora stato usato. Smette subito di funzionare.',
  'files.calendar.link.fallback':
    'Se non riesci ad aggiungerlo dal telefono, apri questa pagina su un computer.',
  'files.calendar.link.newTab': 'si apre in una nuova scheda',
  'files.calendar.title': 'Calendario',
  'files.calendar.description':
    'Porta questo viaggio nell’app di calendario che usi già.',
  'files.calendar.download.action': 'Scarica il file del calendario (.ics)',
  'files.calendar.download.hint':
    'Un’istantanea del viaggio così com’è adesso. Non si aggiorna.',
  'files.calendar.undated':
    'Questo viaggio non ha ancora date, quindi compariranno solo le prenotazioni e i tragitti con una data.',
  'files.calendar.download.error':
    'Non siamo riusciti a preparare il file. Riprova.',
  'files.calendar.timesNote':
    'I tragitti con fuso orario compaiono nello stesso momento ovunque. Tutto il resto compare all’ora prevista sull’orologio, ovunque sia il tuo calendario.',
  'files.drop.active': 'Rilascia per caricare',
  'files.drop.pasteHint': 'incolla un’immagine copiata o uno screenshot',
  'files.reject.blockedType':
    '«{name}» non è stato aggiunto: qui i file XML e SVG compressi non vengono conservati, per sicurezza. Salvalo come PDF o come immagine e aggiungi quello al suo posto.',
  'files.drop.idle': 'Trascina i file qui',
  'files.empty.title': 'Nessun file in questo viaggio',
  'files.empty.body':
    'Tutto quello che altrimenti dovresti pescare da una casella di posta al banco del check-in sta qui, attaccato al viaggio a cui serve.',
  'files.empty.hint':
    'Carte d’imbarco, conferme d’albergo, biglietti, documenti dell’assicurazione e le ricevute che sostengono le tue spese.',
  'files.heading': 'Allegati',
  'files.tableCaption': 'File allegati a questo viaggio',
  'files.menu.download': 'Scarica',
  'files.menu.rename': 'Rinomina e descrivi…',
  'files.menu.remove': 'Rimuovi il file',
  'files.remove.body':
    'Il file viene cancellato dall’archiviazione oltre che dal viaggio, e si liberano {size}. Non si può annullare.',
  'files.queue.clear': 'Pulisci i completati',
  'files.column.file': 'File',
  'files.column.size': 'Dimensione',
  'files.column.addedBy': 'Aggiunto da',
  'files.column.when': 'Quando',
  'files.status.uploaded': 'Caricato',
  'files.status.failed': 'Fallito',
  'files.status.cancelled': 'Annullato',
  'files.status.uploading': 'In caricamento',
  'files.status.waiting': 'In attesa',
  'files.error.nameEmpty': 'Un file ha bisogno di un nome con cui ritrovarlo.',
  'files.field.kindHint':
    'Decide sotto quale filtro sta e quale simbolo riceve.',
  'files.field.kindAria': 'Tipo di file',
  'files.field.description': 'Descrizione',
  'files.field.descriptionPlaceholder':
    'Polizza assicurativa — copre tutto il gruppo, numero sinistri a pagina 2.',
  'files.dialog.title': 'Dettagli del file',
  'files.action.saving': 'Salvataggio del file',
  'files.action.save': 'Salva i dettagli',
  'files.queue.someFailed': {
    one: '{count} file non è stato caricato. Il motivo è su ogni riga — nient’altro del gruppo è stato toccato.',
    many: '{count} file non sono stati caricati. Il motivo è su ogni riga — nient’altro del gruppo è stato toccato.',
    other:
      '{count} file non sono stati caricati. Il motivo è su ogni riga — nient’altro del gruppo è stato toccato.',
  },

  'files.action.cancelUploadOf': 'Annulla il caricamento di {name}',
  'files.action.dismissOf': 'Ignora {name}',
  'files.status.downloadingOf': 'Download di {name}',
  'files.status.uploadingOf': 'Caricamento di {name}',
  'files.status.uploadingCount': {
    one: 'Caricamento di {count} file',
    many: 'Caricamento di {count} file',
    other: 'Caricamento di {count} file',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - generato il {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Esportazione pronta: {title}',
  'files.export.email.body': {
    one: 'La tua esportazione di {title} è pronta. Viene conservata per {count} giorno.',
    many: 'La tua esportazione di {title} è pronta. Viene conservata per {count} giorni.',
    other:
      'La tua esportazione di {title} è pronta. Viene conservata per {count} giorni.',
  },
  'files.export.email.action': 'Vai all’esportazione',
  'files.export.email.text': '{body}\n\n{limit}\n\nVai all’esportazione: {url}',
  'files.export.limit': {
    one: 'Un viaggio conserva la sua {count} esportazione più recente.',
    many: 'Un viaggio conserva le sue {count} esportazioni più recenti.',
    other: 'Un viaggio conserva le sue {count} esportazioni più recenti.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Esporta il viaggio',
  'files.export.description':
    'Una copia stampabile del viaggio: giorni, tappe, prenotazioni, trasporti e alloggi. Consegnala a chi non ha un account.',
  'files.export.kept': {
    one: 'Ogni esportazione viene conservata per {count} giorno.',
    many: 'Ogni esportazione viene conservata per {count} giorni.',
    other: 'Ogni esportazione viene conservata per {count} giorni.',
  },
  'files.export.empty.title': 'Ancora nessuna esportazione',
  'files.export.empty.body':
    'Crea una copia stampabile del viaggio da inviare a chi non ha un account.',
  'files.export.empty.bodyViewer':
    'Il proprietario o un editor del viaggio può crearne una.',
  'files.export.format.pdf': 'File PDF',
  'files.export.format.html': 'Pagina stampabile',
  'files.export.artifact': 'Esportazione del viaggio, {date}',
  'files.export.download': 'Scarica',
  'files.export.downloadLabelPdf': 'Scarica il PDF creato il {date}',
  'files.export.downloadLabelHtml':
    'Scarica la pagina stampabile creata il {date}',
  'files.export.error.list': 'L’elenco delle esportazioni non si è caricato.',
  'files.export.retry': 'Riprova',
  'files.export.error.missing':
    'Questa esportazione non è più conservata. Esporta di nuovo il viaggio.',
  'files.export.error.missingViewer':
    'Questa esportazione non è più conservata.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Caricamento annullato.',
  'files.error.badAnswer':
    'Il server ha mandato una risposta che questo browser non ha saputo leggere.',
  'files.error.connection':
    'La connessione è caduta durante il caricamento. Controlla la rete e riprova.',
  'files.error.timeout': 'Il caricamento è scaduto. Riprova.',
  'files.error.refused': 'Il server ha rifiutato il caricamento ({status}).',
  'files.error.downloadShape':
    'Il download è tornato in una forma che non potevamo salvare.',
  'files.error.downloadFailed': 'Il download è fallito ({status}).',
  'files.toast.uploadedOne': 'File caricato',
  'files.toast.uploadedManyBody': '{size} aggiunti a questo viaggio.',
  'files.toast.failedOne': 'Quel file non è stato caricato',
  'files.toast.failedManyBody': 'La coda qui sotto dice il perché di ciascuno.',
  'files.error.tooMany': {
    one: 'Si può aggiungere solo {count} file alla volta, quindi «{name}» è rimasto fuori. Rimettilo da solo.',
    many: 'Si possono aggiungere solo {count} file alla volta, quindi «{name}» è rimasto fuori. Rimettilo da solo.',
    other:
      'Si possono aggiungere solo {count} file alla volta, quindi «{name}» è rimasto fuori. Rimettilo da solo.',
  },
  'files.toast.uploadedMany': {
    one: '{count} file caricato',
    many: '{count} file caricati',
    other: '{count} file caricati',
  },
  'files.toast.failedMany': {
    one: '{count} file non è stato caricato',
    many: '{count} file non sono stati caricati',
    other: '{count} file non sono stati caricati',
  },

  'files.export.request': 'Esporta il viaggio',
  'files.export.includeReferences': 'Includi i codici di conferma',
  'files.export.includeReferencesHint':
    'Lascia deselezionato se invierai il file a qualcuno esterno al tuo spazio.',
  'files.export.pending':
    'Preparazione dell’esportazione. Puoi lasciare la pagina; il file apparirà nell’elenco quando sarà pronto.',
  'files.export.slow':
    'Sta richiedendo più tempo del solito. Il file apparirà qui quando sarà pronto. Altrimenti esporta di nuovo.',
  'files.export.refresh': 'Aggiorna',
  'files.export.ready': 'La tua esportazione è pronta',
  'files.export.quota': {
    one: 'La quota mensile di questo spazio di {count} esportazioni è esaurita. Il conteggio riparte il {date}.',
    many: 'La quota mensile di questo spazio di {count} esportazioni è esaurita. Il conteggio riparte il {date}.',
    other:
      'La quota mensile di questo spazio di {count} esportazioni è esaurita. Il conteggio riparte il {date}.',
  },
  'files.export.error.request': 'L’esportazione non è stata avviata',
  'files.export.error.requestBody':
    'Questo tentativo non è stato conteggiato. Riprova tra poco.',
  'files.export.doc.overview': 'Panoramica',
  'files.export.doc.timezone': 'Fuso orario',
  'files.export.doc.days': 'Giorni',
  'files.export.doc.day': {
    one: 'Giorno {count} - {date}',
    many: 'Giorno {count} - {date}',
    other: 'Giorno {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'Giorno {count}',
    many: 'Giorno {count}',
    other: 'Giorno {count}',
  },
  'files.export.doc.dayEmpty': 'Ancora nessun programma.',
  'files.export.doc.reservations': 'Prenotazioni',
  'files.export.doc.transport': 'Trasporti',
  'files.export.doc.reference': 'Rif. {code}',
  'files.export.doc.route': '{from} a {to}',
  'files.export.doc.stays': 'Dove alloggiamo',
  'files.export.doc.nights': {
    one: 'Notti: {count}',
    many: 'Notti: {count}',
    other: 'Notti: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Non tutti i giorni entrano in un documento. Sono mostrati i primi {count} giorni.',
    many: 'Non tutti i giorni entrano in un documento. Sono mostrati i primi {count} giorni.',
    other:
      'Non tutti i giorni entrano in un documento. Sono mostrati i primi {count} giorni.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Sono mostrati i primi {count} di {total}.',
    many: 'Sono mostrati i primi {count} di {total}.',
    other: 'Sono mostrati i primi {count} di {total}.',
  },
  'files.export.notify': 'Avvisami via email quando è pronta',
  'files.export.viewer':
    'Solo i proprietari e gli editor possono creare un’esportazione. Puoi scaricare quelle esistenti.',
  'files.export.jump': 'Vai alle esportazioni',
  'files.export.fromLink': 'Dal tuo link',
  'files.export.linkGone':
    'Questa esportazione non è più conservata. Creane una nuova qui sotto.',
  'files.export.allowance': {
    one: '{used} esportazione utilizzata su {count} questo mese',
    many: '{used} esportazioni utilizzate su {count} questo mese',
    other: '{used} esportazioni utilizzate su {count} questo mese',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} esportazione questo mese',
    many: '{count} esportazioni questo mese',
    other: '{count} esportazioni questo mese',
  },
  'files.export.linkGoneViewer': 'Questa esportazione non è più conservata.',
  'files.calendar.tab.trip': 'Questo viaggio',
  'files.calendar.tab.workspace': 'I miei viaggi',
  'files.calendar.workspace.warning':
    'Chiunque abbia questo link può leggere senza account i viaggi non archiviati a cui partecipi in questo spazio: i {count} con le date di inizio più recenti. I nuovi viaggi appaiono automaticamente. Proteggilo come una password.',
  'files.calendar.workspace.nameNote':
    'Questo link appare nel calendario come «planned.travel». Rinominalo se ne hai più di uno.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Monte giorni {year}',
  'vacay.allowance.daysLeft': {
    one: 'Restano {value} giorno',
    many: 'Restano {value} giorni',
    other: 'Restano {value} giorni',
  },
  'vacay.allowance.daysOver': {
    one: 'In eccesso di {value} giorno',
    many: 'In eccesso di {value} giorni',
    other: 'In eccesso di {value} giorni',
  },
  'vacay.allowance.progress': 'Giorni usati: {used} su {total}',
  'vacay.allowance.tile.days': 'Giorni',
  'vacay.allowance.tile.used': 'Usati',
  'vacay.allowance.tile.carried': 'Riportati',
  'vacay.allowance.tile.edit.days': 'Modifica i giorni, attualmente {value}',
  'vacay.allowance.input.days': 'Il tuo monte giorni per il {year}',
  'vacay.allowance.input.invalid': 'Inserisci un numero intero da 0 a 365.',
  'vacay.allowance.save': 'Salva',
  'vacay.allowance.cancel': 'Annulla',
  'vacay.allowance.saving': 'Salvataggio…',
  'vacay.allowance.default.hint':
    'Monte giorni predefinito. Seleziona per impostare il tuo.',
  'vacay.allowance.saved': 'Monte giorni salvato.',
  'vacay.allowance.error.days': {
    one: 'Impossibile salvare il tuo monte giorni. {year} mostra ancora {value} giorno.',
    many: 'Impossibile salvare il tuo monte giorni. {year} mostra ancora {value} giorni.',
    other:
      'Impossibile salvare il tuo monte giorni. {year} mostra ancora {value} giorni.',
  },
  'vacay.allowance.retry': 'Riprova',
  'vacay.allowance.tile.edit.carried':
    'Modifica i giorni riportati, attualmente {value}',
  'vacay.allowance.input.carried': 'Giorni riportati al {year}',
  'vacay.allowance.carried.from': 'Riportati dal {year}',
  'vacay.allowance.carried.opening':
    'Portati da prima del {year}. Seleziona per modificare.',
  'vacay.allowance.carried.off': 'Il riporto è disattivato',
  'vacay.allowance.carried.wholeDays':
    'Al nuovo anno si riportano solo giorni interi; la mezza giornata residua no.',
  'vacay.allowance.error.derived':
    'I giorni riportati del {year} ora sono calcolati a partire dal {previousYear}, quindi non si possono modificare.',
  'vacay.allowance.error.carried': {
    one: 'Impossibile salvare i tuoi giorni riportati. {year} mostra ancora {value} giorno.',
    many: 'Impossibile salvare i tuoi giorni riportati. {year} mostra ancora {value} giorni.',
    other:
      'Impossibile salvare i tuoi giorni riportati. {year} mostra ancora {value} giorni.',
  },
  'vacay.allowance.superseded': {
    one: 'I giorni riportati del {year} ora sono calcolati a partire dal {previousYear}. Avevi inserito {value} giorno.',
    many: 'I giorni riportati del {year} ora sono calcolati a partire dal {previousYear}. Avevi inserito {value} giorni.',
    other:
      'I giorni riportati del {year} ora sono calcolati a partire dal {previousYear}. Avevi inserito {value} giorni.',
  },
  'vacay.pending.loading': 'Caricamento',
  'vacay.error.title': 'Impossibile caricare il pianificatore delle ferie',
  'vacay.year.previous': 'Anno precedente',
  'vacay.year.next': 'Anno successivo',
  'vacay.settings.open': 'Impostazioni del piano ferie',
  'vacay.settings.title': 'Impostazioni del piano ferie',
  'vacay.settings.description':
    'Come vengono riportati i giorni non usati e quanti giorni hai per impostazione predefinita.',
  'vacay.settings.carryOver': 'Riporta i giorni non usati all’anno successivo',
  'vacay.settings.carryOver.hint':
    'Disattivandolo, i giorni riportati vengono nascosti, ma non cancellati.',
  'vacay.settings.defaultAllowance':
    'Monte giorni predefinito (giorni all’anno)',
  'vacay.settings.defaultAllowance.hint':
    'Vale per gli anni in cui non hai impostato un tuo monte giorni.',
  'vacay.settings.save': 'Salva impostazioni',
  'vacay.settings.cancel': 'Annulla',
  'vacay.settings.saved': 'Impostazioni del piano ferie salvate.',
  'vacay.settings.error':
    'Impossibile salvare le impostazioni del piano ferie. Non è stato modificato nulla.',
  'collections.page.eyebrow': 'Raccolta',
  'collections.page.all': 'Tutti',
  'collections.page.back': 'Tutte le raccolte',
  'collections.page.savedPlaces': {
    one: 'Luoghi salvati: {count}',
    many: 'Luoghi salvati: {count}',
    other: 'Luoghi salvati: {count}',
  },
  'collections.page.loadErrorTitle': 'Impossibile caricare questa raccolta',
  'collections.index.eyebrow': 'Luoghi salvati',
  'collections.index.title': 'Raccolte',
  'collections.index.intro':
    'Conserva i luoghi che trovi prima di sapere a quale viaggio appartengono',
  'collections.index.collectionCount': {
    one: '{count} raccolta',
    many: '{count} raccolte',
    other: '{count} raccolte',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} luogo salvato',
    many: '{count} luoghi salvati',
    other: '{count} luoghi salvati',
  },
  'collections.index.placeCount': {
    one: '{count} luogo',
    many: '{count} luoghi',
    other: '{count} luoghi',
  },
  'collections.index.emptyTitle': 'Nessuna raccolta per ora',
  'collections.index.emptyBody':
    'Un ristorante consigliato da un amico, un hotel visto su una rivista, un’escursione che prima o poi farai. Le raccolte conservano tutto finché un viaggio non ne ha bisogno.',
  'collections.index.countriesTitle': 'Dove si trovano',
  'collections.index.noCountriesTitle': 'Nessun paese per ora',
  'collections.index.noCountriesBody':
    'Qui compaiono i luoghi salvati che hanno un paese, prima i paesi con più luoghi.',
  'collections.index.loadErrorTitle': 'Impossibile caricare le tue raccolte',
  'collections.status.idea': 'Un’idea',
  'collections.status.shortlisted': 'Selezionato',
  'collections.status.planned': 'Pianificato',
  'collections.status.visited': 'Visitato',
  'collections.status.rejected': 'Scartato',
  'collections.sharing.everyone': 'Tutti in quest’area di lavoro',
  'collections.sharing.onlyYou': 'Solo tu',
  'collections.sharing.button': 'Cambia chi può vedere questa raccolta',
  'collections.sharing.title': 'Chi può vedere questa raccolta',
  'collections.sharing.everyone.body':
    'I membri possono vedere la raccolta e aggiungere, modificare ed etichettare i luoghi. Il proprietario o un amministratore può rimuoverli.',
  'collections.sharing.onlyYou.body':
    'Nessun altro in quest’area di lavoro può vedere questa raccolta o i suoi luoghi.',
  'collections.sharing.removers':
    'Solo il proprietario o un amministratore può rimuovere i luoghi o eliminare la raccolta.',
  'collections.sharing.warning': {
    one: '{count} luogo salvato da un’altra persona non le sarà più visibile. Tornando alla condivisione ricomparirà.',
    many: '{count} di luoghi salvati da altre persone non saranno più visibili a loro. Tornando alla condivisione ricompariranno.',
    other:
      '{count} luoghi salvati da altre persone non saranno più visibili a loro. Tornando alla condivisione ricompariranno.',
  },
  'collections.sharing.save': 'Salva',
  'collections.sharing.saved': 'Condivisione aggiornata.',
  'collections.sharing.failed':
    'Impossibile cambiare chi vede questa raccolta. Non è stato modificato nulla.',
  'collections.sharing.unconfirmed':
    'Impossibile confermare il salvataggio. Controlla la raccolta prima di riprovare.',
  'collections.sharing.loadFailed':
    'Impossibile caricare le impostazioni di condivisione.',
  'collections.page.owner': 'Proprietario: {name}',
  'collections.page.ownerLeft': 'Proprietario: un ex membro',
  'collections.empty.title': 'Nessun luogo salvato per ora',
  'collections.empty.body':
    'Aggiungi un luogo tu stesso o aggiungi luoghi da uno dei tuoi viaggi.',
  'collections.fromTrip.button': 'Aggiungi da un viaggio',
  'collections.fromTrip.title': 'Aggiungi luoghi da un viaggio',
  'collections.fromTrip.loading': 'Caricamento',
  'collections.fromTrip.tripsLoadFailed':
    'Non siamo riusciti a caricare i tuoi viaggi.',
  'collections.fromTrip.placesLoadFailed':
    'Non siamo riusciti a caricare i luoghi di questo viaggio.',
  'collections.fromTrip.noTrips':
    'Non hai ancora viaggi da cui aggiungere luoghi.',
  'collections.fromTrip.tripEmpty':
    'Questo viaggio non ha luoghi da aggiungere.',
  'collections.fromTrip.back': 'Torna ai viaggi',
  'collections.fromTrip.placesTitle': 'Luoghi in {trip}',
  'collections.fromTrip.alreadyIn': 'Già in questa raccolta',
  'collections.fromTrip.addNone': 'Aggiungi luoghi',
  'collections.fromTrip.noneTicked': 'Seleziona i luoghi da aggiungere.',
  'collections.fromTrip.privateNote':
    'Questo viaggio non è condiviso con il tuo spazio di lavoro, quindi note e descrizioni non vengono copiate.',
  'collections.fromTrip.addedNone': 'Nessun luogo è stato aggiunto.',
  'collections.fromTrip.failed':
    'Non siamo riusciti ad aggiungere quei luoghi. Non è stato aggiunto nulla.',
  'collections.fromTrip.unconfirmed':
    'Non siamo riusciti a confermare l’aggiunta dei luoghi. Controlla la raccolta prima di riprovare.',
  'collections.saveTo.button': 'Salva in altre raccolte',
  'collections.saveTo.title': 'Salva in altre raccolte',
  'collections.saveTo.loadFailed':
    'Non siamo riusciti a caricare le tue raccolte.',
  'collections.saveTo.empty':
    'Non hai un’altra raccolta in cui salvare questo luogo.',
  'collections.saveTo.alreadySaved': 'Già salvato',
  'collections.saveTo.saveNone': 'Salva',
  'collections.saveTo.noneChecked': 'Scegli le raccolte in cui salvare.',
  'collections.saveTo.failed':
    'Non siamo riusciti a salvare questo luogo. Non è stato salvato nulla.',
  'collections.saveTo.unconfirmed':
    'Non siamo riusciti a confermare il salvataggio del luogo. Controlla le tue raccolte prima di riprovare.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} luogo',
    many: '{count} luoghi',
    other: '{count} luoghi',
  },
  'collections.fromTrip.capped': {
    one: '{count} selezionato, il massimo che puoi aggiungere in una volta',
    many: '{count} selezionati, il massimo che puoi aggiungere in una volta',
    other: '{count} selezionati, il massimo che puoi aggiungere in una volta',
  },
  'collections.fromTrip.footer': {
    one: '{count} luogo verrà aggiunto',
    many: '{count} luoghi verranno aggiunti',
    other: '{count} luoghi verranno aggiunti',
  },
  'collections.fromTrip.add': {
    one: 'Aggiungi {count} luogo',
    many: 'Aggiungi {count} luoghi',
    other: 'Aggiungi {count} luoghi',
  },
  'collections.fromTrip.added': {
    one: '{count} luogo aggiunto.',
    many: '{count} luoghi aggiunti.',
    other: '{count} luoghi aggiunti.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} era già presente.',
    many: '{count} erano già presenti.',
    other: '{count} erano già presenti.',
  },
  'collections.saveTo.cap': {
    one: 'Un luogo può essere salvato al massimo in {count} raccolta alla volta.',
    many: 'Un luogo può essere salvato al massimo in {count} raccolte alla volta.',
    other:
      'Un luogo può essere salvato al massimo in {count} raccolte alla volta.',
  },
  'collections.saveTo.save': {
    one: 'Salva in {count} raccolta',
    many: 'Salva in {count} raccolte',
    other: 'Salva in {count} raccolte',
  },
  'collections.saveTo.saved': {
    one: 'Salvato in {count} raccolta.',
    many: 'Salvato in {count} raccolte.',
    other: 'Salvato in {count} raccolte.',
  },
  'collections.bulk.region': 'Luoghi selezionati',
  'collections.bulk.selected': {
    one: '{count} selezionato',
    many: '{count} selezionati',
    other: '{count} selezionati',
  },
  'collections.bulk.select': 'Seleziona {name}',
  'collections.bulk.cap': {
    one: '{count} selezionato: è il massimo su cui puoi agire in una volta.',
    many: '{count} selezionati: è il massimo su cui puoi agire in una volta.',
    other: '{count} selezionati: è il massimo su cui puoi agire in una volta.',
  },
  'collections.bulk.status': 'Imposta stato',
  'collections.bulk.label': 'Aggiungi etichetta',
  'collections.bulk.noLabels': 'Ancora nessuna etichetta',
  'collections.bulk.labelFull': {
    one: '{count} luogo ha già il numero massimo di etichette. Non è stato modificato nulla.',
    many: '{count} luoghi hanno già il numero massimo di etichette. Non è stato modificato nulla.',
    other:
      '{count} luoghi hanno già il numero massimo di etichette. Non è stato modificato nulla.',
  },
  'collections.bulk.copy': 'Copia in altre raccolte',
  'collections.bulk.remove': 'Rimuovi',
  'collections.bulk.clear': 'Cancella selezione',
  'collections.bulk.removeConfirm': {
    one: 'Rimuovere {count} luogo da questa raccolta? L’operazione non può essere annullata.',
    many: 'Rimuovere {count} luoghi da questa raccolta? L’operazione non può essere annullata.',
    other:
      'Rimuovere {count} luoghi da questa raccolta? L’operazione non può essere annullata.',
  },
  'collections.bulk.removeConfirmButton': 'Rimuovi',
  'collections.bulk.removed': {
    one: '{count} luogo rimosso.',
    many: '{count} luoghi rimossi.',
    other: '{count} luoghi rimossi.',
  },
  'collections.bulk.statusSet': {
    one: 'Stato di {count} luogo impostato su {status}.',
    many: 'Stato di {count} luoghi impostato su {status}.',
    other: 'Stato di {count} luoghi impostato su {status}.',
  },
  'collections.bulk.labelAdded': {
    one: 'Etichetta aggiunta a {count} luogo: {label}.',
    many: 'Etichetta aggiunta a {count} luoghi: {label}.',
    other: 'Etichetta aggiunta a {count} luoghi: {label}.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} luogo non corrisponde più a questo filtro.',
    many: '{count} luoghi non corrispondono più a questo filtro.',
    other: '{count} luoghi non corrispondono più a questo filtro.',
  },
  'collections.bulk.removeFailed':
    'Non è stato possibile rimuovere questi luoghi. Non è stato modificato nulla. Puoi riprovare.',
  'collections.bulk.statusFailed':
    'Non è stato possibile cambiare lo stato. Non è stato modificato nulla. Puoi riprovare.',
  'collections.bulk.labelFailed':
    'Non è stato possibile aggiungere l’etichetta. Non è stato modificato nulla. Puoi riprovare.',
  'collections.bulk.unconfirmed':
    'Non è stato possibile confermare il risultato. Controlla la raccolta prima di riprovare.',
  'collections.filtered.title': 'Niente corrisponde a questo filtro',
  'collections.filtered.body':
    'Prova un altro stato o rimuovi le etichette con cui stai filtrando.',
  'collections.filtered.reset': 'Reimposta i filtri',
  'collections.filtered.showing': {
    one: 'Luoghi salvati visualizzati: {count}',
    many: 'Luoghi salvati visualizzati: {count}',
    other: 'Luoghi salvati visualizzati: {count}',
  },
  'collections.map.label': 'Mappa dei luoghi di questa raccolta',
  'collections.map.toggle': 'Mappa',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Aggiungi una posizione a {name}',
  'collections.map.openFailed': 'Non siamo riusciti ad aprire questo luogo.',
  'collections.list.showMore': 'Mostra altri',
  'collections.list.loading': 'Caricamento di altri luoghi',
  'collections.list.retry': 'Riprova',
  'collections.list.loadFailed': 'Non siamo riusciti a caricare altri luoghi.',
  'collections.map.empty': {
    one: 'Luoghi ancora senza posizione: {count}',
    many: 'Luoghi ancora senza posizione: {count}',
    other: 'Luoghi ancora senza posizione: {count}',
  },
  'collections.map.partial': {
    one: 'Luoghi non sulla mappa: {count}',
    many: 'Luoghi non sulla mappa: {count}',
    other: 'Luoghi non sulla mappa: {count}',
  },
  'collections.map.truncated': {
    one: 'Primi segnaposto mostrati: {count}',
    many: 'Primi segnaposto mostrati: {count}',
    other: 'Primi segnaposto mostrati: {count}',
  },
  'collections.list.loaded': {
    one: 'Altri luoghi caricati: {count}',
    many: 'Altri luoghi caricati: {count}',
    other: 'Altri luoghi caricati: {count}',
  },
  'collections.filters.statusGroup': 'Filtra per stato',
  'collections.labels.filterGroup': 'Filtra per etichetta',
  'collections.labels.panel': 'Etichette di questa raccolta',
  'collections.filtered.hidden': {
    one: 'Luoghi salvati nascosti dal filtro: {count}',
    many: 'Luoghi salvati nascosti dal filtro: {count}',
    other: 'Luoghi salvati nascosti dal filtro: {count}',
  },
  'collections.labels.manage': 'Gestisci etichette',
  'collections.labels.count': {
    one: '{count} etichetta',
    many: '{count} di etichette',
    other: '{count} etichette',
  },
  'collections.manager.title': 'Etichette',
  'collections.manager.description': {
    one: 'Raggruppa i luoghi di questa raccolta. Numero massimo di etichette per luogo: {count}.',
    many: 'Raggruppa i luoghi di questa raccolta. Numero massimo di etichette per luogo: {count}.',
    other:
      'Raggruppa i luoghi di questa raccolta. Numero massimo di etichette per luogo: {count}.',
  },
  'collections.manager.empty.title': 'Nessuna etichetta per ora',
  'collections.manager.empty.body':
    'Un’etichetta è una parola tua, come «brunch» o «giorno di pioggia», che puoi assegnare a qualsiasi luogo.',
  'collections.manager.name': 'Nome dell’etichetta',
  'collections.manager.colour': 'Colore',
  'collections.manager.add': 'Aggiungi etichetta',
  'collections.manager.rename': 'Rinomina {name}',
  'collections.manager.save': 'Salva',
  'collections.manager.cancel': 'Annulla',
  'collections.manager.colourOf': 'Colore di {name}',
  'collections.manager.duplicate':
    'In questa raccolta esiste già un’etichetta con questo nome.',
  'collections.manager.limit': {
    one: 'Questa raccolta ha già raggiunto il numero massimo di etichette: {count}.',
    many: 'Questa raccolta ha già raggiunto il numero massimo di etichette: {count}.',
    other:
      'Questa raccolta ha già raggiunto il numero massimo di etichette: {count}.',
  },
  'collections.manager.deleteLabel': 'Elimina {name}',
  'collections.manager.deleteBody': {
    one: '{name}: luoghi salvati con questa etichetta: {count}. Eliminandola verrà rimossa da questi luoghi; i luoghi restano.',
    many: '{name}: luoghi salvati con questa etichetta: {count}. Eliminandola verrà rimossa da questi luoghi; i luoghi restano.',
    other:
      '{name}: luoghi salvati con questa etichetta: {count}. Eliminandola verrà rimossa da questi luoghi; i luoghi restano.',
  },
  'collections.manager.deleteConfirm': 'Elimina etichetta',
  'collections.manager.deleteCancel': 'Mantieni etichetta',
  'collections.manager.saved': 'Etichetta salvata',
  'collections.manager.deleted': 'Etichetta eliminata',
  'collections.manager.error':
    'Impossibile confermare la modifica dell’etichetta. Controlla le etichette prima di riprovare.',
  'collections.manager.retry': 'Riprova',
  'collections.manager.nameRequired': 'Dai un nome all’etichetta.',
  'collections.manager.nameTooLong': {
    one: 'Lunghezza massima del nome dell’etichetta in caratteri: {count}',
    many: 'Lunghezza massima del nome dell’etichetta in caratteri: {count}',
    other: 'Lunghezza massima del nome dell’etichetta in caratteri: {count}',
  },
  'collections.placeLabels.button': 'Etichette',
  'collections.placeLabels.trigger': 'Etichette di {place}',
  'collections.placeLabels.hiddenNow':
    '{place} non corrisponde più al filtro etichette ed è nascosto',
  'collections.placeLabels.none':
    'Nessuna etichetta per ora. Creane una in «Gestisci etichette».',
  'collections.placeLabels.full': {
    one: 'Numero massimo di etichette per luogo: {count}.',
    many: 'Numero massimo di etichette per luogo: {count}.',
    other: 'Numero massimo di etichette per luogo: {count}.',
  },
  'collections.placeLabels.saved': 'Etichette di {place} aggiornate',
  'collections.placeLabels.error':
    'Impossibile confermare le etichette di {place}. Controllale prima di riprovare.',
  'collections.placeLabels.retry': 'Riprova',
  'collections.card.noLocation': 'Posizione non registrata',
  'collections.card.noPrice': 'Prezzo non indicato',
  'collections.card.website': 'Sito web',
  'collections.actions.trigger': 'Azioni per {name}',
  'collections.actions.edit': 'Modifica dettagli',
  'collections.actions.delete': 'Elimina raccolta…',
  'collections.edit.title': 'Modifica raccolta',
  'collections.edit.name': 'Nome',
  'collections.edit.description': 'Descrizione',
  'collections.edit.colour': 'Colore',
  'collections.edit.submit': 'Salva le modifiche',
  'collections.edit.saving': 'Salvataggio',
  'collections.edit.cancel': 'Annulla',
  'collections.edit.saved': 'Raccolta aggiornata',
  'collections.edit.errorTitle': 'Salvataggio non riuscito',
  'collections.edit.error':
    'Impossibile confermare il salvataggio. Controlla la raccolta prima di riprovare.',
  'collections.edit.nameRequired': 'Dai un nome alla raccolta.',
  'collections.edit.nameTooLong': {
    one: 'Lunghezza massima del nome in caratteri: {count}',
    many: 'Lunghezza massima del nome in caratteri: {count}',
    other: 'Lunghezza massima del nome in caratteri: {count}',
  },
  'collections.edit.currentColour': 'Colore attuale',
  'collections.discard.title': 'Annullare le modifiche?',
  'collections.discard.confirm': 'Annulla modifiche',
  'collections.discard.keep': 'Continua a modificare',
  'collections.add.button': 'Aggiungi un luogo',
  'collections.add.title': 'Aggiungi un luogo',
  'collections.add.name': 'Nome',
  'collections.add.city': 'Città',
  'collections.add.country': 'Paese',
  'collections.add.address': 'Indirizzo',
  'collections.add.website': 'Sito web',
  'collections.add.phone': 'Telefono',
  'collections.add.notes': 'Note',
  'collections.add.price': 'Prezzo',
  'collections.add.currency': 'Valuta',
  'collections.add.position': 'Posizione (facoltativa)',
  'collections.add.position.hint':
    'Incolla una posizione da una mappa: i due campi si compilano.',
  'collections.add.latitude': 'Latitudine',
  'collections.add.longitude': 'Longitudine',
  'collections.add.position.pair':
    'Inserisci latitudine e longitudine, oppure lascia vuoti entrambi i campi.',
  'collections.add.name.required': 'Inserisci un nome.',
  'collections.add.name.tooLong': {
    one: 'Usa al massimo {count} caratteri.',
    many: 'Usa al massimo {count} caratteri.',
    other: 'Usa al massimo {count} caratteri.',
  },
  'collections.add.price.invalid': 'Inserisci un prezzo valido.',
  'collections.add.currency.required': 'Scegli una valuta per questo prezzo.',
  'collections.add.website.invalid':
    'Inserisci un indirizzo web che inizia con https://.',
  'collections.add.latitude.range':
    'La latitudine deve essere compresa tra -90 e 90.',
  'collections.add.longitude.range':
    'La longitudine deve essere compresa tra -180 e 180.',
  'collections.add.save': 'Salva luogo',
  'collections.add.saved': '{name} è stato aggiunto a questa raccolta.',
  'collections.add.failed':
    'Non siamo riusciti a salvare questo luogo. I dati inseriti sono ancora qui.',
  'collections.add.unconfirmed':
    'Non siamo riusciti a confermare che il luogo sia stato salvato. Controlla la raccolta prima di aggiungerlo di nuovo.',
  'collections.sheet.close': 'Chiudi',
  'collections.sheet.edit': 'Modifica',
  'collections.sheet.cancelEdit': 'Annulla modifica',
  'collections.sheet.remove': 'Rimuovi luogo',
  'collections.sheet.removeHint':
    'Solo {owner} o un amministratore può rimuovere i luoghi.',
  'collections.sheet.removeHintAdminOnly':
    'Solo un amministratore può rimuovere i luoghi.',
  'collections.sheet.save': 'Salva modifiche',
  'collections.sheet.notes': 'Note',
  'collections.sheet.noNotes': 'Ancora nessuna nota',
  'collections.sheet.phone': 'Telefono',
  'collections.sheet.website': 'Sito web',
  'collections.sheet.savedBy': 'Salvato da {name}',
  'collections.sheet.provenance': 'Salvato da {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Salvato da {trip}',
  'collections.sheet.provenance.unknown': 'Salvato da un viaggio',
  'collections.sheet.saved': 'Modifiche salvate.',
  'collections.sheet.failed':
    'Non siamo riusciti a salvare le modifiche. I dati inseriti sono ancora qui.',
  'collections.sheet.unconfirmed':
    'Non siamo riusciti a confermare che le modifiche siano state salvate. Controlla il luogo prima di riprovare.',
  'collections.sheet.removeConfirm':
    'Rimuovere {name} da questa raccolta? Non si può annullare.',
  'collections.sheet.removeConfirmButton': 'Rimuovi',
  'collections.sheet.removed': '{name} è stato rimosso da questa raccolta.',
  'collections.sheet.removeFailed':
    'Non siamo riusciti a rimuovere questo luogo. Non è stato modificato nulla.',
  'collections.sheet.removeUnconfirmed':
    'Non siamo riusciti a confermare che il luogo sia stato rimosso. Controlla la raccolta.',
  'collections.delete.title': 'Eliminare {name}?',
  'collections.delete.loading': 'Caricamento del contenuto della raccolta',
  'collections.delete.loadErrorTitle': 'Impossibile controllare la raccolta',
  'collections.delete.loadError':
    'Impossibile leggere la raccolta attuale. Riprova.',
  'collections.delete.retry': 'Riprova',
  'collections.delete.places': {
    one: 'Luoghi salvati: {count}',
    many: 'Luoghi salvati: {count}',
    other: 'Luoghi salvati: {count}',
  },
  'collections.delete.labels': {
    one: 'Etichette: {count}',
    many: 'Etichette: {count}',
    other: 'Etichette: {count}',
  },
  'collections.delete.irreversible':
    'L’operazione non può essere annullata. I luoghi salvati e le etichette saranno eliminati insieme alla raccolta. I luoghi dei tuoi viaggi resteranno invariati.',
  'collections.delete.typeName':
    'Digita il nome della raccolta per eliminarla.',
  'collections.delete.nameLabel': 'Nome della raccolta',
  'collections.delete.nameNeeded':
    'Questa raccolta ora contiene luoghi salvati. Digita il suo nome per eliminarla.',
  'collections.delete.confirm': 'Elimina raccolta',
  'collections.delete.deleting': 'Eliminazione in corso',
  'collections.delete.cancel': 'Annulla',
  'collections.delete.deleted': 'Raccolta eliminata',
  'collections.delete.error':
    'Impossibile confermare l’eliminazione. Controlla la raccolta e riprova.',
  'collections.statusPicker.trigger': '{place}: stato {status}. Cambia stato',
  'collections.statusPicker.legend': 'Stato di {place}',
  'collections.statusPicker.saved': '{place}: stato impostato su {status}',
  'collections.statusPicker.hiddenNow':
    '{place} ora ha lo stato {status} ed è nascosto dal filtro',
  'collections.statusPicker.error':
    'Impossibile confermare lo stato di {place}. Controllalo prima di riprovare.',
  'collections.statusPicker.retry': 'Riprova',

  'collections.edit.retry': 'Riprova',
  'files.readOnly.title': 'File in sola lettura',
  'files.readOnly.role':
    'Solo i proprietari e gli editor del viaggio possono caricare, rinominare o eliminare file. Puoi comunque scaricarli.',
  'files.readOnly.archived':
    'Questo viaggio è archiviato, quindi i file sono di sola lettura. Puoi comunque scaricarli. Ripristina il viaggio per modificarli.',
  'lists.readOnly.role':
    'Puoi visualizzare queste liste. Solo il proprietario del viaggio e chi può modificare possono cambiarle.',
  'lists.readOnly.archived':
    'Questo viaggio è archiviato, quindi le liste sono di sola lettura. Ripristina il viaggio per modificarle.',
  'vacay.kind.vacation': 'Ferie',
  'vacay.kind.half_day': 'Mezza giornata di ferie',
  'vacay.kind.sick': 'Malattia',
  'vacay.kind.remote': 'Lavoro da remoto',
  'vacay.kind.holiday': 'Festività nazionale',
  'vacay.kind.other': 'Altro',
  'vacay.kind.cost.full': 'Usa 1 giorno del tuo monte ferie',
  'vacay.kind.cost.half': 'Usa mezza giornata del tuo monte ferie',
  'vacay.kind.cost.none': 'Non usa il tuo monte ferie',
  'vacay.day.clear': 'Cancella questo giorno',
  'vacay.day.choose': 'Scegli il tipo di assenza',
  'vacay.day.retry': 'Riprova',
  'vacay.day.title': 'Segna {date}',
  'vacay.day.cleared': '{date} cancellato.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Il mio tempo libero: i fine settimana sono bloccati in questo piano.',
  'vacay.day.blocked.company':
    'Il mio tempo libero: le chiusure aziendali sono bloccate in questo piano.',
  'vacay.day.failed':
    "Impossibile salvare {date}. Viene mostrata l'ultima voce salvata.",
  'vacay.grid.empty': 'Nessun giorno segnato nel {year}',
  'vacay.grid.gesture': "Seleziona un giorno per segnare un'assenza.",
  'vacay.grid.today': 'Vai a oggi',
  'vacay.grid.start': "Vai all'inizio dell'anno",
  'vacay.grid.help':
    'Le frecce cambiano giorno o settimana, Pag Su e Pag Giù il mese, Home e Fine i limiti della settimana. Seleziona un giorno per segnarlo.',
  'vacay.grid.others': 'Altri viaggiatori assenti: {value}',
  'vacay.legend.title': 'Legenda dei segni',
  'vacay.legend.company': 'Chiusura aziendale',
  'vacay.legend.other': 'Altra persona assente',
  'vacay.legend.weekend': 'Fine settimana',
  'collections.leave.title': 'Uscire senza salvare?',
  'collections.leave.body': 'Le modifiche alla raccolta andranno perse.',
  'collections.leave.stay': 'Resta',
  'collections.leave.discard': 'Scarta ed esci',
  'lists.page.error': 'Impossibile caricare le liste',
  'lists.page.noItems': 'Nessun elemento per ora',
  'lists.page.packedOf': '{done} di {total} riposti',
  'lists.stat.packed': 'Riposti',
  'lists.stat.ofTotal': 'di {total}',
  'lists.stat.nothingYet': 'Nulla nelle liste per ora',
  'lists.stat.percentOfEverything': '{percent} del totale',
  'lists.stat.lists': 'Liste',
  'lists.stat.sharedList': {
    one: '{count} lista condivisa',
    many: '{count} liste condivise',
    other: '{count} liste condivise',
  },
  'lists.stat.packWeight': 'Peso dello zaino',
  'lists.stat.noWeights': 'Nessun peso registrato',
  'lists.stat.heaviest': 'la più pesante: {name}',
  'lists.stat.stillOpen': 'Ancora aperti',
  'lists.stat.everythingPacked': 'Tutto riposto',
  'lists.stat.waitingToBeTicked': 'Elementi in attesa di essere spuntati',
  'lists.progress.everything': 'Tutto, in tutte le liste',
} satisfies TranslationOf<typeof En>

export default messages
