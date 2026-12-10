/**
 * The trip tabs' own copy, in de.
 *
 * Authored from `../en/trips.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/trips'

const messages = {
  'plan.placeDetail.unscheduled': 'Noch nicht eingeplant',
  'gallery.publish.submit': 'Zur Prüfung einreichen',
  'gallery.publish.loadFailed':
    'Die Veröffentlichung konnte nicht geladen werden.',
  'gallery.publish.dialogTitle': 'Diese Reise mit der Community teilen',
  'gallery.publish.neverShared': 'Noch nie geteilt',
  'gallery.publish.inReview': 'In Prüfung',
  'gallery.publish.preparing': 'Vorbereitung zur Prüfung',
  'gallery.publish.preparationFailed': 'Vorbereitung fehlgeschlagen',
  'gallery.publish.preparingUpdate':
    'Version {live} ist öffentlich; Version {pending} wird für die Prüfung vorbereitet.',
  'gallery.publish.failedUpdate':
    'Version {live} ist öffentlich; die Vorbereitung von Version {pending} ist fehlgeschlagen.',
  'gallery.publish.changesRequested': 'Änderungen angefordert',
  'gallery.publish.published': 'Veröffentlicht',
  'gallery.publish.withdrawn': 'Zurückgezogen',
  'gallery.publish.liveAndPending':
    'Version {live} ist öffentlich; Version {pending} wird geprüft.',
  'gallery.publish.stalePreview':
    'Die Reise wurde geändert oder die Vorschau ist abgelaufen. Prüfe vor dem Einreichen eine neue Vorschau.',
  'gallery.publish.quotaExceeded':
    'Veröffentlichungslimit erreicht. Ziehe eine andere Veröffentlichung zurück, um Platz zu schaffen.',
  'gallery.publish.storageFull':
    'Nicht genug Speicherplatz im Arbeitsbereich für diese Veröffentlichung.',
  'gallery.publish.submitFailed':
    'Die Reise konnte nicht eingereicht werden. Versuche es erneut.',
  'gallery.publish.saved': 'Veröffentlichung aktualisiert.',
  'gallery.publish.retry': 'Erneut versuchen',
  'gallery.publish.submitted': 'Eingereicht',
  'gallery.publish.curatorNote': 'Anmerkung der Redaktion',
  'gallery.publish.copyLink': 'Link kopieren',
  'gallery.publish.linkCopied': 'Link kopiert',
  'gallery.publish.copyFailed':
    'Der Link konnte nicht kopiert werden. Versuche es erneut.',
  'gallery.publish.adminOnly':
    'Ein Arbeitsbereichsadmin kann eine Reise einreichen.',
  'gallery.publish.update': 'Aktualisierung veröffentlichen',
  'gallery.publish.withdraw': 'Zurückziehen',
  'gallery.publish.withdrawConfirm':
    'Das Zurückziehen sperrt neue Leser. Gespeicherte, heruntergeladene oder zwischengespeicherte Kopien können nicht zurückgerufen werden.',
  'gallery.publish.confirmWithdrawal': 'Zurückziehen bestätigen',
  'gallery.publish.cancel': 'Abbrechen',
  'gallery.publish.saving': 'Speichern…',

  'gallery.publish.expired':
    'Diese Vorschau ist abgelaufen. Erstelle vor der Bestätigung eine neue Vorschau.',
  'gallery.publish.title': 'Galerievorschau',
  'gallery.publish.publicTitle': 'Öffentlicher Titel',
  'gallery.publish.attribution': 'Anzeigename',
  /** `{value}` is the inclusive maximum; `count` picks the branch. */
  'gallery.publish.maxLength': {
    one: 'Höchstens {value} Zeichen.',
    other: 'Höchstens {value} Zeichen.',
  },
  'gallery.publish.showDates': 'Reisedaten einschließen',
  'gallery.publish.preview': 'Geteilte Inhalte ansehen',
  'gallery.publish.confirm': 'Diese Vorschau bestätigen',
  'gallery.publish.captureFailed':
    'Die Vorschau konnte nicht erstellt werden. Prüfe die Felder und versuche es erneut.',
  'gallery.publish.tooLarge': 'Diese Reise ist für eine Vorschau zu groß.',
  'gallery.publish.empty': 'Leer',
  'gallery.publish.version': 'Version',
  'gallery.publish.countries': 'Ländercodes',
  'gallery.publish.days': 'Tage',
  'gallery.publish.places': 'Orte',
  'gallery.publish.order': 'Reihenfolge',
  'gallery.publish.yes': 'Ja',
  'gallery.publish.no': 'Nein',
  'gallery.publish.publicFields':
    'Titel, Zusammenfassung, Anzeigename, Ländercodes, Tagestitel, Ortsnamen und Kategorien sowie Ortskoordinaten können öffentlich sein. Datumsangaben werden nur auf Wunsch aufgenommen.',
  'gallery.publish.privateFields':
    'Reisende, Notizen, Dateien, Kosten und Buchungen werden nicht aufgenommen.',
  'gallery.publish.freeTextWarning':
    'Prüfe Titel, Zusammenfassung, Anzeigename, Tagestitel und Ortsnamen vor der Bestätigung auf persönliche Informationen.',

  'plan.photo.edit': 'Bild bearbeiten',
  'plan.photo.unavailable':
    'Das Hochladen und Bearbeiten von Bildern ist nicht verfügbar. Das aktuelle Bild bleibt erhalten.',
  'collab.readOnly.archived':
    'Diese Reise ist archiviert. Die Zusammenarbeit ist schreibgeschützt.',
  'collab.readOnly.role':
    'Nur Reiseinhaber und Bearbeiter können die Unterhaltung, Notizen und Umfragen ändern.',
  'notFound.title': 'Wir können diese Reise nicht finden',
  'notFound.body':
    'Sie gehört nicht zu den Reisen, die du im aktuellen Arbeitsbereich öffnen kannst. Sie wurde möglicherweise gelöscht oder du hast keinen Zugriff darauf.',
  // Coordinate examples keep decimal points because the inputs accept that notation.
  'plan.editor.latitudeExample': '34.9671',
  'plan.editor.longitudeExample': '135.7727',
  /* Place and timing editors; option labels are resolved at render time. */
  'plan.editor.createTitle': 'Ort zu dieser Reise hinzufügen',
  'plan.editor.editTitle': 'Diesen Ort bearbeiten',
  'plan.editor.createDescription':
    'Jetzt einen Namen und später eine Position angeben - ungeplante Orte warten im Ortebereich, bis du sie einem Tag zuordnest.',
  'plan.editor.editDescription':
    'Änderungen gelten überall: auf der Karte, an jedem zugeordneten Tag und in der Ortsliste der Reise.',
  'plan.editor.nameRequired': 'Ein Ort braucht einen Namen',
  'plan.editor.nameExample': 'z. B. Fushimi Inari Taisha',
  'plan.editor.city': 'Stadt',
  'plan.editor.cityExample': 'z. B. Kyoto',
  'plan.editor.addressExample': 'z. B. 68 Fukakusa Yabunouchicho',
  'plan.editor.duration': 'Aufenthaltsdauer',
  'plan.editor.rating': 'Lohnt es sich?',
  'plan.editor.latitude': 'Breitengrad',
  'plan.editor.longitude': 'Längengrad',
  'plan.editor.positionHint':
    'Oder schließe dies und wähle den Punkt auf der Karte.',
  'plan.editor.latitudeError': 'Zwischen -90 und 90',
  'plan.editor.longitudeError': 'Zwischen -180 und 180',
  'plan.editor.positionError': 'Eine Position braucht beide Zahlen',
  'plan.editor.day': 'Einem Tag zuordnen',
  'plan.editor.dayHint': 'Leer lassen, um den Ort im Ortebereich zu behalten.',
  'plan.editor.unplanned': 'Ungeplant lassen',
  'plan.editor.dayNamed': 'Tag {day} · {title}',
  'plan.editor.stopFallback': 'Dieser Halt',
  'plan.editor.dayNumber': 'Tag {day}',
  'plan.editor.visited': 'Schon besucht',
  'plan.editor.visitedHint': 'Markiert die Stecknadel mit einem Häkchen.',
  'plan.editor.saving': 'Ort wird gespeichert',
  'plan.editor.save': 'Änderungen speichern',
  'plan.editor.noCategory': 'Keine Kategorie',
  'plan.editor.arrive': 'Ankunft',
  'plan.editor.leave': 'Abfahrt',
  'plan.editor.timeError': 'Bitte später als die Ankunft',
  'plan.editor.booking': 'Reservierung',
  'plan.editor.note': 'Notiz für diesen Stopp',
  'plan.editor.noteExample': 'Früh kommen - nach 9 Uhr wartet man eine Stunde.',
  'plan.editor.savingTimes': 'Zeiten werden gespeichert',
  'plan.editor.saveTimes': 'Speichern',
  'plan.editor.duration0': 'Keine feste Dauer',
  'plan.editor.duration30': '30 Minuten',
  'plan.editor.duration45': '45 Minuten',
  'plan.editor.duration60': '1 Stunde',
  'plan.editor.duration90': '1½ Stunden',
  'plan.editor.duration120': '2 Stunden',
  'plan.editor.duration180': '3 Stunden',
  'plan.editor.duration240': 'Ein halber Tag',
  'plan.editor.duration480': 'Ein ganzer Tag',
  'plan.editor.rating0': 'Nicht bewertet',
  'plan.editor.rating1': '★ 1 - auslassen',
  'plan.editor.rating2': '★ 2 - wenn Zeit bleibt',
  'plan.editor.rating3': '★ 3 - lohnt sich',
  'plan.editor.rating4': '★ 4 - wirklich gut',
  'plan.editor.rating5': '★ 5 - nicht verpassen',
  'plan.editor.bookingNone': 'Keine Reservierung nötig',
  'plan.editor.bookingPending': 'Noch zu buchen',
  'plan.editor.bookingConfirmed': 'Gebucht und bestätigt',
  'plan.editor.bookingCompleted': 'Besuch abgeschlossen',
  'plan.editor.bookingCancelled': 'Storniert',
  /* ------------------------------------------ when a tab fails to load */
  'error.trip': 'Diese Reise konnte nicht geladen werden',
  'error.plan': 'Der Reiseverlauf konnte nicht geladen werden',
  'error.costs': 'Die Kosten konnten nicht geladen werden',
  'error.collab': 'Die Unterhaltung konnte nicht geladen werden',
  'error.book': 'Die Buchungen konnten nicht geladen werden',
  'error.transports': 'Die Transfers konnten nicht geladen werden',
  'error.people': 'Die Personen konnten nicht geladen werden',
  'header.length': {
    one: '{days} Tag',
    other: '{days} Tage',
  },
  'header.planned': {
    one: '{days} Tag geplant',
    other: '{days} Tage geplant',
  },
  /* ------------------------------------------------- the itinerary tab */
  'plan.title': 'Reiseverlauf',
  'plan.places': 'Orte',
  'plan.readOnly.archived':
    'Diese Reise ist archiviert, der Plan ist daher schreibgeschützt.',
  'plan.readOnly.role':
    'Du kannst diesen Plan lesen. Ändern können ihn nur der Inhaber der Reise und die Bearbeiter.',
  'plan.day.empty':
    'Noch nichts geplant – zieh einen Ort oder eine Notiz hierher',
  'plan.move.refused.duplicate': '{name} ist an diesem Tag schon vorhanden',
  'plan.move.refused.duplicateBody':
    'Ein Ort kann pro Tag nur einmal vorkommen. Verschiebe ihn stattdessen auf einen anderen Tag.',
  'plan.move.refused.notInIdeas': 'Eine Notiz bleibt im Tag',
  'plan.move.refused.notInIdeasBody':
    'Ideen sind Orte, die auf einen Tag warten. Eine Notiz gehört immer zu einem Tag.',
  'plan.move.refused.journeyNotInIdeas': 'Ein Transfer bleibt im Tag',
  'plan.move.refused.journeyNotInIdeasBody':
    'Ideen sind Orte, die auf einen Tag warten. Ein Transfer gehört zu dem Tag, an dem er stattfindet.',
  'plan.move.refused.journeyNotInAnotherDay':
    'Ein Transfer bleibt an seinem Tag',
  'plan.move.refused.journeyNotInAnotherDayBody':
    'Der Tag eines Transfers ergibt sich aus seinen Daten. Ändere sie im Tab Transfers.',
  'plan.move.refused.journeyTimed': '{name} fährt um {time}',
  'plan.move.refused.journeyTimedBody':
    'Eine Abfahrtszeit gehört zum Fahrplan, nicht zum Plan. Setz den Transfer dorthin, wo seine Uhr ihn hinstellt.',
  'plan.move.spoken.duplicate':
    '{name} wurde nicht verschoben. Dieser Tag hat den Ort schon.',
  'plan.move.spoken.notInIdeas':
    '{name} wurde nicht verschoben. Eine Notiz bleibt im Tag.',
  'plan.move.spoken.timed':
    '{name} trägt {time}. Wir fragen, ob die Zeit entfallen soll.',
  'plan.move.spoken.journeyNotInIdeas':
    '{name} wurde nicht verschoben. Ein Transfer bleibt im Tag.',
  'plan.move.spoken.journeyNotInAnotherDay':
    '{name} wurde nicht verschoben. Ein Transfer bleibt an seinem Tag.',
  'plan.move.spoken.journeyTimed':
    '{name} wurde nicht verschoben. Abfahrt um {time}.',
  'plan.move.spoken.accepted':
    '{name} nach {destination} verschoben. Wird gespeichert.',
  'plan.move.error.save': 'Das Verschieben wurde nicht gespeichert',
  'plan.move.error.retry': 'Versuch es gleich noch einmal.',
  'plan.move.dropTime.title': '{name} verschieben und {time} entfernen?',
  'plan.move.dropTime.body':
    'Diese Position widerspricht der Zeit darauf. Ein Verschieben hierher löscht die Zeit — die neue Reihenfolge und die gelöschte Zeit werden zusammen gespeichert.',
  'plan.move.dropTime.confirm': 'Verschieben und Zeit entfernen',
  'plan.move.dropTime.cancel': 'So lassen',
  /* ------------------------------------------- a stop's menu and its delete */
  'plan.stop.menu.editPlace': 'Ort bearbeiten',
  'plan.stop.menu.setTime': 'Uhrzeit festlegen',
  'plan.stop.menu.placeOnMap': 'Auf der Karte platzieren',
  'plan.stop.menu.movePin': 'Pin verschieben',
  'plan.stop.menu.moveToDay': 'Auf einen anderen Tag verschieben',
  'plan.stop.menu.backToUnplanned': 'Zurück zu ungeplant',
  'plan.stop.menu.delete': 'Aus der Reise löschen',
  'plan.stop.visited': 'Besucht',
  'plan.delete.title': '„{name}“ löschen?',
  'plan.delete.titleUnnamed': 'Diesen Ort löschen?',
  'plan.delete.bodyUnplanned':
    'Der Ort verschwindet vollständig aus den Orten der Reise. Das lässt sich nicht rückgängig machen.',
  'plan.delete.bodyOnDays': {
    one: 'Der Ort steht an {count} Tag dieser Reise und verschwindet von diesem Tag. Das lässt sich nicht rückgängig machen.',
    other:
      'Der Ort steht an {count} Tagen dieser Reise und verschwindet von allen. Das lässt sich nicht rückgängig machen.',
  },
  'plan.delete.error': 'Das Löschen hat nicht geklappt',
  'plan.delete.confirm': 'Ort löschen',
  'plan.delete.deleting': 'Ort wird gelöscht',
  /* --------------------------------------------------- a day's own notes */
  'plan.note.add': 'Notiz hinzufügen',
  'plan.note.addForDay': 'Notiz hinzufügen: {day}',
  'plan.addPlace.label': 'Ort hinzufügen',
  'plan.addPlace.more': 'Weitere Wege, einen Ort hinzuzufügen',
  'plan.addPlace.option.map': 'Auf der Karte platzieren',
  'plan.addPlace.forDayNamed': 'Ort hinzufügen: {day}',
  'plan.addPlace.quota':
    'Du hast das Limit für Orte in deinem Tarif erreicht. Wechsle auf einen größeren Tarif, um weitere hinzuzufügen.',
  'plan.addPlace.quotaAction': 'Tarife ansehen (öffnet in einem neuen Tab)',
  'plan.stay.checkIn': 'Anreise',
  'plan.stay.checkOut': 'Abreise',
  'plan.day.addStay': 'Unterkunft hinzufügen: {day}',
  'plan.day.addStayShort': 'Unterkunft hinzufügen',
  'plan.handoff.stop':
    '{place} in {service} öffnen (öffnet in einem neuen Tab)',
  'plan.handoff.day.directions': 'Route in {service}',
  'plan.handoff.day.directionsName':
    'Route in {service}: {day} (öffnet in einem neuen Tab)',
  'plan.handoff.day.directionsPartial':
    'Stopps: die ersten {carried} von {total}',
  'plan.handoff.day.directionsPartialName':
    'Route in {service}: {day}, Stopps: die ersten {carried} von {total} (öffnet in einem neuen Tab)',
  'plan.handoff.day.point': 'In {service} anzeigen',
  'plan.handoff.day.pointName':
    'In {service} anzeigen: der einzige verortete Stopp von {day} (öffnet in einem neuen Tab)',
  'plan.handoff.day.part': 'Teil {n} von {count}',
  'plan.handoff.day.directionsPartName':
    'Route in {service}, Teil {n} von {count}, {day} (öffnet in einem neuen Tab)',
  'plan.handoff.day.directionsPartialPartName':
    'Route in {service}, Teil {n} von {count}, Stopps: die ersten {carried} von {total}, {day} (öffnet in einem neuen Tab)',
  'plan.handoff.day.pointPartName':
    'In {service} anzeigen, Teil {n} von {count}, {day} (öffnet in einem neuen Tab)',
  'plan.drop.hint':
    'Klick mit der rechten Maustaste auf die Karte oder halte sie gedrückt, um genau dort einen Ort hinzuzufügen.',
  'plan.drop.armed':
    'Klick auf die Karte, wo er hingehört, oder verschieb die Karte und drück die Eingabetaste, um ihn in der Mitte abzulegen.',
  'plan.drop.stop': 'Platzieren der neuen Stecknadel beenden',
  'plan.drop.pin': 'Neuer Ort',
  'plan.drop.lookingUp': 'Adresse wird gesucht…',
  'plan.drop.error':
    'Die Stecknadel konnte nicht gesetzt werden. Versuch es gleich noch einmal.',
  'plan.place.pastedPosition': 'Gelesen als Breite {lat}, Länge {lng}',
  'plan.note.showMore': 'Mehr anzeigen',
  'plan.note.showLess': 'Weniger anzeigen',
  'plan.note.moveUp': 'Nach oben',
  'plan.note.moveDown': 'Nach unten',
  'plan.note.moveToDay': 'In einen anderen Tag verschieben',
  'plan.note.drag': 'Notiz umsortieren',
  'plan.note.edit': 'Notiz bearbeiten',
  'plan.note.delete': 'Notiz löschen',
  /* ----------------------------------------------------- the note editor */
  'plan.note.dialog.createTitle': 'Notiz hinzufügen',
  'plan.note.dialog.editTitle': 'Notiz bearbeiten',
  'plan.note.field.body': 'Notiz',
  'plan.note.field.bodyHint': 'Eine Zeile. Das zeigt der Tag an.',
  'plan.note.field.detail': 'Einzelheiten',
  'plan.note.field.detailHint':
    'Überschriften, Listen, Links, Zitate, Code und Tabellen.',
  'plan.note.field.time': 'Uhrzeit',
  'plan.note.field.timeHint': 'Optional, im 24-Stunden-Format.',
  'plan.note.field.icon': 'Symbol',
  'plan.note.tab.write': 'Schreiben',
  'plan.note.tab.preview': 'Vorschau',
  'plan.note.previewEmpty': 'Noch nichts für die Vorschau',
  'plan.note.save': 'Notiz speichern',
  'plan.note.cancel': 'Abbrechen',
  'plan.note.confirmDelete': 'Diese Notiz löschen?',
  'plan.note.confirmDeleteBody':
    'Die Notiz und ihre Einzelheiten verschwinden von diesem Tag.',
  /* --------------------------------------------- what happened to a note */
  'plan.note.toast.created': 'Notiz hinzugefügt',
  'plan.note.toast.updated': 'Notiz gespeichert',
  'plan.note.toast.deleted': 'Notiz gelöscht',
  'plan.note.error.save': 'Die Notiz wurde nicht gespeichert',
  'plan.note.error.delete': 'Die Notiz wurde nicht gelöscht',
  'plan.note.error.retry': 'Versuch es gleich noch einmal.',
  /* ------------------------------------------------- the icon vocabulary */
  'plan.note.icon.alarmClock': 'Erinnerung',
  'plan.note.icon.clock': 'Uhrzeit',
  'plan.note.icon.flashlight': 'Taschenlampe',
  'plan.note.icon.footprints': 'Zu Fuß',
  'plan.note.icon.info': 'Hinweis',
  'plan.note.icon.luggage': 'Gepäck',
  'plan.note.icon.package': 'Paket',
  'plan.note.icon.ticket': 'Tickets',
  'plan.note.icon.trainFront': 'Zug',
  'plan.note.icon.wifi': 'WLAN',
  'plan.note.icon.stickyNote': 'Notiz',
  'plan.note.icon.utensils': 'Essen',
  'plan.note.icon.bus': 'Verkehrsmittel',
  'plan.note.icon.bedDouble': 'Übernachtung',
  'plan.note.icon.camera': 'Foto',
  'plan.note.icon.mapPin': 'Ort',
  'plan.note.icon.wallet': 'Geld',
  'plan.note.icon.umbrella': 'Regen',
  'plan.note.icon.triangleAlert': 'Warnung',
  'plan.transport.phase.flight.departing': 'Abflug',
  'plan.transport.phase.flight.travelling': 'In der Luft',
  'plan.transport.phase.flight.arriving': 'Landung',
  'plan.transport.phase.hire.departing': 'Abholung',
  'plan.transport.phase.hire.travelling': 'Gemietet',
  'plan.transport.phase.hire.arriving': 'Rückgabe',
  'plan.transport.phase.journey.departing': 'Start',
  'plan.transport.phase.journey.travelling': 'Unterwegs',
  'plan.transport.phase.journey.arriving': 'Ende',
  'plan.transport.label': 'Von {from} nach {to}',
  'plan.transport.drag': 'Umsortieren: {journey}',
  /* ---------------------------------------------------- the collab tab */
  'collab.title': 'Gemeinsam',
  'collab.empty': 'Noch nichts geteilt',
  'collab.conversation': 'Unterhaltung',
  'collab.count.messages': {
    one: '{messages} Nachricht',
    other: '{messages} Nachrichten',
  },
  'collab.count.notes': {
    one: '{notes} Notiz',
    other: '{notes} Notizen',
  },
  'collab.count.polls': {
    one: '{polls} Umfrage',
    other: '{polls} Umfragen',
  },
  /* -------------------------------------------------- the bookings tab */
  'book.title': 'Buchungen',
  'book.empty': 'Noch nichts gebucht',
  'book.count.bookings': {
    one: '{bookings} Buchung',
    other: '{bookings} Buchungen',
  },
  'book.count.confirmed': {
    one: '{confirmed} bestätigt',
    other: '{confirmed} bestätigt',
  },
  'book.progressLabel': {
    one: '{confirmed} von {total} Buchung bestätigt',
    other: '{confirmed} von {total} Buchungen bestätigt',
  },
  'book.ofTotal': 'von {total}',
  'book.confirmed': 'Bestätigt',
  'book.awaiting': 'Wartet auf Bestätigung',
  'book.nothingHanging': 'Nichts offen',
  'book.chase': 'Kläre das vor dem Abflug',
  'book.committed': 'Festgelegt',
  'book.committedCaption': 'Über alle Buchungen dieser Reise',
  'book.onItinerary': 'Im Reiseverlauf',
  'book.pinnedCaption': 'An einen Tag des Plans geheftet',
  'book.readOnly.archived':
    'Diese Reise ist archiviert, Buchungen und Unterkünfte sind daher schreibgeschützt. Stelle die Reise wieder her, um sie zu ändern.',
  'book.readOnly.role':
    'Du kannst diese Buchungen und Unterkünfte lesen. Ändern können sie nur der Inhaber der Reise und die Bearbeiter.',
  /* ---------------------------------------------- the transports tab */
  'transports.recovery.refused':
    'Diese Änderung wurde abgelehnt. Prüfe den aktuellen Stand der Reise vor weiteren Änderungen.',
  'transports.recovery.failed':
    'Die Reise konnte nicht aktualisiert werden. Versuche es vor weiteren Änderungen erneut.',
  'transports.readOnly.archived':
    'Diese Reise ist archiviert. Stelle sie wieder her, um Transporte zu ändern.',
  'transports.readOnly.role':
    'Du kannst diese Transporte lesen. Ändern können sie nur der Inhaber der Reise und die Bearbeiter.',
  'transports.title': 'Transfers',
  'transports.empty': 'Noch nichts erfasst',
  'transports.count.transports': {
    one: '{transports} Transfer',
    other: '{transports} Transfers',
  },
  'transports.distance': 'Zurückgelegte Strecke',
  'transports.equator': '≈ {times}× um den Äquator',
  'transports.noGrouping': 'Noch nichts gruppiert',
  'transports.mostly': 'meist {mode}',
  'transports.confirmed': 'Bestätigt',
  'transports.stillPending': {
    one: '{pending} steht noch aus',
    other: '{pending} stehen noch aus',
  },
  'transports.spent': 'Für die Reise ausgegeben',
  'transports.noPrices': 'Keine Preise erfasst',
  'transports.priced': {
    one: 'über {priced} Transfer mit Preis',
    other: 'über {priced} Transfers mit Preis',
  },
  'people.title': 'Personen',
  'people.description': 'Wer auf dieser Reise ist und wer sie finden kann',
  'people.members.title': 'Auf dieser Reise',
  'people.members.empty':
    'Niemand von dieser Reise ist noch in diesem Arbeitsbereich',
  'people.role.label': 'Rolle',
  'people.role.owner': 'Inhaber',
  'people.role.editor': 'Bearbeiter',
  'people.role.viewer': 'Betrachter',
  'people.you': 'Du',
  'people.owner.hint': 'Eine Reise behält immer mindestens einen Inhaber',
  'people.remove.action': '{name} von dieser Reise entfernen',
  'people.remove.title': '{name} von dieser Reise entfernen?',
  'people.remove.body':
    'Der Zugriff auf den Reiseverlauf endet sofort. Was hinzugefügt wurde, bleibt auf der Reise.',
  'people.remove.confirm': 'Entfernen',
  'people.leave.action': 'Diese Reise verlassen',
  'people.leave.title': 'Diese Reise verlassen?',
  'people.leave.body':
    'Du verlierst den Zugriff auf den Reiseverlauf, bis dich jemand von der Reise wieder hinzufügt.',
  'people.leave.confirm': 'Verlassen',
  'people.cancel': 'Abbrechen',
  'people.invite.title': 'Jemanden hinzufügen',
  'people.invite.placeholder':
    'Die Personen in diesem Arbeitsbereich durchsuchen',
  'people.invite.action': 'Zur Reise hinzufügen',
  'people.invite.role': 'Kommt dazu als',
  'people.invite.empty':
    'Alle in diesem Arbeitsbereich sind schon auf dieser Reise',
  'people.invite.emptyHint':
    'Erst kommt jemand Neues in den Arbeitsbereich, in den Einstellungen',
  'people.visibility.title': 'Wer diese Reise finden kann',
  'people.visibility.switch': 'Für alle im Arbeitsbereich sichtbar',
  'people.visibility.private':
    'Nur die hier aufgeführten Personen sehen diese Reise',
  'people.visibility.organization':
    'Alle in diesem Arbeitsbereich können diese Reise öffnen',
  'people.visibility.public':
    'Diese Reise ist über einen öffentlichen Link geteilt',
  'people.error.lastOwner':
    'Eine Reise behält mindestens einen Inhaber. Mach zuerst jemand anderen zum Inhaber.',
  'people.error.notInWorkspace':
    'Diese Person ist nicht in diesem Arbeitsbereich',
  'people.error.alreadyOnTrip': 'Diese Person ist schon auf dieser Reise',
  'people.guests.title': 'Reisen mit dir',
  'people.guests.description':
    'Personen auf dieser Reise, die kein Konto haben',
  'people.guests.empty': 'Noch niemand',
  'people.guests.emptyHint':
    'Ein Gast reist mit dir und braucht kein Konto. Füge ihn mit seinem Namen hinzu.',
  'people.guest.badge': 'Gast',
  'people.guest.add.label': 'Name',
  'people.guest.add.placeholder': 'Lena',
  'people.guest.add.action': 'Gast hinzufügen',
  'people.guest.rename.action': '{name} umbenennen',
  'people.guest.rename.title': '{name} umbenennen',
  'people.guest.rename.confirm': 'Umbenennen',
  'people.guest.remove.action': '{name} von dieser Reise entfernen',
  'people.guest.remove.title': '{name} von dieser Reise entfernen?',
  'people.guest.remove.body':
    'Der Gast wird entfernt. Sonst ändert sich nichts an der Reise.',
  'people.guest.remove.confirm': 'Entfernen',
  'people.guest.merge.action': '{name} ist jetzt…',
  'people.guest.merge.title':
    '{name} ist jetzt eine der Personen auf dieser Reise',
  'people.guest.merge.body':
    'Alles, was {name} zugewiesen ist, geht an die gewählte Person über, und der Gast wird entfernt. Das lässt sich nicht rückgängig machen.',
  'people.guest.merge.inherits':
    '{member} übernimmt alles, was {name} zugeordnet ist.',
  'people.guest.merge.placeholder': 'Wähle jemanden auf dieser Reise',
  'people.guest.merge.confirm': 'Zusammenführen',
  'people.guest.merge.done': '{name} ist jetzt {member}',
  'people.guest.merge.nothingMoved': 'Diesem Gast war noch nichts zugewiesen',
  'people.error.guestNameTaken':
    'Ein Gast namens {name} ist bereits auf dieser Reise',
  'people.error.guestLimit':
    'Eine Reise fasst höchstens {limit} Gäste, weil eine längere Liste die Teilnehmerauswahl und die Kostenaufteilung schwer lesbar macht',
  'people.error.guestMergeTarget':
    'Wähle jemanden, der bereits auf dieser Reise ist',
  'plan.weather.badge.forecast':
    'Vorhersage: {figures}, {condition} (Höchstwert {max}, Tiefstwert {min})',
  'plan.weather.badge.forecastNoCondition':
    'Vorhersage: {figures} (Höchstwert {max}, Tiefstwert {min})',
  'plan.weather.badge.unavailable': 'Wetter für diesen Tag nicht verfügbar',
  'plan.weather.badge.loading': 'Wetter wird geladen',
  'plan.weather.badge.recordedLabel': 'Gemessen',
  'plan.weather.badge.recorded': 'Gemessen: Höchstwert {max}, Tiefstwert {min}',
  'plan.weather.badge.recordedHigh': 'Gemessen: Höchstwert {max}',
  'plan.weather.badge.recordedLow': 'Gemessen: Tiefstwert {min}',
  'plan.weather.badge.estimate':
    'Schätzung: typischer Höchstwert {max}, typischer Tiefstwert {min}',
  'plan.weather.badge.estimateHigh': 'Schätzung: typischer Höchstwert {max}',
  'plan.weather.badge.estimateLow': 'Schätzung: typischer Tiefstwert {min}',
  'plan.weather.badge.notYetRecorded': 'Noch nicht erfasst',
  'plan.weather.condition.clear': 'Klar',
  'plan.weather.condition.fair': 'Heiter',
  'plan.weather.condition.partlyCloudy': 'Teils bewölkt',
  'plan.weather.condition.cloudy': 'Bewölkt',
  'plan.weather.condition.fog': 'Nebel',
  'plan.weather.condition.rain': 'Regen',
  'plan.weather.condition.heavyRain': 'Starkregen',
  'plan.weather.condition.sleet': 'Schneeregen',
  'plan.weather.condition.snow': 'Schnee',
  'plan.weather.condition.thunder': 'Gewitter',
  'plan.weather.panel.title': 'Wetter am {date}',
  'plan.weather.panel.temperature': 'Höchst- / Tiefstwert',
  'plan.weather.panel.precipitation': 'Niederschlag',
  'plan.weather.panel.precipitationTypical': 'Typischer Niederschlag pro Tag',
  'plan.weather.panel.probability': '{percent} Wahrscheinlichkeit',
  'plan.weather.panel.maximumWind': 'Maximale Windgeschwindigkeit',
  'plan.weather.panel.meanWind': 'Mittlere Windgeschwindigkeit',
  'plan.weather.panel.sunrise': 'Sonnenaufgang',
  'plan.weather.panel.sunset': 'Sonnenuntergang',
  'plan.weather.panel.noSunrise': 'Kein Sonnenaufgang',
  'plan.weather.panel.noSunset': 'Kein Sonnenuntergang',
  'plan.weather.panel.sunsetNextDay': '(am nächsten Tag)',
  'plan.weather.panel.slots': 'Im Tagesverlauf',
  'plan.weather.panel.slot.night': 'Nacht',
  'plan.weather.panel.slot.morning': 'Vormittag',
  'plan.weather.panel.slot.afternoon': 'Nachmittag',
  'plan.weather.panel.slot.evening': 'Abend',
  'plan.weather.panel.high': 'Höchstwert',
  'plan.weather.panel.low': 'Tiefstwert',
  'plan.weather.panel.recordedNote': 'Gemessene Werte für diesen Tag.',
  'plan.weather.panel.temperatureTypical': 'Typischer Höchst- / Tiefstwert',
  'plan.weather.panel.typicalHigh': 'Typischer Höchstwert',
  'plan.weather.panel.typicalLow': 'Typischer Tiefstwert',
  'plan.weather.panel.estimateNote':
    'Ein langjähriger Durchschnitt für diesen Monat, keine Vorhersage.',
  'plan.weather.attribution.metNorway':
    'Vorhersagedaten: MET Norway, CC BY 4.0',
  'plan.weather.attribution.nasaPower':
    'Daten: NASA Langley Research Center POWER Project',
  'plan.emptyDays.title': 'Noch keine Tage',
  'plan.emptyDays.body':
    'Mit einem Hin- und Rückreisedatum für {trip} erscheint hier je Tag eine Spalte für die gesammelten Orte.',
  'plan.picking.lead': 'Auf die Karte tippen, um zu platzieren',
  'plan.picking.stop': 'Platzieren dieses Pins beenden',
  'plan.pinsHint':
    'Pins gehören zu dem Tag, dem sie zugeordnet sind. Eine Zeile ziehen, um sie zu verschieben.',
  'plan.route.direct': '{distance} Luftlinie',
  'plan.route.road': '{time}, {distance} über die Straße',
  'plan.mapLabel': 'Karte von {trip}',
  'plan.workspace.resizeItinerary': 'Reiseplanbreite ändern',
  'plan.workspace.resizePlaces': 'Ortebreite ändern',
  'plan.workspace.toggleDay': '{day} auf- oder zuklappen',
  'plan.workspace.days': 'Tage',
  'plan.workspace.showPanel': 'Bereich {label} anzeigen',
  'plan.workspace.hidePanel': 'Bereich {label} ausblenden',
  'plan.workspace.narrowPanel': '{label} schmaler machen',
  'plan.workspace.widenPanel': '{label} breiter machen',
  'collab.sections.tabsLabel': 'Bereiche der Zusammenarbeit',
  'collab.sections.trigger': 'Bereiche auswählen',
  'collab.sections.menuLabel': 'Für alle auf dieser Reise anzeigen',
  'collab.sections.keepOne': 'Mindestens ein Bereich bleibt aktiviert.',
  'collab.sections.failed': 'Die Änderung wurde nicht gespeichert',
  'collab.sections.failedBody':
    'Das Menü zeigt den aktuell gespeicherten Stand.',
  'collab.sections.someHidden':
    'Einige Bereiche sind auf dieser Reise ausgeblendet.',
  'collab.sections.turnedOff':
    'Dieser Bereich wurde für die Reise deaktiviert. Er schließt sich, sobald du deinen Entwurf sendest oder leerst.',
  'collab.sections.changed': 'Die Bereiche dieser Reise wurden geändert.',
  'collab.sections.savedHidden':
    'Gespeichert. Dieser Bereich ist für die Reise ausgeblendet und wird jetzt geschlossen.',
  'plan.place.error.save':
    'Der Ort konnte nicht gespeichert werden. Versuch es gleich noch einmal.',
  'plan.stop.error.saveTimes':
    'Die Stoppzeiten konnten nicht gespeichert werden. Versuch es gleich noch einmal.',
  'plan.place.error.delete':
    'Der Ort konnte nicht gelöscht werden. Versuch es gleich noch einmal.',
  'plan.pin.error.move':
    'Die Stecknadel konnte nicht verschoben werden. Versuch es gleich noch einmal.',
  'plan.place.toast.created': 'Ort hinzugefügt',
  'plan.place.toast.updated': 'Ort aktualisiert',
  'plan.stop.toast.timesSaved': 'Stoppzeiten gespeichert',
  'plan.place.toast.deleted': 'Ort gelöscht',
  'plan.pin.toast.moved': '{name} angepinnt',
  'join.page.title': 'Einladungslink zur Reise',
  'join.page.description':
    'Öffne diesen Link, um einer geteilten Reise auf planned.travel beizutreten.',
  'join.title.invited': '{inviter} hat dich zu einer Reise eingeladen',
  'join.requirement':
    'Dieser Link funktioniert für Personen, die bereits im Arbeitsbereich von {inviter} sind.',
  'join.newHere':
    'Neu hier? Bitte {inviter}, dich zuerst zum Arbeitsbereich hinzuzufügen.',
  'join.trip.label': 'Reise',
  'join.role.label': 'Du würdest beitreten als',
  'join.dates.label': 'Zeitraum',
  'join.destination.label': 'Reiseziel',
  'join.action.signIn': 'Anmelden',
  'join.action.join': 'Der Reise beitreten',
  'join.action.joining': 'Du trittst der Reise bei',
  'join.action.open': 'Reise öffnen',
  'join.action.openIn': 'Reise öffnen und Arbeitsbereich wechseln',
  'join.action.openIn.pending': 'Arbeitsbereich wird gewechselt',
  'join.loading': 'Einladung wird geladen',
  'join.joined.title': 'Du bist bei der Reise dabei',
  'join.joined.body': 'Öffne sie, um den Plan zu sehen.',
  'join.member.title': 'Du bist schon bei dieser Reise dabei',
  'join.needsWorkspace.title':
    'Diese Reise gehört zu einem Arbeitsbereich, in dem du nicht bist',
  'join.needsWorkspace.body':
    'Bitte {inviter}, dich zuerst zum Arbeitsbereich hinzuzufügen, und öffne diesen Link dann erneut.',
  'join.needsWorkspace.signedInAs':
    'Du bist als {email} angemeldet. Sag {inviter}, dass diese Adresse verwendet werden soll.',
  'join.needsWorkspace.acceptFirst':
    'Falls du schon eine E-Mail mit einer Einladung in einen Arbeitsbereich hast, nimm sie zuerst an und öffne diesen Link dann erneut.',
  'join.needsWorkspace.otherAccount': 'Mit einem anderen Konto anmelden',
  'join.unavailable.title': 'Dieser Einladungslink ist nicht verfügbar',
  'join.unavailable.body':
    'Der Link wurde möglicherweise ersetzt oder deaktiviert. Frag bei der Person nach, die ihn geschickt hat, und bitte um einen neuen.',
  'join.unavailable.signIn': 'Anmelden',
  'join.unavailable.trips': 'Zu deinen Reisen',
  'join.error.title': 'Wir konnten diesen Einladungslink nicht laden',
  'join.error.retry': 'Erneut versuchen',
  'join.error.busy':
    'Diese Seite ist gerade ausgelastet. Versuche es in einer Minute erneut.',
  'join.error.join':
    'Beitritt nicht möglich. Der Link funktioniert noch, versuche es erneut.',
  'join.error.switch':
    'Der Arbeitsbereich konnte nicht gewechselt werden. Versuche es erneut.',

  'invite.title': 'Einladungslink',
  'invite.description':
    'Wer in diesem Workspace den Link öffnet, tritt der Reise bei.',
  'invite.empty.title': 'Noch kein Einladungslink',
  'invite.empty.body':
    'Erstelle einen Link und teile ihn im Gruppenchat. Personen in diesem Workspace können damit beitreten.',
  'invite.action.create': 'Link erstellen',
  'invite.link.label': 'Einladungslink',
  'invite.copy': 'Link kopieren',
  'invite.copied': 'Link kopiert',
  'invite.copyFailed':
    'Kopieren fehlgeschlagen. Markiere den Link und kopiere ihn selbst.',
  'invite.switch.label':
    'Alle in diesem Workspace können mit dem Link beitreten',
  'invite.switch.onHint':
    'Ausschalten macht den Link für alle ungültig, auch bereits versendete Kopien.',
  'invite.switch.offHint':
    'Beim Einschalten entsteht ein neuer Link. Frühere Links bleiben ungültig.',
  'invite.off.body':
    'Der Link ist ausgeschaltet. Niemand kann damit beitreten.',
  'invite.uses': {
    one: 'Über diesen Link beigetreten: {count}',
    other: 'Über diesen Link beigetreten: {count}',
  },
  'invite.uses.never': 'Über diesen Link ist noch niemand beigetreten.',
  'invite.lastUsed': 'Zuletzt beigetreten: {when}',
  'invite.role.upgrade.title': 'Bearbeitungsrechte vergeben?',
  'invite.role.upgrade.body':
    'Das gilt für alle bereits versendeten Kopien und alle, die ab jetzt beitreten.',
  'invite.role.upgrade.confirm': 'Bearbeitungsrechte vergeben',
  'invite.replace.action': 'Link ersetzen',
  'invite.replace.title': 'Diesen Link ersetzen?',
  'invite.replace.body':
    'Der alte Link wird sofort für alle ungültig. Bereits beigetretene Personen bleiben auf der Reise; entferne sie bei Bedarf aus der Liste unten.',
  'invite.replace.deadBody':
    'Der alte Link funktioniert nicht mehr. Bereits beigetretene Personen bleiben auf der Reise.',
  'invite.replace.confirm': 'Link ersetzen',
  'invite.replace.pending': 'Link wird ersetzt',
  'invite.stale': 'Dieser Link funktioniert nicht mehr. Ersetze ihn.',
  'invite.creatorGone':
    'Der Link funktioniert nicht mehr, weil die erstellende Person kein Eigentümer mehr ist. Ersetze ihn.',
  'invite.archived':
    'Diese Reise ist archiviert. Der Link funktioniert erst wieder, wenn sie wiederhergestellt wird.',
  'invite.announce.created': 'Einladungslink erstellt',
  'invite.announce.roleEditor': 'Neue Mitglieder erhalten Bearbeitungsrechte',
  'invite.announce.off': 'Einladungslink ausgeschaltet',
  'invite.announce.newLink':
    'Neuer Einladungslink bereit. Kopiere und versende ihn erneut.',
  'invite.announce.roleViewer': 'Neue Mitglieder erhalten Leserechte',
  'invite.error.title': 'Der Einladungslink wurde nicht geladen',
  'invite.error.retry': 'Erneut versuchen',
  'invite.refusal.archived': 'Diese Reise ist archiviert.',
  'invite.refusal.notOwner':
    'Nur ein Reiseeigentümer kann den Einladungslink ändern.',
  'invite.refusal.changed':
    'Jemand hat den Link geändert. Der aktuelle wird angezeigt.',
  'invite.announce.recovered':
    'Die aktuellen Linkeinstellungen werden angezeigt. Prüfe sie vor einer weiteren Änderung.',
  'plan.dayDetail.label': 'Details für {day}',
  'plan.dayDetail.minimise': 'Tagesdetails minimieren',
  'plan.dayDetail.expand': 'Tagesdetails erweitern',
  'plan.dayDetail.close': 'Tagesdetails schließen',
  'plan.dayDetail.undated': 'Keine Daten festgelegt',
  'plan.dayDetail.stays': 'Aufenthalte',
  'plan.dayDetail.addStay': 'Aufenthalt hinzufügen',
  'plan.dayDetail.noStay': 'Kein Aufenthalt an diesem Tag',
  'plan.dayDetail.noConfirmation': 'Keine Bestätigungsnummer',
  'plan.dayDetail.notes': 'Notizen',
  'plan.dayDetail.noNotes': 'Keine Notizen für diesen Tag',
  'plan.dayDetail.reservations': 'Reservierungen',
  'plan.dayDetail.noReservations': 'Keine Reservierungen für diesen Tag',
  'plan.dayDetail.readError':
    'Reservierungsdetails konnten nicht geladen werden.',
  'plan.dayDetail.retry': 'Erneut versuchen',
  'plan.dayDetail.gone': 'Dieser Tag ist nicht mehr verfügbar.',
} satisfies TranslationOf<typeof En>

export default messages
