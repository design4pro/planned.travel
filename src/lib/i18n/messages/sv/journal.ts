/**
 * The travel journal's copy, in sv.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Inte angivet',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Den här resan kunde inte läsas in',
  'story.back': 'Alla resor',
  'story.loading': 'Läser in',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Inlägg',
  'figure.photos': 'Foton',
  'figure.dates': 'Datum',
  'figure.visibility': 'Synlighet',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Den här resan har inga inlägg än',
  'entries.empty.body':
    'Varje inlägg är ett ögonblick: ett datum, några rader, en plats och fotona du tog där. Skriv det första medan du fortfarande minns lukten.',
  'entry.new': 'Nytt inlägg',
  'entry.edit': 'Redigera {name}',
  'entry.delete': 'Ta bort {name}',
  'entry.untitled': 'Inlägg utan rubrik',
  'entries.empty.readOnly': 'Inget har skrivits här ännu.',
  'composer.createTitle': 'Nytt inlägg',
  'composer.editTitle': 'Redigera inlägg',
  'composer.description': 'Endast datumet är obligatoriskt.',
  'composer.write': 'Skriv',
  'composer.preview': 'Förhandsvisning',
  'composer.previewEmpty': 'Inget att förhandsvisa ännu.',
  'composer.save': 'Spara inlägg',
  'composer.cancel': 'Avbryt',
  'composer.saveError': 'Inlägget sparades inte',
  'composer.photos': 'Foton',
  'composer.addPhotos': 'Lägg till foton',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC eller GIF. En GIF sparas som stillbild.',
  'composer.photoUnsupported':
    'Det går inte att lägga till {names}. Använd JPEG, PNG, WebP, AVIF, HEIC eller GIF.',
  'composer.removePhoto': 'Ta bort {name}',
  'composer.photoRemoveError': 'Fotot togs inte bort',
  'composer.photosFailedTitle': 'Inlägget är sparat, men inte alla foton',
  'composer.photosFailed':
    'Inte uppladdade: {names}. Spara igen för att försöka på nytt.',
  'composer.photoCaption': 'Bildtext till foto {position}',
  'composer.captionPlaceholder': 'Bildtext (valfritt)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Flytta {name} tidigare',
  'composer.movePhotoLater': 'Flytta {name} senare',
  'composer.photoMoved':
    '{name} har flyttats till plats {position} av {total}.',
  'composer.photoCover': 'Omslag',
  'composer.photosArrangeError': 'Bildtexterna och fotoordningen sparades inte',
  'composer.photoQuota':
    'Det finns inget lagringsutrymme kvar i den här arbetsytan.',
  'field.date': 'Datum',
  'field.time': 'Tid',
  'field.title': 'Rubrik',
  'field.text': 'Text',
  'field.textHint':
    'Markdown fungerar: **fetstil**, _kursiv_, listor och länkar.',
  'field.mood': 'Stämning',
  'mood.none': 'Ingen stämning',
  'mood.radiant': 'Strålande',
  'mood.calm': 'Lugn',
  'mood.awed': 'Hänförd',
  'mood.weary': 'Trött',
  'mood.hungry': 'Hungrig',
  'discard.title': 'Vill du kasta ändringarna?',
  'discard.body': 'Det du har skrivit här har inte sparats.',
  'discard.keep': 'Fortsätt redigera',
  'discard.confirm': 'Kasta ändringar',
  'delete.title': 'Ta bort det här inlägget?',
  'delete.body':
    'Det tas bort för alla som kan läsa dagboken. Det går inte att ångra.',
  'delete.confirm': 'Ta bort inlägg',
  'delete.error': 'Inlägget togs inte bort',
  'entry.photos.count': {
    one: '{photos} foto',
    other: '{photos} foton',
  },
  'photo.untitled': 'Foto utan bildtext',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Den här resan',
  'side.status': 'Tillstånd',
  'side.started': 'Början',
  'side.ended': 'Slut',
  'moods.label': 'Sinnesstämningar',
  'authors.label': 'Skrivet av',
  'authors.count': {
    one: '{authors} författare',
    other: '{authors} författare',
  },
  'actions.trigger': 'Åtgärder för {title}',
  'actions.archive': 'Arkivera',
  'actions.archiveHint':
    'Läggs undan. Den räknas fortfarande mot resegränsen i din plan.',
  'actions.restore': 'Återställ',
  'status.archived': 'Arkiverad',
  'status.archivedBody': 'Den räknas fortfarande mot resegränsen i din plan.',
  'status.restored': 'Återställd som utkast',
  'status.error': 'Det gick inte att ändra. Försök igen.',
  'index.archived': {
    one: 'Arkiverade ({count})',
    other: 'Arkiverade ({count})',
  },
  'actions.edit': 'Redigera uppgifter',
  'actions.delete': 'Ta bort...',
  'edit.title': 'Redigera dagboken',
  'edit.submit': 'Spara ändringar',
  'edit.saving': 'Sparar',
  'edit.saved': 'Dagboken har uppdaterats',
  'edit.errorTitle': 'Det gick inte att spara',
  'edit.error': 'Det sparades inte. Inget har ändrats.',
  'edit.retry': 'Försök igen',
  'edit.cancel': 'Avbryt',
  'journalDelete.title': 'Ta bort {title}?',
  'journalDelete.entries': {
    one: '{count} inlägg',
    other: '{count} inlägg',
  },
  'journalDelete.places': {
    one: '{count} plats',
    other: '{count} platser',
  },
  'journalDelete.photos': {
    one: '{count} foto',
    other: '{count} foton',
  },
  'journalDelete.irreversible':
    'Det går inte att ångra. Arkivera den i stället om du kanske vill ha tillbaka den.',
  'journalDelete.typeTitle': 'Skriv {title} för att ta bort den.',
  'journalDelete.confirm': 'Ta bort dagboken',
  'journalDelete.deleting': 'Tar bort',
  'journalDelete.deleted': 'Dagboken har tagits bort',
  'journalDelete.error': 'Dagboken togs inte bort. Inget har raderats.',
  'journalDelete.cancel': 'Avbryt',
  'journalDelete.loading': 'Läser in dagbokens innehåll',
  'journalDelete.loadErrorTitle': 'Det gick inte att kontrollera dagboken',
  'journalDelete.loadError': 'Inget togs bort. Försök igen.',
  'journalDelete.retry': 'Försök igen',
  'journalDelete.titleLabel': 'Dagbokens titel',
  'journalDelete.summary':
    'Den här dagboken innehåller {entries}, {places} och {photos}.',
} satisfies TranslationOf<typeof En>

export default messages
