/**
 * The travel journal's copy, in fr.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Pluriel.** `one` · `many` · `other` ; `many` ne sert qu’aux grands
 * nombres compacts. **Typographie.** Le français cite avec « … ».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Non défini',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Ce voyage n’a pas pu être chargé',
  'story.back': 'Tous les voyages',
  'story.loading': 'Chargement',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Entrées',
  'figure.photos': 'Photographies',
  'figure.dates': 'Période',
  'figure.visibility': 'Visibilité',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Ce voyage n’a encore aucune entrée',
  'entries.empty.body':
    'Chaque entrée est un instant : une date, quelques lignes, un lieu et les photos que vous y avez prises. Écrivez la première pendant que vous en sentez encore l’odeur.',
  'entry.new': 'Nouvelle entrée',
  'entry.edit': 'Modifier {name}',
  'entry.delete': 'Supprimer {name}',
  'entry.untitled': 'Entrée sans titre',
  'entry.move.up': 'Monter {name}',
  'entry.move.down': 'Descendre {name}',
  'entry.move.done':
    '{name} est maintenant en position {position} sur {total} ce jour-là.',
  'entry.move.failed': '{name} n’a pas été déplacée. Réessayez.',
  'entries.empty.readOnly': 'Rien n’a encore été écrit ici.',
  'composer.createTitle': 'Nouvelle entrée',
  'composer.editTitle': 'Modifier l’entrée',
  'composer.description': 'Seule la date est obligatoire.',
  'composer.write': 'Écrire',
  'composer.preview': 'Aperçu',
  'composer.previewEmpty': 'Rien à prévisualiser pour l’instant.',
  'composer.save': 'Enregistrer l’entrée',
  'composer.cancel': 'Annuler',
  'composer.saveError': 'L’entrée n’a pas été enregistrée',
  'composer.photos': 'Photos',
  'composer.addPhotos': 'Ajouter des photos',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC ou GIF. Un GIF est enregistré en image fixe.',
  'composer.photoUnsupported':
    'Impossible d’ajouter {names}. Utilisez JPEG, PNG, WebP, AVIF, HEIC ou GIF.',
  'composer.removePhoto': 'Retirer {name}',
  'composer.photoRemoveError': 'La photo n’a pas été retirée',
  'composer.photosFailedTitle':
    'L’entrée est enregistrée, mais pas toutes les photos',
  'composer.photosFailed':
    'Non envoyées : {names}. Enregistrez à nouveau pour réessayer.',
  'composer.photoCaption': 'Légende de la photo {position}',
  'composer.captionPlaceholder': 'Légende (facultative)',
  'composer.photoAt': 'Photo {position}',
  'composer.movePhotoEarlier': 'Avancer {name}',
  'composer.movePhotoLater': 'Reculer {name}',
  'composer.photoMoved': '{name} : déplacé en position {position} sur {total}.',
  'composer.photoCover': 'Couverture',
  'composer.photosArrangeError':
    'Les légendes et l’ordre des photos n’ont pas été enregistrés',
  'composer.photoQuota':
    'Il n’y a plus d’espace de stockage dans cet espace de travail.',
  'field.date': 'Date',
  'field.time': 'Heure',
  'field.title': 'Titre',
  'field.text': 'Texte',
  'field.textHint':
    'Le Markdown fonctionne : **gras**, _italique_, listes et liens.',
  'field.mood': 'Humeur',
  'mood.none': 'Sans humeur',
  'mood.radiant': 'Rayonnant',
  'mood.calm': 'Serein',
  'mood.awed': 'Émerveillé',
  'mood.weary': 'Fatigué',
  'mood.hungry': 'Affamé',
  'discard.title': 'Abandonner vos modifications ?',
  'discard.body': 'Ce que vous avez saisi ici n’a pas été enregistré.',
  'discard.keep': 'Continuer la modification',
  'discard.confirm': 'Abandonner les modifications',
  'delete.title': 'Supprimer cette entrée ?',
  'delete.body':
    'Elle sera supprimée pour toutes les personnes qui peuvent lire le journal. Cette action est irréversible.',
  'delete.placeBody':
    'Ce qui a été écrit sur ce lieu, photos comprises, sera supprimé pour tout le monde. Le lieu reste dans le journal. Cette action est irréversible.',
  'delete.confirm': 'Supprimer l’entrée',
  'delete.error': 'L’entrée n’a pas été supprimée',
  'entry.photos.count': {
    one: '{photos} photo',
    many: '{photos} photos',
    other: '{photos} photos',
  },
  'photo.untitled': 'Photo sans légende',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Ce voyage',
  'side.status': 'Statut',
  'side.started': 'Début',
  'side.ended': 'Fin',
  'moods.label': 'Humeurs',
  'authors.label': 'Écrit par',
  'authors.count': {
    one: '{authors} auteur',
    many: '{authors} auteurs',
    other: '{authors} auteurs',
  },
  'actions.trigger': 'Actions pour {title}',
  'actions.archive': 'Archiver',
  'actions.archiveHint':
    'Le met de côté. Il compte toujours dans la limite de voyages de votre forfait.',
  'actions.restore': 'Restaurer',
  'status.archived': 'Archivé',
  'status.archivedBody':
    'Il compte toujours dans la limite de voyages de votre forfait.',
  'status.restored': 'Restauré en brouillon',
  'status.error': 'La modification n’a pas été faite. Réessayez.',
  'index.archived': {
    one: 'Archivés ({count})',
    many: 'Archivés ({count})',
    other: 'Archivés ({count})',
  },
  'actions.edit': 'Modifier les détails',
  'actions.delete': 'Supprimer...',
  'edit.title': 'Modifier le journal',
  'edit.submit': 'Enregistrer les modifications',
  'edit.saving': 'Enregistrement',
  'edit.saved': 'Journal mis à jour',
  'edit.errorTitle': 'Enregistrement impossible',
  'edit.error': 'L’enregistrement a échoué. Rien n’a été modifié.',
  'edit.retry': 'Réessayer',
  'edit.cancel': 'Annuler',
  'journalDelete.title': 'Supprimer {title} ?',
  'journalDelete.entries': {
    one: '{count} entrée',
    many: '{count} entrées',
    other: '{count} entrées',
  },
  'journalDelete.places': {
    one: '{count} lieu',
    many: '{count} lieux',
    other: '{count} lieux',
  },
  'journalDelete.photos': {
    one: '{count} photo',
    many: '{count} photos',
    other: '{count} photos',
  },
  'journalDelete.irreversible':
    'Cette action est irréversible. Archivez-le plutôt si vous pensez vouloir le récupérer.',
  'journalDelete.typeTitle': 'Saisissez {title} pour le supprimer.',
  'journalDelete.confirm': 'Supprimer le journal',
  'journalDelete.deleting': 'Suppression',
  'journalDelete.deleted': 'Journal supprimé',
  'journalDelete.error':
    'Le journal n’a pas été supprimé. Rien n’a été retiré.',
  'journalDelete.cancel': 'Annuler',
  'journalDelete.loading': 'Chargement du contenu du journal',
  'journalDelete.loadErrorTitle': 'Impossible de vérifier le journal',
  'journalDelete.loadError': 'Rien n’a été supprimé. Réessayez.',
  'journalDelete.retry': 'Réessayer',
  'journalDelete.titleLabel': 'Titre du journal',
  'journalDelete.summary':
    'Ce journal contient {entries}, {places} et {photos}.',
  'figure.places': 'Lieux',
  'card.places': {
    one: '{count} lieu',
    many: '{count} lieux',
    other: '{count} lieux',
  },
  'trips.label': 'Voyages',
  'trips.empty.title': 'Ce journal n’est encore lié à aucun voyage',
  'trips.empty.body':
    'Une ancre est un lieu d’un voyage à propos duquel vous pouvez écrire.',
  'trips.import': 'Importer les lieux d’un voyage',
  'trips.dialog.title': 'Importer les lieux d’un voyage',
  'trips.dialog.description':
    'Chaque lieu devient une ancre dans ce journal. Les lieux déjà présents sont ignorés.',
  'trips.pick': 'Voyage',
  'trips.pickPlaceholder': 'Choisissez un voyage',
  'trips.willAdd': {
    one: 'Ajoute {count} lieu comme ancre ; ceux déjà présents sont ignorés.',
    many: 'Ajoute {count} lieux comme ancres ; ceux déjà présents sont ignorés.',
    other:
      'Ajoute {count} lieux comme ancres ; ceux déjà présents sont ignorés.',
  },
  'trips.audience.workspace':
    'Tous les membres de cet espace de travail verront ces lieux.',
  'trips.audience.trip':
    'Toutes les personnes qui peuvent ouvrir {trip} verront ces lieux.',
  'trips.audience.owner': 'Vous seul verrez ces lieux.',
  'trips.audience.stays':
    'Les copies restent si le voyage est modifié ou supprimé par la suite.',
  'trips.submit': 'Importer les lieux',
  'trips.importing': 'Importation',
  'trips.progress': {
    one: '{count} lieu ajouté pour l’instant',
    many: '{count} lieux ajoutés pour l’instant',
    other: '{count} lieux ajoutés pour l’instant',
  },
  'trips.added': {
    one: '{count} lieu ajouté',
    many: '{count} lieux ajoutés',
    other: '{count} lieux ajoutés',
  },
  'trips.partial':
    '{added} sur {total} ajoutés. Relancez l’importation pour le reste.',
  'trips.none': 'Tous les lieux de ce voyage sont déjà là',
  'trips.error':
    'Les lieux n’ont pas été importés. Rien n’a été ajouté deux fois.',
  'trips.cancel': 'Annuler',
  'trips.loading': 'Chargement de vos voyages',
  'trips.loadErrorTitle': 'Impossible de charger vos voyages',
  'trips.loadError': 'Rien n’a été importé. Réessayez.',
  'trips.retry': 'Réessayer',
  'trips.noneToImport.title': 'Aucun voyage à importer',
  'trips.noneToImport.body':
    'Les voyages privés ne peuvent pas être ajoutés à un journal que d’autres personnes peuvent lire.',
} satisfies TranslationOf<typeof En>

export default messages
