/**
 * The travel journal's copy, in ca.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plural.** `one` · `many` · `other`; `many` només per a nombres compactes grans.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Sense definir',
  /* -------------------------------------------------- the journey page */
  'story.error': 'No s’ha pogut carregar aquest viatge',
  'story.back': 'Tots els viatges',
  'story.loading': 'S’està carregant',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Entrades',
  'figure.photos': 'Fotos',
  'figure.dates': 'Període',
  'figure.visibility': 'Visibilitat',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Aquest viatge encara no té entrades',
  'entries.empty.body':
    'Cada entrada és un moment: una data, unes línies, un lloc i les fotos que hi vas fer. Escriu la primera mentre encara en recordes l’olor.',
  'entry.new': 'Entrada nova',
  'entry.edit': 'Edita {name}',
  'entry.delete': 'Suprimeix {name}',
  'entry.untitled': 'Entrada sense títol',
  'entries.empty.readOnly': 'Aquí encara no s’ha escrit res.',
  'composer.createTitle': 'Entrada nova',
  'composer.editTitle': 'Edita l’entrada',
  'composer.description': 'Només la data és obligatòria.',
  'composer.write': 'Escriu',
  'composer.preview': 'Previsualització',
  'composer.previewEmpty': 'Encara no hi ha res per previsualitzar.',
  'composer.save': 'Desa l’entrada',
  'composer.cancel': 'Cancel·la',
  'composer.saveError': 'No s’ha desat l’entrada',
  'composer.photos': 'Fotos',
  'composer.addPhotos': 'Afegeix fotos',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC o GIF. Un GIF es desa com a imatge fixa.',
  'composer.photoUnsupported':
    'No es pot afegir {names}. Feu servir JPEG, PNG, WebP, AVIF, HEIC o GIF.',
  'composer.removePhoto': 'Elimina {name}',
  'composer.photoRemoveError': 'La foto no s’ha eliminat',
  'composer.photosFailedTitle': 'L’entrada s’ha desat, però no totes les fotos',
  'composer.photosFailed':
    'No s’han pujat: {names}. Torneu a desar per provar-ho de nou.',
  'composer.photoCaption': 'Peu de la foto {position}',
  'composer.captionPlaceholder': 'Peu de foto (opcional)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Mou {name} abans',
  'composer.movePhotoLater': 'Mou {name} després',
  'composer.photoMoved':
    '{name} s’ha mogut a la posició {position} de {total}.',
  'composer.photoCover': 'Portada',
  'composer.photosArrangeError':
    'Els peus i l’ordre de les fotos no s’han desat',
  'composer.photoQuota':
    'No queda espai d’emmagatzematge en aquest espai de treball.',
  'field.date': 'Data',
  'field.time': 'Hora',
  'field.title': 'Títol',
  'field.text': 'Text',
  'field.textHint':
    'Pots fer servir Markdown: **negreta**, _cursiva_, llistes i enllaços.',
  'field.mood': 'Estat d’ànim',
  'mood.none': 'Sense estat d’ànim',
  'mood.radiant': 'Radiant',
  'mood.calm': 'En calma',
  'mood.awed': 'Meravellat',
  'mood.weary': 'Cansat',
  'mood.hungry': 'Amb gana',
  'discard.title': 'Voleu descartar els canvis?',
  'discard.body': 'El que heu escrit aquí no s’ha desat.',
  'discard.keep': 'Continua editant',
  'discard.confirm': 'Descarta els canvis',
  'delete.title': 'Voleu suprimir aquesta entrada?',
  'delete.body':
    'S’eliminarà per a tothom qui pugui llegir el diari. No es pot desfer.',
  'delete.confirm': 'Suprimeix l’entrada',
  'delete.error': 'No s’ha suprimit l’entrada',
  'entry.photos.count': {
    one: '{photos} foto',
    many: '{photos} fotos',
    other: '{photos} fotos',
  },
  'photo.untitled': 'Foto sense peu',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Aquest viatge',
  'side.status': 'Estat',
  'side.started': 'Inici',
  'side.ended': 'Fi',
  'moods.label': 'Estats d’ànim',
  'authors.label': 'Escrit per',
  'authors.count': {
    one: '{authors} autor',
    many: '{authors} autors',
    other: '{authors} autors',
  },
  'actions.trigger': 'Accions per a {title}',
  'actions.archive': 'Arxiva',
  'actions.archiveHint':
    'El deixa de banda. Continua comptant per al límit de viatges del teu pla.',
  'actions.restore': 'Restaura',
  'status.archived': 'Arxivat',
  'status.archivedBody':
    'Continua comptant per al límit de viatges del teu pla.',
  'status.restored': 'Restaurat com a esborrany',
  'status.error': 'No s’ha pogut canviar. Torna-ho a provar.',
  'index.archived': {
    one: 'Arxivats ({count})',
    many: 'Arxivats ({count})',
    other: 'Arxivats ({count})',
  },
  'actions.edit': 'Edita els detalls',
  'actions.delete': 'Suprimeix...',
  'edit.title': 'Edita el diari',
  'edit.submit': 'Desa els canvis',
  'edit.saving': 'S’està desant',
  'edit.saved': 'Diari actualitzat',
  'edit.errorTitle': 'No s’ha pogut desar',
  'edit.error': 'No s’ha desat. No s’ha canviat res.',
  'edit.retry': 'Torna-ho a provar',
  'edit.cancel': 'Cancel·la',
  'journalDelete.title': 'Vols suprimir {title}?',
  'journalDelete.entries': {
    one: '{count} entrada',
    many: '{count} entrades',
    other: '{count} entrades',
  },
  'journalDelete.places': {
    one: '{count} lloc',
    many: '{count} llocs',
    other: '{count} llocs',
  },
  'journalDelete.photos': {
    one: '{count} fotografia',
    many: '{count} fotografies',
    other: '{count} fotografies',
  },
  'journalDelete.irreversible':
    'Això no es pot desfer. Si potser el voldràs recuperar, arxiva’l.',
  'journalDelete.typeTitle': 'Escriu {title} per suprimir-lo.',
  'journalDelete.confirm': 'Suprimeix el diari',
  'journalDelete.deleting': 'S’està suprimint',
  'journalDelete.deleted': 'Diari suprimit',
  'journalDelete.error': 'No s’ha suprimit el diari. No s’ha eliminat res.',
  'journalDelete.cancel': 'Cancel·la',
  'journalDelete.loading': 'S’està carregant el contingut del diari',
  'journalDelete.loadErrorTitle': 'No s’ha pogut comprovar el diari',
  'journalDelete.loadError': 'No s’ha suprimit res. Torna-ho a provar.',
  'journalDelete.retry': 'Torna-ho a provar',
  'journalDelete.titleLabel': 'Títol del diari',
  'journalDelete.summary': 'Aquest diari conté {entries}, {places} i {photos}.',
} satisfies TranslationOf<typeof En>

export default messages
