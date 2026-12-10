/**
 * The trip modules' own copy, in nl.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Meervoud.** `one` · `other`. **Typografie.** Nederlands citeert met „…”.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} van {total}',
  'files.preview.download': '{name} downloaden',
  'files.preview.loading': 'Voorbeeld laden',
  'files.preview.missing': 'De opgeslagen kopie ontbreekt.',
  'files.preview.failed':
    'Het voorbeeld kon niet worden geladen. Probeer opnieuw of download het bestand.',
  'files.preview.previous': 'Vorige afbeelding',
  'files.preview.next': 'Volgende afbeelding',
  'vacay.page.eyebrow': 'Vrije tijd',
  'vacay.page.title': 'Verlof',
  'vacay.page.description':
    'Plan je afwezigheidsdagen en vergelijk ze met die van anderen',
  'vacay.people.title': 'Reizigers',
  'vacay.people.you': '{name} (jij)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Niet ingesteld',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Verbinden',
  'presence.connecting.body': 'We stappen de livekamer van deze reis binnen.',
  'presence.live.title': 'Direct',
  'presence.live.body':
    'Berichten, notities en stemmen komen hier binnen zodra ze er zijn.',
  'presence.reconnecting.title': 'Opnieuw verbinden',
  'presence.reconnecting.body':
    'De verbinding viel weg. We proberen het opnieuw — alles wat je stuurt wordt alsnog opgeslagen.',
  'presence.offline.title': 'Niet live',
  'presence.offline.body':
    'Live-updates staan uit. Er wordt nog gewoon opgeslagen; herlaad of probeer opnieuw om bij te komen.',
  'presence.reconnect': 'Opnieuw verbinden',
  'presence.workspaceChanged.title': 'Live-updates zijn gestopt',
  'presence.workspaceChanged.body':
    'Dit tabblad hoort bij een werkruimte die in een ander tabblad of venster is gewijzigd. Wijzigingen die je hier maakt, worden niet opgeslagen.',
  'presence.workspaceChanged.discard':
    'Tekst die je in dit tabblad niet hebt verstuurd, gaat verloren.',
  'presence.workspaceChanged.confirm': 'Toch openen',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Alle trajecten',
  'transports.empty.title': 'Nog geen trajecten',
  'transports.empty.body':
    'Vluchten, treinen, veerboten en de rit van het vliegveld wonen hier, met hun boekingscodes en stoelnummers bij de hand op de dag zelf — en elke overstap gecheckt tegen de vorige.',
  'transports.empty.action': 'Voeg het eerste traject toe',
  'transports.filtered.title': 'Geen trajecten van dat soort',
  'transports.filtered.body':
    'Elk traject van deze reis gaat anders. Ga terug naar „{label}” om ze allemaal te zien.',
  'transports.filtered.action': 'Toon alle trajecten',
  'transports.alert.impossible.title': {
    one: 'Eén overstap kan niet',
    other: '{value} overstappen kunnen niet',
  },
  'transports.alert.impossible.body':
    'Een traject vertrekt voordat het vorige aankomt. De knooppunten hieronder zeggen welke, en met hoeveel.',
  'transports.alert.tight.title': {
    one: 'Eén overstap is krap',
    other: '{value} overstappen zijn krap',
  },
  'transports.alert.tight.body':
    'Er is tijd, maar niet veel voor het vervoermiddel dat je haalt. De knooppunten hieronder tonen hoeveel elk je laat.',
  'transports.badge.impossible': {
    one: '{value} gebroken overstap',
    other: '{value} gebroken overstappen',
  },
  'transports.badge.tight': {
    one: '{value} krappe overstap',
    other: '{value} krappe overstappen',
  },
  'transports.badge.ok': 'Elke overstap klopt',
  'transports.remove.body':
    'Het traject gaat definitief van deze reis af, samen met het boekingsnummer en de stoel. Is het alleen geannuleerd, zet de status dan op Geannuleerd.',
  'transports.remove.confirm': 'Traject verwijderen',
  'transports.menu.edit': 'Traject bewerken…',
  'transports.field.service': 'Verbinding',
  'transports.field.bookingRef': 'Boekingsnummer',
  'transports.field.seat': 'Stoel',
  'transports.field.distance': 'Afstand',
  'transports.noTime': 'Nog geen tijd',
  'transports.toast.statusFailed.title': 'De status is niet gewijzigd',
  'transports.toast.statusFailed.body':
    'Het traject staat nog op de vorige stand.',
  'transports.refusal.gone':
    'Dit traject is verwijderd terwijl dit venster openstond. Sla je concept op als nieuw traject of sluit dit venster om de bijgewerkte lijst te zien.',
  'transports.action.saveAsNew': 'Opslaan als nieuw traject',
  'transports.refusal.goneTitle': 'Dit traject bestaat niet meer',
  'transports.error.saveFallback': 'Probeer het zo nog eens.',
  'transports.toast.removed': 'Traject verwijderd',
  'transports.toast.removeFailed': 'Het traject is niet verwijderd',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Traject toevoegen',
  'transports.dialog.editTitle': 'Dit traject bewerken',
  'transports.dialog.description':
    'Vluchten, treinen, veerboten en de rit van het vliegveld. De tijden zijn de lokale die op het ticket staan.',
  'transports.form.modeLegend': 'Waarmee reis je',
  'transports.form.timingError': 'Controleer de tijden',
  'transports.field.namePlaceholder': 'KLM van AMS naar HND',
  'transports.field.place': 'Plek',
  'transports.field.code': 'Lettercode',
  'transports.field.date': 'Datum',
  'transports.field.time': 'Vertrek vanaf',
  'transports.field.departurePlaceholder': 'Amsterdam Schiphol',
  'transports.field.arrivalPlaceholder': 'Tokio Haneda',
  'transports.field.carrier': 'Vervoerder',
  'transports.field.serviceNumber': 'Verbindingsnummer',
  'transports.field.bookingRefHint': 'De code die je aan de balie voorleest.',
  'transports.field.notesPlaceholder':
    'Stoel aan het gangpad gevraagd. Bagage doorgecheckt naar Kioto.',
  'transports.action.add': 'Traject toevoegen',
  'transports.action.save': 'Traject opslaan',
  'transports.action.saving': 'Traject wordt opgeslagen',
  'transports.toast.added': 'Traject toegevoegd',
  'transports.toast.addedBody': 'Hij staat nu in de reisvolgorde.',
  'transports.toast.addFailed': 'Het traject is niet toegevoegd',
  'transports.toast.updated': 'Traject bijgewerkt',
  'transports.toast.updateFailed': 'Het traject is niet bijgewerkt',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Naam',
  'field.time': 'Tijd',
  'field.price': 'Prijs',
  'field.notes': 'Notities',
  'field.status': 'Toestand',
  'form.saveError': 'Dat is niet opgeslagen',
  'action.cancel': 'Annuleren',
  'action.showCode': '{label} tonen',
  'book.status.none': 'Zonder toestand',
  'book.status.pending': 'In afwachting',
  'book.status.confirmed': 'Bevestigd',
  'book.status.completed': 'Afgerond',
  'book.status.cancelled': 'Geannuleerd',
  'book.toast.statusFailed': 'De toestand is niet gewijzigd',
  'book.toast.statusFailedBody': 'De boeking staat nog op de vorige stand.',
  'book.toast.removed': 'Boeking verwijderd',
  'book.toast.removeFailed': 'De boeking is niet verwijderd',
  'book.empty.title': 'Nog niets geboekt',
  'book.empty.body':
    'Verblijven, tafels, tours en tickets horen hier — met het bevestigingsnummer waar je het aan de deur terugvindt, en de datum die ze op de tijdlijn zet.',
  'book.empty.action': 'Voeg de eerste boeking toe',
  'book.filtered.title': 'Nog niets van dat soort',
  'book.filtered.body':
    'Van de soorten die je koos is hier niets geboekt. Wis het filter om de rest van de balie te zien.',
  'book.filtered.action': 'Filter wissen',
  'book.panel.outstanding': 'Nog te regelen',
  'book.panel.outstandingEmpty': 'Niets openstaand — alles hier is geregeld.',
  'book.panel.settled': 'Geregeld',
  'book.panel.settledEmpty':
    'Nog niets geregeld — het moet allemaal nog achterna.',
  'book.import.badge': 'Ongecontroleerde import',
  'book.import.hint':
    'Geïmporteerd uit een bevestiging. Open en bewaar hem om hem als gecontroleerd te merken.',
  'book.import.action': 'Importeren',
  'book.import.title': 'Boekingen uit een bestand importeren',
  'book.import.description':
    'Leg een bevestiging neer, dan lezen wij die. Er komt niets op de reis tot jij het hebt gezien.',
  'book.import.drop.idle': 'Leg bestanden hier neer, of zoek ze op',
  'book.import.drop.active': 'Laat los om toe te voegen',
  'book.import.drop.formats':
    'PDF, opgeslagen e-mail, webpagina, foto, Word, Excel, agendabestand of JSON-export.',
  'book.import.drop.limits':
    'Maximaal {files} bestanden per keer, elk tot {size}.',
  'book.import.drop.browse': 'Bestanden zoeken',
  'book.import.refused.format':
    '„{filename}” is geen bestand dat deze import kan lezen. Hij leest een pdf, een opgeslagen e-mail, een webpagina, een foto, een Word- of Excel-document, een agendabestand of een JSON-export.',
  'book.import.refused.tooMany':
    'Maar {files} bestanden per keer. De rest is er niet bij gekomen.',
  'book.import.refused.tooLarge':
    '„{filename}” is {size}. Een import leest bestanden tot {limit}.',
  'book.import.refused.empty':
    '„{filename}” is leeg, dus er is niets te lezen.',
  'book.import.ceiling.title':
    'Deze werkruimte heeft deze maand al haar bevestigingen gelezen',
  'book.import.ceiling.body':
    'Het plan bevat {ceiling} gelezen bestanden per maand en het tegoed vernieuwt op de eerste. Een boeking met de hand kan altijd nog.',
  'book.import.ceiling.none':
    'Een bevestigingsbestand lezen hoort niet bij het plan van deze werkruimte',
  'book.import.ceiling.noneBody':
    'Stap over op een hoger plan om een bevestiging te laten lezen. Een boeking met de hand toevoegen kan altijd.',
  'book.import.widget.title': 'Bevestigingen lezen',
  'book.import.widget.working': '{done} van {total} gelezen',
  'book.import.widget.file': '„{filename}” wordt gelezen',
  'book.import.widget.done': {
    one: 'Eén boeking klaar om na te kijken',
    other: '{count} boekingen klaar om na te kijken',
  },
  'book.import.widget.review': 'Nakijken',
  'book.import.widget.failed': '„{filename}” kon niet worden gelezen',
  'book.import.widget.stalled': 'Dit duurt langer dan verwacht',
  'book.import.widget.check': 'Opnieuw kijken',
  'book.import.widget.dismiss': 'Wegdoen',
  'book.import.review.dismissWarning':
    '‘{filename}’ verwijderen? Onbevestigde rijen zijn dan niet meer toegankelijk via dit register. Het sluiten van de controle behoudt de taak. Als de rijen niet meer verschijnen, zijn de tijdelijke gegevens mogelijk verlopen; je kunt de taak verwijderen of opnieuw controleren.',
  'book.import.review.title': 'Wat we hebben gelezen',
  'book.import.review.from': 'Uit „{filename}”',
  'book.import.review.selectAll': 'Alles selecteren',
  'book.import.review.selectNone': 'Niets selecteren',
  'book.import.review.confirm': {
    one: '{count} boeking toevoegen',
    other: '{count} boekingen toevoegen',
  },
  'book.import.review.confirmNone': 'Kies een boeking om toe te voegen',
  'book.import.review.cancel': 'Annuleren',
  'book.import.review.needsReview': 'Even nakijken',
  'book.import.review.needsReviewHint':
    'Een paar velden stonden niet in het document. Open de boeking nadat je die hebt toegevoegd.',
  'book.import.review.noPrice': 'Geen prijs gelezen',
  'book.import.review.noPriceHint':
    'Het document noemde er geen duidelijke, dus bleef het veld leeg in plaats van geraden.',
  'book.import.review.untitled': 'Boeking zonder titel',
  'book.import.empty.title': 'We hebben in dat bestand geen boeking gevonden',
  'book.import.empty.body':
    'In „{filename}” stond niets dat op een bevestiging lijkt. Probeer een ander bestand, of voeg de boeking met de hand toe.',
  'book.import.failed.title': '„{filename}” kon niet worden gelezen',
  'book.import.failed.body':
    'Het bestand ging open, maar er was niets van te maken. Probeer een ander bestand, of voeg de boeking met de hand toe.',
  'book.import.failed.retry': 'Ander bestand proberen',
  'book.import.uploadFailed': '„{filename}” is niet geüpload',
  'book.import.uploadRetry': 'Opnieuw proberen',
  'book.import.actionFailed': 'Probeer het zo meteen opnieuw.',
  'book.import.toast.added': {
    one: 'Eén boeking toegevoegd',
    other: '{count} boekingen toegevoegd',
  },
  'book.import.partial.title':
    '{written} van {total} boekingen zijn toegevoegd',
  'book.import.partial.body':
    'De rest staat nog geselecteerd. Nog eens toevoegen schrijft alleen die.',
  'book.import.partial.retry': 'De rest toevoegen',
  'book.journeyLink': 'Op het vervoertabblad',
  'filter.all': 'Alles',
  'book.remove.body':
    'Hij gaat definitief van de tijdlijn af. Is hij alleen geannuleerd, zet zijn toestand dan op Geannuleerd zodat het record blijft.',
  'book.remove.confirm': 'Boeking verwijderen',
  'book.menu.edit': 'Boeking bewerken…',
  'book.menu.open': 'Boeking openen',
  'book.noDate': 'Nog geen datum',
  'book.until': 'Tot',
  'book.provider': 'Aanbieder',
  'book.where': 'Waar',
  'book.guests': 'Personen',
  'book.confirmation': 'Bevestiging',
  'book.undated': 'Geef ze een datum en ze komen op de tijdlijn',
  statusOf: 'Toestand van {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Nog zonder toestand',
  'book.statusChoice.pending': 'In afwachting — het ligt bij hen',
  'book.dialog.addTitle': 'Boeking toevoegen',
  'book.dialog.editTitle': 'Deze boeking bewerken',
  'book.dialog.typeLegend': 'Wat voor boeking',
  'book.field.namePlaceholder': 'Herengracht 15',
  'book.field.priceHint': 'Laat leeg als het nog niet is afgerekend.',
  'book.field.confirmation': 'Bevestigingsnummer',
  'book.field.confirmationHint': 'De code waar ze aan de balie om vragen.',
  'book.field.day': 'Aan een dag hangen',
  'book.field.dayHint':
    'Zet hem vast in de reisroute zodat hij in het plan staat.',
  'book.field.noDay': 'Buiten de reisroute',
  'book.field.link': 'Koppeling',
  'book.field.notesPlaceholder':
    'Late aankomst afgesproken. Vraag een kamer weg van de lift.',
  'book.action.add': 'Boeking toevoegen',
  'book.action.save': 'Boeking opslaan',
  'book.action.saving': 'Boeking wordt opgeslagen',
  'book.toast.added': 'Boeking toegevoegd',
  'book.toast.addedBody': 'Hij staat nu op de tijdlijn.',
  'book.toast.addFailed': 'De boeking is niet toegevoegd',
  'book.toast.updated': 'Boeking bijgewerkt',
  'book.toast.updateFailed': 'De boeking is niet bijgewerkt',
  'book.toast.ledgerRefused': 'Bewaard, maar niet bij de kosten gezet',
  'book.toast.ledgerRefusedBody':
    'Open de boeking en bewaar hem opnieuw om de kostenregel toe te voegen.',

  'book.emptyFacts':
    'Behalve de naam staat er nog niets. Open het om de tijd, de prijs en het bevestigingsnummer toe te voegen.',
  'book.onItinerary': 'In de reisroute: {day}',
  'book.dayNumber': 'Dag {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Overig',
  'book.field.host': 'Hotel of gastheer',
  'book.field.restaurant': 'Naam van het restaurant',
  'book.field.operator': 'Aanbieder',
  'book.field.issuer': 'Uitgegeven door',
  'book.field.carrier': 'Vervoerder',
  'book.field.address': 'Adres',
  'book.field.meetingPoint': 'Ontmoetingspunt',
  'book.field.venue': 'Locatie',
  'book.field.fromTo': 'Van en naar',
  'book.field.checkIn': 'Aankomst',
  'book.field.date': 'Datum',
  'book.field.validOn': 'Geldig op',
  'book.field.departs': 'Vertrekt',
  'book.field.checkOut': 'Vertrek',
  'book.field.ends': 'Eindigt',
  'book.field.arrives': 'Komt aan',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Ghibli-museum',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Wie dit voor je vasthoudt',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 twinkamers',
  'book.example.restaurantTitle': 'Diner bij Den',
  'book.example.activityTitle': 'teamLab Planets, 4 kaartjes',
  'book.example.tourTitle': 'Wandeling door het bamboebos van Arashiyama',
  'book.example.ticketTitle': 'Ghibli-museum, toegang 10:00',
  'book.example.transportTitle': 'Nozomi 21 naar Kyoto',
  'book.example.otherTitle': 'Wat je hebt geboekt',
  'book.hint.accommodation':
    'Een hotel, een ryokan, een appartement — waar je ook slaapt.',
  'book.hint.restaurant':
    'Een gereserveerde tafel. Op de tijd word je afgerekend.',
  'book.hint.activity': 'Een les, een badhuis, een geboekte belevenis.',
  'book.hint.tour': 'Een plek, een tijd, en een gids die wacht.',
  'book.hint.ticket':
    'Een tijdslot, een museumpas, een wedstrijd. Houd de code bij de hand.',
  'book.hint.transport':
    'Een geboekte stoel. Volledige trajecten met codes horen bij {module}.',
  'book.hint.other': 'Alles wat op jouw naam staat en nergens anders past.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Inpakken',
  'lists.kind.todo': 'Te doen',
  'lists.kind.shopping': 'Boodschappen',
  'lists.kind.documents': 'Documenten',
  'lists.kind.fallback': 'Lijst',
  'colour.none': 'Geen kleur',
  'colour.pine': 'Pijnboom',
  'colour.inkBlue': 'Inktblauw',
  'colour.amber': 'Amberkleur',
  'colour.green': 'Groen',
  'colour.red': 'Rood',
  'colour.slate': 'Leisteen',
  'lists.toast.created': 'Lijst aangemaakt',
  'lists.toast.createdBody': 'Zet het eerste erin wat je niet mag vergeten.',
  'lists.toast.createFailed': 'De lijst is niet aangemaakt',
  'lists.toast.updated': 'Lijst bijgewerkt',
  'lists.toast.updateFailed': 'De lijst is niet bijgewerkt',
  'lists.error.weightLimit': 'Een gewichtslimiet is een heel getal in grammen.',
  'lists.dialog.editTitle': 'Deze lijst bewerken',
  'lists.dialog.editBody':
    'Geef hem een andere naam, verander het soort, of geef hem aan één reiziger.',
  'lists.dialog.addBody':
    'Inpakken, klusjes, boodschappen en de documenten die je niet mag vergeten — elk krijgt zijn eigen lijst.',
  'lists.action.new': 'Nieuwe lijst',
  'lists.field.namePlaceholder': 'Handbagage',
  'lists.field.kind': 'Soort',
  'lists.field.kindAria': 'Soort lijst',
  'lists.field.owner': 'Hoort bij',
  'lists.field.ownerHint': 'Gedeelde lijsten vinkt iedereen af.',
  'lists.field.everyone': 'Iedereen op de reis',
  'lists.field.weightLimit': 'Gewichtslimiet',
  'lists.field.weightLimitHint':
    'Grammen. Laat leeg als er geen limiet is om je aan te houden.',
  'colour.legend': 'Kleur',
  'lists.action.saving': 'Lijst wordt opgeslagen',
  'lists.action.save': 'Lijst opslaan',
  'lists.action.create': 'Lijst aanmaken',
  'lists.item.toast.added': 'Item toegevoegd',
  'lists.item.toast.addFailed': 'Het item is niet toegevoegd',
  'lists.item.toast.updated': 'Item bijgewerkt',
  'lists.item.toast.updateFailed': 'Het item is niet bijgewerkt',
  'lists.item.error.quantity': 'Een aantal is een heel getal van 1 tot 999.',
  'lists.item.error.weight': 'Een gewicht is een heel getal in grammen.',
  'lists.item.dialog.editTitle': 'Dit item bewerken',
  'lists.item.dialog.addTitle': 'Een item toevoegen',
  'lists.item.field.label': 'Onderdeel',
  'lists.item.field.placeholder': 'Paspoort',
  'field.category': 'Categorie',
  'lists.item.field.priority': 'Prioriteit',
  'lists.priorityChoice.high': 'Hoog — niet vergeten',
  'lists.priorityChoice.low': 'Laag — als er ruimte is',
  'lists.priorityChoice.normal': 'Normaal',
  'lists.item.field.quantity': 'Aantal',
  'lists.item.field.weight': 'Gewicht',
  'lists.item.field.weightHint': 'Grammen, per stuk.',
  'lists.item.field.owner': 'Wiens taak is dit',
  'lists.item.owner.nobody': 'Niemand in het bijzonder',
  'lists.item.action.saving': 'Item wordt opgeslagen',
  'lists.item.action.save': 'Item opslaan',
  'lists.item.action.add': 'Aan de lijst toevoegen',
  'lists.template.loadError': 'De sjablonen konden nu niet worden geladen.',
  'lists.template.toast.added': 'Lijst toegevoegd vanuit een sjabloon',
  'lists.template.toast.addFailed': 'Het sjabloon is niet toegepast',
  'lists.template.error.apply': 'Dat kon niet worden toegepast',
  'lists.template.error.load': 'De sjablonen zijn niet geladen',
  'lists.template.empty.title': 'Nog geen sjablonen',
  'lists.template.empty.body':
    'Kies “{menu}” bij een lijst en het staat hier voor elke toekomstige reis.',
  'lists.template.applying': 'Sjabloon wordt toegepast',
  'lists.template.dialogTitle': 'Met een sjabloon beginnen',
  'lists.template.loading': 'Sjablonen worden geladen',
  'lists.template.apply': 'Sjabloon toepassen',
  'lists.template.from': 'Uit een sjabloon',
  'lists.template.save.menu': 'Opslaan als sjabloon',
  'lists.template.save.title': 'Opslaan als sjabloon',
  'lists.template.save.disclosure':
    'Iedereen in je werkruimte kan dit sjabloon en de inhoud ervan zien en er een lijst mee starten.',
  'lists.template.save.nameLabel': 'Naam van het sjabloon',
  'lists.template.save.submit': 'Sjabloon opslaan',
  'lists.template.save.saving': 'Sjabloon wordt opgeslagen',
  'lists.template.save.toast': 'Sjabloon opgeslagen',
  'lists.template.save.toastBody':
    'Opgeslagen als “{name}”. Start er op elke reis een lijst mee via “{from}”.',
  'lists.template.save.toastFailed': 'Het sjabloon is niet opgeslagen',
  'lists.template.save.failed':
    'Het sjabloon is niet opgeslagen. Controleer je verbinding en probeer het opnieuw.',
  'lists.template.save.forbidden':
    'Alleen de eigenaar en de bewerkers van de reis kunnen de lijsten ervan als sjabloon opslaan.',
  'lists.template.save.conflict.title':
    'Je werkruimte heeft al een sjabloon met de naam “{name}”',
  'lists.template.save.conflict.body':
    'Kies een andere naam, of bewaar beide door dit op te slaan als “{suggested}”.',
  'lists.template.save.conflict.copy': 'Opslaan als “{suggested}”',
  'lists.template.save.replace.action': 'Vervang het',
  'lists.template.save.replace.title': '“{name}” vervangen?',
  'lists.template.save.replace.body':
    'De sjabloon wordt voor iedereen in je werkruimte vervangen door deze lijst. Lijsten die er al van gemaakt zijn, blijven ongewijzigd. Dit kan niet ongedaan worden gemaakt.',
  'lists.template.save.replace.confirm': 'Sjabloon vervangen',
  'lists.template.save.replace.busy': 'Sjabloon wordt vervangen',
  'lists.template.save.limit.templates':
    'Je werkruimte bewaart maximaal {max} sjablonen. Verwijder er een die je niet meer gebruikt en sla dan dit sjabloon op.',
  'lists.template.save.limit.items':
    'Een sjabloon bevat maximaal {max} items, en deze lijst heeft er meer.',
  'lists.template.delete.label': '“{name}” verwijderen',
  'lists.template.delete.title': '“{name}” verwijderen?',
  'lists.template.delete.body': {
    one: 'Het sjabloon en het bijbehorende {value} item worden verwijderd voor iedereen in je werkruimte. Lijsten die er al van gemaakt zijn, blijven ongewijzigd. Dit kan niet ongedaan worden gemaakt.',
    other:
      'Het sjabloon en de bijbehorende {value} items worden verwijderd voor iedereen in je werkruimte. Lijsten die er al van gemaakt zijn, blijven ongewijzigd. Dit kan niet ongedaan worden gemaakt.',
  },
  'lists.template.delete.confirm': 'Sjabloon verwijderen',
  'lists.template.delete.done': '“{name}” verwijderd.',
  'lists.template.delete.toastFailed': 'Het sjabloon is niet verwijderd',
  'lists.template.delete.failed':
    'Dat sjabloon is niet verwijderd. Controleer je verbinding en probeer het opnieuw.',
  'lists.template.delete.forbidden':
    'Alleen wie het heeft opgeslagen, of een beheerder van de werkruimte, kan dit sjabloon verwijderen.',
  'lists.template.rename.label': 'Naam van “{name}” wijzigen',
  'lists.template.rename.title': 'Sjabloon hernoemen',
  'lists.template.rename.body':
    'Iedereen in je werkruimte ziet de nieuwe naam. De inhoud van het sjabloon blijft zoals die is.',
  'lists.template.rename.submit': 'Sjabloon hernoemen',
  'lists.template.rename.saving': 'Sjabloon hernoemen…',
  'lists.template.rename.done': 'Hernoemd naar “{name}”.',
  'lists.template.rename.conflict':
    'Je werkruimte heeft al een sjabloon met de naam “{name}”. Kies een andere naam.',
  'lists.template.rename.toastFailed': 'Het sjabloon is niet hernoemd',
  'lists.template.rename.failed':
    'Het sjabloon is niet hernoemd. Controleer je verbinding en probeer het opnieuw.',
  'lists.template.rename.forbidden':
    'Alleen wie het heeft opgeslagen, of een beheerder van de werkruimte, kan dit sjabloon hernoemen.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Niet toegewezen',
  'lists.toast.listRemoved': 'Lijst verwijderd',
  'lists.toast.listRemoveFailed': 'De lijst is niet verwijderd',
  'lists.toast.itemRemoved': 'Item verwijderd',
  'lists.toast.itemRemoveFailed': 'Het item is niet verwijderd',
  'lists.toast.reset': 'Lijst opnieuw ingesteld',
  'lists.toast.resetBody':
    'Alles staat weer uitgevinkt en klaar voor de volgende reis.',
  'lists.toast.resetFailed': 'De lijst is niet opnieuw ingesteld',
  'lists.toast.tickFailed': 'Het vinkje is niet opgeslagen',
  'lists.toast.tickFailedBody': 'Het item staat er weer zoals het was.',
  'lists.toast.tickPartlyFailedBody':
    'Slechts een deel van de items is opgeslagen. De rest staat er zoals het was.',
  'lists.toast.assignFailed': 'De toewijzing is niet opgeslagen',
  'lists.toast.orderFailed': 'De nieuwe volgorde is niet opgeslagen',
  'lists.toast.orderFailedBody': 'De lijst staat er weer zoals hij was.',
  'lists.filter.todo': 'Nog te doen',
  'lists.filter.done': 'Klaar',
  'lists.scope.all': 'Alle lijsten',
  'lists.scope.shared': 'Gedeeld',
  'lists.scope.mine': 'Van mij',
  'lists.empty.mine.title': 'Nog geen eigen lijsten',
  'lists.empty.shared.title': 'Nog geen gedeelde lijsten',
  'lists.empty.mine.body':
    'Een eigen lijst vink alleen jij af — handig voor de dingen die niemand anders hoeft te zien.',
  'lists.empty.shared.body':
    'Een gedeelde lijst vinkt iedereen af, zo nemen twee mensen niet dezelfde adapter mee.',
  'lists.remove.list': 'Lijst verwijderen',
  'lists.remove.item': 'Item verwijderen',
  'lists.remove.itemBody':
    'Hij gaat van deze lijst af. Verder verandert er niets.',
  'lists.menu.editList': 'Lijst bewerken…',
  'lists.menu.tickAll': 'Alles afvinken',
  'lists.menu.untickAll': 'Alle vinkjes weghalen',
  'lists.menu.reset': 'Opnieuw instellen voor de volgende reis',
  'lists.menu.dragOrderLong':
    'Overschakelen naar een volgorde die je kunt slepen',
  'lists.menu.groupAgain': 'Weer in groepen tonen',
  'lists.menu.dragOrder': 'Overschakelen naar een sleepbare volgorde',
  'lists.menu.groupByCategory': 'In groepen tonen',
  'lists.weight.packed': '{weight} ingepakt',
  'lists.weight.packedOver': '{weight} ingepakt — boven de limiet',
  'lists.weight.packedOf': '{weight} ingepakt van {limit} toegestaan',
  'lists.weight.packedOfOver':
    '{weight} ingepakt van {limit} toegestaan — boven de limiet',
  'lists.progress.ticked': '{done} van {total} afgevinkt',
  'lists.items.empty.title': 'Deze lijst is leeg',
  'lists.items.empty.body':
    'Zet het eerste erin wat je niet mag vergeten — het veld hieronder is de snelste weg.',
  'lists.items.doneEmpty.title': 'Nog niets afgevinkt',
  'lists.items.doneEmpty.body': 'Vink iets af en het komt hier te staan.',
  'lists.items.todoEmpty.title': 'Hier is alles klaar',
  'lists.items.todoEmpty.body':
    'Elk item op deze lijst is afgevinkt. Ga naar ‘{label}’ om ze te zien.',
  'lists.category.other': 'Al het overige',
  'lists.group.add': 'Groep toevoegen',
  'lists.group.addAria': 'Groep toevoegen aan {list}',
  'lists.group.dialog.addTitle': 'Groep toevoegen',
  'lists.group.field.name': 'Groepsnaam',
  'lists.group.field.namePlaceholder': 'Kleding',
  'lists.group.error.name': 'Een groepsnaam is 1 tot 60 tekens.',
  'lists.group.error.duplicate': 'Deze lijst heeft al een groep met die naam.',
  'lists.group.error.ceiling': 'Een lijst bevat maximaal {max} groepen.',
  'lists.item.error.ceiling': 'Een lijst bevat maximaal {max} items.',
  'lists.group.toast.added': 'Groep toegevoegd',
  'lists.group.toast.addFailed': 'De groep is niet toegevoegd.',
  'lists.group.toast.addFailedBody': 'Probeer het zo nog eens.',
  'lists.group.dialog.renameTitle': 'Deze groep hernoemen',
  'lists.group.dialog.save': 'Naam opslaan',
  'lists.group.menu.rename': 'Groep hernoemen…',
  'lists.group.menu.delete': 'Groep verwijderen',
  'lists.group.menu.up': 'Omhoog',
  'lists.group.menu.down': 'Omlaag',
  'lists.group.menu.tickAll': 'Alles in deze groep afvinken',
  'lists.group.menu.untickAll': 'Alle vinkjes in deze groep weghalen',
  'lists.group.toast.moved': '{name} staat nu op plaats {position} van {total}',
  'lists.group.toast.reorderFailed':
    'Die volgorde is niet opgeslagen. De groepen staan zoals ze stonden.',
  'lists.group.toast.reorderFailedBody': 'Probeer het zo nog eens.',
  'lists.group.toggle': 'Items in {name}',
  'lists.starter.action': 'Startset toevoegen',
  'lists.starter.preview': {
    one: 'Documenten, kleding, toiletspullen, technologie en gezondheid. Items om mee te beginnen: {count}.',
    other:
      'Documenten, kleding, toiletspullen, technologie en gezondheid. Items om mee te beginnen: {count}.',
  },
  'lists.starter.toast': 'Startset toegevoegd',
  'lists.starter.failed':
    'De startset is niet toegevoegd. Er is niets veranderd.',
  'lists.starter.group.documents': 'Documenten',
  'lists.starter.group.clothing': 'Kleding',
  'lists.starter.group.toiletries': 'Toiletspullen',
  'lists.starter.group.tech': 'Technologie',
  'lists.starter.group.health': 'Gezondheid',
  'lists.starter.item.passport': 'Paspoort of ID-kaart',
  'lists.starter.item.insurance': 'Reisverzekering',
  'lists.starter.item.tickets': 'Tickets en boekingen',
  'lists.starter.item.cards': 'Bankpassen en contant geld',
  'lists.starter.item.tshirts': 'T-shirts',
  'lists.starter.item.underwear': 'Ondergoed en sokken',
  'lists.starter.item.jacket': 'Jas',
  'lists.starter.item.shoes': 'Gemakkelijke schoenen',
  'lists.starter.item.toothbrush': 'Tandenborstel en tandpasta',
  'lists.starter.item.shampoo': 'Shampoo en zeep',
  'lists.starter.item.deodorant': 'Deodorant',
  'lists.starter.item.sunscreen': 'Zonnebrandcrème',
  'lists.starter.item.charger': 'Telefoonlader',
  'lists.starter.item.powerbank': 'Powerbank',
  'lists.starter.item.adapter': 'Stekkeradapter',
  'lists.starter.item.headphones': 'Koptelefoon',
  'lists.starter.item.medication': 'Medicijnen op recept',
  'lists.starter.item.firstAid': 'EHBO-set',
  'lists.starter.item.painkillers': 'Pijnstillers',
  'lists.starter.item.sanitizer': 'Handgel',
  'lists.group.remove.title': '‘{name}’ verwijderen?',
  'lists.group.remove.confirm': 'Groep verwijderen',
  'lists.group.remove.body': {
    one: 'Het {count} item erin blijft op de lijst staan, zonder groep.',
    other: 'De {count} items erin blijven op de lijst staan, zonder groep.',
  },
  'lists.group.remove.bodyEmpty': 'Er zit niets in.',
  'lists.group.toast.renamed': 'Groep hernoemd',
  'lists.group.toast.removed': 'Groep verwijderd',
  'lists.group.toast.renameFailed':
    'De nieuwe naam is niet opgeslagen. De groep houdt de oude naam.',
  'lists.group.toast.renameFailedBody': 'Probeer het zo nog eens.',
  'lists.group.toast.removeFailed':
    'De groep is niet verwijderd. De items staan waar ze stonden.',
  'lists.group.toast.removeFailedBody': 'Probeer het zo nog eens.',
  'lists.group.legacy.body':
    'Deze kopjes kunnen nog niet worden hernoemd of verwijderd.',
  'lists.group.legacy.action': 'Maak er groepen van',
  'lists.group.legacy.actionAria': 'Maak groepen van de kopjes in {list}',
  'lists.group.legacy.done':
    'Nu kun je ze hernoemen, verwijderen, inklappen, items ertussen verplaatsen en aangeven wie ze inpakt.',
  'lists.group.people.title': 'Wie pakt het in',
  'lists.group.people.done': 'Klaar',
  'lists.group.peopleAria': 'Kies wie {name} inpakt, nu: {people}',
  'lists.group.peopleNone': 'Nog niemand',
  'lists.group.toast.peopleSaved': 'Opgeslagen wie {name} inpakt',
  'lists.group.toast.peopleFailed':
    'Wie het inpakt is niet opgeslagen. Er is niets veranderd.',
  'lists.group.toast.peopleFailedBody': 'Probeer het zo nog eens.',
  'lists.group.legacy.ceiling':
    'Samen met de groepen die er al zijn, zouden deze de limiet van {max} groepen overschrijden.',
  'lists.group.legacy.failed':
    'De kopjes zijn niet omgezet. Er is niets veranderd.',
  'lists.group.legacy.failedBody': 'Probeer het zo nog eens.',
  'lists.group.empty': 'Nog niets in deze groep',
  'lists.group.toast.itemAdded': '{name} toegevoegd',
  'lists.item.menu.moveTo': 'Verplaatsen naar…',
  'lists.item.moveTo.title': '‘{name}’ verplaatsen naar',
  'lists.item.toast.moved': '‘{item}’ verplaatst naar {group}',
  'lists.item.toast.movedOut': '‘{item}’ verplaatst naar ‘Al het overige’',
  'lists.item.toast.moveFailed':
    'De verplaatsing is niet opgeslagen. Het item staat weer waar het stond.',
  'lists.item.toast.moveFailedBody': 'Probeer het zo nog eens.',
  'lists.group.addItem': 'Item toevoegen aan {name}',
  'lists.item.field.group': 'Groep',
  'lists.item.field.groupHint':
    'Optioneel. Items zonder groep staan onder ‘Al het overige’.',
  'lists.item.field.groupNone': 'Geen groep',
  'lists.item.field.groupLegacy':
    'Staat nu onder ‘{heading}’, wat nog geen groep is.',
  'lists.items.empty.viewerBody': 'Er is nog niets aan deze lijst toegevoegd.',
  'lists.dnd.fallbackName': 'dit item',
  'lists.dnd.picked': '{name} opgepakt.',
  'lists.dnd.dropped': '{name} neergezet. De nieuwe volgorde wordt opgeslagen.',
  'lists.dnd.cancelled': 'Geannuleerd. De volgorde blijft ongewijzigd.',
  'lists.menu.editItem': 'Item bewerken…',
  'lists.quickAdd.placeholder': 'Typ een item en druk op Enter',
  'lists.quickAdd.aria': 'Een item aan deze lijst toevoegen',
  'lists.quickAdd.detailsHint': 'Toevoegen met gewicht, groep of persoon',
  'lists.quickAdd.detailsAria': 'Een item met alle gegevens toevoegen',
  'lists.show': 'Weergeven',
  'lists.priority.high': 'Hoog',
  'lists.action.add': 'Toevoegen',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} onderdeel',
    other: '{count} onderdelen',
  },
  'lists.template.copiedIn': {
    one: '{count} item overgenomen, klaar om af te vinken.',
    other: '{count} items overgenomen, klaar om af te vinken.',
  },
  'lists.remove.listBody': {
    one: 'De lijst en zijn {count} item gaan van deze reis af. Opgeslagen sjablonen blijven ongemoeid.',
    other:
      'De lijst en zijn {count} items gaan van deze reis af. Opgeslagen sjablonen blijven ongemoeid.',
  },

  'lists.item.dialog.body':
    'Alles behalve de naam is optioneel — een gewicht maakt het paktotaal echt en een groep zet het item onder een kopje.',
  'lists.template.dialogBody':
    'Een sjabloon is een lijst die je werkruimte heeft bewaard. Toepassen kopieert het als nieuwe lijst naar deze reis — het origineel blijft ongemoeid.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': '„{name}” verwijderen?',
  actionsFor: 'Acties voor {name}',
  'lists.dnd.reorder': '{name} herschikken',
  'lists.action.untickItem': 'Vinkje bij {name} weghalen',
  'lists.action.tickOffItem': '{name} afvinken',
  'lists.item.assignAria': '{name} aan iemand toewijzen',
  'lists.item.reassignAria': '{item} is van {owner} — opnieuw toewijzen',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Geef deze boeking een naam die je in een lijst terugkent.',
  'error.titleLong': 'Houd de naam onder 160 tekens.',
  'book.error.required': 'Deze boeking mist: {field}.',
  'book.error.timeNeedsDate': 'Een tijd heeft de dag nodig waarop hij valt.',
  'book.error.endTimeNeedsDate':
    'Een eindtijd heeft de dag nodig waarop hij valt.',
  'book.error.endsBeforeStart': 'Dit eindigt voordat het begint.',
  'book.fieldName.checkInDay': 'aankomstdag',
  'book.fieldName.checkOutDay': 'vertrekdag',
  'book.stay.pickDay': 'Kies een dag',
  'book.stay.nights': {
    one: '{count} nacht',
    other: '{count} nachten',
  },
  'book.stay.range': '{from} tot {to}',
  'book.stay.label': 'Verblijf',
  'book.remove.keepsNights':
    'De nachten blijven in de reis. Alleen de boeking wordt verwijderd.',
  'book.menu.removeWithStay': 'Boeking en verblijf verwijderen',
  'book.removeStay.body':
    'De boeking en de nachten die ze betaalt, worden allebei verwijderd.',
  'book.toast.stayRemoved': 'Boeking en verblijf verwijderd',
  'book.error.endTimeBeforeStart': 'De eindtijd ligt voor de begintijd.',
  'book.error.guests': 'Het aantal personen moet een heel getal tot 1000 zijn.',
  'error.price': 'Dat bedrag kunnen we niet lezen.',
  'book.error.url': 'Een koppeling moet met http:// of https:// beginnen.',
  'book.error.confirmationLong':
    'Dat bevestigingsnummer is te lang om op te slaan.',
  'book.error.stopGone': 'Die halte hoort niet meer bij deze reis.',
  'book.ledger.unlinked':
    'De kostenregel van deze boeking blijft in de reiskosten staan, maar is er niet langer aan gekoppeld.',
  'book.ledger.updated': 'De kostenregel van deze boeking wordt {money}.',
  'book.ledger.needsDate':
    'Geef deze boeking een datum, dan komen de kosten bij de reiskosten.',
  'book.ledger.added':
    'Er wordt een regel van {money} aan de kosten van deze reis toegevoegd.',
  'book.fieldName.provider': 'aanbieder',
  'book.fieldName.location': 'locatie',
  'book.fieldName.confirmationNumber': 'bevestigingsnummer',
  'book.fieldName.link': 'koppeling',
  'book.fieldName.date': 'datum',
  'book.fieldName.time': 'tijd',
  'book.fieldName.endDate': 'einddatum',
  'book.fieldName.endTime': 'eindtijd',
  'book.fieldName.guests': 'aantal personen',
  'book.fieldName.price': 'prijs',
  'book.fieldName.stop': 'halte',
  'book.field.stop': 'Gekoppelde halte',
  'book.field.stopHint': 'Bij welke halte van het plan deze boeking hoort.',
  'book.field.stopHintEmpty':
    'Voeg eerst een plek aan een dag toe, daarna kun je deze boeking eraan koppelen',
  'book.field.stopPlaceholder': 'Niet aan een halte gebonden',
  'book.field.stopSearch': 'Zoek in haltes en dagen',
  'book.field.stopEmpty': 'Geen halte komt overeen',
  'book.ledger.splitStale.title':
    'Opgeslagen, maar de verdeling klopt niet meer',
  'book.ledger.splitStale.body':
    'De boeking en de nieuwe prijs zijn opgeslagen, maar de verdeling van deze kostenpost kon het nieuwe totaal niet volgen. Open de post bij Kosten en corrigeer de verdeling.',
  'book.action.done': 'Klaar',
  'book.copyConfirmation': 'het bevestigingsnummer van {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Vlucht',
  'transports.mode.train': 'Trein',
  'transports.mode.bus': 'Bus',
  'transports.mode.ferry': 'Veerboot',
  'transports.mode.car': 'Auto',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Vervoer',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tram',
  'transports.mode.bike': 'Fiets',
  'transports.mode.walk': 'Te voet',
  'transports.mode.other': 'Overig',
  'transports.mode.fallback': 'Traject',
  'transports.rank.earliest': 'Vroegste aankomst',
  'transports.rank.fewestChanges': 'Minste overstappen',
  'transports.connection.findStop': 'Zoek een halte',
  'transports.connection.findStopSearch': 'AMS, Centraal, Amsterdam…',
  'transports.connection.findStopEmpty':
    'Geen halte met die naam in de catalogus.',
  'transports.connection.hideStops': 'Verberg de haltes',
  'transports.connection.seeStops': 'Bekijk de haltes',
  'transports.connection.saving': 'Verbinding wordt bewaard',
  'transports.connection.use': 'Neem deze',
  'transports.connection.onFoot': 'Te voet',
  'transports.connection.service': 'Rit',
  'transports.connection.direct': 'rechtstreeks',
  'transports.connection.changes': {
    one: '{changes} overstap',
    other: '{changes} overstappen',
  },
  'transports.connection.tooLong':
    'Deze verbinding heeft meer dan {max} etappes, meer dan één reisrecord bevat. Zoek een kortere hop en noteer de rest apart.',
  'transports.connection.refusal.ceiling':
    'Deze maand geen zoekopdrachten meer over',
  'transports.connection.refusal.unconfigured':
    'Verbindingzoeken staat uit op deze deployment',
  'transports.connection.refusal.provider':
    'De dienstregelingdienst gaf geen antwoord',
  'transports.connection.refusal.plan':
    'Verbindingzoeken hoort niet bij dit plan',
  'transports.connection.refusal.planBody':
    'Stap over op een ander plan om dienstregelingen vanuit een reis te doorzoeken. Een rit blijft met de hand te noteren.',
  'transports.connection.refusal.ceilingBody':
    'Het maandtegoed van {ceiling} is op en vernieuwt op de eerste van volgende maand. Een rit blijft met de hand te noteren.',
  'transports.connection.refusal.unconfiguredBody':
    'Hier is geen dienstregelingdienst ingesteld, dus er is niets gezocht. Noteer de rit met de hand.',
  'transports.connection.refusal.providerBody':
    'Er kwam niets terug om te tonen. Probeer het zo nog eens, of noteer de rit met de hand.',
  'transports.connection.invitation':
    'Twee haltes en een datum, en de dienstregeling antwoordt. Er wordt niets bewaard tot je er een kiest.',
  'transports.connection.empty':
    'Er is op die datum geen verbinding gevonden tussen die twee haltes. Probeer een naburig station, of verbreed het modusfilter.',
  'transports.connection.credit': 'Dienstregelingen van',
  'transports.connection.searchFailed': 'De zoekopdracht liep niet',
  'transports.connection.searchFailedBody': 'Probeer het zo nog eens.',
  'transports.connection.saved': 'Verbinding bewaard',
  'transports.connection.replaced': 'Route vervangen',
  'transports.connection.replacedBody':
    'De boekingscode en de stoel blijven onaangeroerd.',
  'transports.connection.saveFailed': 'De verbinding is niet bewaard',
  'transports.connection.saveError': 'Dat is niet bewaard',
  'transports.connection.fromHint':
    'Kies een halte — een dienstregeling wordt gevraagd waar, niet hoe het heet.',
  'transports.connection.toHint': 'Kies een halte uit de catalogus.',
  'transports.connection.timeHint':
    'Een dienstregeling antwoordt met de eerstvolgende vertrektijden; dit bepaalt welke.',
  'transports.connection.onlyModes': 'Alleen deze modi',
  'transports.connection.searching': 'De dienstregeling wordt doorzocht',
  'transports.connection.search': 'Verbindingen zoeken',
  'transports.connection.title': 'Van {from} naar {to}',
  'transports.status.idea': 'Idee',
  'transports.status.pending': 'In afwachting',
  'transports.status.confirmed': 'Bevestigd',
  'transports.status.completed': 'Afgerond',
  'transports.status.cancelled': 'Geannuleerd',
  'transports.end.fromAirport': 'Vanaf luchthaven',
  'transports.end.toAirport': 'Naar luchthaven',
  'transports.end.fromPort': 'Vanaf haven',
  'transports.end.toPort': 'Naar haven',
  'transports.end.fromStation': 'Vanaf station',
  'transports.end.toStation': 'Naar station',
  'transports.end.from': 'Vanaf',
  'transports.end.to': 'Naar',
  'transports.end.pickUp': 'Ophalen',
  'transports.end.dropOff': 'Inleveren',
  'transports.end.departureDay': 'Vertrekdag',
  'transports.end.arrivalDay': 'Aankomstdag',
  'transports.end.pickUpDay': 'Ophaaldag',
  'transports.end.returnDay': 'Inleverdag',
  'transports.dayNumber': 'Dag {n}',
  'transports.error.titleEmpty':
    'Geef dit traject een naam die je in een lijst terugkent.',
  'transports.error.date': 'Een datum schrijf je JJJJ-MM-DD.',
  'transports.error.time': 'Een tijd schrijf je UU:MM op een 24-uursklok.',
  'transports.error.departureNeedsDate':
    'Een vertrektijd heeft de dag nodig waarop hij valt.',
  'transports.error.arrivalNeedsDate':
    'Een aankomsttijd heeft de dag nodig waarop hij valt.',
  'transports.error.code': 'Een code is 2 tot 8 letters of cijfers.',
  'transports.error.distance':
    'Een afstand is een aantal kilometers, tot 100.000.',
  'transports.error.arrivesBeforeDeparts':
    'Dit traject komt aan voordat het vertrekt.',
  'transports.error.timingHint':
    'Verschuif een van beide tijden, zodat het traject echt te halen is.',
  'transports.error.arrivalDayBeforeDeparture':
    'De aankomstdag ligt vóór de vertrekdag.',
  'transports.error.returnDayBeforePickUp':
    'De inleverdag ligt vóór de ophaaldag.',
  'transports.field.noDay': 'Nog geen dag',
  'transports.fill.legend': 'Hoe je dit invult',
  'transports.fill.manual': 'Zelf invoeren',
  'transports.fill.searchAgain': 'Opnieuw zoeken',
  'transports.fill.search': 'Verbindingen zoeken',
  'transports.chain.unsplit': 'Weer één reis van maken',
  'transports.field.arrivalDayHint':
    'Een reis die de volgende ochtend aankomt, zegt dat hier.',
  'transports.chain.splitHint':
    'Onderweg overstappen? Leg elk deel vast met een eigen treinnummer, spoor, stoel en tijden.',
  'transports.chain.split': 'Opdelen in etappes',
  'transports.chain.stopNumber': 'halte {n}',
  'transports.chain.change': 'Overstap {n}',
  'transports.chain.removeStation': '{label} verwijderen',
  'transports.chain.findStation': 'Zoek een luchthaven of station',
  'transports.chain.findStationFor':
    'Zoek een luchthaven of station voor {label}',
  'transports.chain.findPlaceholder': 'AMS, Schiphol, Amsterdam…',
  'transports.chain.findEmpty': 'Geen match — typ de halte hieronder zelf in.',
  'transports.chain.stopLabel': 'Halte',
  'transports.chain.stopPlaceholder': 'Amsterdam Centraal',
  'transports.chain.timezoneHint': 'Op welke klok deze halte loopt',
  'transports.chain.timezoneAt': 'Tijdzone bij {label}',
  'transports.chain.timezonePlaceholder': 'Niet opgegeven',
  'transports.chain.timezoneSearch': 'Tokio, Lissabon, UTC…',
  'transports.chain.acrossClocks': '{gap} over twee klokken',
  'transports.chain.addStopAfter': 'Halte toevoegen na {label}',
  'transports.chain.servicePlaceholder': 'IC 3021',
  'transports.chain.leaves': 'Vertrekt uit {label}',
  'transports.chain.reaches': 'Komt aan in {label}',
  'transports.chain.dayOfLeg': '{label} van etappe {n}',
  'transports.chain.formError': 'Deze keten kan niet worden bewaard',
  'transports.chain.atCap':
    'Een keten bevat hoogstens {max} etappes — dat begrenst wat één keer bewaren draagt, niet hoeveel overstappen een reis mag hebben.',
  'transports.chain.hint':
    'Voeg op elke etappe een halte toe om een treinwissel vast te leggen; elke etappe houdt haar eigen treinnummer, spoor en stoel.',
  'transports.field.timezone': 'Tijdzone',
  'transports.field.platform': 'Spoor',
  'transports.chain.legNumber': 'Etappe {n}',
  'transports.chain.platform': 'Spoor {value}',
  'transports.chain.seat': 'Stoel {value}',
  'transports.chain.error.stopName':
    'Elke halte heeft een naam nodig — hier stap je over.',
  'transports.chain.error.stopNameLong':
    'Houd de naam van een halte onder 200 tekens.',
  'transports.chain.error.timezone': 'Kies een tijdzone uit de lijst.',
  'transports.chain.error.tooManyLegs':
    'Een keten bevat hoogstens {max} trajecten.',
  'transports.bookingRefFor': 'het boekingsnummer van {title}',
  'transports.doorToDoor': 'Dat is {gap} van deur tot deur.',
  'transports.title.fromTo': '{operator} van {from} naar {to}',
  'transports.title.from': '{operator} vanaf {from}',
  'transports.title.to': '{operator} naar {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Geen tijden om te vergelijken',
  'transports.junction.unknown.detail':
    'Zet datum en tijd bij beide trajecten, dan wordt deze overstap voor je nagekeken.',
  'transports.junction.impossible.headline':
    'Vertrekt {gap} voordat het vorige traject aankomt',
  'transports.junction.impossible.detail':
    '„{to}” vertrekt voordat „{from}” aankomt, dus beide zijn niet te halen. Verschuif er een.',
  'transports.junction.tight.headline': '{gap} om over te stappen',
  'transports.junction.tight.detail':
    'Voor {mode} heb je meestal ongeveer {required} nodig. Dit is krap.',
  'transports.junction.tight.detailAt':
    'Voor {mode} heb je in {place} meestal ongeveer {required} nodig. Dit is krap.',
  'transports.junction.ok.headline': '{gap} ertussen',
  'transports.junction.ok.detail':
    'Aankomst op {landing} maar het volgende traject vertrekt van {boarding} — je moet er nog naartoe.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Notitie gedeeld',
  'collab.note.toast.sharedBody': 'Iedereen op de reis ziet hem nu.',
  'collab.note.toast.shareFailed': 'De notitie is niet gedeeld',
  'collab.note.toast.updated': 'Notitie bijgewerkt',
  'collab.note.toast.updateFailed': 'De notitie is niet bijgewerkt',
  'collab.note.dialog.editTitle': 'Deze notitie bewerken',
  'collab.note.dialog.addTitle': 'Nieuwe gedeelde notitie',
  'collab.note.dialog.body':
    'Restauranttips, visumregels, de code van de voordeur — alles wat de hele reis moet onthouden, op één plek.',
  'collab.note.field.title': 'Titel',
  'collab.note.field.titlePlaceholder': 'Voordeurcode',
  'collab.note.field.body': 'Notitie',
  'collab.note.field.bodyPlaceholder':
    '4821, dan het hekje. Het sleutelkastje zit links van de deur.',
  'collab.note.field.categoryHint':
    'Groepeert het bord onder een filter. Optioneel.',
  'collab.note.field.categoryPlaceholder': 'Logistiek',
  'collab.note.field.pin': 'Bovenaan het bord vastzetten',
  'collab.note.field.pinHint':
    'Vastgezette notities staan vooraan, wat er ook bijkomt.',
  'collab.note.action.saving': 'Notitie wordt opgeslagen',
  'collab.note.action.save': 'Notitie opslaan',
  'collab.note.action.share': 'Notitie delen',
  'collab.poll.toast.opened': 'Stemming open',
  'collab.poll.toast.openedBody': 'Iedereen op de reis kan nu stemmen.',
  'collab.poll.toast.openFailed': 'De stemming is niet geopend',
  'collab.poll.dialog.addTitle': 'Nieuwe stemming',
  'collab.poll.field.question': 'Vraag',
  'collab.poll.field.questionPlaceholder': 'Waar eten we de laatste avond?',
  'collab.poll.field.optionsLegend': 'Keuzes',
  'collab.poll.field.option': 'Antwoord {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Nog een antwoord',
  'collab.poll.action.addOption': 'Antwoord toevoegen',
  'collab.poll.action.removeOption': 'Antwoord verwijderen {n}',
  'collab.poll.field.multi': 'Meerdere keuzes toestaan',
  'collab.poll.field.multiHint':
    'Uit betekent één stem per persoon, en van gedachten veranderen verplaatst hem.',
  'collab.poll.action.opening': 'Stemming wordt geopend',
  'collab.poll.action.open': 'Stemming openen',
  'collab.poll.error.tooFew':
    'Een stemming heeft minstens twee dingen nodig om uit te kiezen.',
  'collab.poll.error.duplicate':
    'Twee antwoorden zeggen hetzelfde. Geef elk zijn eigen woorden.',
  'collab.presence.viewingNow': 'kijken nu mee',
  'collab.presence.unnamed': 'Naamloos lid',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} tabblad open',
    other: '{name} — {count} tabbladen open',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Mee eens',
  'collab.reaction.love': 'Vind ik mooi',
  'collab.reaction.funny': 'Grappig',
  'collab.reaction.celebrate': 'Feest',
  'collab.reaction.thanks': 'Dank je',
  'collab.reaction.looking': 'Ik kijk',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, jij erbij',
  'collab.thread.today': 'Vandaag',
  'collab.thread.emptyBody':
    'Iedereen op deze reis deelt één gesprek. Beslissingen die je hier neemt, blijven bij de reis in plaats van verspreid te raken over groepschats.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Begin het gesprek',
  'collab.thread.loadOlder': 'Eerdere berichten laden',
  'collab.thread.loadingOlder': 'Eerdere berichten worden geladen',
  'collab.thread.loadOlderFailed': 'Eerdere berichten zijn niet geladen',
  'collab.thread.retry': 'Opnieuw proberen',
  'collab.thread.start': 'Hier begint het gesprek',
  'collab.thread.loadedEarlier': {
    one: '{earlier} eerder bericht geladen',
    other: '{earlier} eerdere berichten geladen',
  },
  'collab.thread.newFrom': 'Nieuw bericht van {name}',
  'collab.thread.newMany': {
    one: '{new} nieuw bericht',
    other: '{new} nieuwe berichten',
  },
  'collab.toast.reactionFailed': 'De reactie is niet opgeslagen',
  'collab.toast.messageDeleted': 'Bericht verwijderd',
  'collab.toast.deleteFailed': 'Het bericht is niet verwijderd',
  'collab.toast.notSent': 'Niet verzonden',
  'collab.toast.notSentBody':
    'Het bericht kon niet worden verzonden. Probeer het zo nog eens.',
  'collab.toast.messageUpdated': 'Bericht bijgewerkt',
  'collab.toast.editFailed': 'De wijziging is niet opgeslagen',
  'collab.message.deleteTitle': 'Dit bericht verwijderen?',
  'collab.message.deleteBody':
    'De tekst verdwijnt uit het gesprek. Antwoorden erop blijven staan.',
  'collab.message.delete': 'Bericht verwijderen',
  'collab.message.reply': 'Antwoorden',
  'collab.message.menuEdit': 'Bericht bewerken…',
  'collab.message.react': 'Op dit bericht reageren',
  'collab.message.edited': 'bewerkt',
  'collab.message.actionsFor': 'Acties voor het bericht van {name}',
  'collab.compose.editingYours': 'Je bewerkt je bericht',
  'collab.compose.replyingTo': 'Antwoord aan {name}',
  'collab.compose.cancelReply': 'Antwoord annuleren',
  'collab.compose.cancelEdit': 'Bewerken annuleren',
  'collab.compose.placeholder': 'Schrijf naar de reis',
  'collab.compose.placeholderText': 'Zeg iets tegen de groep…',
  'collab.compose.editPlaceholder': 'Je bericht bewerken',
  'collab.compose.editPlaceholderText': 'Verander wat je zei…',
  'collab.compose.send': 'Bericht versturen',
  'collab.compose.savingEdit': 'Wijziging wordt opgeslagen',
  'collab.compose.save': 'Opslaan',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Druk op Enter om te verzenden, Shift en Enter voor een nieuwe regel.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Druk op Escape om te annuleren.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Gebruik de verzendknop om het bericht te verzenden.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Opnieuw proberen',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Je wijzigingen staan nog in het tekstvak. Controleer je verbinding en probeer het opnieuw.',
  'collab.hint.sends': 'verstuurt',
  'collab.hint.addsLine': 'voegt een regel toe',
  'collab.hint.cancels': 'annuleert',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Notitie verwijderd',
  'collab.toast.noteRemoveFailed': 'De notitie is niet verwijderd',
  'collab.notes.empty.title': 'Geen gedeelde notities',
  'collab.notes.empty.body':
    'Restauranttips, visumregels, de code van de voordeur — alles wat de hele reis moet onthouden.',
  'collab.notes.empty.action': 'Schrijf de eerste notitie',
  'collab.note.menu.edit': 'Notitie bewerken…',
  'collab.note.menu.unpin': 'Losmaken',
  'collab.note.menu.pin': 'Bovenaan vastzetten',
  'collab.note.remove': 'Notitie verwijderen',
  'collab.note.removeBody':
    'De notitie verdwijnt van het bord voor iedereen op de reis.',
  'collab.note.new': 'Nieuwe notitie',
  'collab.poll.toast.voteFailed': 'Je stem is niet opgeslagen',
  'collab.poll.toast.voteFailedBody': 'De uitslag blijft hetzelfde.',
  'collab.poll.toast.closed': 'Stemming gesloten',
  'collab.poll.toast.closeFailed': 'De stemming is niet gesloten',
  'collab.poll.toast.removed': 'Stemming verwijderd',
  'collab.poll.toast.removeFailed': 'De stemming is niet verwijderd',
  'collab.polls.heading': 'Stemmingen',
  'collab.polls.empty.title': 'Geen open stemmingen',
  'collab.polls.empty.body':
    'Als de groep het niet eens wordt over een restaurant, leg het in stemming en laat het antwoord zichzelf beslechten.',
  'collab.polls.empty.action': 'Vraag het de groep',
  'collab.poll.menu.close': 'Stemming sluiten',
  'collab.poll.remove': 'Stemming verwijderen',
  'collab.poll.removeTitle': 'Deze stemming verwijderen?',
  'collab.poll.actionsFor': 'Acties voor de stemming „{question}”',
  'collab.badge.pinned': 'Vastgezet',
  'collab.badge.closed': 'Gesloten',
  'collab.badge.open': 'Open staat',
  'collab.badge.multi': 'Meerkeuze',
  'collab.badge.leading': 'Staat voor',
  'collab.poll.removeBody': {
    one: '„{question}” en de {count} stem erop verdwijnen voor iedereen.',
    other: '„{question}” en de {count} stemmen erop verdwijnen voor iedereen.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} van {count} stem',
    other: '{label} — {votes} van {count} stemmen',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} van {count} stem, jouw stem erbij',
    other: '{label} — {votes} van {count} stemmen, jouw stem erbij',
  },
  'collab.poll.voteCount': {
    one: '{count} stem',
    other: '{count} stemmen',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'De bestanden konden niet worden geladen',
  'files.page.empty': 'Nog geen bijlagen',
  'files.page.summary': '{files} · {size} voor deze reis',
  'files.page.thisTrip': 'Deze reis',
  'files.page.workspaceStorage': 'Opslagruimte van de werkruimte',
  'files.page.photosCaption': 'Afbeeldingen van deze reis',
  'files.page.documents': 'Tickets en bonnetjes',
  'files.page.documentsCaption':
    'Klaar voor de grenscontrole en de boekhouding',
  'files.count.filtered': '{shown} van {total}',
  'files.storage.meter': '{used} van {limit}',
  'files.storage.meterUnlimited': '{used} bij onbeperkte opslag',
  'files.storage.ofLimit': 'van {limit}',
  'files.storage.percentUsed': '{percent}% gebruikt',
  'files.storage.unlimited': 'onbeperkt',
  'files.error.missingTripFile': 'Dat bestand hoort niet bij deze reis.',
  'files.error.missingCopy': 'De opgeslagen kopie van dit bestand ontbreekt.',
  'files.reject.empty': '‘{name}’ is leeg, dus er valt niets op te slaan.',
  'files.reject.tooLarge':
    '‘{name}’ is {size} groot. Per bestand geldt een limiet van {limit}.',
  'files.reject.unsupportedType':
    'Deze werkruimte ondersteunt het bestandstype van ‘{name}’ niet. Probeer een pdf, afbeelding, document of agendabestand.',
  'files.reject.quota':
    'Voor ‘{name}’ is {size} nodig, maar van de {limit} in je abonnement is nog maar {remaining} vrij. Verwijder een bestand of kies een ruimer abonnement.',
  'files.count.attached': {
    one: '{count} bestand',
    other: '{count} bestanden',
  },
  'files.kind.document': 'Document',
  'files.kind.photo': 'Foto',
  'files.kind.ticket': 'Kaartje',
  'files.kind.receipt': 'Bon',
  'files.kind.map': 'Kaart',
  'files.kind.other': 'Overig',
  'files.kindChoice.ticket': 'Kaartje of pas',
  'files.kindChoice.map': 'Kaart of route',
  'files.toast.removed': 'Bestand verwijderd',
  'files.toast.removeFailed': 'Het bestand is niet verwijderd',
  'files.toast.downloadFailed': 'Het downloaden is niet begonnen',
  'files.toast.gone': 'Het bestand is niet meer beschikbaar in dit tabblad.',
  'files.toast.uploadFailed': 'Het uploaden is mislukt. Probeer het opnieuw.',
  'files.toast.updated': 'Bestand bijgewerkt',
  'files.toast.updateFailed': 'Het bestand is niet bijgewerkt',
  'files.storage.full': 'Deze werkruimte heeft geen opslag meer',
  'files.storage.used':
    '{used} van {limit} is gebruikt. Verwijder hieronder een bestand, of ga naar een hoger pakket, voordat je nog iets toevoegt.',
  'files.storage.perFile': 'tot {size} per stuk',
  'files.action.add': 'Bestanden toevoegen',
  'files.action.choose': 'Bestanden kiezen',
  'files.action.upload': 'Bestanden uploaden',
  'files.places.title': 'Plaatsenbestand',
  'files.places.description':
    'Download de plaatsen van deze reis als GeoJSON of GPX. GPX bevat alleen plaatsen met geldige coördinaten; GeoJSON behoudt alle plaatsen.',
  'files.places.action': 'Plaatsen downloaden (.geojson)',
  'files.places.gpxAction': 'Plaatsen downloaden (.gpx)',
  'files.places.gpxDone':
    'GPX gedownload. Overgeslagen plaatsen zonder geldige coördinaten: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX zonder waypoints gedownload. Alle plaatsen zijn overgeslagen omdat ze geen geldige coördinaten hebben: {formattedCount}.',
  'files.places.empty': 'Voeg plaatsen toe aan deze reis om ze te downloaden.',
  'files.places.error':
    'Het plaatsenbestand kon niet worden voorbereid. Probeer het opnieuw.',
  'files.places.pending': 'Plaatsenbestand voorbereiden…',
  'files.places.done': 'Plaatsenbestand gedownload.',
  'files.calendar.live.action': 'Actuele kalenderlink',
  'files.calendar.live.title': 'Actuele kalenderlink',
  'files.calendar.warning':
    'Iedereen met deze link kan de plaatsen, tijden, adressen en notities van deze reis zonder account lezen. Bescherm hem als een wachtwoord.',
  'files.calendar.enable.action': 'Link maken',
  'files.calendar.link.once':
    'Kopieer hem nu - we tonen hem maar één keer. Maak een nieuwe link als je hem kwijtraakt; de oude werkt dan niet meer.',
  'files.calendar.link.address': 'Linkadres',
  'files.calendar.link.copy': 'Link kopiëren',
  'files.calendar.link.copied': 'Link gekopieerd',
  'files.calendar.link.copyFailed':
    'Kopiëren is niet gelukt. Selecteer het adres en kopieer het zelf.',
  'files.calendar.link.open': 'Openen in je kalenderapp',
  'files.calendar.link.google': 'Toevoegen aan Google Agenda',
  'files.calendar.link.outlook': 'Toevoegen aan Outlook',
  'files.calendar.link.done': 'Klaar',
  'files.calendar.link.stays':
    'Bevestigingsnummers, prijzen en bestanden blijven in planned.travel.',
  'files.calendar.freshness':
    'Kalenderapps kunnen enkele uren, soms langer, nodig hebben om een wijziging te tonen.',
  'files.calendar.state.on': 'Kalenderlink is actief',
  'files.calendar.state.lastFetched':
    'Een kalender heeft deze link voor het laatst {when} gecontroleerd',
  'files.calendar.state.neverFetched': 'Nog niet opgehaald',
  'files.calendar.rotate.action': 'Nieuwe link maken',
  'files.calendar.rotate.confirmTitle': 'Nieuwe link maken?',
  'files.calendar.rotate.confirmBody':
    'De oude link werkt vanaf nu niet meer. Kalenders die deze gebruiken worden pas weer bijgewerkt als je ze de nieuwe link geeft.',
  'files.calendar.rotate.busy': 'Nieuwe link maken…',
  'files.calendar.error.rotate':
    'We konden niet bevestigen dat er een nieuwe link is gemaakt. De huidige status staat hieronder; probeer het zo nodig opnieuw.',
  'files.calendar.rotate.confirm': 'Nieuwe link maken',
  'files.calendar.off.action': 'Uitschakelen',
  'files.calendar.off.confirmTitle': 'Deze kalenderlink uitschakelen?',
  'files.calendar.off.confirmBody':
    'De link werkt meteen niet meer. Kalenders behouden ontvangen afspraken, maar werken ze niet meer bij.',
  'files.calendar.off.confirm': 'Uitschakelen',
  'files.calendar.off.busy': 'Uitschakelen…',
  'files.calendar.closeGuard.title': 'Sluiten zonder de link te kopiëren?',
  'files.calendar.closeGuard.body':
    'We kunnen hem niet opnieuw tonen. Je moet dan een nieuwe maken.',
  'files.calendar.closeGuard.confirm': 'Toch sluiten',
  'files.calendar.closeGuard.cancel': 'Openhouden',
  'files.calendar.error.enable':
    'We konden niet bevestigen dat de link is gemaakt. Hieronder staat de huidige status. Staat hij aan maar heb je hem nooit gezien, schakel hem dan uit en maak hem opnieuw.',
  'files.calendar.error.off':
    'We konden niet bevestigen dat de link is uitgeschakeld. Hieronder staat de huidige status; probeer het indien nodig opnieuw.',
  'files.calendar.error.load':
    'De kalenderlink voor deze reis kon niet worden gecontroleerd. Probeer het opnieuw.',
  'files.calendar.retry': 'Opnieuw proberen',
  'files.calendar.off.confirmBodyUnused':
    'Deze link is nog niet gebruikt. Hij werkt meteen niet meer.',
  'files.calendar.link.fallback':
    'Lukt toevoegen niet op je telefoon, open deze pagina dan op een computer.',
  'files.calendar.link.newTab': 'opent in een nieuw tabblad',
  'files.calendar.title': 'Agenda',
  'files.calendar.description':
    'Neem deze reis mee naar de agenda-app die je al gebruikt.',
  'files.calendar.download.action': 'Agendabestand downloaden (.ics)',
  'files.calendar.download.hint':
    'Een momentopname van de reis zoals die nu is. Hij wordt niet bijgewerkt.',
  'files.calendar.undated':
    'Deze reis heeft nog geen data, dus alleen reserveringen en ritten met een datum verschijnen.',
  'files.calendar.download.error':
    'We konden het bestand niet voorbereiden. Probeer het opnieuw.',
  'files.calendar.timesNote':
    'Ritten met een tijdzone verschijnen overal op hetzelfde moment. Al het andere verschijnt op de geplande kloktijd, waar je agenda ook is.',
  'files.drop.active': 'Loslaten om te uploaden',
  'files.drop.pasteHint':
    'plakt een gekopieerde afbeelding of schermafbeelding',
  'files.reject.blockedType':
    '„{name}” is niet toegevoegd: XML-bestanden en gecomprimeerde SVG-bestanden worden hier om veiligheidsredenen niet opgeslagen. Sla het op als pdf of afbeelding en voeg dat in plaats daarvan toe.',
  'files.drop.idle': 'Sleep bestanden hierheen',
  'files.empty.title': 'Geen bestanden op deze reis',
  'files.empty.body':
    'Alles wat je anders bij de incheckbalie uit een mailbox zou moeten opdiepen staat hier, bij de reis waar het bij hoort.',
  'files.empty.hint':
    'Instapkaarten, hotelbevestigingen, kaartjes, verzekeringspapieren en de bonnen die je uitgaven onderbouwen.',
  'files.heading': 'Bijlagen',
  'files.tableCaption': 'Bestanden bij deze reis',
  'files.menu.download': 'Downloaden',
  'files.menu.rename': 'Hernoemen en beschrijven…',
  'files.menu.remove': 'Bestand verwijderen',
  'files.remove.body':
    'Het bestand wordt uit de opslag én van deze reis gewist, en {size} komt vrij. Dit kan niet ongedaan worden gemaakt.',
  'files.queue.clear': 'Afgeronde opruimen',
  'files.column.file': 'Bestand',
  'files.column.size': 'Grootte',
  'files.column.addedBy': 'Toegevoegd door',
  'files.column.when': 'Wanneer',
  'files.status.uploaded': 'Geüpload',
  'files.status.failed': 'Mislukt',
  'files.status.cancelled': 'Geannuleerd',
  'files.status.uploading': 'Uploaden',
  'files.status.waiting': 'Wacht',
  'files.error.nameEmpty':
    'Een bestand heeft een naam nodig waarmee je het terugvindt.',
  'files.field.kindHint':
    'Bepaalt onder welk filter het staat en welk teken het krijgt.',
  'files.field.kindAria': 'Soort bestand',
  'files.field.description': 'Omschrijving',
  'files.field.descriptionPlaceholder':
    'Verzekeringspolis — dekt het hele gezelschap, schadenummer op pagina 2.',
  'files.dialog.title': 'Bestandsgegevens',
  'files.action.saving': 'Bestand wordt opgeslagen',
  'files.action.save': 'Gegevens opslaan',
  'files.queue.someFailed': {
    one: '{count} bestand is niet geüpload. De reden staat bij elke regel — verder is er niets in de batch geraakt.',
    other:
      '{count} bestanden zijn niet geüpload. De reden staat bij elke regel — verder is er niets in de batch geraakt.',
  },

  'files.action.cancelUploadOf': 'Uploaden van {name} annuleren',
  'files.action.dismissOf': '{name} sluiten',
  'files.status.downloadingOf': '{name} wordt gedownload',
  'files.status.uploadingOf': '{name} wordt geüpload',
  'files.status.uploadingCount': {
    one: '{count} bestand wordt geüpload',
    other: '{count} bestanden worden geüpload',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - gemaakt op {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Export klaar: {title}',
  'files.export.email.body': {
    one: 'Je export van {title} is klaar. Deze wordt {count} dag bewaard.',
    other: 'Je export van {title} is klaar. Deze wordt {count} dagen bewaard.',
  },
  'files.export.email.action': 'Ga naar de export',
  'files.export.email.text': '{body}\n\n{limit}\n\nGa naar de export: {url}',
  'files.export.limit': {
    one: 'Een reis bewaart de {count} nieuwste export.',
    other: 'Een reis bewaart de {count} nieuwste exports.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Reis exporteren',
  'files.export.description':
    'Een afdrukbare kopie van de reis: dagen, stops, reserveringen, vervoer en verblijven. Geef hem aan iemand zonder account.',
  'files.export.kept': {
    one: 'Elke export wordt {count} dag bewaard.',
    other: 'Elke export wordt {count} dagen bewaard.',
  },
  'files.export.empty.title': 'Nog geen exports',
  'files.export.empty.body':
    'Maak een afdrukbare kopie van de reis om naar iemand zonder account te sturen.',
  'files.export.empty.bodyViewer':
    'De eigenaar of een bewerker van deze reis kan er een maken.',
  'files.export.format.pdf': 'PDF-bestand',
  'files.export.format.html': 'Afdrukbare pagina',
  'files.export.artifact': 'Reisexport, {date}',
  'files.export.download': 'Downloaden',
  'files.export.downloadLabelPdf': 'De pdf van {date} downloaden',
  'files.export.downloadLabelHtml':
    'De afdrukbare pagina van {date} downloaden',
  'files.export.error.list': 'De lijst met exports is niet geladen.',
  'files.export.retry': 'Opnieuw proberen',
  'files.export.error.missing':
    'Die export wordt niet meer bewaard. Exporteer de reis opnieuw.',
  'files.export.error.missingViewer': 'Die export wordt niet meer bewaard.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Uploaden geannuleerd.',
  'files.error.badAnswer':
    'De server stuurde een antwoord dat deze browser niet kon lezen.',
  'files.error.connection':
    'De verbinding viel weg tijdens het uploaden. Controleer je netwerk en probeer het opnieuw.',
  'files.error.timeout': 'Het uploaden duurde te lang. Probeer het opnieuw.',
  'files.error.refused': 'De server weigerde de upload ({status}).',
  'files.error.downloadShape':
    'De download kwam terug in een vorm die we niet konden opslaan.',
  'files.error.downloadFailed': 'Het downloaden is mislukt ({status}).',
  'files.toast.uploadedOne': 'Bestand geüpload',
  'files.toast.uploadedManyBody': '{size} aan deze reis toegevoegd.',
  'files.toast.failedOne': 'Dat bestand is niet geüpload',
  'files.toast.failedManyBody': 'De rij hieronder zegt per stuk waarom.',
  'files.error.tooMany': {
    one: 'Er kan maar {count} bestand tegelijk bij, dus „{name}” bleef erbuiten. Sleep het er los nog eens in.',
    other:
      'Er kunnen maar {count} bestanden tegelijk bij, dus „{name}” bleef erbuiten. Sleep het er los nog eens in.',
  },
  'files.toast.uploadedMany': {
    one: '{count} bestand geüpload',
    other: '{count} bestanden geüpload',
  },
  'files.toast.failedMany': {
    one: '{count} bestand is niet geüpload',
    other: '{count} bestanden zijn niet geüpload',
  },

  'files.export.request': 'Reis exporteren',
  'files.export.includeReferences': 'Bevestigingscodes opnemen',
  'files.export.includeReferencesHint':
    'Laat dit uit als je het bestand naar iemand buiten je werkruimte stuurt.',
  'files.export.pending':
    'Je export wordt voorbereid. Je kunt deze pagina verlaten; het bestand verschijnt in deze lijst zodra het klaar is.',
  'files.export.slow':
    'Dit duurt langer dan normaal. Het bestand verschijnt hier zodra het klaar is. Exporteer opnieuw als het niet verschijnt.',
  'files.export.refresh': 'Vernieuwen',
  'files.export.ready': 'Je export is klaar',
  'files.export.quota': {
    one: 'Het maandelijkse tegoed van deze werkruimte van {count} exports is verbruikt. De teller begint opnieuw op {date}.',
    other:
      'Het maandelijkse tegoed van deze werkruimte van {count} exports is verbruikt. De teller begint opnieuw op {date}.',
  },
  'files.export.error.request': 'De export is niet gestart',
  'files.export.error.requestBody':
    'Deze poging is niet meegeteld. Probeer het zo nog eens.',
  'files.export.doc.overview': 'Overzicht',
  'files.export.doc.timezone': 'Tijdzone',
  'files.export.doc.days': 'Dagen',
  'files.export.doc.day': {
    one: 'Dag {count} - {date}',
    other: 'Dag {count} - {date}',
  },
  'files.export.doc.dayUndated': { one: 'Dag {count}', other: 'Dag {count}' },
  'files.export.doc.dayEmpty': 'Nog niets gepland.',
  'files.export.doc.reservations': 'Reserveringen',
  'files.export.doc.transport': 'Vervoer',
  'files.export.doc.reference': 'Referentie {code}',
  'files.export.doc.route': '{from} naar {to}',
  'files.export.doc.stays': 'Waar we verblijven',
  'files.export.doc.nights': {
    one: 'Nachten: {count}',
    other: 'Nachten: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Niet alle dagen passen in één document. De eerste {count} dagen worden getoond.',
    other:
      'Niet alle dagen passen in één document. De eerste {count} dagen worden getoond.',
  },
  'files.export.doc.truncatedRows': {
    one: 'De eerste {count} van {total} worden getoond.',
    other: 'De eerste {count} van {total} worden getoond.',
  },
  'files.export.notify': 'Mail mij zodra de export klaar is',
  'files.export.viewer':
    'Alleen eigenaren en bewerkers kunnen een export maken. Je kunt bestaande exports downloaden.',
  'files.export.jump': 'Naar exports',
  'files.export.fromLink': 'Via je link',
  'files.export.linkGone':
    'Deze export wordt niet meer bewaard. Maak hieronder een nieuwe.',
  'files.export.allowance': {
    one: 'Deze maand {used} van {count} export gebruikt',
    other: 'Deze maand {used} van {count} exports gebruikt',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} export deze maand',
    other: '{count} exports deze maand',
  },
  'files.export.linkGoneViewer': 'Die export wordt niet meer bewaard.',
  'files.calendar.tab.trip': 'Deze reis',
  'files.calendar.tab.workspace': 'Mijn reizen',
  'files.calendar.workspace.warning':
    'Iedereen met deze link kan zonder account je niet-gearchiveerde reizen in deze werkruimte lezen: de {count} met de nieuwste startdatums. Nieuwe reizen verschijnen vanzelf. Bescherm de link als een wachtwoord.',
  'files.calendar.workspace.nameNote':
    'Deze link verschijnt in je agenda als ‘planned.travel’. Hernoem hem als je er meer dan één hebt.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Verlofbudget {year}',
  'vacay.allowance.daysLeft': {
    one: 'Nog {value} dag',
    other: 'Nog {value} dagen',
  },
  'vacay.allowance.daysOver': {
    one: '{value} dag te veel',
    other: '{value} dagen te veel',
  },
  'vacay.allowance.progress': 'Gebruikte dagen: {used} van {total}',
  'vacay.allowance.tile.days': 'Dagen',
  'vacay.allowance.tile.used': 'Gebruikt',
  'vacay.allowance.tile.carried': 'Overgedragen',
  'vacay.allowance.tile.edit.days': 'Dagen bewerken, nu {value}',
  'vacay.allowance.input.days': 'Je verlofbudget voor {year}',
  'vacay.allowance.input.invalid': 'Voer een geheel getal van 0 tot 365 in.',
  'vacay.allowance.save': 'Opslaan',
  'vacay.allowance.cancel': 'Annuleren',
  'vacay.allowance.saving': 'Opslaan…',
  'vacay.allowance.default.hint':
    'Standaardbudget. Selecteer om je eigen budget in te stellen.',
  'vacay.allowance.saved': 'Verlofbudget opgeslagen.',
  'vacay.allowance.error.days': {
    one: 'Je verlofbudget kon niet worden opgeslagen. {year} toont nog steeds {value} dag.',
    other:
      'Je verlofbudget kon niet worden opgeslagen. {year} toont nog steeds {value} dagen.',
  },
  'vacay.allowance.retry': 'Opnieuw proberen',
  'vacay.allowance.tile.edit.carried':
    'Overgedragen dagen bewerken, nu {value}',
  'vacay.allowance.input.carried': 'Naar {year} overgedragen dagen',
  'vacay.allowance.carried.from': 'Overgedragen uit {year}',
  'vacay.allowance.carried.opening':
    'Meegenomen van vóór {year}. Selecteer om te bewerken.',
  'vacay.allowance.carried.off': 'Overdracht staat uit',
  'vacay.allowance.carried.wholeDays':
    'Alleen hele dagen gaan mee naar het volgende jaar; de resterende halve dag niet.',
  'vacay.allowance.error.derived':
    'De overgedragen dagen voor {year} worden nu berekend uit {previousYear} en kunnen dus niet worden bewerkt.',
  'vacay.allowance.error.carried': {
    one: 'Je overgedragen dagen konden niet worden opgeslagen. {year} toont nog steeds {value} dag.',
    other:
      'Je overgedragen dagen konden niet worden opgeslagen. {year} toont nog steeds {value} dagen.',
  },
  'vacay.allowance.superseded': {
    one: 'De overgedragen dagen voor {year} worden nu berekend uit {previousYear}. Je had {value} dag ingevoerd.',
    other:
      'De overgedragen dagen voor {year} worden nu berekend uit {previousYear}. Je had {value} dagen ingevoerd.',
  },
  'vacay.pending.loading': 'Laden',
  'vacay.error.title': 'De verlofplanner kon niet worden geladen',
  'vacay.year.previous': 'Vorig jaar',
  'vacay.year.next': 'Volgend jaar',
  'vacay.settings.open': 'Instellingen van het verlofplan',
  'vacay.settings.title': 'Instellingen van het verlofplan',
  'vacay.settings.description':
    'Hoe ongebruikte dagen worden overgedragen en hoeveel dagen je standaard hebt.',
  'vacay.settings.carryOver':
    'Ongebruikte dagen overdragen naar het volgende jaar',
  'vacay.settings.carryOver.hint':
    'Als je dit uitzet, worden overgedragen dagen verborgen, maar niet gewist.',
  'vacay.settings.defaultAllowance': 'Standaardbudget (dagen per jaar)',
  'vacay.settings.defaultAllowance.hint':
    'Geldt voor jaren waarin je geen eigen budget hebt ingesteld.',
  'vacay.settings.save': 'Instellingen opslaan',
  'vacay.settings.cancel': 'Annuleren',
  'vacay.settings.saved': 'De instellingen van het verlofplan zijn opgeslagen.',
  'vacay.settings.error':
    'De instellingen van het verlofplan konden niet worden opgeslagen. Er is niets gewijzigd.',
  'collections.page.eyebrow': 'Verzameling',
  'collections.page.all': 'Alle',
  'collections.page.back': 'Alle verzamelingen',
  'collections.page.savedPlaces': {
    one: 'Opgeslagen plaatsen: {count}',
    other: 'Opgeslagen plaatsen: {count}',
  },
  'collections.page.loadErrorTitle': 'Deze verzameling kon niet worden geladen',
  'collections.index.eyebrow': 'Opgeslagen plaatsen',
  'collections.index.title': 'Verzamelingen',
  'collections.index.intro':
    'Bewaar de plekken die je vindt voordat je weet bij welke reis ze horen',
  'collections.index.collectionCount': {
    one: '{count} verzameling',
    other: '{count} verzamelingen',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} opgeslagen plaats',
    other: '{count} opgeslagen plaatsen',
  },
  'collections.index.placeCount': {
    one: '{count} plaats',
    other: '{count} plaatsen',
  },
  'collections.index.emptyTitle': 'Nog geen verzamelingen',
  'collections.index.emptyBody':
    'Een restaurant dat een vriend aanraadde, een hotel uit een tijdschrift, een wandeling die er ooit nog van komt. Verzamelingen bewaren het allemaal tot een reis het nodig heeft.',
  'collections.index.countriesTitle': 'Waar ze liggen',
  'collections.index.noCountriesTitle': 'Nog geen landen',
  'collections.index.noCountriesBody':
    'Opgeslagen plaatsen met een land verschijnen hier, de meest voorkomende landen eerst.',
  'collections.index.loadErrorTitle':
    'Je verzamelingen konden niet worden geladen',
  'collections.status.idea': 'Idee',
  'collections.status.shortlisted': 'Op de shortlist',
  'collections.status.planned': 'Gepland',
  'collections.status.visited': 'Bezocht',
  'collections.status.rejected': 'Afgewezen',
  'collections.sharing.everyone': 'Iedereen in deze werkruimte',
  'collections.sharing.onlyYou': 'Alleen jij',
  'collections.sharing.button': 'Wijzig wie deze verzameling kan zien',
  'collections.sharing.title': 'Wie deze verzameling kan zien',
  'collections.sharing.everyone.body':
    'Leden kunnen de verzameling bekijken en plaatsen toevoegen, bewerken en labelen. De eigenaar of een beheerder kan ze verwijderen.',
  'collections.sharing.onlyYou.body':
    'Niemand anders in deze werkruimte kan deze verzameling of de plaatsen erin zien.',
  'collections.sharing.removers':
    'Alleen de eigenaar of een beheerder kan plaatsen verwijderen of de verzameling wissen.',
  'collections.sharing.warning': {
    one: '{count} plaats die door iemand anders is bewaard, is voor die persoon niet meer zichtbaar. Als je weer deelt, verschijnt die opnieuw.',
    other:
      '{count} plaatsen die door anderen zijn bewaard, zijn voor hen niet meer zichtbaar. Als je weer deelt, verschijnen ze opnieuw.',
  },
  'collections.sharing.save': 'Opslaan',
  'collections.sharing.saved': 'Delen bijgewerkt.',
  'collections.sharing.failed':
    'We konden niet wijzigen wie deze verzameling kan zien. Er is niets veranderd.',
  'collections.sharing.unconfirmed':
    'We konden niet bevestigen dat dit is opgeslagen. Controleer de verzameling voordat je het opnieuw probeert.',
  'collections.sharing.loadFailed': 'We konden de deelinstellingen niet laden.',
  'collections.page.owner': 'Eigenaar: {name}',
  'collections.page.ownerLeft': 'Eigenaar: een voormalig lid',
  'collections.empty.title': 'Hier zijn nog geen plaatsen opgeslagen',
  'collections.empty.body':
    'Voeg zelf een plaats toe, of voeg plaatsen toe uit een van je reizen.',
  'collections.fromTrip.button': 'Toevoegen vanuit een reis',
  'collections.fromTrip.title': 'Plaatsen toevoegen vanuit een reis',
  'collections.fromTrip.loading': 'Laden',
  'collections.fromTrip.tripsLoadFailed': 'We konden je reizen niet laden.',
  'collections.fromTrip.placesLoadFailed':
    'We konden de plaatsen van deze reis niet laden.',
  'collections.fromTrip.noTrips':
    'Je hebt nog geen reizen om plaatsen uit toe te voegen.',
  'collections.fromTrip.tripEmpty':
    'Deze reis heeft geen plaatsen om toe te voegen.',
  'collections.fromTrip.back': 'Terug naar reizen',
  'collections.fromTrip.placesTitle': 'Plaatsen in {trip}',
  'collections.fromTrip.alreadyIn': 'Al in deze verzameling',
  'collections.fromTrip.addNone': 'Plaatsen toevoegen',
  'collections.fromTrip.noneTicked':
    'Vink de plaatsen aan die je wilt toevoegen.',
  'collections.fromTrip.privateNote':
    'Deze reis is niet gedeeld met je werkruimte, dus de notities en beschrijvingen worden niet meegekopieerd.',
  'collections.fromTrip.addedNone': 'Er zijn geen plaatsen toegevoegd.',
  'collections.fromTrip.failed':
    'We konden die plaatsen niet toevoegen. Er is niets toegevoegd.',
  'collections.fromTrip.unconfirmed':
    'We konden niet bevestigen dat de plaatsen zijn toegevoegd. Controleer de verzameling voordat je het opnieuw probeert.',
  'collections.saveTo.button': 'Opslaan in andere verzamelingen',
  'collections.saveTo.title': 'Opslaan in andere verzamelingen',
  'collections.saveTo.loadFailed': 'We konden je verzamelingen niet laden.',
  'collections.saveTo.empty':
    'Je hebt geen andere verzameling om deze plaats in op te slaan.',
  'collections.saveTo.alreadySaved': 'Al opgeslagen',
  'collections.saveTo.saveNone': 'Opslaan',
  'collections.saveTo.noneChecked': 'Kies de verzamelingen om in op te slaan.',
  'collections.saveTo.failed':
    'We konden deze plaats niet opslaan. Er is niets opgeslagen.',
  'collections.saveTo.unconfirmed':
    'We konden niet bevestigen dat de plaats is opgeslagen. Controleer je verzamelingen voordat je het opnieuw probeert.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} plaats',
    other: '{count} plaatsen',
  },
  'collections.fromTrip.capped': {
    one: '{count} geselecteerd, meer kun je niet in één keer toevoegen',
    other: '{count} geselecteerd, meer kun je niet in één keer toevoegen',
  },
  'collections.fromTrip.footer': {
    one: '{count} plaats wordt toegevoegd',
    other: '{count} plaatsen worden toegevoegd',
  },
  'collections.fromTrip.add': {
    one: '{count} plaats toevoegen',
    other: '{count} plaatsen toevoegen',
  },
  'collections.fromTrip.added': {
    one: '{count} plaats toegevoegd.',
    other: '{count} plaatsen toegevoegd.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} stond er al in.',
    other: '{count} stonden er al in.',
  },
  'collections.saveTo.cap': {
    one: 'Een plaats kan in hooguit {count} verzameling tegelijk worden opgeslagen.',
    other:
      'Een plaats kan in hooguit {count} verzamelingen tegelijk worden opgeslagen.',
  },
  'collections.saveTo.save': {
    one: 'Opslaan in {count} verzameling',
    other: 'Opslaan in {count} verzamelingen',
  },
  'collections.saveTo.saved': {
    one: 'Opgeslagen in {count} verzameling.',
    other: 'Opgeslagen in {count} verzamelingen.',
  },
  'collections.bulk.region': 'Geselecteerde plaatsen',
  'collections.bulk.selected': {
    one: '{count} geselecteerd',
    other: '{count} geselecteerd',
  },
  'collections.bulk.select': '{name} selecteren',
  'collections.bulk.cap': {
    one: '{count} geselecteerd – het maximum waarop je in één keer kunt handelen.',
    other:
      '{count} geselecteerd – het maximum waarop je in één keer kunt handelen.',
  },
  'collections.bulk.status': 'Status instellen',
  'collections.bulk.label': 'Label toevoegen',
  'collections.bulk.noLabels': 'Nog geen labels',
  'collections.bulk.labelFull': {
    one: '{count} plaats heeft al het maximale aantal labels. Er is niets gewijzigd.',
    other:
      '{count} plaatsen hebben al het maximale aantal labels. Er is niets gewijzigd.',
  },
  'collections.bulk.copy': 'Kopiëren naar andere verzamelingen',
  'collections.bulk.remove': 'Verwijderen',
  'collections.bulk.clear': 'Selectie wissen',
  'collections.bulk.removeConfirm': {
    one: '{count} plaats uit deze verzameling verwijderen? Dit kan niet ongedaan worden gemaakt.',
    other:
      '{count} plaatsen uit deze verzameling verwijderen? Dit kan niet ongedaan worden gemaakt.',
  },
  'collections.bulk.removeConfirmButton': 'Verwijderen',
  'collections.bulk.removed': {
    one: '{count} plaats verwijderd.',
    other: '{count} plaatsen verwijderd.',
  },
  'collections.bulk.statusSet': {
    one: '{count} plaats ingesteld op {status}.',
    other: '{count} plaatsen ingesteld op {status}.',
  },
  'collections.bulk.labelAdded': {
    one: '{label} toegevoegd aan {count} plaats.',
    other: '{label} toegevoegd aan {count} plaatsen.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} plaats past niet meer bij dit filter.',
    other: '{count} plaatsen passen niet meer bij dit filter.',
  },
  'collections.bulk.removeFailed':
    'We konden deze plaatsen niet verwijderen. Er is niets gewijzigd. Je kunt het opnieuw proberen.',
  'collections.bulk.statusFailed':
    'We konden de status niet wijzigen. Er is niets gewijzigd. Je kunt het opnieuw proberen.',
  'collections.bulk.labelFailed':
    'We konden het label niet toevoegen. Er is niets gewijzigd. Je kunt het opnieuw proberen.',
  'collections.bulk.unconfirmed':
    'We konden het resultaat niet bevestigen. Controleer de verzameling voordat je het opnieuw probeert.',
  'collections.filtered.title': 'Niets past bij dit filter',
  'collections.filtered.body':
    'Kies een andere status of verwijder de labels waarop je filtert.',
  'collections.filtered.reset': 'Filters wissen',
  'collections.filtered.showing': {
    one: 'Zichtbare opgeslagen plaatsen: {count}',
    other: 'Zichtbare opgeslagen plaatsen: {count}',
  },
  'collections.map.label': 'Kaart van de plaatsen in deze verzameling',
  'collections.map.toggle': 'Kaart',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Positie toevoegen aan {name}',
  'collections.map.openFailed': 'We konden deze plaats niet openen.',
  'collections.list.showMore': 'Meer tonen',
  'collections.list.loading': 'Meer plaatsen laden',
  'collections.list.retry': 'Opnieuw proberen',
  'collections.list.loadFailed': 'We konden geen extra plaatsen laden.',
  'collections.map.empty': {
    one: 'Plaatsen nog zonder positie: {count}',
    other: 'Plaatsen nog zonder positie: {count}',
  },
  'collections.map.partial': {
    one: 'Plaatsen die niet op de kaart staan: {count}',
    other: 'Plaatsen die niet op de kaart staan: {count}',
  },
  'collections.map.truncated': {
    one: 'Eerste getoonde pins: {count}',
    other: 'Eerste getoonde pins: {count}',
  },
  'collections.list.loaded': {
    one: 'Extra geladen plaatsen: {count}',
    other: 'Extra geladen plaatsen: {count}',
  },
  'collections.filters.statusGroup': 'Filteren op status',
  'collections.labels.filterGroup': 'Filteren op label',
  'collections.labels.panel': 'Labels in deze verzameling',
  'collections.filtered.hidden': {
    one: '{count} opgeslagen plaats is door het filter verborgen',
    other: '{count} opgeslagen plaatsen zijn door het filter verborgen',
  },
  'collections.labels.manage': 'Labels beheren',
  'collections.labels.count': {
    one: '{count} label',
    other: '{count} labels',
  },
  'collections.manager.title': 'Labels',
  'collections.manager.description': {
    one: 'Groepeer de plaatsen in deze verzameling. Elke plaats kan maximaal {count} label hebben.',
    other:
      'Groepeer de plaatsen in deze verzameling. Elke plaats kan maximaal {count} labels hebben.',
  },
  'collections.manager.empty.title': 'Nog geen labels',
  'collections.manager.empty.body':
    'Een label is een eigen woord, zoals ‘brunch’ of ‘regendag’, dat je aan elke plaats kunt geven.',
  'collections.manager.name': 'Naam van het label',
  'collections.manager.colour': 'Kleur',
  'collections.manager.add': 'Label toevoegen',
  'collections.manager.rename': 'Naam van {name} wijzigen',
  'collections.manager.save': 'Opslaan',
  'collections.manager.cancel': 'Annuleren',
  'collections.manager.colourOf': 'Kleur van {name}',
  'collections.manager.duplicate':
    'Er bestaat al een label met die naam in deze verzameling.',
  'collections.manager.limit': {
    one: 'Deze verzameling heeft al {count} label, het maximum.',
    other: 'Deze verzameling heeft al {count} labels, het maximum.',
  },
  'collections.manager.deleteLabel': '{name} verwijderen',
  'collections.manager.deleteBody': {
    one: '{name} staat op {count} opgeslagen plaats. Als je het label verwijdert, verdwijnt het van die plaats; de plaats blijft.',
    other:
      '{name} staat op {count} opgeslagen plaatsen. Als je het label verwijdert, verdwijnt het daarvan; de plaatsen blijven.',
  },
  'collections.manager.deleteConfirm': 'Label verwijderen',
  'collections.manager.deleteCancel': 'Label behouden',
  'collections.manager.saved': 'Label opgeslagen',
  'collections.manager.deleted': 'Label verwijderd',
  'collections.manager.error':
    'De wijziging van het label kon niet worden bevestigd. Controleer de labels voordat je het opnieuw probeert.',
  'collections.manager.retry': 'Opnieuw proberen',
  'collections.manager.nameRequired': 'Geef het label een naam.',
  'collections.manager.nameTooLong': {
    one: 'Maximale lengte van een labelnaam in tekens: {count}',
    other: 'Maximale lengte van een labelnaam in tekens: {count}',
  },
  'collections.placeLabels.button': 'Labels',
  'collections.placeLabels.trigger': 'Labels voor {place}',
  'collections.placeLabels.hiddenNow':
    '{place} past niet meer bij het labelfilter en is verborgen',
  'collections.placeLabels.none':
    'Nog geen labels. Maak er een via ‘Labels beheren’.',
  'collections.placeLabels.full': {
    one: 'Een plaats kan maximaal {count} label hebben.',
    other: 'Een plaats kan maximaal {count} labels hebben.',
  },
  'collections.placeLabels.saved': 'Labels van {place} bijgewerkt',
  'collections.placeLabels.error':
    'De labels van {place} konden niet worden bevestigd. Controleer ze voordat je het opnieuw probeert.',
  'collections.placeLabels.retry': 'Opnieuw proberen',
  'collections.card.noLocation': 'Locatie niet vastgelegd',
  'collections.card.noPrice': 'Geen prijs vermeld',
  'collections.card.website': 'Webpagina',
  'collections.actions.trigger': 'Acties voor {name}',
  'collections.actions.edit': 'Details bewerken',
  'collections.actions.delete': 'Verzameling verwijderen…',
  'collections.edit.title': 'Verzameling bewerken',
  'collections.edit.name': 'Naam',
  'collections.edit.description': 'Omschrijving',
  'collections.edit.colour': 'Kleur',
  'collections.edit.submit': 'Wijzigingen opslaan',
  'collections.edit.saving': 'Opslaan',
  'collections.edit.cancel': 'Annuleren',
  'collections.edit.saved': 'Verzameling bijgewerkt',
  'collections.edit.errorTitle': 'Opslaan mislukt',
  'collections.edit.error':
    'Het opslaan kon niet worden bevestigd. Controleer de verzameling voordat je het opnieuw probeert.',
  'collections.edit.nameRequired': 'Geef de verzameling een naam.',
  'collections.edit.nameTooLong': {
    one: 'Maximale naamlengte in tekens: {count}',
    other: 'Maximale naamlengte in tekens: {count}',
  },
  'collections.edit.currentColour': 'Huidige kleur',
  'collections.discard.title': 'Wijzigingen negeren?',
  'collections.discard.confirm': 'Negeren',
  'collections.discard.keep': 'Verder bewerken',
  'collections.add.button': 'Plaats toevoegen',
  'collections.add.title': 'Plaats toevoegen',
  'collections.add.name': 'Naam',
  'collections.add.city': 'Stad',
  'collections.add.country': 'Land',
  'collections.add.address': 'Adres',
  'collections.add.website': 'Website',
  'collections.add.phone': 'Telefoon',
  'collections.add.notes': 'Notities',
  'collections.add.price': 'Prijs',
  'collections.add.currency': 'Valuta',
  'collections.add.position': 'Positie (optioneel)',
  'collections.add.position.hint':
    'Plak een positie uit een kaart: beide velden worden ingevuld.',
  'collections.add.latitude': 'Breedtegraad',
  'collections.add.longitude': 'Lengtegraad',
  'collections.add.position.pair':
    'Vul zowel breedtegraad als lengtegraad in, of laat beide leeg.',
  'collections.add.name.required': 'Vul een naam in.',
  'collections.add.name.tooLong': {
    one: 'Gebruik maximaal {count} tekens.',
    other: 'Gebruik maximaal {count} tekens.',
  },
  'collections.add.price.invalid': 'Vul een geldige prijs in.',
  'collections.add.currency.required': 'Kies een valuta voor deze prijs.',
  'collections.add.website.invalid':
    'Vul een webadres in dat met https:// begint.',
  'collections.add.latitude.range':
    'De breedtegraad moet tussen -90 en 90 liggen.',
  'collections.add.longitude.range':
    'De lengtegraad moet tussen -180 en 180 liggen.',
  'collections.add.save': 'Plaats opslaan',
  'collections.add.saved': '{name} is aan deze collectie toegevoegd.',
  'collections.add.failed':
    'We konden deze plaats niet opslaan. Je invoer staat er nog.',
  'collections.add.unconfirmed':
    'We konden niet bevestigen dat deze plaats is opgeslagen. Controleer de collectie voordat je hem opnieuw toevoegt.',
  'collections.sheet.close': 'Sluiten',
  'collections.sheet.edit': 'Bewerken',
  'collections.sheet.cancelEdit': 'Bewerken annuleren',
  'collections.sheet.remove': 'Plaats verwijderen',
  'collections.sheet.removeHint':
    'Alleen {owner} of een beheerder kan plaatsen verwijderen.',
  'collections.sheet.removeHintAdminOnly':
    'Alleen een beheerder kan plaatsen verwijderen.',
  'collections.sheet.save': 'Wijzigingen opslaan',
  'collections.sheet.notes': 'Notities',
  'collections.sheet.noNotes': 'Nog geen notities',
  'collections.sheet.phone': 'Telefoon',
  'collections.sheet.website': 'Website',
  'collections.sheet.savedBy': 'Opgeslagen door {name}',
  'collections.sheet.provenance': 'Opgeslagen vanuit {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Opgeslagen vanuit {trip}',
  'collections.sheet.provenance.unknown': 'Opgeslagen vanuit een reis',
  'collections.sheet.saved': 'Wijzigingen opgeslagen.',
  'collections.sheet.failed':
    'We konden je wijzigingen niet opslaan. Je invoer staat er nog.',
  'collections.sheet.unconfirmed':
    'We konden niet bevestigen dat je wijzigingen zijn opgeslagen. Controleer de plaats voordat je het opnieuw probeert.',
  'collections.sheet.removeConfirm':
    '{name} uit deze collectie verwijderen? Dit kan niet ongedaan worden gemaakt.',
  'collections.sheet.removeConfirmButton': 'Verwijderen',
  'collections.sheet.removed': '{name} is uit deze collectie verwijderd.',
  'collections.sheet.removeFailed':
    'We konden deze plaats niet verwijderen. Er is niets gewijzigd.',
  'collections.sheet.removeUnconfirmed':
    'We konden niet bevestigen dat deze plaats is verwijderd. Controleer de collectie.',
  'collections.delete.title': '{name} verwijderen?',
  'collections.delete.loading': 'Inhoud van de verzameling laden',
  'collections.delete.loadErrorTitle':
    'Verzameling kon niet worden gecontroleerd',
  'collections.delete.loadError':
    'De huidige verzameling kon niet worden gelezen. Probeer het opnieuw.',
  'collections.delete.retry': 'Opnieuw proberen',
  'collections.delete.places': {
    one: 'Opgeslagen plaatsen: {count}',
    other: 'Opgeslagen plaatsen: {count}',
  },
  'collections.delete.labels': {
    one: 'Labels: {count}',
    other: 'Labels: {count}',
  },
  'collections.delete.irreversible':
    'Dit kan niet ongedaan worden gemaakt. Opgeslagen plaatsen en labels worden met de verzameling verwijderd. Plaatsen in je reizen blijven behouden.',
  'collections.delete.typeName':
    'Typ de naam van de verzameling om deze te verwijderen.',
  'collections.delete.nameLabel': 'Naam van de verzameling',
  'collections.delete.nameNeeded':
    'Deze verzameling bevat nu opgeslagen plaatsen. Typ de naam om deze te verwijderen.',
  'collections.delete.confirm': 'Verzameling verwijderen',
  'collections.delete.deleting': 'Wordt verwijderd',
  'collections.delete.cancel': 'Annuleren',
  'collections.delete.deleted': 'Verzameling verwijderd',
  'collections.delete.error':
    'Het verwijderen kon niet worden bevestigd. Controleer de verzameling en probeer het opnieuw.',
  'collections.statusPicker.trigger':
    '{place}: status {status}. Status wijzigen',
  'collections.statusPicker.legend': 'Status van {place}',
  'collections.statusPicker.saved': '{place}: status ingesteld op {status}',
  'collections.statusPicker.hiddenNow':
    '{place} heeft nu de status {status} en wordt door het filter verborgen',
  'collections.statusPicker.error':
    'De status van {place} kon niet worden bevestigd. Controleer deze voordat je het opnieuw probeert.',
  'collections.statusPicker.retry': 'Opnieuw proberen',

  'collections.edit.retry': 'Opnieuw proberen',
  'files.readOnly.title': 'Alleen-lezenbestanden',
  'files.readOnly.role':
    'Alleen eigenaren en bewerkers van de reis kunnen bestanden uploaden, hernoemen of verwijderen. Je kunt ze nog steeds downloaden.',
  'files.readOnly.archived':
    'Deze reis is gearchiveerd, dus de bestanden zijn alleen-lezen. Je kunt ze nog steeds downloaden. Herstel de reis om ze te wijzigen.',
  'lists.readOnly.role':
    'Je kunt deze lijsten lezen. Alleen de eigenaar van de reis en bewerkers kunnen ze wijzigen.',
  'lists.readOnly.archived':
    'Deze reis is gearchiveerd, dus de lijsten zijn alleen-lezen. Herstel de reis om ze te wijzigen.',
  'vacay.kind.vacation': 'Verlof',
  'vacay.kind.half_day': 'Halve verlofdag',
  'vacay.kind.sick': 'Ziektedag',
  'vacay.kind.remote': 'Op afstand werken',
  'vacay.kind.holiday': 'Feestdag',
  'vacay.kind.other': 'Overig',
  'vacay.kind.cost.full': 'Gebruikt 1 dag van je saldo',
  'vacay.kind.cost.half': 'Gebruikt een halve dag van je saldo',
  'vacay.kind.cost.none': 'Gebruikt je saldo niet',
  'vacay.day.clear': 'Deze dag wissen',
  'vacay.day.choose': 'Kies het soort afwezigheid',
  'vacay.day.retry': 'Opnieuw proberen',
  'vacay.day.title': '{date} markeren',
  'vacay.day.cleared': '{date} gewist.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Mijn vrije tijd: weekenden zijn geblokkeerd in dit plan.',
  'vacay.day.blocked.company':
    'Mijn vrije tijd: bedrijfsvrije dagen zijn geblokkeerd in dit plan.',
  'vacay.day.failed':
    '{date} kon niet worden opgeslagen. De laatst opgeslagen invoer wordt getoond.',
  'vacay.grid.empty': 'Geen dagen gemarkeerd in {year}',
  'vacay.grid.gesture': 'Selecteer een dag om afwezigheid te markeren.',
  'vacay.grid.today': 'Naar vandaag',
  'vacay.grid.start': 'Naar het begin van het jaar',
  'vacay.grid.help':
    'Pijlen verplaatsen per dag of week, Page Up en Page Down per maand, Home en End naar de weekgrenzen. Selecteer een dag om te markeren.',
  'vacay.grid.others': 'Andere afwezige reizigers: {value}',
  'vacay.legend.title': 'Betekenis van tekens',
  'vacay.legend.company': 'Bedrijfsvrije dag',
  'vacay.legend.other': 'Iemand anders afwezig',
  'vacay.legend.weekend': 'Weekeinde',
  'collections.leave.title': 'Verlaten zonder opslaan?',
  'collections.leave.body': 'Je wijzigingen aan de collectie gaan verloren.',
  'collections.leave.stay': 'Blijven',
  'collections.leave.discard': 'Verwerpen en verlaten',
  'lists.page.error': 'De lijsten konden niet worden geladen',
  'lists.page.noItems': 'Nog geen items',
  'lists.page.packedOf': '{done} van {total} ingepakt',
  'lists.stat.packed': 'Ingepakt',
  'lists.stat.ofTotal': 'van {total}',
  'lists.stat.nothingYet': 'Nog niets op de lijsten',
  'lists.stat.percentOfEverything': '{percent} van alles',
  'lists.stat.lists': 'Lijsten',
  'lists.stat.sharedList': {
    one: '{count} gedeelde lijst',
    other: '{count} gedeelde lijsten',
  },
  'lists.stat.packWeight': 'Pakgewicht',
  'lists.stat.noWeights': 'Geen gewichten vastgelegd',
  'lists.stat.heaviest': 'zwaarst: {name}',
  'lists.stat.stillOpen': 'Nog open',
  'lists.stat.everythingPacked': 'Alles ingepakt',
  'lists.stat.waitingToBeTicked': 'Items wachten op een vinkje',
  'lists.progress.everything': 'Alles, over alle lijsten heen',
} satisfies TranslationOf<typeof En>

export default messages
