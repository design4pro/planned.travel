/**
 * The travel journal's copy, in nl.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Meervoud.** `one` · `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Niet ingesteld',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Deze reis kon niet worden geladen',
  'story.back': 'Alle reizen',
  'story.loading': 'Laden',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Notities',
  'figure.photos': "Foto's",
  'figure.dates': 'Data',
  'figure.visibility': 'Zichtbaarheid',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Deze reis heeft nog geen notities',
  'entries.empty.body':
    "Elke notitie is één moment: een datum, een paar regels, een plek en de foto's die je daar maakte. Schrijf de eerste terwijl je de geur nog ruikt.",
  'entry.new': 'Nieuw verslag',
  'entry.edit': '{name} bewerken',
  'entry.delete': '{name} verwijderen',
  'entry.untitled': 'Verslag zonder titel',
  'entry.move.up': '{name} omhoog verplaatsen',
  'entry.move.down': '{name} omlaag verplaatsen',
  'entry.move.done': '{name} is nu nummer {position} van {total} op deze dag.',
  'entry.move.failed': '{name} is niet verplaatst. Probeer het opnieuw.',
  'entries.empty.readOnly': 'Hier is nog niets geschreven.',
  'composer.createTitle': 'Nieuw verslag',
  'composer.editTitle': 'Verslag bewerken',
  'composer.description': 'Alleen de datum is verplicht.',
  'composer.write': 'Schrijven',
  'composer.preview': 'Voorbeeld',
  'composer.previewEmpty': 'Nog niets om te bekijken.',
  'composer.save': 'Verslag opslaan',
  'composer.cancel': 'Annuleren',
  'composer.saveError': 'Het verslag is niet opgeslagen',
  'composer.photos': 'Foto’s',
  'composer.addPhotos': 'Foto’s toevoegen',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC of GIF. Een GIF wordt als stilstaand beeld opgeslagen.',
  'composer.photoUnsupported':
    '{names} kan niet worden toegevoegd. Gebruik JPEG, PNG, WebP, AVIF, HEIC of GIF.',
  'composer.removePhoto': '{name} verwijderen',
  'composer.photoRemoveError': 'De foto is niet verwijderd',
  'composer.photosFailedTitle':
    'Het bericht is opgeslagen, maar niet elke foto',
  'composer.photosFailed':
    'Niet geüpload: {names}. Sla opnieuw op om het nog eens te proberen.',
  'composer.photoCaption': 'Bijschrift bij foto {position}',
  'composer.captionPlaceholder': 'Bijschrift (optioneel)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': '{name} naar voren verplaatsen',
  'composer.movePhotoLater': '{name} naar achteren verplaatsen',
  'composer.photoMoved':
    '{name} is verplaatst naar positie {position} van {total}.',
  'composer.photoCover': 'Omslag',
  'composer.photosArrangeError':
    'De bijschriften en de fotovolgorde zijn niet opgeslagen',
  'composer.photoQuota': 'Er is geen opslagruimte meer in deze werkruimte.',
  'field.date': 'Datum',
  'field.time': 'Tijd',
  'field.title': 'Titel',
  'field.text': 'Tekst',
  'field.textHint': 'Markdown werkt: **vet**, _cursief_, lijsten en links.',
  'field.mood': 'Stemming',
  'mood.none': 'Geen stemming',
  'mood.radiant': 'Stralend',
  'mood.calm': 'Rustig',
  'mood.awed': 'Vol ontzag',
  'mood.weary': 'Moe',
  'mood.hungry': 'Hongerig',
  'discard.title': 'Wijzigingen weggooien?',
  'discard.body': 'Wat je hier hebt getypt, is niet opgeslagen.',
  'discard.keep': 'Verder bewerken',
  'discard.confirm': 'Wijzigingen weggooien',
  'delete.title': 'Dit verslag verwijderen?',
  'delete.body':
    'Het wordt verwijderd voor iedereen die het dagboek kan lezen. Dit kan niet ongedaan worden gemaakt.',
  'delete.placeBody':
    'Wat over deze plek is geschreven, inclusief foto’s, wordt voor iedereen verwijderd. De plek blijft in het dagboek. Dit kan niet ongedaan worden gemaakt.',
  'delete.confirm': 'Verslag verwijderen',
  'delete.error': 'Het verslag is niet verwijderd',
  'entry.photos.count': {
    one: '{photos} foto',
    other: "{photos} foto's",
  },
  'photo.untitled': 'Foto zonder omschrijving',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Deze reis',
  'side.status': 'Toestand',
  'side.started': 'Begin',
  'side.ended': 'Einde',
  'moods.label': 'Stemmingen',
  'authors.label': 'Geschreven door',
  'authors.count': {
    one: '{authors} auteur',
    other: '{authors} auteurs',
  },
  'actions.trigger': 'Acties voor {title}',
  'actions.archive': 'Archiveren',
  'actions.archiveHint':
    'Legt de reis opzij. Die telt nog steeds mee voor de reislimiet van je abonnement.',
  'actions.restore': 'Herstellen',
  'status.archived': 'Gearchiveerd',
  'status.archivedBody':
    'Telt nog steeds mee voor de reislimiet van je abonnement.',
  'status.restored': 'Hersteld als concept',
  'status.error': 'Dat is niet gewijzigd. Probeer het opnieuw.',
  'index.archived': {
    one: 'Gearchiveerd ({count})',
    other: 'Gearchiveerd ({count})',
  },
  'actions.edit': 'Gegevens bewerken',
  'actions.delete': 'Verwijderen...',
  'edit.title': 'Dagboek bewerken',
  'edit.submit': 'Wijzigingen opslaan',
  'edit.saving': 'Opslaan',
  'edit.saved': 'Dagboek bijgewerkt',
  'edit.errorTitle': 'Opslaan mislukt',
  'edit.error': 'Dat is niet opgeslagen. Er is niets gewijzigd.',
  'edit.retry': 'Opnieuw proberen',
  'edit.cancel': 'Annuleren',
  'journalDelete.title': '{title} verwijderen?',
  'journalDelete.entries': {
    one: '{count} verslag',
    other: '{count} verslagen',
  },
  'journalDelete.places': {
    one: '{count} plaats',
    other: '{count} plaatsen',
  },
  'journalDelete.photos': {
    one: '{count} foto',
    other: '{count} foto’s',
  },
  'journalDelete.irreversible':
    'Dit kan niet ongedaan worden gemaakt. Archiveer het als je het misschien terug wilt.',
  'journalDelete.typeTitle': 'Typ {title} om het te verwijderen.',
  'journalDelete.confirm': 'Dagboek verwijderen',
  'journalDelete.deleting': 'Verwijderen',
  'journalDelete.deleted': 'Dagboek verwijderd',
  'journalDelete.error':
    'Het dagboek is niet verwijderd. Er is niets weggehaald.',
  'journalDelete.cancel': 'Annuleren',
  'journalDelete.loading': 'Inhoud van het dagboek laden',
  'journalDelete.loadErrorTitle': 'Kan het dagboek niet controleren',
  'journalDelete.loadError': 'Er is niets verwijderd. Probeer het opnieuw.',
  'journalDelete.retry': 'Opnieuw proberen',
  'journalDelete.titleLabel': 'Titel van het dagboek',
  'journalDelete.summary': 'Dit dagboek bevat {entries}, {places} en {photos}.',
  'figure.places': 'Plaatsen',
  'card.places': {
    one: '{count} plaats',
    other: '{count} plaatsen',
  },
  'trips.label': 'Reizen',
  'trips.empty.title': 'Dit dagboek is nog niet aan een reis gekoppeld',
  'trips.empty.body':
    'Een anker is een plaats uit een reis waarover je kunt schrijven.',
  'trips.import': 'Plaatsen van een reis importeren',
  'trips.dialog.title': 'Plaatsen van een reis importeren',
  'trips.dialog.description':
    'Elke plaats wordt een anker in dit dagboek. Plaatsen die er al staan, worden overgeslagen.',
  'trips.pick': 'Reis',
  'trips.pickPlaceholder': 'Kies een reis',
  'trips.willAdd': {
    one: 'Voegt {count} plaats toe als anker; wat er al staat, wordt overgeslagen.',
    other:
      'Voegt {count} plaatsen toe als ankers; wat er al staat, wordt overgeslagen.',
  },
  'trips.audience.workspace': 'Iedereen in deze werkruimte ziet deze plaatsen.',
  'trips.audience.trip': 'Iedereen die {trip} kan openen, ziet deze plaatsen.',
  'trips.audience.owner': 'Alleen jij ziet deze plaatsen.',
  'trips.audience.stays':
    'De kopieën blijven bestaan als de reis later wordt gewijzigd of verwijderd.',
  'trips.submit': 'Plaatsen importeren',
  'trips.importing': 'Bezig met importeren',
  'trips.progress': {
    one: 'Tot nu toe {count} plaats toegevoegd',
    other: 'Tot nu toe {count} plaatsen toegevoegd',
  },
  'trips.added': {
    one: '{count} plaats toegevoegd',
    other: '{count} plaatsen toegevoegd',
  },
  'trips.partial':
    '{added} van {total} toegevoegd. Importeer opnieuw voor de rest.',
  'trips.none': 'Alle plaatsen van die reis staan hier al',
  'trips.error':
    'De plaatsen zijn niet geïmporteerd. Er is niets dubbel toegevoegd.',
  'trips.cancel': 'Annuleren',
  'trips.loading': 'Je reizen worden geladen',
  'trips.loadErrorTitle': 'Je reizen konden niet worden geladen',
  'trips.loadError': 'Er is niets geïmporteerd. Probeer het opnieuw.',
  'trips.retry': 'Opnieuw proberen',
  'trips.noneToImport.title': 'Geen reizen om te importeren',
  'trips.noneToImport.body':
    'Privéreizen kunnen niet worden toegevoegd aan een dagboek dat anderen kunnen lezen.',
} satisfies TranslationOf<typeof En>

export default messages
