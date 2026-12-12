/**
 * The travel journal's copy, in pl.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Liczba mnoga.** `one` · `few` · `many` · `other`; `other` osiąga tylko
 * liczba dziesiętna, stąd dopełniacz liczby pojedynczej.
 *
 * **Typografia.** Polski cytuje „…” i składa zakres półpauzą bez spacji.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Nie ustawiono',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Nie udało się wczytać tej podróży',
  'story.back': 'Wszystkie podróże',
  'story.loading': 'Wczytywanie',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Wpisy',
  'figure.photos': 'Zdjęcia',
  'figure.dates': 'Daty',
  'figure.visibility': 'Widoczność',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Ta podróż nie ma jeszcze wpisów',
  'entries.empty.body':
    'Każdy wpis to jedna chwila: data, kilka zdań, miejsce i zdjęcia, które tam zrobiłeś. Napisz pierwszy, póki jeszcze pamiętasz zapach tego dnia.',
  'entry.new': 'Nowy wpis',
  'entry.edit': 'Edytuj: {name}',
  'entry.delete': 'Usuń: {name}',
  'entry.untitled': 'Wpis bez tytułu',
  'entry.move.up': 'Przesuń w górę: {name}',
  'entry.move.down': 'Przesuń w dół: {name}',
  'entry.move.done': '{name}: teraz {position}. z {total} w tym dniu.',
  'entry.move.failed': '{name}: nie udało się przesunąć. Spróbuj ponownie.',
  'entries.empty.readOnly': 'Nic tu jeszcze nie napisano.',
  'composer.createTitle': 'Nowy wpis',
  'composer.editTitle': 'Edytuj wpis',
  'composer.description': 'Wymagana jest tylko data.',
  'composer.write': 'Treść',
  'composer.preview': 'Podgląd',
  'composer.previewEmpty': 'Nie ma jeszcze czego podglądać.',
  'composer.save': 'Zapisz wpis',
  'composer.cancel': 'Anuluj',
  'composer.saveError': 'Nie udało się zapisać wpisu',
  'composer.photos': 'Zdjęcia',
  'composer.addPhotos': 'Dodaj zdjęcia',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC lub GIF. GIF jest zapisywany jako nieruchomy obraz.',
  'composer.photoUnsupported':
    'Nie można dodać: {names}. Użyj JPEG, PNG, WebP, AVIF, HEIC lub GIF.',
  'composer.removePhoto': 'Usuń {name}',
  'composer.photoRemoveError': 'Zdjęcie nie zostało usunięte',
  'composer.photosFailedTitle': 'Wpis zapisano, ale nie wszystkie zdjęcia',
  'composer.photosFailed':
    'Nie przesłano: {names}. Zapisz ponownie, aby spróbować jeszcze raz.',
  'composer.photoCaption': 'Podpis zdjęcia {position}',
  'composer.captionPlaceholder': 'Podpis (opcjonalny)',
  'composer.photoAt': 'Zdjęcie {position}',
  'composer.movePhotoEarlier': 'Przesuń {name} wcześniej',
  'composer.movePhotoLater': 'Przesuń {name} później',
  'composer.photoMoved':
    '{name}: przeniesiono na pozycję {position} z {total}.',
  'composer.photoCover': 'Okładka',
  'composer.photosArrangeError': 'Nie zapisano podpisów i kolejności zdjęć',
  'composer.photoQuota': 'W tej przestrzeni roboczej nie ma już miejsca.',
  'field.date': 'Data',
  'field.time': 'Godzina',
  'field.title': 'Tytuł',
  'field.text': 'Tekst',
  'field.textHint':
    'Działa Markdown: **pogrubienie**, _kursywa_, listy i linki.',
  'field.mood': 'Nastrój',
  'mood.none': 'Bez nastroju',
  'mood.radiant': 'Promienny',
  'mood.calm': 'Spokojny',
  'mood.awed': 'Zachwycony',
  'mood.weary': 'Zmęczony',
  'mood.hungry': 'Głodny',
  'discard.title': 'Odrzucić zmiany?',
  'discard.body': 'To, co tu wpisano, nie zostało zapisane.',
  'discard.keep': 'Edytuj dalej',
  'discard.confirm': 'Odrzuć zmiany',
  'delete.title': 'Usunąć ten wpis?',
  'delete.body':
    'Zniknie dla wszystkich, którzy mogą czytać ten dziennik. Tego nie można cofnąć.',
  'delete.placeBody':
    'To, co napisano o tym miejscu, razem ze zdjęciami, zniknie dla wszystkich. Miejsce zostaje w dzienniku. Tego nie można cofnąć.',
  'delete.confirm': 'Usuń wpis',
  'delete.error': 'Nie udało się usunąć wpisu',
  'entry.photos.count': {
    one: '{photos} zdjęcie',
    few: '{photos} zdjęcia',
    many: '{photos} zdjęć',
    other: '{photos} zdjęcia',
  },
  'photo.untitled': 'Zdjęcie bez podpisu',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Ta podróż',
  'side.status': 'Stan',
  'side.started': 'Początek',
  'side.ended': 'Koniec',
  'moods.label': 'Nastroje',
  'authors.label': 'Napisali',
  'authors.count': {
    one: '{authors} autor',
    few: '{authors} autorzy',
    many: '{authors} autorów',
    other: '{authors} autora',
  },
  'actions.trigger': 'Działania: {title}',
  'actions.archive': 'Archiwizuj',
  'actions.archiveHint':
    'Odkłada ją na bok. Nadal wlicza się do limitu podróży w Twoim planie.',
  'actions.restore': 'Przywróć',
  'status.archived': 'Zarchiwizowano',
  'status.archivedBody': 'Nadal wlicza się do limitu podróży w Twoim planie.',
  'status.restored': 'Przywrócono jako szkic',
  'status.error': 'Nie udało się tego zmienić. Spróbuj ponownie.',
  'index.archived': {
    one: 'Zarchiwizowane ({count})',
    few: 'Zarchiwizowane ({count})',
    many: 'Zarchiwizowane ({count})',
    other: 'Zarchiwizowane ({count})',
  },
  'actions.edit': 'Edytuj szczegóły',
  'actions.delete': 'Usuń...',
  'edit.title': 'Edytuj dziennik',
  'edit.submit': 'Zapisz zmiany',
  'edit.saving': 'Zapisywanie',
  'edit.saved': 'Zaktualizowano dziennik',
  'edit.errorTitle': 'Nie udało się zapisać',
  'edit.error': 'Nie zapisano. Nic się nie zmieniło.',
  'edit.retry': 'Spróbuj ponownie',
  'edit.cancel': 'Anuluj',
  'journalDelete.title': 'Usunąć {title}?',
  'journalDelete.entries': {
    one: '{count} wpis',
    few: '{count} wpisy',
    many: '{count} wpisów',
    other: '{count} wpisu',
  },
  'journalDelete.places': {
    one: '{count} miejsce',
    few: '{count} miejsca',
    many: '{count} miejsc',
    other: '{count} miejsca',
  },
  'journalDelete.photos': {
    one: '{count} zdjęcie',
    few: '{count} zdjęcia',
    many: '{count} zdjęć',
    other: '{count} zdjęcia',
  },
  'journalDelete.irreversible':
    'Tego nie można cofnąć. Jeśli dziennik może się jeszcze przydać, zarchiwizuj go.',
  'journalDelete.typeTitle': 'Wpisz {title}, aby usunąć.',
  'journalDelete.confirm': 'Usuń dziennik',
  'journalDelete.deleting': 'Usuwanie',
  'journalDelete.deleted': 'Usunięto dziennik',
  'journalDelete.error':
    'Nie udało się usunąć dziennika. Nic nie zostało usunięte.',
  'journalDelete.cancel': 'Anuluj',
  'journalDelete.loading': 'Wczytywanie zawartości dziennika',
  'journalDelete.loadErrorTitle': 'Nie udało się sprawdzić dziennika',
  'journalDelete.loadError': 'Nic nie usunięto. Spróbuj ponownie.',
  'journalDelete.retry': 'Spróbuj ponownie',
  'journalDelete.titleLabel': 'Tytuł dziennika',
  'journalDelete.summary':
    'Zawartość dziennika: {entries}, {places} i {photos}.',
  'figure.places': 'Miejsca',
  'card.places': {
    one: '{count} miejsce',
    few: '{count} miejsca',
    many: '{count} miejsc',
    other: '{count} miejsca',
  },
  'trips.label': 'Podróże',
  'trips.empty.title':
    'Ten dziennik nie jest jeszcze powiązany z żadną podróżą',
  'trips.empty.body': 'Kotwica to miejsce z podróży, o którym możesz pisać.',
  'trips.import': 'Importuj miejsca z podróży',
  'trips.dialog.title': 'Importuj miejsca z podróży',
  'trips.dialog.description':
    'Każde miejsce staje się kotwicą w tym dzienniku. Miejsca, które już tu są, zostaną pominięte.',
  'trips.pick': 'Podróż',
  'trips.pickPlaceholder': 'Wybierz podróż',
  'trips.willAdd': {
    one: 'Doda {count} miejsce jako kotwicę; te, które już tu są, zostaną pominięte.',
    few: 'Doda {count} miejsca jako kotwice; te, które już tu są, zostaną pominięte.',
    many: 'Doda {count} miejsc jako kotwice; te, które już tu są, zostaną pominięte.',
    other:
      'Doda {count} miejsca jako kotwice; te, które już tu są, zostaną pominięte.',
  },
  'trips.audience.workspace':
    'Te miejsca zobaczą wszyscy w tym obszarze roboczym.',
  'trips.audience.trip':
    'Te miejsca zobaczą wszyscy, którzy mogą otworzyć {trip}.',
  'trips.audience.owner': 'Te miejsca zobaczysz tylko Ty.',
  'trips.audience.stays':
    'Kopie pozostaną, nawet jeśli podróż zostanie później zmieniona lub usunięta.',
  'trips.submit': 'Importuj miejsca',
  'trips.importing': 'Importowanie',
  'trips.progress': {
    one: 'Dotąd dodano {count} miejsce',
    few: 'Dotąd dodano {count} miejsca',
    many: 'Dotąd dodano {count} miejsc',
    other: 'Dotąd dodano {count} miejsca',
  },
  'trips.added': {
    one: 'Dodano {count} miejsce',
    few: 'Dodano {count} miejsca',
    many: 'Dodano {count} miejsc',
    other: 'Dodano {count} miejsca',
  },
  'trips.partial':
    'Dodano {added} z {total}. Zaimportuj ponownie, aby dodać resztę.',
  'trips.none': 'Wszystkie miejsca z tej podróży już tu są',
  'trips.error': 'Nie zaimportowano miejsc. Nic nie dodano dwukrotnie.',
  'trips.cancel': 'Anuluj',
  'trips.loading': 'Wczytywanie Twoich podróży',
  'trips.loadErrorTitle': 'Nie udało się wczytać podróży',
  'trips.loadError': 'Nic nie zaimportowano. Spróbuj ponownie.',
  'trips.retry': 'Spróbuj ponownie',
  'trips.noneToImport.title': 'Brak podróży do zaimportowania',
  'trips.noneToImport.body':
    'Prywatnych podróży nie można dodać do dziennika, który mogą czytać inni.',
} satisfies TranslationOf<typeof En>

export default messages
