/**
 * The travel journal's copy, in de.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `other`. **Typografie.** Deutsch zitiert mit „…“.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Nicht gesetzt',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Diese Reise konnte nicht geladen werden',
  'story.back': 'Alle Reisen',
  'story.loading': 'Wird geladen',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Einträge',
  'figure.photos': 'Fotos',
  'figure.dates': 'Daten',
  'figure.visibility': 'Sichtbarkeit',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Diese Reise hat noch keine Einträge',
  'entries.empty.body':
    'Jeder Eintrag ist ein Moment: ein Datum, ein paar Zeilen, ein Ort und die Fotos, die du dort gemacht hast. Schreib den ersten, solange du den Geruch noch in der Nase hast.',
  'entry.new': 'Neuer Eintrag',
  'entry.edit': '{name} bearbeiten',
  'entry.delete': '{name} löschen',
  'entry.untitled': 'Eintrag ohne Titel',
  'entry.move.up': '{name} nach oben verschieben',
  'entry.move.down': '{name} nach unten verschieben',
  'entry.move.done':
    '{name} ist jetzt Nummer {position} von {total} an diesem Tag.',
  'entry.move.failed': '{name} wurde nicht verschoben. Versuche es erneut.',
  'entries.empty.readOnly': 'Hier wurde noch nichts geschrieben.',
  'composer.createTitle': 'Neuer Eintrag',
  'composer.editTitle': 'Eintrag bearbeiten',
  'composer.description': 'Nur das Datum ist erforderlich.',
  'composer.write': 'Schreiben',
  'composer.preview': 'Vorschau',
  'composer.previewEmpty': 'Noch nichts anzuzeigen.',
  'composer.save': 'Eintrag speichern',
  'composer.cancel': 'Abbrechen',
  'composer.saveError': 'Der Eintrag wurde nicht gespeichert',
  'composer.photos': 'Fotos',
  'composer.addPhotos': 'Fotos hinzufügen',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC oder GIF. Ein GIF wird als Standbild gespeichert.',
  'composer.photoUnsupported':
    '{names} kann nicht hinzugefügt werden. Verwende JPEG, PNG, WebP, AVIF, HEIC oder GIF.',
  'composer.removePhoto': '{name} entfernen',
  'composer.photoRemoveError': 'Das Foto wurde nicht entfernt',
  'composer.photosFailedTitle':
    'Der Eintrag ist gespeichert, aber nicht jedes Foto',
  'composer.photosFailed':
    'Nicht hochgeladen: {names}. Speichere erneut, um es noch einmal zu versuchen.',
  'composer.photoCaption': 'Bildunterschrift für Foto {position}',
  'composer.captionPlaceholder': 'Bildunterschrift (optional)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': '{name} nach vorne verschieben',
  'composer.movePhotoLater': '{name} nach hinten verschieben',
  'composer.photoMoved':
    '{name} wurde an Position {position} von {total} verschoben.',
  'composer.photoCover': 'Titelbild',
  'composer.photosArrangeError':
    'Bildunterschriften und Fotoreihenfolge wurden nicht gespeichert',
  'composer.photoQuota':
    'In diesem Arbeitsbereich ist kein Speicherplatz mehr frei.',
  'field.date': 'Datum',
  'field.time': 'Uhrzeit',
  'field.title': 'Titel',
  'field.text': 'Text',
  'field.textHint':
    'Markdown funktioniert: **fett**, _kursiv_, Listen und Links.',
  'field.mood': 'Stimmung',
  'mood.none': 'Keine Stimmung',
  'mood.radiant': 'Strahlend',
  'mood.calm': 'Gelassen',
  'mood.awed': 'Ehrfürchtig',
  'mood.weary': 'Erschöpft',
  'mood.hungry': 'Hungrig',
  'discard.title': 'Änderungen verwerfen?',
  'discard.body': 'Was du hier eingegeben hast, wurde nicht gespeichert.',
  'discard.keep': 'Weiter bearbeiten',
  'discard.confirm': 'Änderungen verwerfen',
  'delete.title': 'Diesen Eintrag löschen?',
  'delete.body':
    'Er wird für alle entfernt, die das Reisetagebuch lesen können. Das lässt sich nicht rückgängig machen.',
  'delete.placeBody':
    'Alles, was zu diesem Ort geschrieben wurde, samt Fotos, wird für alle entfernt. Der Ort bleibt im Reisetagebuch. Das lässt sich nicht rückgängig machen.',
  'delete.confirm': 'Eintrag löschen',
  'delete.error': 'Der Eintrag wurde nicht gelöscht',
  'entry.photos.count': {
    one: '{photos} Foto',
    other: '{photos} Fotos',
  },
  'photo.untitled': 'Foto ohne Bildtext',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Diese Reise',
  'side.status': 'Zustand',
  'side.started': 'Beginn',
  'side.ended': 'Ende',
  'moods.label': 'Stimmungen',
  'authors.label': 'Geschrieben von',
  'authors.count': {
    one: '{authors} Autor',
    other: '{authors} Autoren',
  },
  'actions.trigger': 'Aktionen für {title}',
  'actions.archive': 'Archivieren',
  'actions.archiveHint':
    'Wird beiseitegelegt und zählt weiterhin zum Reiselimit Ihres Tarifs.',
  'actions.restore': 'Wiederherstellen',
  'status.archived': 'Archiviert',
  'status.archivedBody': 'Zählt weiterhin zum Reiselimit Ihres Tarifs.',
  'status.restored': 'Als Entwurf wiederhergestellt',
  'status.error': 'Das wurde nicht geändert. Versuchen Sie es erneut.',
  'index.archived': {
    one: 'Archiviert ({count})',
    other: 'Archiviert ({count})',
  },
  'actions.edit': 'Details bearbeiten',
  'actions.delete': 'Löschen...',
  'edit.title': 'Reisetagebuch bearbeiten',
  'edit.submit': 'Änderungen speichern',
  'edit.saving': 'Wird gespeichert',
  'edit.saved': 'Reisetagebuch aktualisiert',
  'edit.errorTitle': 'Speichern nicht möglich',
  'edit.error': 'Das wurde nicht gespeichert. Nichts wurde geändert.',
  'edit.retry': 'Erneut versuchen',
  'edit.cancel': 'Abbrechen',
  'journalDelete.title': '{title} löschen?',
  'journalDelete.entries': {
    one: '{count} Eintrag',
    other: '{count} Einträge',
  },
  'journalDelete.places': {
    one: '{count} Ort',
    other: '{count} Orte',
  },
  'journalDelete.photos': {
    one: '{count} Foto',
    other: '{count} Fotos',
  },
  'journalDelete.irreversible':
    'Das lässt sich nicht rückgängig machen. Archivieren Sie es lieber, wenn Sie es vielleicht zurückhaben möchten.',
  'journalDelete.typeTitle': 'Geben Sie {title} ein, um es zu löschen.',
  'journalDelete.confirm': 'Reisetagebuch löschen',
  'journalDelete.deleting': 'Wird gelöscht',
  'journalDelete.deleted': 'Reisetagebuch gelöscht',
  'journalDelete.error':
    'Das Reisetagebuch wurde nicht gelöscht. Nichts wurde entfernt.',
  'journalDelete.cancel': 'Abbrechen',
  'journalDelete.loading': 'Inhalt des Reisetagebuchs wird geladen',
  'journalDelete.loadErrorTitle': 'Reisetagebuch konnte nicht geprüft werden',
  'journalDelete.loadError': 'Nichts wurde gelöscht. Versuchen Sie es erneut.',
  'journalDelete.retry': 'Erneut versuchen',
  'journalDelete.titleLabel': 'Titel des Reisetagebuchs',
  'journalDelete.summary':
    'Dieses Reisetagebuch enthält {entries}, {places} und {photos}.',
  'figure.places': 'Orte',
  'card.places': {
    one: '{count} Ort',
    other: '{count} Orte',
  },
  'trips.label': 'Reisen',
  'trips.empty.title':
    'Dieses Reisetagebuch ist noch mit keiner Reise verknüpft',
  'trips.empty.body':
    'Ein Anker ist ein Ort aus einer Reise, zu dem Sie schreiben können.',
  'trips.import': 'Orte einer Reise importieren',
  'trips.dialog.title': 'Orte einer Reise importieren',
  'trips.dialog.description':
    'Jeder Ort wird in diesem Reisetagebuch zu einem Anker. Bereits vorhandene Orte werden übersprungen.',
  'trips.pick': 'Reise',
  'trips.pickPlaceholder': 'Reise auswählen',
  'trips.willAdd': {
    one: 'Fügt {count} Ort als Anker hinzu; bereits vorhandene werden übersprungen.',
    other:
      'Fügt {count} Orte als Anker hinzu; bereits vorhandene werden übersprungen.',
  },
  'trips.audience.workspace': 'Alle in diesem Arbeitsbereich sehen diese Orte.',
  'trips.audience.trip': 'Alle, die {trip} öffnen können, sehen diese Orte.',
  'trips.audience.owner': 'Nur Sie sehen diese Orte.',
  'trips.audience.stays':
    'Die Kopien bleiben erhalten, auch wenn die Reise später geändert oder gelöscht wird.',
  'trips.submit': 'Orte importieren',
  'trips.importing': 'Wird importiert',
  'trips.progress': {
    one: 'Bisher {count} Ort hinzugefügt',
    other: 'Bisher {count} Orte hinzugefügt',
  },
  'trips.added': {
    one: '{count} Ort hinzugefügt',
    other: '{count} Orte hinzugefügt',
  },
  'trips.partial':
    '{added} von {total} hinzugefügt. Importieren Sie erneut für den Rest.',
  'trips.none': 'Alle Orte dieser Reise sind bereits hier',
  'trips.error':
    'Die Orte wurden nicht importiert. Nichts wurde doppelt hinzugefügt.',
  'trips.cancel': 'Abbrechen',
  'trips.loading': 'Ihre Reisen werden geladen',
  'trips.loadErrorTitle': 'Reisen konnten nicht geladen werden',
  'trips.loadError': 'Nichts wurde importiert. Versuchen Sie es erneut.',
  'trips.retry': 'Erneut versuchen',
  'trips.noneToImport.title': 'Keine Reisen zum Importieren',
  'trips.noneToImport.body':
    'Private Reisen können nicht in ein Reisetagebuch übernommen werden, das andere lesen können.',
} satisfies TranslationOf<typeof En>

export default messages
