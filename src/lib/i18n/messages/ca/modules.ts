/**
 * The trip modules' own copy, in ca.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `many` · `other`. Cometes «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} de {total}',
  'files.preview.download': 'Baixa {name}',
  'files.preview.loading': 'S’està carregant la previsualització',
  'files.preview.missing': 'Falta la còpia desada.',
  'files.preview.failed':
    'No s’ha pogut carregar la previsualització. Torna-ho a provar o baixa el fitxer.',
  'files.preview.previous': 'Imatge anterior',
  'files.preview.next': 'Imatge següent',
  'vacay.page.eyebrow': 'Temps lliure',
  'vacay.page.title': 'Vacances',
  'vacay.page.description':
    'Planifica els dies que seràs fora i compara’ls amb els dels altres',
  'vacay.people.title': 'Viatgers',
  'vacay.people.you': '{name} (tu)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Sense definir',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'S’està connectant',
  'presence.connecting.body':
    'Estem entrant a la sala en directe d’aquest viatge.',
  'presence.live.title': 'En directe',
  'presence.live.body':
    'Els missatges, les notes i els vots arriben aquí a mesura que es fan.',
  'presence.reconnecting.title': 'S’està reconnectant',
  'presence.reconnecting.body':
    'La connexió ha caigut. Ho tornem a provar: tot el que enviïs es desa igualment.',
  'presence.offline.title': 'Sense directe',
  'presence.offline.body':
    'Les actualitzacions en directe estan apagades. Tot es continua desant; recarrega o torna-ho a provar per posar-te al dia.',
  'presence.reconnect': 'Reconnecta',
  'presence.workspaceChanged.title':
    'Les actualitzacions en directe s’han aturat',
  'presence.workspaceChanged.body':
    'Aquesta pestanya pertany a un espai de treball que s’ha canviat en una altra pestanya o finestra. Els canvis que hi facis no es desaran.',
  'presence.workspaceChanged.discard':
    'Es perdrà el text que no hagis enviat en aquesta pestanya.',
  'presence.workspaceChanged.confirm': 'Obre igualment',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Tots els trajectes',
  'transports.empty.title': 'Encara no hi ha trajectes',
  'transports.empty.body':
    'Vols, trens, ferris i el trajecte des de l’aeroport viuen aquí, amb els codis de reserva i els números de seient a mà el dia bo — i cada enllaç comprovat contra l’anterior.',
  'transports.empty.action': 'Afegeix el primer trajecte',
  'transports.filtered.title': 'No hi ha trajectes d’aquesta mena',
  'transports.filtered.body':
    'Cada trajecte d’aquest viatge va d’una manera diferent. Torna a «{label}» per veure’ls tots.',
  'transports.filtered.action': 'Mostra tots els trajectes',
  'transports.alert.impossible.title': {
    one: 'Un enllaç no es pot fer',
    many: '{value} enllaços no es poden fer',
    other: '{value} enllaços no es poden fer',
  },
  'transports.alert.impossible.body':
    'Un trajecte surt abans que arribi l’anterior. Els nusos de sota diuen quins i per quant.',
  'transports.alert.tight.title': {
    one: 'Un enllaç va just',
    many: '{value} enllaços van justos',
    other: '{value} enllaços van justos',
  },
  'transports.alert.tight.body':
    'Hi ha temps, però poc per al mitjà que has d’agafar. Els nusos de sota mostren quant en deixa cadascun.',
  'transports.badge.impossible': {
    one: '{value} enllaç trencat',
    many: '{value} enllaços trencats',
    other: '{value} enllaços trencats',
  },
  'transports.badge.tight': {
    one: '{value} enllaç just',
    many: '{value} enllaços justos',
    other: '{value} enllaços justos',
  },
  'transports.badge.ok': 'Tots els enllaços funcionen',
  'transports.remove.body':
    'El trajecte surt d’aquest viatge per sempre, amb la referència de la reserva i el seient. Si només està cancel·lat, posa-li l’estat «Cancel·lat» en comptes d’això.',
  'transports.remove.confirm': 'Elimina el trajecte',
  'transports.menu.edit': 'Edita el trajecte…',
  'transports.field.service': 'Servei',
  'transports.field.bookingRef': 'Referència de reserva',
  'transports.field.seat': 'Seient',
  'transports.field.distance': 'Distància',
  'transports.noTime': 'Encara sense hora',
  'transports.toast.statusFailed.title': 'L’estat no ha canviat',
  'transports.toast.statusFailed.body':
    'El trajecte s’ha quedat en el seu estat anterior.',
  'transports.refusal.gone':
    'Aquest transport s’ha suprimit mentre la finestra era oberta. Desa l’esborrany com a transport nou o tanca la finestra per veure la llista actualitzada.',
  'transports.action.saveAsNew': 'Desa com a transport nou',
  'transports.refusal.goneTitle': 'Aquest trajecte ja no existeix',
  'transports.error.saveFallback': 'Torna-ho a provar d’aquí a un moment.',
  'transports.toast.removed': 'Trajecte eliminat',
  'transports.toast.removeFailed': 'El trajecte no s’ha eliminat',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Afegeix un trajecte',
  'transports.dialog.editTitle': 'Edita aquest trajecte',
  'transports.dialog.description':
    'Vols, trens, ferris i el trajecte des de l’aeroport. Les hores són les locals impreses al bitllet.',
  'transports.form.modeLegend': 'Com viatges',
  'transports.form.timingError': 'Comprova les hores',
  'transports.field.namePlaceholder': 'Vueling de BCN a HND',
  'transports.field.place': 'Lloc',
  'transports.field.code': 'Codi',
  'transports.field.date': 'Data',
  'transports.field.time': 'Sortida a partir de',
  'transports.field.departurePlaceholder': 'Barcelona el Prat',
  'transports.field.arrivalPlaceholder': 'Tòquio Haneda',
  'transports.field.carrier': 'Companyia',
  'transports.field.serviceNumber': 'Número de servei',
  'transports.field.bookingRefHint': 'El codi que diràs al taulell.',
  'transports.field.notesPlaceholder':
    'Demanat seient de passadís. Equipatge facturat fins a Kyoto.',
  'transports.action.add': 'Afegeix el trajecte',
  'transports.action.save': 'Desa el trajecte',
  'transports.action.saving': 'S’està desant el trajecte',
  'transports.toast.added': 'Trajecte afegit',
  'transports.toast.addedBody': 'Ja és a l’ordre del viatge.',
  'transports.toast.addFailed': 'El trajecte no s’ha afegit',
  'transports.toast.updated': 'Trajecte actualitzat',
  'transports.toast.updateFailed': 'El trajecte no s’ha actualitzat',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Nom',
  'field.time': 'Hora',
  'field.price': 'Preu',
  'field.notes': 'Observacions',
  'field.status': 'Estat',
  'form.saveError': 'Això no s’ha desat',
  'action.cancel': 'Cancel·la',
  'action.showCode': 'Mostra {label}',
  'book.status.none': 'Sense estat',
  'book.status.pending': 'Pendent',
  'book.status.confirmed': 'Confirmada',
  'book.status.completed': 'Feta',
  'book.status.cancelled': 'Cancel·lada',
  'book.toast.statusFailed': 'L’estat no ha canviat',
  'book.toast.statusFailedBody':
    'La reserva s’ha quedat en el seu estat anterior.',
  'book.toast.removed': 'Reserva eliminada',
  'book.toast.removeFailed': 'La reserva no s’ha eliminat',
  'book.empty.title': 'Encara no hi ha res reservat',
  'book.empty.body':
    'Allotjaments, taules, visites i entrades van aquí — amb el número de confirmació allà on el trobaràs a la porta, i la data que les col·loca a la línia de temps.',
  'book.empty.action': 'Afegeix la primera reserva',
  'book.filtered.title': 'Encara no hi ha res d’aquest tipus',
  'book.filtered.body':
    'Aquí no hi ha res reservat dels tipus que has triat. Neteja el filtre per veure la resta del taulell.',
  'book.filtered.action': 'Neteja el filtre',
  'book.panel.outstanding': 'Encara per resoldre',
  'book.panel.outstandingEmpty':
    'No queda res pendent — tot el que hi ha aquí està resolt.',
  'book.panel.settled': 'Resolt',
  'book.panel.settledEmpty':
    'Encara no hi ha res resolt — tot està per perseguir.',
  'book.import.badge': 'Importació sense revisar',
  'book.import.hint':
    'Importat d’una confirmació. Obre’l i desa’l per marcar-lo com a revisat.',
  'book.import.action': 'Importa',
  'book.import.title': 'Importa reserves des d’un fitxer',
  'book.import.description':
    'Deixa-hi una confirmació i la llegirem. No s’afegeix res al viatge fins que no ho hagis vist.',
  'book.import.drop.idle': 'Deixa els fitxers aquí, o cerca’ls',
  'book.import.drop.active': 'Deixa anar per afegir',
  'book.import.drop.formats':
    'PDF, correu desat, pàgina web, foto, Word, Excel, fitxer de calendari o exportació JSON.',
  'book.import.drop.limits':
    'Fins a {files} fitxers alhora, cadascun fins a {size}.',
  'book.import.drop.browse': 'Cerca fitxers',
  'book.import.refused.format':
    '«{filename}» no és un fitxer que aquesta importació pugui llegir. Llegeix un PDF, un correu desat, una pàgina web, una foto, un document de Word o d’Excel, un fitxer de calendari o una exportació JSON.',
  'book.import.refused.tooMany':
    'Només {files} fitxers alhora. La resta no s’han afegit.',
  'book.import.refused.tooLarge':
    '«{filename}» fa {size}. Una importació llegeix fitxers de fins a {limit}.',
  'book.import.refused.empty':
    '«{filename}» és buit, així que no hi ha res a llegir.',
  'book.import.ceiling.title':
    'Aquest espai ja ha llegit totes les confirmacions d’aquest mes',
  'book.import.ceiling.body':
    'El pla inclou {ceiling} lectures de fitxer al mes i la quota es renova l’u. Encara pots afegir una reserva a mà.',
  'book.import.ceiling.none':
    'Llegir un fitxer de confirmació no forma part del pla d’aquest espai',
  'book.import.ceiling.noneBody':
    'Millora el pla per fer que et llegeixin una confirmació. Afegir una reserva a mà sempre hi és.',
  'book.import.widget.title': 'Llegint confirmacions',
  'book.import.widget.working': '{done} de {total} llegits',
  'book.import.widget.file': 'Llegint «{filename}»',
  'book.import.widget.done': {
    one: 'Una reserva a punt de revisar',
    many: '{count} reserves a punt de revisar',
    other: '{count} reserves a punt de revisar',
  },
  'book.import.widget.review': 'Revisa',
  'book.import.widget.failed': 'No s’ha pogut llegir «{filename}»',
  'book.import.widget.stalled': 'Això triga més del que esperàvem',
  'book.import.widget.check': 'Torna-ho a comprovar',
  'book.import.widget.dismiss': 'Descarta',
  'book.import.review.dismissWarning':
    'Vols descartar «{filename}»? Les files sense confirmar deixaran de ser accessibles des d’aquest registre. Tancar la revisió conserva la tasca. Si les files ja no apareixen, les dades temporals poden haver caducat; pots descartar la tasca o tornar-ho a comprovar.',
  'book.import.review.title': 'Què hem llegit',
  'book.import.review.from': 'De «{filename}»',
  'book.import.review.selectAll': 'Selecciona-ho tot',
  'book.import.review.selectNone': 'No seleccionis res',
  'book.import.review.confirm': {
    one: 'Afegeix {count} reserva',
    many: 'Afegeix {count} reserves',
    other: 'Afegeix {count} reserves',
  },
  'book.import.review.confirmNone': 'Selecciona una reserva per afegir-la',
  'book.import.review.cancel': 'Cancel·la',
  'book.import.review.needsReview': 'Cal mirar-ho',
  'book.import.review.needsReviewHint':
    'Alguns camps no eren al document. Obre la reserva després d’afegir-la.',
  'book.import.review.noPrice': 'Cap preu llegit',
  'book.import.review.noPriceHint':
    'El document no en deia cap amb claredat, així que s’ha deixat buit en lloc d’endevinar-lo.',
  'book.import.review.untitled': 'Reserva sense títol',
  'book.import.empty.title': 'No hem trobat cap reserva en aquest fitxer',
  'book.import.empty.body':
    '«{filename}» no tenia res que sembli una confirmació. Prova un altre fitxer, o afegeix la reserva a mà.',
  'book.import.failed.title': 'No s’ha pogut llegir «{filename}»',
  'book.import.failed.body':
    'El fitxer s’ha obert però no se n’ha pogut treure res. Prova un altre fitxer, o afegeix la reserva a mà.',
  'book.import.failed.retry': 'Prova un altre fitxer',
  'book.import.uploadFailed': '«{filename}» no s’ha pujat',
  'book.import.uploadRetry': 'Torna-ho a provar',
  'book.import.actionFailed': 'Torna-ho a provar d’aquí a un moment.',
  'book.import.toast.added': {
    one: 'Una reserva afegida',
    many: '{count} reserves afegides',
    other: '{count} reserves afegides',
  },
  'book.import.partial.title': 'S’han afegit {written} de {total} reserves',
  'book.import.partial.body':
    'La resta continuen seleccionades. Tornar-hi només escriu aquestes.',
  'book.import.partial.retry': 'Afegeix la resta',
  'book.journeyLink': 'A la pestanya de transports',
  'filter.all': 'Tot',
  'book.remove.body':
    'Surt de la línia de temps per sempre. Si només està cancel·lada, posa-li l’estat «Cancel·lada» per conservar-ne el registre.',
  'book.remove.confirm': 'Elimina la reserva',
  'book.menu.edit': 'Edita la reserva…',
  'book.menu.open': 'Obre la reserva',
  'book.noDate': 'Encara sense data',
  'book.until': 'Fins',
  'book.provider': 'Proveïdor',
  'book.where': 'On',
  'book.guests': 'Persones',
  'book.confirmation': 'Confirmació',
  'book.undated': 'Dona’ls una data i entren a la línia de temps',
  statusOf: 'Estat de {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Encara sense estat',
  'book.statusChoice.pending': 'Pendent — depèn d’ells',
  'book.dialog.addTitle': 'Afegeix una reserva',
  'book.dialog.editTitle': 'Edita aquesta reserva',
  'book.dialog.typeLegend': 'Quina mena de reserva',
  'book.field.namePlaceholder': 'Carrer de Mallorca 15',
  'book.field.priceHint': 'Deixa-ho buit si encara no està pagat.',
  'book.field.confirmation': 'Número de confirmació',
  'book.field.confirmationHint': 'El codi que et demanaran al taulell.',
  'book.field.day': 'Vincula a un dia',
  'book.field.dayHint': 'La fixa a l’itinerari perquè surti al pla.',
  'book.field.noDay': 'Fora de l’itinerari',
  'book.field.link': 'Enllaç',
  'book.field.notesPlaceholder':
    'Arribada tardana acordada. Demana una habitació lluny de l’ascensor.',
  'book.action.add': 'Afegeix la reserva',
  'book.action.save': 'Desa la reserva',
  'book.action.saving': 'S’està desant la reserva',
  'book.toast.added': 'Reserva afegida',
  'book.toast.addedBody': 'Ja és a la línia de temps.',
  'book.toast.addFailed': 'La reserva no s’ha afegit',
  'book.toast.updated': 'Reserva actualitzada',
  'book.toast.updateFailed': 'La reserva no s’ha actualitzat',
  'book.toast.ledgerRefused': 'Desat, però no afegit a les despeses',
  'book.toast.ledgerRefusedBody':
    'Obre la reserva i torna-la a desar per afegir-ne la línia de cost.',

  'book.emptyFacts':
    'A part del nom encara no hi ha res. Obre-ho per afegir l’hora, el preu i el número de confirmació.',
  'book.onItinerary': 'A l’itinerari: {day}',
  'book.dayNumber': 'Dia {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Altre',
  'book.field.host': 'Hotel o amfitrió',
  'book.field.restaurant': 'Nom del restaurant',
  'book.field.operator': 'Organitzador',
  'book.field.issuer': 'Emès per',
  'book.field.carrier': 'Transportista',
  'book.field.address': 'Adreça',
  'book.field.meetingPoint': 'Punt de trobada',
  'book.field.venue': 'Recinte',
  'book.field.fromTo': 'Des d’on i cap a on',
  'book.field.checkIn': 'Entrada',
  'book.field.date': 'Data',
  'book.field.validOn': 'Vàlid el',
  'book.field.departs': 'Surt',
  'book.field.checkOut': 'Sortida',
  'book.field.ends': 'Acaba',
  'book.field.arrives': 'Arriba',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Museu Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Qui t’ho està guardant',
  'book.example.accommodationTitle':
    'Hotel Gracery Shinjuku · 2 habitacions twin',
  'book.example.restaurantTitle': 'Sopar al Den',
  'book.example.activityTitle': 'teamLab Planets, 4 entrades',
  'book.example.tourTitle': 'Passejada pel bosc de bambú d’Arashiyama',
  'book.example.ticketTitle': 'Museu Ghibli, entrada a les 10:00',
  'book.example.transportTitle': 'Nozomi 21 cap a Kyoto',
  'book.example.otherTitle': 'Què has reservat',
  'book.hint.accommodation':
    'Un hotel, un ryokan, un apartament — onsevulla que dormis.',
  'book.hint.restaurant':
    'Una taula reservada. L’hora és el que et reclamaran.',
  'book.hint.activity': 'Una classe, uns banys, una experiència reservada.',
  'book.hint.tour': 'Un lloc, una hora i un guia esperant.',
  'book.hint.ticket':
    'Una entrada amb hora, un passi de museu, un partit. Tingues el codi a mà.',
  'book.hint.transport':
    'Un seient reservat. Els trajectes sencers amb codis van a {module}.',
  'book.hint.other': 'Qualsevol cosa al teu nom que no encaixi a les altres.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Equipatge',
  'lists.kind.todo': 'Per fer',
  'lists.kind.shopping': 'Compres',
  'lists.kind.documents': 'Documentació',
  'lists.kind.fallback': 'Llista',
  'colour.none': 'Sense color',
  'colour.pine': 'Pi',
  'colour.inkBlue': 'Blau tinta',
  'colour.amber': 'Ambre',
  'colour.green': 'Verd',
  'colour.red': 'Vermell',
  'colour.slate': 'Pissarra',
  'lists.toast.created': 'Llista creada',
  'lists.toast.createdBody': 'Afegeix la primera cosa que no pots oblidar.',
  'lists.toast.createFailed': 'La llista no s’ha creat',
  'lists.toast.updated': 'Llista actualitzada',
  'lists.toast.updateFailed': 'La llista no s’ha actualitzat',
  'lists.error.weightLimit': 'Un límit de pes és un nombre enter de grams.',
  'lists.dialog.editTitle': 'Edita aquesta llista',
  'lists.dialog.editBody':
    'Canvia-li el nom, el tipus, o passa-la a un sol viatger.',
  'lists.dialog.addBody':
    'Equipatge, coses per fer, compres i els documents que no pots oblidar: cada cosa amb la seva llista.',
  'lists.action.new': 'Llista nova',
  'lists.field.namePlaceholder': 'Equipatge de mà',
  'lists.field.kind': 'Tipus',
  'lists.field.kindAria': 'Tipus de llista',
  'lists.field.owner': 'Pertany a',
  'lists.field.ownerHint': 'Les llistes compartides les marca qualsevol.',
  'lists.field.everyone': 'Tothom del viatge',
  'lists.field.weightLimit': 'Límit de pes',
  'lists.field.weightLimitHint':
    'Grams. Deixa-ho buit si no hi ha cap límit a respectar.',
  'colour.legend': 'Color',
  'lists.action.saving': 'S’està desant la llista',
  'lists.action.save': 'Desa la llista',
  'lists.action.create': 'Crea la llista',
  'lists.item.toast.added': 'Element afegit',
  'lists.item.toast.addFailed': 'L’element no s’ha afegit',
  'lists.item.toast.updated': 'Element actualitzat',
  'lists.item.toast.updateFailed': 'L’element no s’ha actualitzat',
  'lists.item.error.quantity': 'Una quantitat és un nombre enter d’1 a 999.',
  'lists.item.error.weight': 'Un pes és un nombre enter de grams.',
  'lists.item.dialog.editTitle': 'Edita aquest element',
  'lists.item.dialog.addTitle': 'Afegeix un element',
  'lists.item.field.label': 'Element',
  'lists.item.field.placeholder': 'Passaport',
  'field.category': 'Categoria',
  'lists.item.field.priority': 'Prioritat',
  'lists.priorityChoice.high': 'Alta: no ho oblidis',
  'lists.priorityChoice.low': 'Baixa: si hi queda lloc',
  'lists.priorityChoice.normal': 'Mitjana',
  'lists.item.field.quantity': 'Quantitat',
  'lists.item.field.weight': 'Pes',
  'lists.item.field.weightHint': 'Grams, per unitat.',
  'lists.item.field.owner': 'De qui és aquesta feina',
  'lists.item.owner.nobody': 'Ningú en concret',
  'lists.item.action.saving': 'S’està desant l’element',
  'lists.item.action.save': 'Desa l’element',
  'lists.item.action.add': 'Afegeix a la llista',
  'lists.template.loadError':
    'Ara mateix no s’han pogut carregar les plantilles.',
  'lists.template.toast.added': 'Llista afegida des d’una plantilla',
  'lists.template.toast.addFailed': 'La plantilla no s’ha aplicat',
  'lists.template.error.apply': 'Això no s’ha pogut aplicar',
  'lists.template.error.load': 'Les plantilles no s’han carregat',
  'lists.template.empty.title': 'Encara no hi ha plantilles',
  'lists.template.empty.body':
    'Tria «{menu}» en una llista i serà aquí per a cada viatge futur.',
  'lists.template.applying': 'S’està aplicant la plantilla',
  'lists.template.dialogTitle': 'Comença des d’una plantilla',
  'lists.template.loading': 'S’estan carregant les plantilles',
  'lists.template.apply': 'Aplica la plantilla',
  'lists.template.from': 'Des d’una plantilla',
  'lists.template.save.menu': 'Desa com a plantilla',
  'lists.template.save.title': 'Desa com a plantilla',
  'lists.template.save.disclosure':
    'Tothom al teu espai podrà veure aquesta plantilla, amb el que conté, i començar-ne una llista.',
  'lists.template.save.nameLabel': 'Nom de la plantilla',
  'lists.template.save.submit': 'Desa la plantilla',
  'lists.template.save.saving': 'Desant la plantilla',
  'lists.template.save.toast': 'Plantilla desada',
  'lists.template.save.toastBody':
    'Desada com a «{name}». Comença una llista amb «{from}» en qualsevol viatge.',
  'lists.template.save.toastFailed': 'La plantilla no s’ha desat',
  'lists.template.save.failed':
    'La plantilla no s’ha desat. Comprova la connexió i torna-ho a provar.',
  'lists.template.save.forbidden':
    'Només el propietari i els editors del viatge poden desar-ne les llistes com a plantilles.',
  'lists.template.save.conflict.title':
    'El teu espai ja té una plantilla anomenada «{name}»',
  'lists.template.save.conflict.body':
    'Tria un altre nom, o conserva-les totes dues desant aquesta com a «{suggested}».',
  'lists.template.save.conflict.copy': 'Desa com a «{suggested}»',
  'lists.template.save.replace.action': 'Substitueix-la',
  'lists.template.save.replace.title': 'Vols substituir «{name}»?',
  'lists.template.save.replace.body':
    "La plantilla es canvia per aquesta llista per a tothom al teu espai de treball. Les llistes que ja se n'han fet no canvien. No es pot desfer.",
  'lists.template.save.replace.confirm': 'Substitueix la plantilla',
  'lists.template.save.replace.busy': 'Substituint la plantilla',
  'lists.template.save.limit.templates':
    'El teu espai guarda com a màxim {max} plantilles. Elimina’n una que ja no facis servir i després desa aquesta.',
  'lists.template.save.limit.items':
    'Una plantilla conté com a màxim {max} elements, i aquesta llista en té més.',
  'lists.template.delete.label': 'Elimina «{name}»',
  'lists.template.delete.title': 'Vols eliminar «{name}»?',
  'lists.template.delete.body': {
    one: 'La plantilla i el seu {value} element s’eliminen per a tothom al teu espai. Les llistes ja creades a partir d’ella no es toquen. Aquesta acció no es pot desfer.',
    many: 'La plantilla i els seus {value} elements s’eliminen per a tothom al teu espai. Les llistes ja creades a partir d’ella no es toquen. Aquesta acció no es pot desfer.',
    other:
      'La plantilla i els seus {value} elements s’eliminen per a tothom al teu espai. Les llistes ja creades a partir d’ella no es toquen. Aquesta acció no es pot desfer.',
  },
  'lists.template.delete.confirm': 'Elimina la plantilla',
  'lists.template.delete.done': 'S’ha eliminat «{name}».',
  'lists.template.delete.toastFailed': 'La plantilla no s’ha eliminat',
  'lists.template.delete.failed':
    'Aquesta plantilla no s’ha eliminat. Comprova la connexió i torna-ho a provar.',
  'lists.template.delete.forbidden':
    'Només la persona que la va desar, o un administrador de l’espai, pot eliminar aquesta plantilla.',
  'lists.template.rename.label': 'Canvia el nom de «{name}»',
  'lists.template.rename.title': 'Canvia el nom de la plantilla',
  'lists.template.rename.body':
    'Tothom del teu espai veurà el nom nou. El contingut de la plantilla no canvia.',
  'lists.template.rename.submit': 'Canvia el nom',
  'lists.template.rename.saving': 'S’està canviant el nom de la plantilla',
  'lists.template.rename.done': 'Ara es diu «{name}».',
  'lists.template.rename.conflict':
    'El teu espai ja té una plantilla anomenada «{name}». Tria un altre nom.',
  'lists.template.rename.toastFailed': 'No s’ha canviat el nom de la plantilla',
  'lists.template.rename.failed':
    'No s’ha canviat el nom de la plantilla. Comprova la connexió i torna-ho a provar.',
  'lists.template.rename.forbidden':
    'Només la persona que la va desar, o un administrador de l’espai, pot canviar el nom d’aquesta plantilla.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Sense assignar',
  'lists.toast.listRemoved': 'Llista eliminada',
  'lists.toast.listRemoveFailed': 'La llista no s’ha eliminat',
  'lists.toast.itemRemoved': 'Element eliminat',
  'lists.toast.itemRemoveFailed': 'L’element no s’ha eliminat',
  'lists.toast.reset': 'Llista reiniciada',
  'lists.toast.resetBody': 'Tot està desmarcat i a punt per al viatge següent.',
  'lists.toast.resetFailed': 'La llista no s’ha reiniciat',
  'lists.toast.tickFailed': 'La marca no s’ha desat',
  'lists.toast.tickFailedBody': 'L’element ha tornat com era.',
  'lists.toast.tickPartlyFailedBody':
    'Només s’han desat alguns elements. La resta és com era.',
  'lists.toast.assignFailed': 'L’assignació no s’ha desat',
  'lists.toast.orderFailed': 'El nou ordre no s’ha desat',
  'lists.toast.orderFailedBody': 'La llista ha tornat com era.',
  'lists.filter.todo': 'Encara per fer',
  'lists.filter.done': 'Fet',
  'lists.scope.all': 'Totes les llistes',
  'lists.scope.shared': 'Compartides',
  'lists.scope.mine': 'Meves',
  'lists.empty.mine.title': 'Encara no tens llistes pròpies',
  'lists.empty.shared.title': 'Encara no hi ha llistes compartides',
  'lists.empty.mine.body':
    'Una llista teva només la marques tu: útil per a les coses que ningú més no ha de veure.',
  'lists.empty.shared.body':
    'Una llista compartida la marca qualsevol, així dues persones no s’emporten el mateix adaptador.',
  'lists.remove.list': 'Elimina la llista',
  'lists.remove.item': 'Elimina l’element',
  'lists.remove.itemBody': 'Surt d’aquesta llista. Res més no canvia.',
  'lists.menu.editList': 'Edita la llista…',
  'lists.menu.tickAll': 'Marca-ho tot',
  'lists.menu.untickAll': 'Desmarca-ho tot',
  'lists.menu.reset': 'Reinicia per al viatge següent',
  'lists.menu.dragOrderLong': 'Canvia a un ordre que puguis arrossegar',
  'lists.menu.groupAgain': 'Torna a mostrar per grups',
  'lists.menu.dragOrder': 'Canvia a un ordre arrossegable',
  'lists.menu.groupByCategory': 'Mostra per grups',
  'lists.weight.packed': '{weight} a la maleta',
  'lists.weight.packedOver': '{weight} a la maleta: per damunt del límit',
  'lists.weight.packedOf': '{weight} a la maleta de {limit} permesos',
  'lists.weight.packedOfOver':
    '{weight} a la maleta de {limit} permesos: per damunt del límit',
  'lists.progress.ticked': '{done} de {total} marcats',
  'lists.items.empty.title': 'Aquesta llista és buida',
  'lists.items.empty.body':
    'Afegeix la primera cosa que no pots oblidar: el camp de sota és la via més ràpida.',
  'lists.items.doneEmpty.title': 'Encara no hi ha res marcat',
  'lists.items.doneEmpty.body': 'Marca alguna cosa i sortirà aquí.',
  'lists.items.todoEmpty.title': 'Aquí ja està tot fet',
  'lists.items.todoEmpty.body':
    'Tots els elements d’aquesta llista estan marcats. Canvia a «{label}» per veure’ls.',
  'lists.category.other': 'Tota la resta',
  'lists.group.add': 'Afegeix un grup',
  'lists.group.addAria': 'Afegeix un grup a {list}',
  'lists.group.dialog.addTitle': 'Afegeix un grup',
  'lists.group.field.name': 'Nom del grup',
  'lists.group.field.namePlaceholder': 'Roba',
  'lists.group.error.name': 'El nom d’un grup té entre 1 i 60 caràcters.',
  'lists.group.error.duplicate': 'Aquesta llista ja té un grup amb aquest nom.',
  'lists.group.error.ceiling': 'Una llista admet fins a {max} grups.',
  'lists.item.error.ceiling': 'Una llista admet fins a {max} elements.',
  'lists.group.toast.added': 'Grup afegit',
  'lists.group.toast.addFailed': 'El grup no s’ha afegit.',
  'lists.group.toast.addFailedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.dialog.renameTitle': 'Canvia el nom d’aquest grup',
  'lists.group.dialog.save': 'Desa el nom',
  'lists.group.menu.rename': 'Canvia el nom del grup…',
  'lists.group.menu.delete': 'Suprimeix el grup',
  'lists.group.menu.up': 'Mou amunt',
  'lists.group.menu.down': 'Mou avall',
  'lists.group.menu.tickAll': 'Marca-ho tot en aquest grup',
  'lists.group.menu.untickAll': 'Desmarca-ho tot en aquest grup',
  'lists.group.toast.moved': '{name} ara és a la posició {position} de {total}',
  'lists.group.toast.reorderFailed':
    'L’ordre no s’ha desat. Els grups són com abans.',
  'lists.group.toast.reorderFailedBody':
    'Torna-ho a provar d’aquí a un moment.',
  'lists.group.toggle': 'Elements de {name}',
  'lists.starter.action': 'Afegeix el kit inicial',
  'lists.starter.preview': {
    one: 'Documents, roba, higiene, tecnologia i salut. Elements per començar: {count}.',
    many: 'Documents, roba, higiene, tecnologia i salut. Elements per començar: {count}.',
    other:
      'Documents, roba, higiene, tecnologia i salut. Elements per començar: {count}.',
  },
  'lists.starter.toast': 'Kit inicial afegit',
  'lists.starter.failed': 'No s’ha afegit el kit inicial. No ha canviat res.',
  'lists.starter.group.documents': 'Documents',
  'lists.starter.group.clothing': 'Roba',
  'lists.starter.group.toiletries': 'Higiene',
  'lists.starter.group.tech': 'Tecnologia',
  'lists.starter.group.health': 'Salut',
  'lists.starter.item.passport': 'Passaport o DNI',
  'lists.starter.item.insurance': 'Assegurança de viatge',
  'lists.starter.item.tickets': 'Bitllets i reserves',
  'lists.starter.item.cards': 'Targetes i efectiu',
  'lists.starter.item.tshirts': 'Samarretes',
  'lists.starter.item.underwear': 'Roba interior i mitjons',
  'lists.starter.item.jacket': 'Jaqueta',
  'lists.starter.item.shoes': 'Calçat còmode',
  'lists.starter.item.toothbrush': 'Raspall i pasta de dents',
  'lists.starter.item.shampoo': 'Xampú i sabó',
  'lists.starter.item.deodorant': 'Desodorant',
  'lists.starter.item.sunscreen': 'Protector solar',
  'lists.starter.item.charger': 'Carregador del mòbil',
  'lists.starter.item.powerbank': 'Bateria externa',
  'lists.starter.item.adapter': 'Adaptador d’endoll',
  'lists.starter.item.headphones': 'Auriculars',
  'lists.starter.item.medication': 'Medicació amb recepta',
  'lists.starter.item.firstAid': 'Farmaciola',
  'lists.starter.item.painkillers': 'Analgèsics',
  'lists.starter.item.sanitizer': 'Gel desinfectant',
  'lists.group.remove.title': 'Voleu suprimir «{name}»?',
  'lists.group.remove.confirm': 'Suprimeix el grup',
  'lists.group.remove.body': {
    one: 'L’element ({count}) que hi ha es queda a la llista, sense grup.',
    many: 'Els {count} elements que hi ha es queden a la llista, sense grup.',
    other: 'Els {count} elements que hi ha es queden a la llista, sense grup.',
  },
  'lists.group.remove.bodyEmpty': 'No hi ha res a dins.',
  'lists.group.toast.renamed': 'S’ha canviat el nom del grup',
  'lists.group.toast.removed': 'Grup suprimit',
  'lists.group.toast.renameFailed':
    'El nom nou no s’ha desat. El grup conserva el nom antic.',
  'lists.group.toast.renameFailedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.toast.removeFailed':
    'El grup no s’ha suprimit. Els seus elements són on eren.',
  'lists.group.toast.removeFailedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.legacy.body':
    'Aquests encapçalaments encara no es poden reanomenar ni suprimir.',
  'lists.group.legacy.action': 'Converteix-los en grups',
  'lists.group.legacy.actionAria':
    'Converteix en grups els encapçalaments de {list}',
  'lists.group.legacy.done':
    'Ara en podeu canviar el nom, suprimir-los, plegar-los, moure elements entre ells i dir qui els fa la maleta.',
  'lists.group.people.title': 'Qui ho fa',
  'lists.group.people.done': 'Fet',
  'lists.group.peopleAria': 'Trieu qui fa {name}, ara: {people}',
  'lists.group.peopleNone': 'Ningú encara',
  'lists.group.toast.peopleSaved': 'S’ha desat qui fa {name}',
  'lists.group.toast.peopleFailed':
    'No s’ha desat qui ho fa. No ha canviat res.',
  'lists.group.toast.peopleFailedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.legacy.ceiling':
    'Amb els grups que ja hi ha, aquests superarien el límit de {max} grups.',
  'lists.group.legacy.failed':
    'Els encapçalaments no s’han convertit. No ha canviat res.',
  'lists.group.legacy.failedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.empty': 'Encara no hi ha res en aquest grup',
  'lists.group.toast.itemAdded': 'S’ha afegit {name}',
  'lists.item.menu.moveTo': 'Mou a…',
  'lists.item.moveTo.title': 'Mou «{name}» a',
  'lists.item.toast.moved': '«{item}» s’ha mogut a {group}',
  'lists.item.toast.movedOut': '«{item}» s’ha mogut a «Tota la resta»',
  'lists.item.toast.moveFailed':
    'El moviment no s’ha desat. L’element torna a ser on era.',
  'lists.item.toast.moveFailedBody': 'Torna-ho a provar d’aquí a un moment.',
  'lists.group.addItem': 'Afegeix un element a {name}',
  'lists.item.field.group': 'Grup',
  'lists.item.field.groupHint':
    'Opcional. Els elements sense grup queden a «Tota la resta».',
  'lists.item.field.groupNone': 'Sense grup',
  'lists.item.field.groupLegacy':
    'Ara és a «{heading}», que encara no és un grup.',
  'lists.items.empty.viewerBody': 'Encara no s’ha afegit res a aquesta llista.',
  'lists.dnd.fallbackName': 'aquest element',
  'lists.dnd.picked': '{name} agafat.',
  'lists.dnd.dropped': '{name} deixat. S’està desant el nou ordre.',
  'lists.dnd.cancelled': 'Cancel·lat. L’ordre no ha canviat.',
  'lists.menu.editItem': 'Edita l’element…',
  'lists.quickAdd.placeholder': 'Escriu un element i prem Retorn',
  'lists.quickAdd.aria': 'Afegeix un element a aquesta llista',
  'lists.quickAdd.detailsHint': 'Afegeix amb pes, grup o responsable',
  'lists.quickAdd.detailsAria': 'Afegeix un element amb tots els detalls',
  'lists.show': 'Mostra',
  'lists.priority.high': 'Alta',
  'lists.action.add': 'Afegeix',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} element',
    many: '{count} elements',
    other: '{count} elements',
  },
  'lists.template.copiedIn': {
    one: '{count} element copiat, a punt per marcar.',
    many: '{count} elements copiats, a punt per marcar.',
    other: '{count} elements copiats, a punt per marcar.',
  },
  'lists.remove.listBody': {
    one: 'La llista i el seu {count} element surten d’aquest viatge. Les plantilles desades no es toquen.',
    many: 'La llista i els seus {count} elements surten d’aquest viatge. Les plantilles desades no es toquen.',
    other:
      'La llista i els seus {count} elements surten d’aquest viatge. Les plantilles desades no es toquen.',
  },

  'lists.item.dialog.body':
    'Tot és opcional menys el nom: el pes fa que el total de la maleta sigui real i el grup posa l’element sota un encapçalament.',
  'lists.template.dialogBody':
    'Una plantilla és una llista que el teu espai ha conservat. Aplicar-la la copia com a llista nova en aquest viatge; l’original queda intacte.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Vols eliminar «{name}»?',
  actionsFor: 'Accions per a {name}',
  'lists.dnd.reorder': 'Reordena {name}',
  'lists.action.untickItem': 'Desmarca {name}',
  'lists.action.tickOffItem': 'Marca {name}',
  'lists.item.assignAria': 'Assigna {name} a algú',
  'lists.item.reassignAria': '{item} és de {owner}: reassigna-ho',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Posa-li a aquesta reserva un nom que reconeguis en una llista.',
  'error.titleLong': 'Mantén el nom per sota de 160 caràcters.',
  'book.error.required': 'A aquesta reserva li falta: {field}.',
  'book.error.timeNeedsDate': 'Una hora necessita el dia en què cau.',
  'book.error.endTimeNeedsDate': 'Una hora de fi necessita el dia en què cau.',
  'book.error.endsBeforeStart': 'Això acaba abans de començar.',
  'book.fieldName.checkInDay': 'dia d’entrada',
  'book.fieldName.checkOutDay': 'dia de sortida',
  'book.stay.pickDay': 'Tria un dia',
  'book.stay.nights': {
    one: '{count} nit',
    many: '{count} nits',
    other: '{count} nits',
  },
  'book.stay.range': 'del {from} al {to}',
  'book.stay.label': 'Estada',
  'book.remove.keepsNights':
    'Les nits es queden al viatge. Només s’elimina la reserva.',
  'book.menu.removeWithStay': 'Elimina la reserva i l’estada',
  'book.removeStay.body': 'S’eliminen la reserva i les nits que paga.',
  'book.toast.stayRemoved': 'Reserva i estada eliminades',
  'book.error.endTimeBeforeStart': 'L’hora de fi és anterior a la d’inici.',
  'book.error.guests': 'El nombre de persones ha de ser un enter fins a 1000.',
  'error.price': 'Aquest import no el sabem llegir.',
  'book.error.url': 'Un enllaç ha de començar per http:// o https://.',
  'book.error.confirmationLong':
    'Aquest número de confirmació és massa llarg per desar-lo.',
  'book.error.stopGone': 'Aquesta parada ja no és en aquest viatge.',
  'book.ledger.unlinked':
    'La línia de cost d’aquesta reserva es quedarà als costos del viatge, però ja no hi estarà vinculada.',
  'book.ledger.updated':
    'La línia de cost d’aquesta reserva passarà a {money}.',
  'book.ledger.needsDate':
    'Dona una data a aquesta reserva i el seu cost s’afegirà als costos del viatge.',
  'book.ledger.added':
    'S’afegirà una línia de {money} als costos d’aquest viatge.',
  'book.fieldName.provider': 'operador',
  'book.fieldName.location': 'lloc',
  'book.fieldName.confirmationNumber': 'número de confirmació',
  'book.fieldName.link': 'enllaç',
  'book.fieldName.date': 'data',
  'book.fieldName.time': 'hora',
  'book.fieldName.endDate': 'data de fi',
  'book.fieldName.endTime': 'hora de fi',
  'book.fieldName.guests': 'nombre de persones',
  'book.fieldName.price': 'preu',
  'book.fieldName.stop': 'parada',
  'book.field.stop': 'Parada vinculada',
  'book.field.stopHint': 'A quina parada del pla correspon aquesta reserva.',
  'book.field.stopHintEmpty':
    'Afegeix primer un lloc a un dia i després hi podràs vincular aquesta reserva',
  'book.field.stopPlaceholder': 'Sense parada',
  'book.field.stopSearch': 'Cerca parades i dies',
  'book.field.stopEmpty': 'Cap parada coincideix',
  'book.ledger.splitStale.title': 'Desat, però el repartiment ja no quadra',
  'book.ledger.splitStale.body':
    'La reserva i el nou preu s’han desat, però el repartiment d’aquesta despesa no ha pogut seguir el nou total. Obre la despesa a Despeses i corregeix el repartiment.',
  'book.action.done': 'Fet',
  'book.copyConfirmation': 'el número de confirmació de {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Vol',
  'transports.mode.train': 'Tren',
  'transports.mode.bus': 'Autobús',
  'transports.mode.ferry': 'Ferri',
  'transports.mode.car': 'Cotxe',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Transport',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tramvia',
  'transports.mode.bike': 'Bici',
  'transports.mode.walk': 'A peu',
  'transports.mode.other': 'Altre',
  'transports.mode.fallback': 'Trajecte',
  'transports.rank.earliest': 'Arribada més aviat',
  'transports.rank.fewestChanges': 'Menys transbordaments',
  'transports.connection.findStop': 'Cerca una parada',
  'transports.connection.findStopSearch': 'BCN, Sants, Barcelona…',
  'transports.connection.findStopEmpty':
    'Cap parada amb aquest nom al catàleg.',
  'transports.connection.hideStops': 'Amaga les parades',
  'transports.connection.seeStops': 'Mostra les parades',
  'transports.connection.saving': 'Desant la connexió',
  'transports.connection.use': 'Tria aquesta',
  'transports.connection.onFoot': 'A peu',
  'transports.connection.service': 'Servei',
  'transports.connection.direct': 'directe',
  'transports.connection.changes': {
    one: '{changes} transbordament',
    many: '{changes} transbordaments',
    other: '{changes} transbordaments',
  },
  'transports.connection.tooLong':
    'Aquesta connexió té més de {max} trams, més del que cap en un sol registre de viatge. Cerca un salt més curt i registra la resta a part.',
  'transports.connection.refusal.ceiling': 'No queden cerques aquest mes',
  'transports.connection.refusal.unconfigured':
    'La cerca de connexions està desactivada en aquest desplegament',
  'transports.connection.refusal.provider': 'El servei d’horaris no ha respost',
  'transports.connection.refusal.plan':
    'La cerca de connexions no entra en aquest pla',
  'transports.connection.refusal.planBody':
    'Canvia de pla per consultar horaris des de dins d’un viatge. Un trajecte sempre es pot anotar a mà.',
  'transports.connection.refusal.ceilingBody':
    'La quota mensual de {ceiling} s’ha exhaurit i es renova l’u del mes que ve. Un trajecte sempre es pot anotar a mà.',
  'transports.connection.refusal.unconfiguredBody':
    'Aquí no hi ha cap servei d’horaris configurat, així que no s’ha cercat res. Anota el trajecte a mà.',
  'transports.connection.refusal.providerBody':
    'No ha tornat res per mostrar. Torna-ho a provar d’aquí a un moment, o anota el trajecte a mà.',
  'transports.connection.invitation':
    'Dues parades i una data, i els horaris responen. No es desa res fins que en triïs una.',
  'transports.connection.empty':
    'No s’ha trobat cap connexió entre aquestes dues parades en aquesta data. Prova una estació veïna o amplia el filtre de modes.',
  'transports.connection.credit': "Dades d'horaris de",
  'transports.connection.searchFailed': 'La cerca no s’ha fet',
  'transports.connection.searchFailedBody':
    'Torna-ho a provar d’aquí a un moment.',
  'transports.connection.saved': 'Connexió desada',
  'transports.connection.replaced': 'Ruta substituïda',
  'transports.connection.replacedBody':
    'El codi de reserva i el seient queden intactes.',
  'transports.connection.saveFailed': 'La connexió no s’ha desat',
  'transports.connection.saveError': 'Això no s’ha desat',
  'transports.connection.fromHint':
    'Tria una parada — a un horari se li pregunta on, no com es diu.',
  'transports.connection.toHint': 'Tria una parada del catàleg.',
  'transports.connection.timeHint':
    'Un horari respon amb les properes sortides, així que això decideix quines.',
  'transports.connection.onlyModes': 'Només aquests modes',
  'transports.connection.searching': 'Cercant als horaris',
  'transports.connection.search': 'Cerca connexions',
  'transports.connection.title': 'De {from} a {to}',
  'transports.status.idea': 'Idea',
  'transports.status.pending': 'Pendent',
  'transports.status.confirmed': 'Confirmat',
  'transports.status.completed': 'Fet',
  'transports.status.cancelled': 'Anul·lat',
  'transports.end.fromAirport': 'Aeroport de sortida',
  'transports.end.toAirport': 'Aeroport d’arribada',
  'transports.end.fromPort': 'Port de sortida',
  'transports.end.toPort': 'Port d’arribada',
  'transports.end.fromStation': 'Estació de sortida',
  'transports.end.toStation': 'Estació d’arribada',
  'transports.end.from': 'Des de',
  'transports.end.to': 'Fins a',
  'transports.end.pickUp': 'Recollida',
  'transports.end.dropOff': 'Devolució',
  'transports.end.departureDay': 'Dia de sortida',
  'transports.end.arrivalDay': 'Dia d’arribada',
  'transports.end.pickUpDay': 'Dia de recollida',
  'transports.end.returnDay': 'Dia de devolució',
  'transports.dayNumber': 'Dia {n}',
  'transports.error.titleEmpty':
    'Posa-li a aquest trajecte un nom que reconeguis en una llista.',
  'transports.error.date': 'Una data s’escriu AAAA-MM-DD.',
  'transports.error.time': 'Una hora s’escriu HH:MM en format de 24 hores.',
  'transports.error.departureNeedsDate':
    'Una hora de sortida necessita el dia en què cau.',
  'transports.error.arrivalNeedsDate':
    'Una hora d’arribada necessita el dia en què cau.',
  'transports.error.code': 'Un codi té de 2 a 8 lletres o dígits.',
  'transports.error.distance':
    'Una distància és un nombre de quilòmetres, fins a 100.000.',
  'transports.error.arrivesBeforeDeparts':
    'Aquest trajecte arriba abans de sortir.',
  'transports.error.timingHint':
    'Mou-ne un dels dos perquè el trajecte es pugui agafar de debò.',
  'transports.error.arrivalDayBeforeDeparture':
    'El dia d’arribada és anterior al dia de sortida.',
  'transports.error.returnDayBeforePickUp':
    'El dia de devolució és anterior al dia de recollida.',
  'transports.field.noDay': 'Encara sense dia',
  'transports.fill.legend': 'Com omplir això',
  'transports.fill.manual': 'Escriu-ho tu',
  'transports.fill.searchAgain': 'Torna a cercar',
  'transports.fill.search': 'Cerca connexions',
  'transports.chain.unsplit': 'Torna a deixar-ho com un sol viatge',
  'transports.field.arrivalDayHint':
    'Un viatge que arriba l’endemà al matí ho diu aquí.',
  'transports.chain.splitHint':
    'Transbord pel camí? Anota cada part amb el seu número de servei, andana, seient i hores.',
  'transports.chain.split': 'Divideix en trams',
  'transports.chain.stopNumber': 'parada {n}',
  'transports.chain.change': 'Transbord {n}',
  'transports.chain.removeStation': 'Elimina {label}',
  'transports.chain.findStation': 'Cerca un aeroport o una estació',
  'transports.chain.findStationFor':
    'Cerca un aeroport o una estació per a {label}',
  'transports.chain.findPlaceholder': 'BCN, el Prat, Barcelona…',
  'transports.chain.findEmpty':
    'Cap coincidència — escriu la parada tu mateix a sota.',
  'transports.chain.stopLabel': 'Parada',
  'transports.chain.stopPlaceholder': 'Barcelona Sants',
  'transports.chain.timezoneHint': 'A quin rellotge va aquesta parada',
  'transports.chain.timezoneAt': 'Fus horari a {label}',
  'transports.chain.timezonePlaceholder': 'Sense indicar',
  'transports.chain.timezoneSearch': 'Tòquio, Lisboa, UTC…',
  'transports.chain.acrossClocks': '{gap} entre dos rellotges',
  'transports.chain.addStopAfter': 'Afegeix una parada després de {label}',
  'transports.chain.servicePlaceholder': 'AVE 3092',
  'transports.chain.leaves': 'Surt de {label}',
  'transports.chain.reaches': 'Arriba a {label}',
  'transports.chain.dayOfLeg': '{label} del tram {n}',
  'transports.chain.formError': 'Aquesta cadena no es pot desar',
  'transports.chain.atCap':
    'Una cadena admet com a màxim {max} trams — és un límit del que pot carregar un desat, no de quants transbordaments pot tenir un viatge.',
  'transports.chain.hint':
    'Afegeix una parada a qualsevol tram per registrar un canvi de tren, i cada tram manté el seu número de servei, andana i seient.',
  'transports.field.timezone': 'Fus horari',
  'transports.field.platform': 'Andana',
  'transports.chain.legNumber': 'Tram {n}',
  'transports.chain.platform': 'Andana {value}',
  'transports.chain.seat': 'Seient {value}',
  'transports.chain.error.stopName':
    'Cada parada necessita un nom — aquí és on fas transbord.',
  'transports.chain.error.stopNameLong':
    'El nom d’una parada ha de tenir menys de 200 caràcters.',
  'transports.chain.error.timezone': 'Tria un fus horari de la llista.',
  'transports.chain.error.tooManyLegs':
    'Una cadena admet com a màxim {max} trams.',
  'transports.bookingRefFor': 'la referència de reserva de {title}',
  'transports.doorToDoor': 'Són {gap} de porta a porta.',
  'transports.title.fromTo': '{operator} de {from} a {to}',
  'transports.title.from': '{operator} des de {from}',
  'transports.title.to': '{operator} cap a {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'No hi ha hores per comparar',
  'transports.junction.unknown.detail':
    'Posa data i hora als dos trajectes i aquesta connexió es comprovarà per tu.',
  'transports.junction.impossible.headline':
    'Surt {gap} abans que arribi el trajecte anterior',
  'transports.junction.impossible.detail':
    '«{to}» surt abans que arribi «{from}», així que no es poden agafar tots dos. Mou-ne un.',
  'transports.junction.tight.headline': '{gap} per enllaçar',
  'transports.junction.tight.detail':
    'Per a {mode} normalment cal una {required}. Aquest va just.',
  'transports.junction.tight.detailAt':
    'Per a {mode} a {place} normalment cal una {required}. Aquest va just.',
  'transports.junction.ok.headline': '{gap} de marge',
  'transports.junction.ok.detail':
    'Arriba a {landing} però el trajecte següent surt de {boarding}: caldrà travessar.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Nota compartida',
  'collab.note.toast.sharedBody': 'Tothom del viatge ja la veu.',
  'collab.note.toast.shareFailed': 'La nota no s’ha compartit',
  'collab.note.toast.updated': 'Nota actualitzada',
  'collab.note.toast.updateFailed': 'La nota no s’ha actualitzat',
  'collab.note.dialog.editTitle': 'Edita aquesta nota',
  'collab.note.dialog.addTitle': 'Nota compartida nova',
  'collab.note.dialog.body':
    'Restaurants recomanats, normes de visat, el codi del portal: tot allò que el viatge sencer ha de recordar, en un sol lloc.',
  'collab.note.field.title': 'Títol',
  'collab.note.field.titlePlaceholder': 'Codi del portal',
  'collab.note.field.body': 'Nota',
  'collab.note.field.bodyPlaceholder':
    '4821 i després el coixinet. La caixa de claus és a l’esquerra de la porta.',
  'collab.note.field.categoryHint':
    'Agrupa el tauler sota un filtre. Opcional.',
  'collab.note.field.categoryPlaceholder': 'Logística',
  'collab.note.field.pin': 'Fixa a dalt del tauler',
  'collab.note.field.pinHint':
    'Les notes fixades van primer, s’hi afegeixi el que s’hi afegeixi.',
  'collab.note.action.saving': 'S’està desant la nota',
  'collab.note.action.save': 'Desa la nota',
  'collab.note.action.share': 'Comparteix la nota',
  'collab.poll.toast.opened': 'Votació oberta',
  'collab.poll.toast.openedBody': 'Tothom del viatge ja pot votar.',
  'collab.poll.toast.openFailed': 'La votació no s’ha obert',
  'collab.poll.dialog.addTitle': 'Votació nova',
  'collab.poll.field.question': 'Pregunta',
  'collab.poll.field.questionPlaceholder': 'On sopem l’última nit?',
  'collab.poll.field.optionsLegend': 'Opcions de vot',
  'collab.poll.field.option': 'Resposta {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Una altra resposta',
  'collab.poll.action.addOption': 'Afegeix una resposta',
  'collab.poll.action.removeOption': 'Elimina la resposta {n}',
  'collab.poll.field.multi': 'Permet triar-ne més d’una',
  'collab.poll.field.multiHint':
    'Desactivat vol dir un vot per persona, i canviar d’opinió el mou.',
  'collab.poll.action.opening': 'S’està obrint la votació',
  'collab.poll.action.open': 'Obre la votació',
  'collab.poll.error.tooFew':
    'Una votació necessita com a mínim dues coses per triar.',
  'collab.poll.error.duplicate':
    'Dues respostes diuen el mateix. Dona a cadascuna la seva redacció.',
  'collab.presence.viewingNow': 'ho estan veient ara',
  'collab.presence.unnamed': 'Membre sense nom',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} pestanya oberta',
    many: '{name} — {count} pestanyes obertes',
    other: '{name} — {count} pestanyes obertes',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Hi estic d’acord',
  'collab.reaction.love': 'M’encanta',
  'collab.reaction.funny': 'Divertit',
  'collab.reaction.celebrate': 'Celebrem-ho',
  'collab.reaction.thanks': 'Gràcies',
  'collab.reaction.looking': 'Ho miro',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, tu inclòs',
  'collab.thread.today': 'Avui',
  'collab.thread.emptyBody':
    'Tothom d’aquest viatge comparteix un sol fil. Les decisions que es prenen aquí es queden amb el viatge en lloc de dispersar-se pels xats de grup.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Enceta la conversa',
  'collab.thread.loadOlder': 'Carrega els missatges anteriors',
  'collab.thread.loadingOlder': 'Carregant els missatges anteriors',
  'collab.thread.loadOlderFailed':
    "No s'han pogut carregar els missatges anteriors",
  'collab.thread.retry': 'Torna-ho a provar',
  'collab.thread.start': 'Aquí comença la conversa',
  'collab.thread.loadedEarlier': {
    one: "S'ha carregat {earlier} missatge anterior",
    many: "S'han carregat {earlier} missatges anteriors",
    other: "S'han carregat {earlier} missatges anteriors",
  },
  'collab.thread.newFrom': 'Missatge nou de {name}',
  'collab.thread.newMany': {
    one: '{new} missatge nou',
    many: '{new} missatges nous',
    other: '{new} missatges nous',
  },
  'collab.toast.reactionFailed': 'La reacció no s’ha desat',
  'collab.toast.messageDeleted': 'Missatge eliminat',
  'collab.toast.deleteFailed': 'El missatge no s’ha eliminat',
  'collab.toast.notSent': 'No s’ha enviat',
  'collab.toast.notSentBody':
    'El missatge no s’ha pogut enviar. Torna-ho a provar d’aquí a un moment.',
  'collab.toast.messageUpdated': 'Missatge actualitzat',
  'collab.toast.editFailed': 'El canvi no s’ha desat',
  'collab.message.deleteTitle': 'Vols eliminar aquest missatge?',
  'collab.message.deleteBody':
    'El text desapareix del fil. Les respostes es queden on són.',
  'collab.message.delete': 'Elimina el missatge',
  'collab.message.reply': 'Respon',
  'collab.message.menuEdit': 'Edita el missatge…',
  'collab.message.react': 'Reacciona a aquest missatge',
  'collab.message.edited': 'editat',
  'collab.message.actionsFor': 'Accions per al missatge de {name}',
  'collab.compose.editingYours': 'Estàs editant el teu missatge',
  'collab.compose.replyingTo': 'Responent a {name}',
  'collab.compose.cancelReply': 'Cancel·la la resposta',
  'collab.compose.cancelEdit': 'Cancel·la l’edició',
  'collab.compose.placeholder': 'Escriu al viatge',
  'collab.compose.placeholderText': 'Digues alguna cosa al grup…',
  'collab.compose.editPlaceholder': 'Edita el teu missatge',
  'collab.compose.editPlaceholderText': 'Canvia el que has dit…',
  'collab.compose.send': 'Envia el missatge',
  'collab.compose.savingEdit': 'S’està desant el canvi',
  'collab.compose.save': 'Desa',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Prem Enter per enviar, o Maj i Enter per afegir una línia nova.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Prem Escape per cancel·lar.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Fes servir el botó d’enviar per enviar el missatge.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Torna-ho a provar',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Els canvis continuen al quadre de text. Comprova la connexió i torna-ho a provar.',
  'collab.hint.sends': 'envia',
  'collab.hint.addsLine': 'afegeix una línia',
  'collab.hint.cancels': 'cancel·la',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Nota eliminada',
  'collab.toast.noteRemoveFailed': 'La nota no s’ha eliminat',
  'collab.notes.empty.title': 'No hi ha notes compartides',
  'collab.notes.empty.body':
    'Restaurants recomanats, normes de visat, el codi del portal: tot allò que el viatge sencer ha de recordar.',
  'collab.notes.empty.action': 'Escriu la primera nota',
  'collab.note.menu.edit': 'Edita la nota…',
  'collab.note.menu.unpin': 'Deixa de fixar',
  'collab.note.menu.pin': 'Fixa a dalt',
  'collab.note.remove': 'Elimina la nota',
  'collab.note.removeBody':
    'La nota desapareix del tauler per a tothom del viatge.',
  'collab.note.new': 'Nota nova',
  'collab.poll.toast.voteFailed': 'El teu vot no s’ha desat',
  'collab.poll.toast.voteFailedBody': 'El recompte no ha canviat.',
  'collab.poll.toast.closed': 'Votació tancada',
  'collab.poll.toast.closeFailed': 'La votació no s’ha tancat',
  'collab.poll.toast.removed': 'Votació eliminada',
  'collab.poll.toast.removeFailed': 'La votació no s’ha eliminat',
  'collab.polls.heading': 'Votacions',
  'collab.polls.empty.title': 'No hi ha votacions obertes',
  'collab.polls.empty.body':
    "Quan el grup no es posa d'acord en un restaurant, sotmeteu-ho a votació i deixeu que la resposta es resolgui sola.",
  'collab.polls.empty.action': 'Pregunta-ho al grup',
  'collab.poll.menu.close': 'Tanca la votació',
  'collab.poll.remove': 'Elimina la votació',
  'collab.poll.removeTitle': 'Vols eliminar aquesta votació?',
  'collab.poll.actionsFor': 'Accions per a la votació «{question}»',
  'collab.badge.pinned': 'Fixada',
  'collab.badge.closed': 'Tancada',
  'collab.badge.open': 'Oberta',
  'collab.badge.multi': 'Tria diverses',
  'collab.badge.leading': 'Va al davant',
  'collab.poll.removeBody': {
    one: '«{question}» i el seu {count} vot desapareixen per a tothom.',
    many: '«{question}» i els seus {count} vots desapareixen per a tothom.',
    other: '«{question}» i els seus {count} vots desapareixen per a tothom.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} de {count} vot',
    many: '{label} — {votes} de {count} vots',
    other: '{label} — {votes} de {count} vots',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} de {count} vot, el teu inclòs',
    many: '{label} — {votes} de {count} vots, el teu inclòs',
    other: '{label} — {votes} de {count} vots, el teu inclòs',
  },
  'collab.poll.voteCount': {
    one: '{count} vot',
    many: '{count} vots',
    other: '{count} vots',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'No s’han pogut carregar els fitxers',
  'files.page.empty': 'Encara no hi ha fitxers adjunts',
  'files.page.summary': '{files} · {size} en aquest viatge',
  'files.page.thisTrip': 'Aquest viatge',
  'files.page.workspaceStorage': 'Emmagatzematge de l’espai de treball',
  'files.page.photosCaption': 'Imatges d’aquest viatge',
  'files.page.documents': 'Bitllets i rebuts',
  'files.page.documentsCaption':
    'A punt per al control fronterer i la comptabilitat',
  'files.count.filtered': '{shown} de {total}',
  'files.storage.meter': '{used} de {limit}',
  'files.storage.meterUnlimited': '{used} d’emmagatzematge il·limitat',
  'files.storage.ofLimit': 'de {limit}',
  'files.storage.percentUsed': '{percent} % utilitzat',
  'files.storage.unlimited': 'sense límit',
  'files.error.missingTripFile': 'Aquest fitxer no forma part del viatge.',
  'files.error.missingCopy': 'Falta la còpia desada d’aquest fitxer.',
  'files.reject.empty': '«{name}» és buit i no hi ha res per desar.',
  'files.reject.tooLarge':
    '«{name}» ocupa {size}. El límit per fitxer és de {limit}.',
  'files.reject.unsupportedType':
    'Aquest espai de treball no admet el tipus de fitxer de «{name}». Prova un PDF, una imatge, un document o un fitxer de calendari.',
  'files.reject.quota':
    'Desar «{name}» requereix {size}, però només queden {remaining} dels {limit} del teu pla. Suprimeix un fitxer o passa a un pla superior.',
  'files.count.attached': {
    one: '{count} fitxer',
    many: '{count} fitxers',
    other: '{count} fitxers',
  },
  'files.kind.document': 'Document',
  'files.kind.photo': 'Foto',
  'files.kind.ticket': 'Entrada',
  'files.kind.receipt': 'Rebut',
  'files.kind.map': 'Mapa',
  'files.kind.other': 'Altre',
  'files.kindChoice.ticket': 'Entrada o passi',
  'files.kindChoice.map': 'Mapa o ruta',
  'files.toast.removed': 'Fitxer eliminat',
  'files.toast.removeFailed': 'El fitxer no s’ha eliminat',
  'files.toast.downloadFailed': 'La baixada no ha arrencat',
  'files.toast.gone':
    'Aquest fitxer ja no està disponible en aquesta pestanya.',
  'files.toast.uploadFailed': 'La pujada ha fallat. Torna-ho a provar.',
  'files.toast.updated': 'Fitxer actualitzat',
  'files.toast.updateFailed': 'El fitxer no s’ha actualitzat',
  'files.storage.full':
    'Aquest espai de treball s’ha quedat sense emmagatzematge',
  'files.storage.used':
    'Se’n fan servir {used} de {limit}. Elimina un fitxer de sota, o puja de pla, abans d’afegir res més.',
  'files.storage.perFile': 'fins a {size} cadascun',
  'files.action.add': 'Afegeix fitxers',
  'files.action.choose': 'Tria fitxers',
  'files.action.upload': 'Puja els fitxers',
  'files.places.title': 'Fitxer de llocs',
  'files.places.description':
    'Descarrega els llocs d’aquest viatge en GeoJSON o GPX. GPX inclou només llocs amb coordenades vàlides; GeoJSON conserva tots els llocs.',
  'files.places.action': 'Descarrega els llocs (.geojson)',
  'files.places.gpxAction': 'Descarrega els llocs (.gpx)',
  'files.places.gpxDone':
    'GPX descarregat. Llocs omesos sense coordenades vàlides: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX descarregat sense punts. S’han omès tots els llocs per manca de coordenades vàlides: {formattedCount}.',
  'files.places.empty': 'Afegeix llocs a aquest viatge per descarregar-los.',
  'files.places.error':
    'No hem pogut preparar el fitxer de llocs. Torna-ho a provar.',
  'files.places.pending': 'S’està preparant el fitxer de llocs…',
  'files.places.done': 'S’ha descarregat el fitxer de llocs.',
  'files.calendar.live.action': 'Enllaç de calendari actualitzat',
  'files.calendar.live.title': 'Enllaç de calendari actualitzat',
  'files.calendar.warning':
    'Qualsevol persona amb aquest enllaç pot llegir els llocs, horaris, adreces i notes del viatge sense compte. Protegeix-lo com una contrasenya.',
  'files.calendar.enable.action': 'Crea un enllaç',
  'files.calendar.link.once':
    'Copia’l ara - només el mostrem una vegada. Si el perds, crea un enllaç nou; l’antic deixarà de funcionar.',
  'files.calendar.link.address': 'Adreça de l’enllaç',
  'files.calendar.link.copy': 'Copia l’enllaç',
  'files.calendar.link.copied': 'Enllaç copiat',
  'files.calendar.link.copyFailed':
    'No s’ha pogut copiar. Selecciona l’adreça i copia-la manualment.',
  'files.calendar.link.open': 'Obre a l’aplicació de calendari',
  'files.calendar.link.google': 'Afegeix a Google Calendar',
  'files.calendar.link.outlook': 'Afegeix a l’Outlook',
  'files.calendar.link.done': 'Fet',
  'files.calendar.link.stays':
    'Els números de confirmació, preus i fitxers es queden a planned.travel.',
  'files.calendar.freshness':
    'Les aplicacions de calendari poden trigar unes quantes hores, de vegades més, a mostrar un canvi.',
  'files.calendar.state.on': 'L’enllaç de calendari està activat',
  'files.calendar.state.lastFetched':
    'Un calendari ha consultat aquest enllaç per darrera vegada {when}',
  'files.calendar.state.neverFetched': 'Encara no s’ha consultat',
  'files.calendar.rotate.action': 'Crea un enllaç nou',
  'files.calendar.rotate.confirmTitle': 'Vols crear un enllaç nou?',
  'files.calendar.rotate.confirmBody':
    'L’enllaç antic deixa de funcionar ara. Els calendaris que el fan servir deixen d’actualitzar-se fins que els proporcionis l’enllaç nou.',
  'files.calendar.rotate.busy': 'S’està creant un enllaç nou…',
  'files.calendar.error.rotate':
    'No hem pogut confirmar que s’hagi creat un enllaç nou. L’estat actual es mostra a continuació; torna-ho a provar si cal.',
  'files.calendar.rotate.confirm': 'Crea un enllaç nou',
  'files.calendar.off.action': 'Desactiva',
  'files.calendar.off.confirmTitle':
    'Vols desactivar aquest enllaç de calendari?',
  'files.calendar.off.confirmBody':
    'L’enllaç deixa de funcionar immediatament. Els calendaris conserven els esdeveniments rebuts, però deixen d’actualitzar-los.',
  'files.calendar.off.confirm': 'Desactiva',
  'files.calendar.off.busy': 'S’està desactivant…',
  'files.calendar.closeGuard.title': 'Vols tancar sense copiar l’enllaç?',
  'files.calendar.closeGuard.body':
    'No el podem tornar a mostrar. Hauràs de crear-ne un altre.',
  'files.calendar.closeGuard.confirm': 'Tanca igualment',
  'files.calendar.closeGuard.cancel': 'Mantén obert',
  'files.calendar.error.enable':
    'No s’ha pogut confirmar la creació de l’enllaç. L’estat actual es mostra a sota. Si està activat però no l’has vist, desactiva’l i torna’l a crear.',
  'files.calendar.error.off':
    'No s’ha pogut confirmar la desactivació de l’enllaç. L’estat actual es mostra a sota; torna-ho a provar si cal.',
  'files.calendar.error.load':
    'No s’ha pogut comprovar l’enllaç de calendari d’aquest viatge. Torna-ho a provar.',
  'files.calendar.retry': 'Torna-ho a provar',
  'files.calendar.off.confirmBodyUnused':
    'Aquest enllaç encara no s’ha fet servir. Deixa de funcionar immediatament.',
  'files.calendar.link.fallback':
    'Si no el pots afegir des del telèfon, obre aquesta pàgina en un ordinador.',
  'files.calendar.link.newTab': 's’obre en una pestanya nova',
  'files.calendar.title': 'Calendari',
  'files.calendar.description':
    'Porta aquest viatge a l’aplicació de calendari que ja fas servir.',
  'files.calendar.download.action': 'Baixa el fitxer de calendari (.ics)',
  'files.calendar.download.hint':
    'Una instantània del viatge tal com és ara. No s’actualitza.',
  'files.calendar.undated':
    'Aquest viatge encara no té dates, així que només hi apareixeran les reserves i els trajectes amb data.',
  'files.calendar.download.error':
    'No hem pogut preparar el fitxer. Torna-ho a provar.',
  'files.calendar.timesNote':
    'Els trajectes amb fus horari es mostren al mateix moment a tot arreu. La resta es mostra a l’hora prevista, estigui on estigui el teu calendari.',
  'files.drop.active': 'Deixa-ho anar per pujar',
  'files.drop.pasteHint': 'enganxa una imatge o captura de pantalla copiada',
  'files.reject.blockedType':
    '«{name}» no s’ha afegit: aquí no es desen fitxers XML ni SVG comprimits, per seguretat. Desa’l com a PDF o com a imatge i afegeix això en lloc seu.',
  'files.drop.idle': 'Arrossega fitxers aquí',
  'files.empty.title': 'No hi ha fitxers en aquest viatge',
  'files.empty.body':
    'Tot allò que altrament hauries de remenar en una safata d’entrada al taulell de facturació és aquí, lligat al viatge a què pertany.',
  'files.empty.hint':
    'Targetes d’embarcament, confirmacions d’hotel, entrades, documents d’assegurança i els rebuts que avalen les teves despeses.',
  'files.heading': 'Adjunts',
  'files.tableCaption': 'Fitxers adjunts a aquest viatge',
  'files.menu.download': 'Baixa',
  'files.menu.rename': 'Canvia el nom i descriu…',
  'files.menu.remove': 'Elimina el fitxer',
  'files.remove.body':
    'El fitxer s’esborra de l’emmagatzematge i també del viatge, i s’alliberen {size}. Això no es pot desfer.',
  'files.queue.clear': 'Neteja els acabats',
  'files.column.file': 'Fitxer',
  'files.column.size': 'Mida',
  'files.column.addedBy': 'Afegit per',
  'files.column.when': 'Quan',
  'files.status.uploaded': 'Pujat',
  'files.status.failed': 'Fallit',
  'files.status.cancelled': 'Cancel·lat',
  'files.status.uploading': 'Pujant',
  'files.status.waiting': 'Esperant',
  'files.error.nameEmpty': 'Un fitxer necessita un nom pel qual el trobis.',
  'files.field.kindHint':
    'Decideix sota quin filtre es col·loca i quin símbol rep.',
  'files.field.kindAria': 'Tipus de fitxer',
  'files.field.description': 'Descripció',
  'files.field.descriptionPlaceholder':
    'Pòlissa d’assegurança — cobreix tot el grup, línia de sinistres a la pàgina 2.',
  'files.dialog.title': 'Detalls del fitxer',
  'files.action.saving': 'S’està desant el fitxer',
  'files.action.save': 'Desa els detalls',
  'files.queue.someFailed': {
    one: '{count} fitxer no s’ha pujat. El motiu és a cada fila: res més del lot no s’ha vist afectat.',
    many: '{count} fitxers no s’han pujat. El motiu és a cada fila: res més del lot no s’ha vist afectat.',
    other:
      '{count} fitxers no s’han pujat. El motiu és a cada fila: res més del lot no s’ha vist afectat.',
  },

  'files.action.cancelUploadOf': 'Cancel·la la pujada de {name}',
  'files.action.dismissOf': 'Descarta {name}',
  'files.status.downloadingOf': 'S’està baixant {name}',
  'files.status.uploadingOf': 'S’està pujant {name}',
  'files.status.uploadingCount': {
    one: 'S’està pujant {count} fitxer',
    many: 'S’estan pujant {count} fitxers',
    other: 'S’estan pujant {count} fitxers',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - generat el {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Exportació preparada: {title}',
  'files.export.email.body': {
    one: 'La teva exportació de {title} està preparada. Es conserva durant {count} dia.',
    many: 'La teva exportació de {title} està preparada. Es conserva durant {count} dies.',
    other:
      'La teva exportació de {title} està preparada. Es conserva durant {count} dies.',
  },
  'files.export.email.action': 'Ves a l’exportació',
  'files.export.email.text': '{body}\n\n{limit}\n\nVes a l’exportació: {url}',
  'files.export.limit': {
    one: 'Un viatge conserva la seva {count} exportació més recent.',
    many: 'Un viatge conserva les seves {count} exportacions més recents.',
    other: 'Un viatge conserva les seves {count} exportacions més recents.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Exporta el viatge',
  'files.export.description':
    'Una còpia imprimible del viatge: dies, parades, reserves, transport i allotjaments. Lliura-la a algú que no tingui compte.',
  'files.export.kept': {
    one: 'Cada exportació es conserva durant {count} dia.',
    many: 'Cada exportació es conserva durant {count} dies.',
    other: 'Cada exportació es conserva durant {count} dies.',
  },
  'files.export.empty.title': 'Encara no hi ha exportacions',
  'files.export.empty.body':
    'Fes una còpia imprimible del viatge per enviar-la a algú que no tingui compte.',
  'files.export.empty.bodyViewer':
    'El propietari o un editor del viatge en pot fer una.',
  'files.export.format.pdf': 'Fitxer PDF',
  'files.export.format.html': 'Pàgina imprimible',
  'files.export.artifact': 'Exportació del viatge, {date}',
  'files.export.download': 'Baixa',
  'files.export.downloadLabelPdf': 'Baixa el PDF fet el {date}',
  'files.export.downloadLabelHtml': 'Baixa la pàgina imprimible feta el {date}',
  'files.export.error.list': 'No s’ha pogut carregar la llista d’exportacions.',
  'files.export.retry': 'Torna-ho a provar',
  'files.export.error.missing':
    'Aquesta exportació ja no es conserva. Exporta el viatge un altre cop.',
  'files.export.error.missingViewer': 'Aquesta exportació ja no es conserva.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Pujada cancel·lada.',
  'files.error.badAnswer':
    'El servidor ha enviat una resposta que aquest navegador no ha sabut llegir.',
  'files.error.connection':
    'La connexió ha caigut durant la pujada. Comprova la xarxa i torna-ho a provar.',
  'files.error.timeout': 'La pujada ha esgotat el temps. Torna-ho a provar.',
  'files.error.refused': 'El servidor ha rebutjat la pujada ({status}).',
  'files.error.downloadShape':
    'La baixada ha tornat en una forma que no hem pogut desar.',
  'files.error.downloadFailed': 'La baixada ha fallat ({status}).',
  'files.toast.uploadedOne': 'Fitxer pujat',
  'files.toast.uploadedManyBody': 'S’han afegit {size} a aquest viatge.',
  'files.toast.failedOne': 'Aquest fitxer no s’ha pujat',
  'files.toast.failedManyBody': 'La cua de sota diu el motiu de cadascun.',
  'files.error.tooMany': {
    one: 'Només es pot afegir {count} fitxer alhora, així que «{name}» s’ha quedat fora. Torna a deixar-lo anar tot sol.',
    many: 'Només es poden afegir {count} fitxers alhora, així que «{name}» s’ha quedat fora. Torna a deixar-lo anar tot sol.',
    other:
      'Només es poden afegir {count} fitxers alhora, així que «{name}» s’ha quedat fora. Torna a deixar-lo anar tot sol.',
  },
  'files.toast.uploadedMany': {
    one: '{count} fitxer pujat',
    many: '{count} fitxers pujats',
    other: '{count} fitxers pujats',
  },
  'files.toast.failedMany': {
    one: '{count} fitxer no s’ha pujat',
    many: '{count} fitxers no s’han pujat',
    other: '{count} fitxers no s’han pujat',
  },

  'files.export.request': 'Exporta el viatge',
  'files.export.includeReferences': 'Inclou els codis de confirmació',
  'files.export.includeReferencesHint':
    'No ho marquis si enviaràs el fitxer a algú de fora de l’espai.',
  'files.export.pending':
    'S’està preparant l’exportació. Pots sortir de la pàgina; el fitxer apareixerà a la llista quan estigui llest.',
  'files.export.slow':
    'Triga més del normal. El fitxer apareixerà aquí quan estigui llest. Si no apareix, torna a exportar.',
  'files.export.refresh': 'Actualitza',
  'files.export.ready': 'L’exportació està llesta',
  'files.export.quota': {
    one: 'S’ha esgotat la quota mensual de {count} exportacions de l’espai. El recompte es reinicia el {date}.',
    many: 'S’ha esgotat la quota mensual de {count} exportacions de l’espai. El recompte es reinicia el {date}.',
    other:
      'S’ha esgotat la quota mensual de {count} exportacions de l’espai. El recompte es reinicia el {date}.',
  },
  'files.export.error.request': 'L’exportació no s’ha iniciat',
  'files.export.error.requestBody':
    'Aquest intent no s’ha comptabilitzat. Torna-ho a provar d’aquí a un moment.',
  'files.export.doc.overview': 'Resum',
  'files.export.doc.timezone': 'Zona horària',
  'files.export.doc.days': 'Dies',
  'files.export.doc.day': {
    one: 'Dia {count} - {date}',
    many: 'Dia {count} - {date}',
    other: 'Dia {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'Dia {count}',
    many: 'Dia {count}',
    other: 'Dia {count}',
  },
  'files.export.doc.dayEmpty': 'Encara no hi ha plans.',
  'files.export.doc.reservations': 'Reserves',
  'files.export.doc.transport': 'Mitjans de transport',
  'files.export.doc.reference': 'Referència {code}',
  'files.export.doc.route': '{from} a {to}',
  'files.export.doc.stays': 'On ens allotgem',
  'files.export.doc.nights': {
    one: 'Nits: {count}',
    many: 'Nits: {count}',
    other: 'Nits: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'No caben tots els dies en un document. Es mostren els primers {count} dies.',
    many: 'No caben tots els dies en un document. Es mostren els primers {count} dies.',
    other:
      'No caben tots els dies en un document. Es mostren els primers {count} dies.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Es mostren els primers {count} de {total}.',
    many: 'Es mostren els primers {count} de {total}.',
    other: 'Es mostren els primers {count} de {total}.',
  },
  'files.export.notify': 'Envia’m un correu quan estigui llest',
  'files.export.viewer':
    'Només els propietaris i editors poden crear una exportació. Pots descarregar les existents.',
  'files.export.jump': 'Ves a les exportacions',
  'files.export.fromLink': 'Des del teu enllaç',
  'files.export.linkGone':
    'Aquesta exportació ja no es conserva. Crea’n una de nova a continuació.',
  'files.export.allowance': {
    one: '{used} de {count} exportació utilitzades aquest mes',
    many: '{used} de {count} exportacions utilitzades aquest mes',
    other: '{used} de {count} exportacions utilitzades aquest mes',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} exportació aquest mes',
    many: '{count} exportacions aquest mes',
    other: '{count} exportacions aquest mes',
  },
  'files.export.linkGoneViewer': 'Aquesta exportació ja no es conserva.',
  'files.calendar.tab.trip': 'Aquest viatge',
  'files.calendar.tab.workspace': 'Els meus viatges',
  'files.calendar.workspace.warning':
    'Qualsevol persona amb aquest enllaç pot llegir sense compte els viatges no arxivats en què participes en aquest espai: els {count} amb les dates d’inici més recents. Els viatges nous apareixen automàticament. Protegeix-lo com una contrasenya.',
  'files.calendar.workspace.nameNote':
    'Aquest enllaç apareix al calendari com a «planned.travel». Canvia-li el nom si en tens més d’un.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Assignació {year}',
  'vacay.allowance.daysLeft': {
    one: 'Queden {value} dia',
    many: 'Queden {value} dies',
    other: 'Queden {value} dies',
  },
  'vacay.allowance.daysOver': {
    one: 'Excedit en {value} dia',
    many: 'Excedit en {value} dies',
    other: 'Excedit en {value} dies',
  },
  'vacay.allowance.progress': 'Dies usats: {used} de {total}',
  'vacay.allowance.tile.days': 'Dies',
  'vacay.allowance.tile.used': 'Usats',
  'vacay.allowance.tile.carried': 'Transferits',
  'vacay.allowance.tile.edit.days': 'Edita els dies, actualment {value}',
  'vacay.allowance.input.days': 'La teva assignació del {year}',
  'vacay.allowance.input.invalid': 'Introdueix un nombre enter del 0 al 365.',
  'vacay.allowance.save': 'Desa',
  'vacay.allowance.cancel': 'Cancel·la',
  'vacay.allowance.saving': 'S’està desant…',
  'vacay.allowance.default.hint':
    'Assignació per defecte. Selecciona-la per definir la teva.',
  'vacay.allowance.saved': 'S’ha desat l’assignació.',
  'vacay.allowance.error.days': {
    one: 'No s’ha pogut desar la teva assignació. El {year} encara mostra {value} dia.',
    many: 'No s’ha pogut desar la teva assignació. El {year} encara mostra {value} dies.',
    other:
      'No s’ha pogut desar la teva assignació. El {year} encara mostra {value} dies.',
  },
  'vacay.allowance.retry': 'Torna-ho a provar',
  'vacay.allowance.tile.edit.carried':
    'Edita els dies transferits, actualment {value}',
  'vacay.allowance.input.carried': 'Dies transferits al {year}',
  'vacay.allowance.carried.from': 'Transferits del {year}',
  'vacay.allowance.carried.opening':
    'Procedents d’abans del {year}. Selecciona per editar.',
  'vacay.allowance.carried.off': 'El trasllat està desactivat',
  'vacay.allowance.carried.wholeDays':
    'Només es transfereixen dies sencers a l’any següent; el mig dia sobrant no.',
  'vacay.allowance.error.derived':
    'Els dies transferits del {year} ara es calculen a partir del {previousYear}, així que no es poden editar.',
  'vacay.allowance.error.carried': {
    one: 'No s’han pogut desar els dies transferits. El {year} encara mostra {value} dia.',
    many: 'No s’han pogut desar els dies transferits. El {year} encara mostra {value} dies.',
    other:
      'No s’han pogut desar els dies transferits. El {year} encara mostra {value} dies.',
  },
  'vacay.allowance.superseded': {
    one: 'Els dies transferits del {year} ara es calculen a partir del {previousYear}. Havies introduït {value} dia.',
    many: 'Els dies transferits del {year} ara es calculen a partir del {previousYear}. Havies introduït {value} dies.',
    other:
      'Els dies transferits del {year} ara es calculen a partir del {previousYear}. Havies introduït {value} dies.',
  },
  'vacay.pending.loading': 'S’està carregant',
  'vacay.error.title': 'No s’ha pogut carregar el planificador de vacances',
  'vacay.year.previous': 'Any anterior',
  'vacay.year.next': 'Any següent',
  'vacay.settings.open': 'Configuració del pla de vacances',
  'vacay.settings.title': 'Configuració del pla de vacances',
  'vacay.settings.description':
    'Com es traslladen els dies no utilitzats i quants dies tens per defecte.',
  'vacay.settings.carryOver':
    'Trasllada els dies no utilitzats a l’any següent',
  'vacay.settings.carryOver.hint':
    'Si ho desactives, s’amaguen els dies traslladats, però no s’esborren.',
  'vacay.settings.defaultAllowance': 'Assignació per defecte (dies per any)',
  'vacay.settings.defaultAllowance.hint':
    'S’aplica als anys en què no has definit la teva pròpia assignació.',
  'vacay.settings.save': 'Desa la configuració',
  'vacay.settings.cancel': 'Cancel·la',
  'vacay.settings.saved': 'S’ha desat la configuració del pla de vacances.',
  'vacay.settings.error':
    'No s’ha pogut desar la configuració del pla de vacances. No s’ha canviat res.',
  'collections.page.eyebrow': 'Col·lecció',
  'collections.page.all': 'Tots',
  'collections.page.back': 'Totes les col·leccions',
  'collections.page.savedPlaces': {
    one: 'Llocs desats: {count}',
    many: 'Llocs desats: {count}',
    other: 'Llocs desats: {count}',
  },
  'collections.page.loadErrorTitle':
    'No s’ha pogut carregar aquesta col·lecció',
  'collections.index.eyebrow': 'Llocs desats',
  'collections.index.title': 'Col·leccions',
  'collections.index.intro':
    'Guarda els llocs que trobes abans de saber a quin viatge pertanyen',
  'collections.index.collectionCount': {
    one: '{count} col·lecció',
    many: '{count} col·leccions',
    other: '{count} col·leccions',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} lloc desat',
    many: '{count} llocs desats',
    other: '{count} llocs desats',
  },
  'collections.index.placeCount': {
    one: '{count} lloc',
    many: '{count} llocs',
    other: '{count} llocs',
  },
  'collections.index.emptyTitle': 'Encara no hi ha col·leccions',
  'collections.index.emptyBody':
    'Un restaurant que t’ha recomanat un amic, un hotel que has vist en una revista, una excursió que ja faràs algun dia. Les col·leccions ho guarden tot fins que un viatge ho necessiti.',
  'collections.index.countriesTitle': 'On són',
  'collections.index.noCountriesTitle': 'Encara no hi ha països',
  'collections.index.noCountriesBody':
    'Aquí apareixen els llocs desats que tenen país, primer els països amb més llocs.',
  'collections.index.loadErrorTitle':
    'No s’han pogut carregar les teves col·leccions',
  'collections.status.idea': 'Una idea',
  'collections.status.shortlisted': 'Preseleccionat',
  'collections.status.planned': 'Planificat',
  'collections.status.visited': 'Visitat',
  'collections.status.rejected': 'Descartat',
  'collections.sharing.everyone': 'Tothom en aquest espai de treball',
  'collections.sharing.onlyYou': 'Només tu',
  'collections.sharing.button': 'Canvia qui pot veure aquesta col·lecció',
  'collections.sharing.title': 'Qui pot veure aquesta col·lecció',
  'collections.sharing.everyone.body':
    'Els membres poden veure la col·lecció i afegir, editar i etiquetar llocs. El propietari o un administrador els pot treure.',
  'collections.sharing.onlyYou.body':
    'Ningú més en aquest espai de treball pot veure aquesta col·lecció ni els seus llocs.',
  'collections.sharing.removers':
    'Només el propietari o un administrador pot treure llocs o suprimir la col·lecció.',
  'collections.sharing.warning': {
    one: '{count} lloc desat per una altra persona deixarà de ser-li visible. Si tornes a compartir, tornarà a aparèixer.',
    other:
      '{count} llocs desats per altres persones deixaran de ser-los visibles. Si tornes a compartir, tornaran a aparèixer.',
  },
  'collections.sharing.save': 'Desa',
  'collections.sharing.saved': 'S’ha actualitzat la compartició.',
  'collections.sharing.failed':
    'No s’ha pogut canviar qui veu aquesta col·lecció. No s’ha modificat res.',
  'collections.sharing.unconfirmed':
    'No s’ha pogut confirmar que s’hagi desat. Revisa la col·lecció abans de tornar-ho a provar.',
  'collections.sharing.loadFailed':
    'No s’han pogut carregar les opcions de compartició.',
  'collections.page.owner': 'Propietari: {name}',
  'collections.page.ownerLeft': 'Propietari: un antic membre',
  'collections.empty.title': 'Encara no hi ha llocs desats',
  'collections.empty.body':
    'Afegeix un lloc tu mateix o afegeix llocs d’un dels teus viatges.',
  'collections.fromTrip.button': 'Afegeix des d’un viatge',
  'collections.fromTrip.title': 'Afegeix llocs des d’un viatge',
  'collections.fromTrip.loading': 'S’està carregant',
  'collections.fromTrip.tripsLoadFailed':
    'No hem pogut carregar els teus viatges.',
  'collections.fromTrip.placesLoadFailed':
    'No hem pogut carregar els llocs d’aquest viatge.',
  'collections.fromTrip.noTrips': 'Encara no tens viatges d’on afegir llocs.',
  'collections.fromTrip.tripEmpty': 'Aquest viatge no té llocs per afegir.',
  'collections.fromTrip.back': 'Torna als viatges',
  'collections.fromTrip.placesTitle': 'Llocs a {trip}',
  'collections.fromTrip.alreadyIn': 'Ja és en aquesta col·lecció',
  'collections.fromTrip.addNone': 'Afegeix llocs',
  'collections.fromTrip.noneTicked': 'Marca els llocs que vols afegir.',
  'collections.fromTrip.privateNote':
    'Aquest viatge no es comparteix amb el teu espai de treball, així que les notes i descripcions no es copien.',
  'collections.fromTrip.addedNone': 'No s’ha afegit cap lloc.',
  'collections.fromTrip.failed':
    'No hem pogut afegir aquests llocs. No s’ha afegit res.',
  'collections.fromTrip.unconfirmed':
    'No hem pogut confirmar que s’hagin afegit els llocs. Revisa la col·lecció abans de tornar-ho a provar.',
  'collections.saveTo.button': 'Desa en altres col·leccions',
  'collections.saveTo.title': 'Desa en altres col·leccions',
  'collections.saveTo.loadFailed':
    'No hem pogut carregar les teves col·leccions.',
  'collections.saveTo.empty':
    'No tens cap altra col·lecció on desar aquest lloc.',
  'collections.saveTo.alreadySaved': 'Ja desat',
  'collections.saveTo.saveNone': 'Desa',
  'collections.saveTo.noneChecked': 'Tria les col·leccions on vols desar.',
  'collections.saveTo.failed':
    'No hem pogut desar aquest lloc. No s’ha desat res.',
  'collections.saveTo.unconfirmed':
    'No hem pogut confirmar que s’hagi desat el lloc. Revisa les teves col·leccions abans de tornar-ho a provar.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} lloc',
    many: '{count} llocs',
    other: '{count} llocs',
  },
  'collections.fromTrip.capped': {
    one: '{count} seleccionat, el màxim que pots afegir alhora',
    many: '{count} seleccionats, el màxim que pots afegir alhora',
    other: '{count} seleccionats, el màxim que pots afegir alhora',
  },
  'collections.fromTrip.footer': {
    one: 'S’afegirà {count} lloc',
    many: 'S’afegiran {count} llocs',
    other: 'S’afegiran {count} llocs',
  },
  'collections.fromTrip.add': {
    one: 'Afegeix {count} lloc',
    many: 'Afegeix {count} llocs',
    other: 'Afegeix {count} llocs',
  },
  'collections.fromTrip.added': {
    one: '{count} lloc afegit.',
    many: '{count} llocs afegits.',
    other: '{count} llocs afegits.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} ja hi era.',
    many: '{count} ja hi eren.',
    other: '{count} ja hi eren.',
  },
  'collections.saveTo.cap': {
    one: 'Un lloc es pot desar com a màxim en {count} col·lecció alhora.',
    many: 'Un lloc es pot desar com a màxim en {count} col·leccions alhora.',
    other: 'Un lloc es pot desar com a màxim en {count} col·leccions alhora.',
  },
  'collections.saveTo.save': {
    one: 'Desa en {count} col·lecció',
    many: 'Desa en {count} col·leccions',
    other: 'Desa en {count} col·leccions',
  },
  'collections.saveTo.saved': {
    one: 'Desat en {count} col·lecció.',
    many: 'Desat en {count} col·leccions.',
    other: 'Desat en {count} col·leccions.',
  },
  'collections.bulk.region': 'Llocs seleccionats',
  'collections.bulk.selected': {
    one: '{count} seleccionat',
    many: '{count} seleccionats',
    other: '{count} seleccionats',
  },
  'collections.bulk.select': 'Selecciona {name}',
  'collections.bulk.cap': {
    one: '{count} seleccionat: és el màxim amb què pots actuar alhora.',
    many: '{count} seleccionats: és el màxim amb què pots actuar alhora.',
    other: '{count} seleccionats: és el màxim amb què pots actuar alhora.',
  },
  'collections.bulk.status': 'Defineix l’estat',
  'collections.bulk.label': 'Afegeix una etiqueta',
  'collections.bulk.noLabels': 'Encara no hi ha etiquetes',
  'collections.bulk.labelFull': {
    one: '{count} lloc ja té el màxim d’etiquetes. No s’ha canviat res.',
    many: '{count} llocs ja tenen el màxim d’etiquetes. No s’ha canviat res.',
    other: '{count} llocs ja tenen el màxim d’etiquetes. No s’ha canviat res.',
  },
  'collections.bulk.copy': 'Copia a altres col·leccions',
  'collections.bulk.remove': 'Treu',
  'collections.bulk.clear': 'Esborra la selecció',
  'collections.bulk.removeConfirm': {
    one: 'Vols treure {count} lloc d’aquesta col·lecció? Aquesta acció no es pot desfer.',
    many: 'Vols treure {count} llocs d’aquesta col·lecció? Aquesta acció no es pot desfer.',
    other:
      'Vols treure {count} llocs d’aquesta col·lecció? Aquesta acció no es pot desfer.',
  },
  'collections.bulk.removeConfirmButton': 'Treu',
  'collections.bulk.removed': {
    one: '{count} lloc tret.',
    many: '{count} llocs trets.',
    other: '{count} llocs trets.',
  },
  'collections.bulk.statusSet': {
    one: '{count} lloc amb l’estat {status}.',
    many: '{count} llocs amb l’estat {status}.',
    other: '{count} llocs amb l’estat {status}.',
  },
  'collections.bulk.labelAdded': {
    one: 'S’ha afegit {label} a {count} lloc.',
    many: 'S’ha afegit {label} a {count} llocs.',
    other: 'S’ha afegit {label} a {count} llocs.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} lloc ja no coincideix amb aquest filtre.',
    many: '{count} llocs ja no coincideixen amb aquest filtre.',
    other: '{count} llocs ja no coincideixen amb aquest filtre.',
  },
  'collections.bulk.removeFailed':
    'No hem pogut treure aquests llocs. No s’ha canviat res. Pots tornar-ho a provar.',
  'collections.bulk.statusFailed':
    'No hem pogut canviar l’estat. No s’ha canviat res. Pots tornar-ho a provar.',
  'collections.bulk.labelFailed':
    'No hem pogut afegir l’etiqueta. No s’ha canviat res. Pots tornar-ho a provar.',
  'collections.bulk.unconfirmed':
    'No hem pogut confirmar el resultat. Revisa la col·lecció abans de tornar-ho a provar.',
  'collections.filtered.title': 'Res no coincideix amb aquest filtre',
  'collections.filtered.body':
    'Prova un altre estat o treu les etiquetes per les quals filtres.',
  'collections.filtered.reset': 'Reinicia els filtres',
  'collections.filtered.showing': {
    one: 'Llocs desats visibles: {count}',
    many: 'Llocs desats visibles: {count}',
    other: 'Llocs desats visibles: {count}',
  },
  'collections.map.label': "Mapa dels llocs d'aquesta col·lecció",
  'collections.map.toggle': 'Mapa',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Afegeix una posició a {name}',
  'collections.map.openFailed': 'No hem pogut obrir aquest lloc.',
  'collections.list.showMore': "Mostra'n més",
  'collections.list.loading': "S'estan carregant més llocs",
  'collections.list.retry': 'Torna-ho a provar',
  'collections.list.loadFailed': 'No hem pogut carregar més llocs.',
  'collections.map.empty': {
    one: 'Llocs sense posició encara: {count}',
    many: 'Llocs sense posició encara: {count}',
    other: 'Llocs sense posició encara: {count}',
  },
  'collections.map.partial': {
    one: 'Llocs que no són al mapa: {count}',
    many: 'Llocs que no són al mapa: {count}',
    other: 'Llocs que no són al mapa: {count}',
  },
  'collections.map.truncated': {
    one: 'Primers pins mostrats: {count}',
    many: 'Primers pins mostrats: {count}',
    other: 'Primers pins mostrats: {count}',
  },
  'collections.list.loaded': {
    one: 'Més llocs carregats: {count}',
    many: 'Més llocs carregats: {count}',
    other: 'Més llocs carregats: {count}',
  },
  'collections.filters.statusGroup': 'Filtra per estat',
  'collections.labels.filterGroup': 'Filtra per etiqueta',
  'collections.labels.panel': 'Etiquetes d’aquesta col·lecció',
  'collections.filtered.hidden': {
    one: 'Llocs desats amagats pel filtre: {count}',
    many: 'Llocs desats amagats pel filtre: {count}',
    other: 'Llocs desats amagats pel filtre: {count}',
  },
  'collections.labels.manage': 'Gestiona les etiquetes',
  'collections.labels.count': {
    one: '{count} etiqueta',
    many: '{count} d’etiquetes',
    other: '{count} etiquetes',
  },
  'collections.manager.title': 'Etiquetes',
  'collections.manager.description': {
    one: 'Agrupa els llocs d’aquesta col·lecció. Màxim d’etiquetes per lloc: {count}.',
    many: 'Agrupa els llocs d’aquesta col·lecció. Màxim d’etiquetes per lloc: {count}.',
    other:
      'Agrupa els llocs d’aquesta col·lecció. Màxim d’etiquetes per lloc: {count}.',
  },
  'collections.manager.empty.title': 'Encara no hi ha etiquetes',
  'collections.manager.empty.body':
    'Una etiqueta és una paraula teva, com ara «brunch» o «dia de pluja», que pots posar a qualsevol lloc.',
  'collections.manager.name': 'Nom de l’etiqueta',
  'collections.manager.colour': 'Color',
  'collections.manager.add': 'Afegeix una etiqueta',
  'collections.manager.rename': 'Canvia el nom de {name}',
  'collections.manager.save': 'Desa',
  'collections.manager.cancel': 'Cancel·la',
  'collections.manager.colourOf': 'Color de {name}',
  'collections.manager.duplicate':
    'Ja hi ha una etiqueta amb aquest nom en aquesta col·lecció.',
  'collections.manager.limit': {
    one: 'Aquesta col·lecció ja ha arribat al màxim d’etiquetes: {count}.',
    many: 'Aquesta col·lecció ja ha arribat al màxim d’etiquetes: {count}.',
    other: 'Aquesta col·lecció ja ha arribat al màxim d’etiquetes: {count}.',
  },
  'collections.manager.deleteLabel': 'Suprimeix {name}',
  'collections.manager.deleteBody': {
    one: '{name}: llocs desats amb aquesta etiqueta: {count}. Si la suprimeixes, es traurà d’aquests llocs; els llocs es mantindran.',
    many: '{name}: llocs desats amb aquesta etiqueta: {count}. Si la suprimeixes, es traurà d’aquests llocs; els llocs es mantindran.',
    other:
      '{name}: llocs desats amb aquesta etiqueta: {count}. Si la suprimeixes, es traurà d’aquests llocs; els llocs es mantindran.',
  },
  'collections.manager.deleteConfirm': 'Suprimeix l’etiqueta',
  'collections.manager.deleteCancel': 'Conserva l’etiqueta',
  'collections.manager.saved': 'Etiqueta desada',
  'collections.manager.deleted': 'Etiqueta suprimida',
  'collections.manager.error':
    'No s’ha pogut confirmar el canvi de l’etiqueta. Revisa les etiquetes abans de tornar-ho a provar.',
  'collections.manager.retry': 'Torna-ho a provar',
  'collections.manager.nameRequired': 'Dona un nom a l’etiqueta.',
  'collections.manager.nameTooLong': {
    one: 'Longitud màxima del nom de l’etiqueta en caràcters: {count}',
    many: 'Longitud màxima del nom de l’etiqueta en caràcters: {count}',
    other: 'Longitud màxima del nom de l’etiqueta en caràcters: {count}',
  },
  'collections.placeLabels.button': 'Etiquetes',
  'collections.placeLabels.trigger': 'Etiquetes de {place}',
  'collections.placeLabels.hiddenNow':
    '{place} ja no coincideix amb el filtre d’etiquetes i s’ha amagat',
  'collections.placeLabels.none':
    'Encara no hi ha etiquetes. Crea’n una a «Gestiona les etiquetes».',
  'collections.placeLabels.full': {
    one: 'Màxim d’etiquetes per lloc: {count}.',
    many: 'Màxim d’etiquetes per lloc: {count}.',
    other: 'Màxim d’etiquetes per lloc: {count}.',
  },
  'collections.placeLabels.saved': 'S’han actualitzat les etiquetes de {place}',
  'collections.placeLabels.error':
    'No s’han pogut confirmar les etiquetes de {place}. Comprova-les abans de tornar-ho a provar.',
  'collections.placeLabels.retry': 'Torna-ho a provar',
  'collections.card.noLocation': 'Ubicació no registrada',
  'collections.card.noPrice': 'Sense preu indicat',
  'collections.card.website': 'Lloc web',
  'collections.actions.trigger': 'Accions per a {name}',
  'collections.actions.edit': 'Edita els detalls',
  'collections.actions.delete': 'Suprimeix la col·lecció…',
  'collections.edit.title': 'Edita la col·lecció',
  'collections.edit.name': 'Nom',
  'collections.edit.description': 'Descripció',
  'collections.edit.colour': 'Color',
  'collections.edit.submit': 'Desa els canvis',
  'collections.edit.saving': 'Desant',
  'collections.edit.cancel': 'Cancel·la',
  'collections.edit.saved': 'Col·lecció actualitzada',
  'collections.edit.errorTitle': 'No s’ha pogut desar',
  'collections.edit.error':
    'No s’ha pogut confirmar el desament. Revisa la col·lecció abans de tornar-ho a provar.',
  'collections.edit.nameRequired': 'Dona un nom a la col·lecció.',
  'collections.edit.nameTooLong': {
    one: 'Longitud màxima del nom en caràcters: {count}',
    many: 'Longitud màxima del nom en caràcters: {count}',
    other: 'Longitud màxima del nom en caràcters: {count}',
  },
  'collections.edit.currentColour': 'Color actual',
  'collections.discard.title': 'Voleu descartar els canvis?',
  'collections.discard.confirm': 'Descarta',
  'collections.discard.keep': 'Continua editant',
  'collections.add.button': 'Afegeix un lloc',
  'collections.add.title': 'Afegeix un lloc',
  'collections.add.name': 'Nom',
  'collections.add.city': 'Ciutat',
  'collections.add.country': 'País',
  'collections.add.address': 'Adreça',
  'collections.add.website': 'Lloc web',
  'collections.add.phone': 'Telèfon',
  'collections.add.notes': 'Notes',
  'collections.add.price': 'Preu',
  'collections.add.currency': 'Moneda',
  'collections.add.position': 'Posició (opcional)',
  'collections.add.position.hint':
    'Enganxa una posició d’un mapa: s’ompliran els dos camps.',
  'collections.add.latitude': 'Latitud',
  'collections.add.longitude': 'Longitud',
  'collections.add.position.pair':
    'Introdueix la latitud i la longitud, o deixa buits els dos camps.',
  'collections.add.name.required': 'Introdueix un nom.',
  'collections.add.name.tooLong': {
    one: 'Fes servir {count} caràcters o menys.',
    many: 'Fes servir {count} caràcters o menys.',
    other: 'Fes servir {count} caràcters o menys.',
  },
  'collections.add.price.invalid': 'Introdueix un preu vàlid.',
  'collections.add.currency.required': 'Tria una moneda per a aquest preu.',
  'collections.add.website.invalid':
    'Introdueix una adreça web que comenci per https://.',
  'collections.add.latitude.range': 'La latitud ha d’estar entre -90 i 90.',
  'collections.add.longitude.range': 'La longitud ha d’estar entre -180 i 180.',
  'collections.add.save': 'Desa el lloc',
  'collections.add.saved': '{name} s’ha afegit a aquesta col·lecció.',
  'collections.add.failed':
    'No hem pogut desar aquest lloc. Les teves dades encara hi són.',
  'collections.add.unconfirmed':
    'No hem pogut confirmar que aquest lloc s’ha desat. Revisa la col·lecció abans d’afegir-lo de nou.',
  'collections.sheet.close': 'Tanca',
  'collections.sheet.edit': 'Edita',
  'collections.sheet.cancelEdit': 'Cancel·la l’edició',
  'collections.sheet.remove': 'Treu el lloc',
  'collections.sheet.removeHint':
    'Només {owner} o un administrador pot treure llocs.',
  'collections.sheet.removeHintAdminOnly':
    'Només un administrador pot treure llocs.',
  'collections.sheet.save': 'Desa els canvis',
  'collections.sheet.notes': 'Notes',
  'collections.sheet.noNotes': 'Encara no hi ha notes',
  'collections.sheet.phone': 'Telèfon',
  'collections.sheet.website': 'Lloc web',
  'collections.sheet.savedBy': 'Desat per {name}',
  'collections.sheet.provenance': 'Desat des de {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Desat des de {trip}',
  'collections.sheet.provenance.unknown': 'Desat des d’un viatge',
  'collections.sheet.saved': 'Canvis desats.',
  'collections.sheet.failed':
    'No hem pogut desar els teus canvis. Les teves dades encara hi són.',
  'collections.sheet.unconfirmed':
    'No hem pogut confirmar que els teus canvis s’han desat. Revisa el lloc abans de tornar-ho a provar.',
  'collections.sheet.removeConfirm':
    'Voleu treure {name} d’aquesta col·lecció? No es pot desfer.',
  'collections.sheet.removeConfirmButton': 'Treu',
  'collections.sheet.removed': '{name} s’ha tret d’aquesta col·lecció.',
  'collections.sheet.removeFailed':
    'No hem pogut treure aquest lloc. No s’ha canviat res.',
  'collections.sheet.removeUnconfirmed':
    'No hem pogut confirmar que aquest lloc s’ha tret. Revisa la col·lecció.',
  'collections.delete.title': 'Vols suprimir {name}?',
  'collections.delete.loading':
    'S’està carregant el contingut de la col·lecció',
  'collections.delete.loadErrorTitle': 'No s’ha pogut comprovar la col·lecció',
  'collections.delete.loadError':
    'No s’ha pogut llegir la col·lecció actual. Torna-ho a provar.',
  'collections.delete.retry': 'Torna-ho a provar',
  'collections.delete.places': {
    one: 'Llocs desats: {count}',
    many: 'Llocs desats: {count}',
    other: 'Llocs desats: {count}',
  },
  'collections.delete.labels': {
    one: 'Etiquetes: {count}',
    many: 'Etiquetes: {count}',
    other: 'Etiquetes: {count}',
  },
  'collections.delete.irreversible':
    'Aquesta acció no es pot desfer. Els llocs desats i les etiquetes se suprimiran amb la col·lecció. Els llocs dels teus viatges es mantindran.',
  'collections.delete.typeName':
    'Escriu el nom de la col·lecció per suprimir-la.',
  'collections.delete.nameLabel': 'Nom de la col·lecció',
  'collections.delete.nameNeeded':
    'Aquesta col·lecció ara conté llocs desats. Escriu-ne el nom per suprimir-la.',
  'collections.delete.confirm': 'Suprimeix la col·lecció',
  'collections.delete.deleting': 'S’està suprimint',
  'collections.delete.cancel': 'Cancel·la',
  'collections.delete.deleted': 'Col·lecció suprimida',
  'collections.delete.error':
    'No s’ha pogut confirmar la supressió. Revisa la col·lecció i torna-ho a provar.',
  'collections.statusPicker.trigger': '{place}: estat {status}. Canvia l’estat',
  'collections.statusPicker.legend': 'Estat de {place}',
  'collections.statusPicker.saved': '{place}: estat establert a {status}',
  'collections.statusPicker.hiddenNow':
    '{place} ara té l’estat {status} i el filtre l’amaga',
  'collections.statusPicker.error':
    'No s’ha pogut confirmar l’estat de {place}. Comprova’l abans de tornar-ho a provar.',
  'collections.statusPicker.retry': 'Torna-ho a provar',

  'collections.edit.retry': 'Torna-ho a provar',
  'files.readOnly.title': 'Fitxers de només lectura',
  'files.readOnly.role':
    'Només els propietaris i editors del viatge poden pujar, reanomenar o suprimir fitxers. Encara els pots baixar.',
  'files.readOnly.archived':
    'Aquest viatge està arxivat, així que els fitxers són només de lectura. Encara els pots baixar. Restaura el viatge per canviar-los.',
  'lists.readOnly.role':
    'Pots veure aquestes llistes. Només el propietari del viatge i qui pot editar les poden canviar.',
  'lists.readOnly.archived':
    'Aquest viatge està arxivat, així que les llistes són només de lectura. Restaura el viatge per canviar-les.',
  'vacay.kind.vacation': 'Vacances',
  'vacay.kind.half_day': 'Mig dia de vacances',
  'vacay.kind.sick': 'Baixa mèdica',
  'vacay.kind.remote': 'Teletreball',
  'vacay.kind.holiday': 'Dia festiu',
  'vacay.kind.other': 'Altres',
  'vacay.kind.cost.full': 'Utilitza 1 dia del teu saldo',
  'vacay.kind.cost.half': 'Utilitza mig dia del teu saldo',
  'vacay.kind.cost.none': 'No utilitza el teu saldo',
  'vacay.day.clear': 'Esborra aquest dia',
  'vacay.day.choose': "Tria el tipus d'absència",
  'vacay.day.retry': 'Torna-ho a provar',
  'vacay.day.title': 'Marca {date}',
  'vacay.day.cleared': "S'ha esborrat {date}.",
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'El meu temps lliure: els caps de setmana estan bloquejats en aquest pla.',
  'vacay.day.blocked.company':
    "El meu temps lliure: els dies lliures d'empresa estan bloquejats en aquest pla.",
  'vacay.day.failed':
    "No s'ha pogut desar {date}. Es mostra l'última entrada desada.",
  'vacay.grid.empty': 'Cap dia marcat el {year}',
  'vacay.grid.gesture': 'Selecciona un dia per marcar una absència.',
  'vacay.grid.today': 'Ves a avui',
  'vacay.grid.start': "Ves a l'inici de l'any",
  'vacay.grid.help':
    'Les fletxes canvien el dia o la setmana, Re Pàg i Av Pàg el mes, Inici i Fi els límits de la setmana. Selecciona un dia per marcar-lo.',
  'vacay.grid.others': 'Altres viatgers absents: {value}',
  'vacay.legend.title': 'Llegenda',
  'vacay.legend.company': "Dia lliure d'empresa",
  'vacay.legend.other': 'Una altra persona absent',
  'vacay.legend.weekend': 'Cap de setmana',
  'collections.leave.title': 'Vols sortir sense desar?',
  'collections.leave.body': 'Es perdran els canvis de la col·lecció.',
  'collections.leave.stay': 'Queda’t',
  'collections.leave.discard': 'Descarta i surt',
  'lists.page.error': "No s'han pogut carregar les llistes",
  'lists.page.noItems': 'Encara no hi ha elements',
  'lists.page.packedOf': '{done} de {total} empaquetats',
  'lists.stat.packed': 'Empaquetats',
  'lists.stat.ofTotal': 'de {total}',
  'lists.stat.nothingYet': 'Encara no hi ha res a les llistes',
  'lists.stat.percentOfEverything': '{percent} del total',
  'lists.stat.lists': 'Llistes',
  'lists.stat.sharedList': {
    one: '{count} llista compartida',
    many: '{count} llistes compartides',
    other: '{count} llistes compartides',
  },
  'lists.stat.packWeight': 'Pes de la motxilla',
  'lists.stat.noWeights': "No s'ha registrat cap pes",
  'lists.stat.heaviest': 'el més pesant: {name}',
  'lists.stat.stillOpen': 'Encara pendents',
  'lists.stat.everythingPacked': 'Tot empaquetat',
  'lists.stat.waitingToBeTicked': 'Elements pendents de marcar',
  'lists.progress.everything': 'Tot, a totes les llistes',
} satisfies TranslationOf<typeof En>

export default messages
