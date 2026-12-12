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
  'entry.move.up': 'Feljebb: {name}',
  'entry.move.down': 'Lejjebb: {name}',
  'entry.move.done':
    '{name}: mostantól {position}. a(z) {total} közül ezen a napon.',
  'entry.move.failed': '{name}: az áthelyezés nem sikerült. Próbálja újra.',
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
  'composer.photos': 'Fotók',
  'composer.addPhotos': 'Fotók hozzáadása',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC vagy GIF. A GIF állóképként tárolódik.',
  'composer.photoUnsupported':
    'Nem adható hozzá: {names}. Használj JPEG, PNG, WebP, AVIF, HEIC vagy GIF formátumot.',
  'composer.removePhoto': '{name} eltávolítása',
  'composer.photoRemoveError': 'A fotó nem lett eltávolítva',
  'composer.photosFailedTitle': 'A bejegyzés mentve, de nem minden fotó',
  'composer.photosFailed':
    'Nem töltődött fel: {names}. Mentsd újra az újrapróbáláshoz.',
  'composer.photoCaption': 'A(z) {position}. fotó képaláírása',
  'composer.captionPlaceholder': 'Képaláírás (nem kötelező)',
  'composer.photoAt': '{position}. fotó',
  'composer.movePhotoEarlier': '{name} előrébb helyezése',
  'composer.movePhotoLater': '{name} hátrébb helyezése',
  'composer.photoMoved': '{name} új helye: {position}. / {total}.',
  'composer.photoCover': 'Borító',
  'composer.photosArrangeError':
    'A képaláírások és a fotók sorrendje nem lett mentve',
  'composer.photoQuota': 'Ebben a munkaterületben nincs több szabad tárhely.',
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
  'delete.placeBody':
    'Minden, amit erről a helyről írtak, a fényképekkel együtt, mindenki számára eltűnik. A hely a naplóban marad. Ez nem vonható vissza.',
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
  'actions.edit': 'Adatok szerkesztése',
  'actions.delete': 'Törlés...',
  'edit.title': 'Napló szerkesztése',
  'edit.submit': 'Módosítások mentése',
  'edit.saving': 'Mentés',
  'edit.saved': 'A napló frissült',
  'edit.errorTitle': 'Nem sikerült menteni',
  'edit.error': 'A mentés nem sikerült. Semmi sem változott.',
  'edit.retry': 'Próbáld újra',
  'edit.cancel': 'Mégse',
  'journalDelete.title': 'Törlöd ezt: {title}?',
  'journalDelete.entries': {
    one: '{count} bejegyzés',
    other: '{count} bejegyzés',
  },
  'journalDelete.places': {
    one: '{count} hely',
    other: '{count} hely',
  },
  'journalDelete.photos': {
    one: '{count} fénykép',
    other: '{count} fénykép',
  },
  'journalDelete.irreversible':
    'Ez nem vonható vissza. Ha még szükséged lehet rá, inkább archiváld.',
  'journalDelete.typeTitle': 'A törléshez írd be: {title}',
  'journalDelete.confirm': 'Napló törlése',
  'journalDelete.deleting': 'Törlés',
  'journalDelete.deleted': 'A napló törölve',
  'journalDelete.error':
    'A naplót nem sikerült törölni. Semmi sem lett eltávolítva.',
  'journalDelete.cancel': 'Mégse',
  'journalDelete.loading': 'A napló tartalmának betöltése',
  'journalDelete.loadErrorTitle': 'Nem sikerült ellenőrizni a naplót',
  'journalDelete.loadError': 'Semmi sem törlődött. Próbáld újra.',
  'journalDelete.retry': 'Próbáld újra',
  'journalDelete.titleLabel': 'A napló címe',
  'journalDelete.summary': 'A napló tartalma: {entries}, {places} és {photos}.',
  'figure.places': 'Helyek',
  'card.places': {
    one: '{count} hely',
    other: '{count} hely',
  },
  'trips.label': 'Utazások',
  'trips.empty.title': 'Ez a napló még egyetlen utazáshoz sem kapcsolódik',
  'trips.empty.body': 'A horgony egy utazás egyik helye, amelyről írhatsz.',
  'trips.import': 'Utazás helyeinek importálása',
  'trips.dialog.title': 'Utazás helyeinek importálása',
  'trips.dialog.description':
    'Minden helyből horgony lesz ebben a naplóban. A már itt lévőket kihagyjuk.',
  'trips.pick': 'Utazás',
  'trips.pickPlaceholder': 'Válassz utazást',
  'trips.willAdd': {
    one: '{count} helyet ad hozzá horgonyként; a már itt lévőket kihagyjuk.',
    other: '{count} helyet ad hozzá horgonyként; a már itt lévőket kihagyjuk.',
  },
  'trips.audience.workspace':
    'A munkaterület minden tagja látni fogja ezeket a helyeket.',
  'trips.audience.trip':
    'Mindenki látni fogja ezeket a helyeket, aki megnyithatja ezt: {trip}.',
  'trips.audience.owner': 'Csak te fogod látni ezeket a helyeket.',
  'trips.audience.stays':
    'A másolatok megmaradnak, ha az utazás később módosul vagy törlődik.',
  'trips.submit': 'Helyek importálása',
  'trips.importing': 'Importálás',
  'trips.progress': {
    one: 'Eddig {count} hely hozzáadva',
    other: 'Eddig {count} hely hozzáadva',
  },
  'trips.added': {
    one: '{count} hely hozzáadva',
    other: '{count} hely hozzáadva',
  },
  'trips.partial':
    '{total} helyből {added} hozzáadva. A többihez importálj újra.',
  'trips.none': 'Az utazás minden helye már itt van',
  'trips.error':
    'A helyek importálása nem sikerült. Semmi sem került be kétszer.',
  'trips.cancel': 'Mégse',
  'trips.loading': 'Utazásaid betöltése',
  'trips.loadErrorTitle': 'Nem sikerült betölteni az utazásaidat',
  'trips.loadError': 'Semmi sem lett importálva. Próbáld újra.',
  'trips.retry': 'Próbáld újra',
  'trips.noneToImport.title': 'Nincs importálható utazás',
  'trips.noneToImport.body':
    'Privát utazás nem adható olyan naplóhoz, amelyet mások is olvashatnak.',
} satisfies TranslationOf<typeof En>

export default messages
