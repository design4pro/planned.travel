/**
 * The travel journal's copy, in hu.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Többes szám.** `one` · `other`; a magyar szám után egyes számot használ.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Nincs beállítva',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Ezt az utazást nem sikerült betölteni',
  'story.back': 'Minden utazás',
  'story.loading': 'Betöltés',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Bejegyzések',
  'figure.photos': 'Fényképek',
  'figure.dates': 'Dátumok',
  'figure.visibility': 'Láthatóság',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Ennek az utazásnak még nincs bejegyzése',
  'entries.empty.body':
    'Minden bejegyzés egy pillanat: egy dátum, néhány sor, egy hely és a fényképek, amiket ott készítettél. Írd meg az elsőt, amíg még emlékszel a szagára.',
  'entry.new': 'Új bejegyzés',
  'entry.edit': 'Szerkesztés: {name}',
  'entry.delete': 'Törlés: {name}',
  'entry.untitled': 'Cím nélküli bejegyzés',
  'entries.empty.readOnly': 'Ide még nem írt senki.',
  'composer.createTitle': 'Új bejegyzés',
  'composer.editTitle': 'Bejegyzés szerkesztése',
  'composer.description': 'Csak a dátum kötelező.',
  'composer.write': 'Írás',
  'composer.preview': 'Előnézet',
  'composer.previewEmpty': 'Még nincs mit megjeleníteni.',
  'composer.save': 'Bejegyzés mentése',
  'composer.cancel': 'Mégse',
  'composer.saveError': 'A bejegyzést nem sikerült menteni',
  'field.date': 'Dátum',
  'field.time': 'Időpont',
  'field.title': 'Cím',
  'field.text': 'Szöveg',
  'field.textHint':
    'A Markdown működik: **félkövér**, _dőlt_, listák és hivatkozások.',
  'field.mood': 'Hangulat',
  'mood.none': 'Nincs hangulat',
  'mood.radiant': 'Ragyogó',
  'mood.calm': 'Nyugodt',
  'mood.awed': 'Ámuló',
  'mood.weary': 'Fáradt',
  'mood.hungry': 'Éhes',
  'discard.title': 'Elveti a módosításokat?',
  'discard.body': 'Amit ide beírt, nincs elmentve.',
  'discard.keep': 'Szerkesztés folytatása',
  'discard.confirm': 'Módosítások elvetése',
  'delete.title': 'Törli ezt a bejegyzést?',
  'delete.body':
    'Mindenki számára eltűnik, aki olvashatja a naplót. Ez nem vonható vissza.',
  'delete.confirm': 'Bejegyzés törlése',
  'delete.error': 'A bejegyzést nem sikerült törölni',
  'entry.photos.count': {
    one: '{photos} fénykép',
    other: '{photos} fénykép',
  },
  'photo.untitled': 'Feliratozás nélküli fénykép',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Ez az utazás',
  'side.status': 'Állapot',
  'side.started': 'Kezdet',
  'side.ended': 'Vége',
  'side.loosePhotos': 'Szabad fényképek',
  'moods.label': 'Hangulatok',
  'authors.label': 'Írta',
  'authors.count': {
    one: '{authors} szerző',
    other: '{authors} szerző',
  },
  'actions.trigger': 'Műveletek: {title}',
  'actions.archive': 'Archiválás',
  'actions.archiveHint':
    'Félreteszi. Továbbra is beleszámít a csomagod utazáskeretébe.',
  'actions.restore': 'Visszaállítás',
  'status.archived': 'Archiválva',
  'status.archivedBody': 'Továbbra is beleszámít a csomagod utazáskeretébe.',
  'status.restored': 'Visszaállítva piszkozatként',
  'status.error': 'Nem sikerült módosítani. Próbáld újra.',
  'index.archived': {
    one: 'Archivált ({count})',
    other: 'Archivált ({count})',
  },
} satisfies TranslationOf<typeof En>

export default messages
