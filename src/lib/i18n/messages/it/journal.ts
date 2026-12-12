/**
 * The travel journal's copy, in it.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plurale.** `one` · `many` · `other`; `many` solo per i numeri compatti grandi.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Non impostato',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Non è stato possibile caricare questo viaggio',
  'story.back': 'Tutti i viaggi',
  'story.loading': 'Caricamento',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Voci',
  'figure.photos': 'Foto',
  'figure.dates': 'Date',
  'figure.visibility': 'Visibilità',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Questo viaggio non ha ancora voci',
  'entries.empty.body':
    'Ogni voce è un momento: una data, qualche riga, un luogo e le foto che hai scattato lì. Scrivi la prima mentre ne ricordi ancora l’odore.',
  'entry.new': 'Nuova voce',
  'entry.edit': 'Modifica {name}',
  'entry.delete': 'Elimina {name}',
  'entry.untitled': 'Voce senza titolo',
  'entry.move.up': 'Sposta su {name}',
  'entry.move.down': 'Sposta giù {name}',
  'entry.move.done':
    '{name} è ora al numero {position} di {total} in questo giorno.',
  'entry.move.failed': '{name} non è stata spostata. Riprova.',
  'entries.empty.readOnly': 'Qui non è ancora stato scritto nulla.',
  'composer.createTitle': 'Nuova voce',
  'composer.editTitle': 'Modifica voce',
  'composer.description': 'Solo la data è obbligatoria.',
  'composer.write': 'Scrivi',
  'composer.preview': 'Anteprima',
  'composer.previewEmpty': 'Non c’è ancora nulla da visualizzare.',
  'composer.save': 'Salva voce',
  'composer.cancel': 'Annulla',
  'composer.saveError': 'La voce non è stata salvata',
  'composer.photos': 'Foto',
  'composer.addPhotos': 'Aggiungi foto',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC o GIF. Una GIF viene salvata come immagine fissa.',
  'composer.photoUnsupported':
    'Impossibile aggiungere {names}. Usa JPEG, PNG, WebP, AVIF, HEIC o GIF.',
  'composer.removePhoto': 'Rimuovi {name}',
  'composer.photoRemoveError': 'La foto non è stata rimossa',
  'composer.photosFailedTitle': 'La voce è salvata, ma non tutte le foto',
  'composer.photosFailed':
    'Non caricate: {names}. Salva di nuovo per riprovare.',
  'composer.photoCaption': 'Didascalia della foto {position}',
  'composer.captionPlaceholder': 'Didascalia (facoltativa)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Sposta {name} prima',
  'composer.movePhotoLater': 'Sposta {name} dopo',
  'composer.photoMoved': '{name} spostata in posizione {position} di {total}.',
  'composer.photoCover': 'Copertina',
  'composer.photosArrangeError':
    'Le didascalie e l’ordine delle foto non sono stati salvati',
  'composer.photoQuota':
    'In questo spazio di lavoro non c’è più spazio di archiviazione.',
  'field.date': 'Data',
  'field.time': 'Ora',
  'field.title': 'Titolo',
  'field.text': 'Testo',
  'field.textHint':
    'Puoi usare Markdown: **grassetto**, _corsivo_, elenchi e link.',
  'field.mood': 'Umore',
  'mood.none': 'Nessun umore',
  'mood.radiant': 'Raggiante',
  'mood.calm': 'Sereno',
  'mood.awed': 'Meravigliato',
  'mood.weary': 'Stanco',
  'mood.hungry': 'Affamato',
  'discard.title': 'Scartare le modifiche?',
  'discard.body': 'Quello che hai scritto qui non è stato salvato.',
  'discard.keep': 'Continua a modificare',
  'discard.confirm': 'Scarta modifiche',
  'delete.title': 'Eliminare questa voce?',
  'delete.body':
    'Viene rimossa per tutti coloro che possono leggere il diario. L’operazione non si può annullare.',
  'delete.placeBody':
    'Ciò che è stato scritto su questo luogo, foto comprese, viene rimosso per tutti. Il luogo resta nel diario. L’operazione non si può annullare.',
  'delete.confirm': 'Elimina voce',
  'delete.error': 'La voce non è stata eliminata',
  'entry.photos.count': {
    one: '{photos} foto',
    many: '{photos} foto',
    other: '{photos} foto',
  },
  'photo.untitled': 'Foto senza didascalia',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Questo viaggio',
  'side.status': 'Stato',
  'side.started': 'Inizio',
  'side.ended': 'Fine',
  'moods.label': 'Stati d’animo',
  'authors.label': 'Scritto da',
  'authors.count': {
    one: '{authors} autore',
    many: '{authors} autori',
    other: '{authors} autori',
  },
  'actions.trigger': 'Azioni per {title}',
  'actions.archive': 'Archivia',
  'actions.archiveHint':
    'Lo mette da parte. Continua a contare nel limite di viaggi del tuo piano.',
  'actions.restore': 'Ripristina',
  'status.archived': 'Archiviato',
  'status.archivedBody':
    'Continua a contare nel limite di viaggi del tuo piano.',
  'status.restored': 'Ripristinato come bozza',
  'status.error': 'La modifica non è riuscita. Riprova.',
  'index.archived': {
    one: 'Archiviati ({count})',
    many: 'Archiviati ({count})',
    other: 'Archiviati ({count})',
  },
  'actions.edit': 'Modifica dettagli',
  'actions.delete': 'Elimina...',
  'edit.title': 'Modifica diario',
  'edit.submit': 'Salva modifiche',
  'edit.saving': 'Salvataggio',
  'edit.saved': 'Diario aggiornato',
  'edit.errorTitle': 'Salvataggio non riuscito',
  'edit.error': 'Non è stato salvato. Nulla è cambiato.',
  'edit.retry': 'Riprova',
  'edit.cancel': 'Annulla',
  'journalDelete.title': 'Eliminare {title}?',
  'journalDelete.entries': {
    one: '{count} voce',
    many: '{count} voci',
    other: '{count} voci',
  },
  'journalDelete.places': {
    one: '{count} luogo',
    many: '{count} luoghi',
    other: '{count} luoghi',
  },
  'journalDelete.photos': {
    one: '{count} fotografia',
    many: '{count} fotografie',
    other: '{count} fotografie',
  },
  'journalDelete.irreversible':
    'L’operazione non si può annullare. Se potresti volerlo recuperare, archivialo.',
  'journalDelete.typeTitle': 'Digita {title} per eliminarlo.',
  'journalDelete.confirm': 'Elimina diario',
  'journalDelete.deleting': 'Eliminazione',
  'journalDelete.deleted': 'Diario eliminato',
  'journalDelete.error':
    'Il diario non è stato eliminato. Nulla è stato rimosso.',
  'journalDelete.cancel': 'Annulla',
  'journalDelete.loading': 'Caricamento del contenuto del diario',
  'journalDelete.loadErrorTitle': 'Impossibile controllare il diario',
  'journalDelete.loadError': 'Nulla è stato eliminato. Riprova.',
  'journalDelete.retry': 'Riprova',
  'journalDelete.titleLabel': 'Titolo del diario',
  'journalDelete.summary':
    'Questo diario contiene {entries}, {places} e {photos}.',
  'figure.places': 'Luoghi',
  'card.places': {
    one: '{count} luogo',
    many: '{count} luoghi',
    other: '{count} luoghi',
  },
  'trips.label': 'Viaggi',
  'trips.empty.title': 'Questo diario non è ancora collegato a un viaggio',
  'trips.empty.body':
    'Un’ancora è un luogo di un viaggio di cui puoi scrivere.',
  'trips.import': 'Importa i luoghi di un viaggio',
  'trips.dialog.title': 'Importa i luoghi di un viaggio',
  'trips.dialog.description':
    'Ogni luogo diventa un’ancora in questo diario. Quelli già presenti vengono saltati.',
  'trips.pick': 'Viaggio',
  'trips.pickPlaceholder': 'Scegli un viaggio',
  'trips.willAdd': {
    one: 'Aggiunge {count} luogo come ancora; quelli già presenti vengono saltati.',
    many: 'Aggiunge {count} luoghi come ancore; quelli già presenti vengono saltati.',
    other:
      'Aggiunge {count} luoghi come ancore; quelli già presenti vengono saltati.',
  },
  'trips.audience.workspace':
    'Tutti in questo spazio di lavoro vedranno questi luoghi.',
  'trips.audience.trip':
    'Tutti coloro che possono aprire {trip} vedranno questi luoghi.',
  'trips.audience.owner': 'Solo tu vedrai questi luoghi.',
  'trips.audience.stays':
    'Le copie restano anche se in seguito il viaggio viene modificato o eliminato.',
  'trips.submit': 'Importa luoghi',
  'trips.importing': 'Importazione in corso',
  'trips.progress': {
    one: '{count} luogo aggiunto finora',
    many: '{count} luoghi aggiunti finora',
    other: '{count} luoghi aggiunti finora',
  },
  'trips.added': {
    one: '{count} luogo aggiunto',
    many: '{count} luoghi aggiunti',
    other: '{count} luoghi aggiunti',
  },
  'trips.partial':
    'Aggiunti {added} di {total}. Importa di nuovo per il resto.',
  'trips.none': 'Tutti i luoghi di quel viaggio sono già qui',
  'trips.error':
    'I luoghi non sono stati importati. Nulla è stato aggiunto due volte.',
  'trips.cancel': 'Annulla',
  'trips.loading': 'Caricamento dei tuoi viaggi',
  'trips.loadErrorTitle': 'Impossibile caricare i tuoi viaggi',
  'trips.loadError': 'Nulla è stato importato. Riprova.',
  'trips.retry': 'Riprova',
  'trips.noneToImport.title': 'Nessun viaggio da importare',
  'trips.noneToImport.body':
    'I viaggi privati non si possono aggiungere a un diario leggibile da altre persone.',
} satisfies TranslationOf<typeof En>

export default messages
