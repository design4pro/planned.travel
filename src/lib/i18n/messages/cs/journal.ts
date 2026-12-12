/**
 * The travel journal's copy, in cs.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plurál.** `one` · `few` · `many` · `other`: `many` je desetinné číslo.
 * **Typografie.** Čeština cituje „…“.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Nenastaveno',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Tuto cestu se nepodařilo načíst',
  'story.back': 'Všechny cesty',
  'story.loading': 'Načítání',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Záznamy',
  'figure.photos': 'Fotky',
  'figure.dates': 'Data',
  'figure.visibility': 'Viditelnost',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Tato cesta ještě nemá žádné záznamy',
  'entries.empty.body':
    'Každý záznam je jeden okamžik: datum, několik řádků, místo a fotky, které jsi tam udělal. Napiš první, dokud si ještě pamatuješ, jak to vonělo.',
  'entry.new': 'Nový zápis',
  'entry.edit': 'Upravit: {name}',
  'entry.delete': 'Smazat: {name}',
  'entry.untitled': 'Zápis bez názvu',
  'entry.move.up': 'Posunout nahoru: {name}',
  'entry.move.down': 'Posunout dolů: {name}',
  'entry.move.done': '{name}: nyní {position}. z {total} v tomto dni.',
  'entry.move.failed': '{name}: přesun se nezdařil. Zkuste to znovu.',
  'entries.empty.readOnly': 'Zatím tu nic není napsáno.',
  'composer.createTitle': 'Nový zápis',
  'composer.editTitle': 'Upravit zápis',
  'composer.description': 'Povinné je jen datum.',
  'composer.write': 'Psaní',
  'composer.preview': 'Náhled',
  'composer.previewEmpty': 'Zatím není co zobrazit.',
  'composer.save': 'Uložit zápis',
  'composer.cancel': 'Zrušit',
  'composer.saveError': 'Zápis se nepodařilo uložit',
  'composer.photos': 'Fotky',
  'composer.addPhotos': 'Přidat fotky',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC nebo GIF. GIF se uloží jako statický obrázek.',
  'composer.photoUnsupported':
    '{names} nelze přidat. Použijte JPEG, PNG, WebP, AVIF, HEIC nebo GIF.',
  'composer.removePhoto': 'Odebrat {name}',
  'composer.photoRemoveError': 'Fotka nebyla odebrána',
  'composer.photosFailedTitle': 'Záznam je uložený, ale ne všechny fotky',
  'composer.photosFailed':
    'Nenahráno: {names}. Uložte znovu a zkuste to znovu.',
  'composer.photoCaption': 'Popisek fotky {position}',
  'composer.captionPlaceholder': 'Popisek (nepovinný)',
  'composer.photoAt': 'Fotka {position}',
  'composer.movePhotoEarlier': 'Posunout {name} dopředu',
  'composer.movePhotoLater': 'Posunout {name} dozadu',
  'composer.photoMoved': '{name}: přesunuto na pozici {position} z {total}.',
  'composer.photoCover': 'Titulní',
  'composer.photosArrangeError': 'Popisky a pořadí fotek se neuložily',
  'composer.photoQuota': 'V tomto pracovním prostoru už není volné úložiště.',
  'field.date': 'Datum',
  'field.time': 'Čas',
  'field.title': 'Název',
  'field.text': 'Text',
  'field.textHint': 'Funguje Markdown: **tučné**, _kurzíva_, seznamy a odkazy.',
  'field.mood': 'Nálada',
  'mood.none': 'Bez nálady',
  'mood.radiant': 'Zářivá',
  'mood.calm': 'Klidná',
  'mood.awed': 'Ohromená',
  'mood.weary': 'Unavená',
  'mood.hungry': 'Hladová',
  'discard.title': 'Zahodit změny?',
  'discard.body': 'To, co jste sem napsali, není uloženo.',
  'discard.keep': 'Pokračovat v úpravách',
  'discard.confirm': 'Zahodit změny',
  'delete.title': 'Smazat tento zápis?',
  'delete.body':
    'Odstraní se všem, kdo mohou deník číst. Tuto akci nelze vrátit.',
  'delete.placeBody':
    'Vše, co je k tomuto místu napsáno, včetně fotografií, se odstraní všem. Místo v deníku zůstane. Tuto akci nelze vrátit.',
  'delete.confirm': 'Smazat zápis',
  'delete.error': 'Zápis se nepodařilo smazat',
  'entry.photos.count': {
    one: '{photos} fotka',
    few: '{photos} fotky',
    many: '{photos} fotky',
    other: '{photos} fotek',
  },
  'photo.untitled': 'Fotka bez popisku',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Tato cesta',
  'side.status': 'Stav',
  'side.started': 'Začátek',
  'side.ended': 'Konec',
  'moods.label': 'Nálady',
  'authors.label': 'Napsali',
  'authors.count': {
    one: '{authors} autor',
    few: '{authors} autoři',
    many: '{authors} autora',
    other: '{authors} autorů',
  },
  'actions.trigger': 'Akce pro {title}',
  'actions.archive': 'Archivovat',
  'actions.archiveHint':
    'Odloží ji stranou. Dál se započítává do limitu cest ve vašem tarifu.',
  'actions.restore': 'Obnovit',
  'status.archived': 'Archivováno',
  'status.archivedBody': 'Dál se započítává do limitu cest ve vašem tarifu.',
  'status.restored': 'Obnoveno jako koncept',
  'status.error': 'Změnu se nepodařilo provést. Zkuste to znovu.',
  'index.archived': {
    one: 'Archivované ({count})',
    few: 'Archivované ({count})',
    many: 'Archivované ({count})',
    other: 'Archivované ({count})',
  },
  'actions.edit': 'Upravit údaje',
  'actions.delete': 'Smazat...',
  'edit.title': 'Upravit deník',
  'edit.submit': 'Uložit změny',
  'edit.saving': 'Ukládání',
  'edit.saved': 'Deník byl upraven',
  'edit.errorTitle': 'Uložení se nezdařilo',
  'edit.error': 'Uložit se nepodařilo. Nic se nezměnilo.',
  'edit.retry': 'Zkusit znovu',
  'edit.cancel': 'Zrušit',
  'journalDelete.title': 'Smazat {title}?',
  'journalDelete.entries': {
    one: '{count} zápis',
    few: '{count} zápisy',
    many: '{count} zápisu',
    other: '{count} zápisů',
  },
  'journalDelete.places': {
    one: '{count} místo',
    few: '{count} místa',
    many: '{count} místa',
    other: '{count} míst',
  },
  'journalDelete.photos': {
    one: '{count} fotografie',
    few: '{count} fotografie',
    many: '{count} fotografie',
    other: '{count} fotografií',
  },
  'journalDelete.irreversible':
    'Tuto akci nelze vrátit. Pokud deník možná budete chtít zpět, raději ho archivujte.',
  'journalDelete.typeTitle': 'Pro smazání napište {title}.',
  'journalDelete.confirm': 'Smazat deník',
  'journalDelete.deleting': 'Mazání',
  'journalDelete.deleted': 'Deník byl smazán',
  'journalDelete.error': 'Deník se nepodařilo smazat. Nic nebylo odstraněno.',
  'journalDelete.cancel': 'Zrušit',
  'journalDelete.loading': 'Načítá se obsah deníku',
  'journalDelete.loadErrorTitle': 'Deník se nepodařilo zkontrolovat',
  'journalDelete.loadError': 'Nic nebylo smazáno. Zkuste to znovu.',
  'journalDelete.retry': 'Zkusit znovu',
  'journalDelete.titleLabel': 'Název deníku',
  'journalDelete.summary': 'Obsah deníku: {entries}, {places} a {photos}.',
  'figure.places': 'Místa',
  'card.places': {
    one: '{count} místo',
    few: '{count} místa',
    many: '{count} místa',
    other: '{count} míst',
  },
  'trips.label': 'Cesty',
  'trips.empty.title': 'Tento deník zatím není spojen s žádnou cestou',
  'trips.empty.body': 'Kotva je místo z cesty, ke kterému můžete psát.',
  'trips.import': 'Importovat místa z cesty',
  'trips.dialog.title': 'Importovat místa z cesty',
  'trips.dialog.description':
    'Každé místo se v tomto deníku stane kotvou. Místa, která už tu jsou, se přeskočí.',
  'trips.pick': 'Cesta',
  'trips.pickPlaceholder': 'Vyberte cestu',
  'trips.willAdd': {
    one: 'Přidá {count} místo jako kotvu; místa, která už tu jsou, se přeskočí.',
    few: 'Přidá {count} místa jako kotvy; místa, která už tu jsou, se přeskočí.',
    many: 'Přidá {count} místa jako kotvy; místa, která už tu jsou, se přeskočí.',
    other:
      'Přidá {count} míst jako kotvy; místa, která už tu jsou, se přeskočí.',
  },
  'trips.audience.workspace':
    'Tato místa uvidí všichni v tomto pracovním prostoru.',
  'trips.audience.trip': 'Tato místa uvidí všichni, kdo mohou otevřít {trip}.',
  'trips.audience.owner': 'Tato místa uvidíte jen vy.',
  'trips.audience.stays':
    'Kopie zůstanou, i když se cesta později změní nebo smaže.',
  'trips.submit': 'Importovat místa',
  'trips.importing': 'Importuje se',
  'trips.progress': {
    one: 'Zatím přidáno {count} místo',
    few: 'Zatím přidána {count} místa',
    many: 'Zatím přidáno {count} místa',
    other: 'Zatím přidáno {count} míst',
  },
  'trips.added': {
    one: 'Přidáno {count} místo',
    few: 'Přidána {count} místa',
    many: 'Přidáno {count} místa',
    other: 'Přidáno {count} míst',
  },
  'trips.partial': 'Přidáno {added} z {total}. Zbytek přidáte dalším importem.',
  'trips.none': 'Všechna místa z této cesty už tu jsou',
  'trips.error': 'Místa se neimportovala. Nic nebylo přidáno dvakrát.',
  'trips.cancel': 'Zrušit',
  'trips.loading': 'Načítání vašich cest',
  'trips.loadErrorTitle': 'Cesty se nepodařilo načíst',
  'trips.loadError': 'Nic se neimportovalo. Zkuste to znovu.',
  'trips.retry': 'Zkusit znovu',
  'trips.noneToImport.title': 'Žádné cesty k importu',
  'trips.noneToImport.body':
    'Soukromé cesty nelze přidat do deníku, který mohou číst jiní lidé.',
} satisfies TranslationOf<typeof En>

export default messages
