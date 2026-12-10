/**
 * The trip modules' own copy, in pl.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Liczba mnoga.** `one` · `few` · `many` · `other`. **Typografia.** Polski cytuje „…”.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} z {total}',
  'files.preview.download': 'Pobierz {name}',
  'files.preview.loading': 'Ładowanie podglądu',
  'files.preview.missing': 'Brakuje zapisanej kopii.',
  'files.preview.failed':
    'Nie udało się wczytać podglądu. Spróbuj ponownie lub pobierz plik.',
  'files.preview.previous': 'Poprzedni obraz',
  'files.preview.next': 'Następny obraz',
  'vacay.page.eyebrow': 'Czas wolny',
  'vacay.page.title': 'Urlopy',
  'vacay.page.description':
    'Zaplanuj dni nieobecności i porównaj je z dniami pozostałych osób',
  'vacay.people.title': 'Podróżujący',
  'vacay.people.you': '{name} (Ty)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Nie ustawiono',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Łączenie',
  'presence.connecting.body': 'Wchodzimy do pokoju na żywo tej wycieczki.',
  'presence.live.title': 'Na żywo',
  'presence.live.body':
    'Wiadomości, notatki i głosy pojawiają się tu na bieżąco.',
  'presence.reconnecting.title': 'Ponowne łączenie',
  'presence.reconnecting.body':
    'Połączenie padło. Ponawiamy — wszystko, co wysyłasz, i tak się zapisuje.',
  'presence.offline.title': 'Bez połączenia',
  'presence.offline.body':
    'Aktualizacje na żywo są wyłączone. Zapis działa; odśwież albo ponów, żeby nadrobić.',
  'presence.reconnect': 'Połącz ponownie',
  'presence.workspaceChanged.title': 'Aktualizacje na żywo zatrzymały się',
  'presence.workspaceChanged.body':
    'Ta karta należy do przestrzeni, którą zmieniono w innej karcie lub oknie. Zmiany wprowadzone tutaj nie zostaną zapisane.',
  'presence.workspaceChanged.discard':
    'Tekst, którego nie wysłano w tej karcie, przepadnie.',
  'presence.workspaceChanged.confirm': 'Otwórz mimo to',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Wszystkie przejazdy',
  'transports.empty.title': 'Jeszcze bez przejazdów',
  'transports.empty.body':
    'Loty, pociągi, promy i dojazd z lotniska mieszkają tutaj, z kodami rezerwacji i numerami miejsc pod ręką na dzień wyjazdu — a każda przesiadka jest sprawdzona względem poprzedniej.',
  'transports.empty.action': 'Dodaj pierwszy przejazd',
  'transports.filtered.title': 'Brak przejazdów tego rodzaju',
  'transports.filtered.body':
    'Każdy przejazd tej wycieczki jedzie inaczej. Wróć do „{label}”, żeby zobaczyć wszystkie.',
  'transports.filtered.action': 'Pokaż wszystkie przejazdy',
  'transports.alert.impossible.title': {
    one: 'Jedna przesiadka jest niemożliwa',
    few: '{value} przesiadki są niemożliwe',
    many: '{value} przesiadek jest niemożliwych',
    other: '{value} przesiadki są niemożliwe',
  },
  'transports.alert.impossible.body':
    'Przejazd odjeżdża, zanim przyjedzie poprzedni. Węzły poniżej mówią które i o ile.',
  'transports.alert.tight.title': {
    one: 'Jedna przesiadka jest ciasna',
    few: '{value} przesiadki są ciasne',
    many: '{value} przesiadek jest ciasnych',
    other: '{value} przesiadki są ciasne',
  },
  'transports.alert.tight.body':
    'Czas jest, ale niewiele go na środek, który łapiesz. Węzły poniżej pokazują, ile zostaje na każdy.',
  'transports.badge.impossible': {
    one: '{value} zepsuta przesiadka',
    few: '{value} zepsute przesiadki',
    many: '{value} zepsutych przesiadek',
    other: '{value} zepsutej przesiadki',
  },
  'transports.badge.tight': {
    one: '{value} ciasna przesiadka',
    few: '{value} ciasne przesiadki',
    many: '{value} ciasnych przesiadek',
    other: '{value} ciasnej przesiadki',
  },
  'transports.badge.ok': 'Każda przesiadka działa',
  'transports.remove.body':
    'Przejazd schodzi z tej wycieczki na dobre, razem z numerem rezerwacji i miejscem. Jeśli jest tylko odwołany, ustaw mu status Odwołany.',
  'transports.remove.confirm': 'Usuń przejazd',
  'transports.menu.edit': 'Edytuj przejazd…',
  'transports.field.service': 'Połączenie',
  'transports.field.bookingRef': 'Numer rezerwacji',
  'transports.field.seat': 'Miejsce',
  'transports.field.distance': 'Odległość',
  'transports.noTime': 'Jeszcze bez godziny',
  'transports.toast.statusFailed.title': 'Status się nie zmienił',
  'transports.toast.statusFailed.body': 'Przejazd został w poprzednim stanie.',
  'transports.refusal.gone':
    'Ten przejazd został usunięty, gdy to okno było otwarte. Zapisz szkic jako nowy przejazd lub zamknij okno, aby zobaczyć aktualną listę.',
  'transports.action.saveAsNew': 'Zapisz jako nowy przejazd',
  'transports.refusal.goneTitle': 'Ten przejazd już nie istnieje',
  'transports.error.saveFallback': 'Spróbuj za chwilę.',
  'transports.toast.removed': 'Przejazd usunięty',
  'transports.toast.removeFailed': 'Przejazd nie został usunięty',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Dodaj przejazd',
  'transports.dialog.editTitle': 'Edytuj ten przejazd',
  'transports.dialog.description':
    'Loty, pociągi, promy i dojazd z lotniska. Godziny są lokalne, te wydrukowane na bilecie.',
  'transports.form.modeLegend': 'Czym jedziesz',
  'transports.form.timingError': 'Sprawdź godziny',
  'transports.field.namePlaceholder': 'LOT z WAW do NRT',
  'transports.field.place': 'Miejsce',
  'transports.field.code': 'Kod',
  'transports.field.date': 'Data',
  'transports.field.time': 'Odjazd po',
  'transports.field.departurePlaceholder': 'Warszawa Okęcie',
  'transports.field.arrivalPlaceholder': 'Tokio Narita',
  'transports.field.carrier': 'Przewoźnik',
  'transports.field.serviceNumber': 'Numer połączenia',
  'transports.field.bookingRefHint': 'Kod, który odczytasz przy stanowisku.',
  'transports.field.notesPlaceholder':
    'Prośba o miejsce przy przejściu. Bagaż nadany do Kioto.',
  'transports.action.add': 'Dodaj przejazd',
  'transports.action.save': 'Zapisz przejazd',
  'transports.action.saving': 'Zapisywanie przejazdu',
  'transports.toast.added': 'Przejazd dodany',
  'transports.toast.addedBody': 'Jest już w kolejności podróży.',
  'transports.toast.addFailed': 'Przejazd nie został dodany',
  'transports.toast.updated': 'Przejazd zaktualizowany',
  'transports.toast.updateFailed': 'Przejazd nie został zaktualizowany',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Nazwa',
  'field.time': 'Godzina',
  'field.price': 'Cena',
  'field.notes': 'Notatki',
  'field.status': 'Stan',
  'form.saveError': 'To się nie zapisało',
  'action.cancel': 'Anuluj',
  'action.showCode': 'Pokaż {label}',
  'book.status.none': 'Bez statusu',
  'book.status.pending': 'Oczekuje',
  'book.status.confirmed': 'Potwierdzona',
  'book.status.completed': 'Zrealizowana',
  'book.status.cancelled': 'Odwołana',
  'book.toast.statusFailed': 'Status się nie zmienił',
  'book.toast.statusFailedBody': 'Rezerwacja została w poprzednim stanie.',
  'book.toast.removed': 'Rezerwacja usunięta',
  'book.toast.removeFailed': 'Rezerwacja nie została usunięta',
  'book.empty.title': 'Nic jeszcze nie zarezerwowano',
  'book.empty.body':
    'Noclegi, stoliki, wycieczki i bilety należą tutaj — z numerem potwierdzenia tam, gdzie znajdziesz go przy wejściu, i datą, która wstawia je na osi czasu.',
  'book.empty.action': 'Dodaj pierwszą rezerwację',
  'book.filtered.title': 'Nic tego rodzaju',
  'book.filtered.body':
    'Nie ma tu nic zarezerwowanego w wybranych rodzajach. Wyczyść filtr, żeby zobaczyć resztę.',
  'book.filtered.action': 'Wyczyść filtr',
  'book.panel.outstanding': 'Do załatwienia',
  'book.panel.outstandingEmpty':
    'Nic nie zostało — wszystko tutaj jest załatwione.',
  'book.panel.settled': 'Załatwione',
  'book.panel.settledEmpty':
    'Nic jeszcze nie załatwione — wszystkiego trzeba dopilnować.',
  'book.import.badge': 'Niesprawdzony import',
  'book.import.hint':
    'Zaimportowane z potwierdzenia. Otwórz i zapisz, żeby oznaczyć jako sprawdzone.',
  'book.import.action': 'Importuj',
  'book.import.title': 'Import rezerwacji z pliku',
  'book.import.description':
    'Upuść potwierdzenie, a my je przeczytamy. Do wyjazdu nic nie trafia, dopóki tego nie zobaczysz.',
  'book.import.drop.idle': 'Upuść pliki tutaj albo je wskaż',
  'book.import.drop.active': 'Puść, żeby dodać',
  'book.import.drop.formats':
    'PDF, zapisany e-mail, strona internetowa, zdjęcie, Word, Excel, plik kalendarza albo eksport JSON.',
  'book.import.drop.limits': 'Najwyżej {files} pliki naraz, każdy do {size}.',
  'book.import.drop.browse': 'Wskaż pliki',
  'book.import.refused.format':
    '„{filename}” to nie plik, który ten import umie przeczytać. Czyta PDF, zapisany e-mail, stronę internetową, zdjęcie, dokument Worda lub Excela, plik kalendarza albo eksport JSON.',
  'book.import.refused.tooMany':
    'Tylko {files} pliki naraz. Reszta nie została dodana.',
  'book.import.refused.tooLarge':
    '„{filename}” waży {size}. Import czyta pliki do {limit}.',
  'book.import.refused.empty':
    '„{filename}” jest pusty, więc nie ma z czego czytać.',
  'book.import.ceiling.title':
    'Ten obszar roboczy przeczytał w tym miesiącu wszystkie swoje potwierdzenia',
  'book.import.ceiling.body':
    'Plan obejmuje {ceiling} odczytów plików na miesiąc, a limit odnawia się pierwszego. Rezerwację nadal możesz dodać ręcznie.',
  'book.import.ceiling.none':
    'Czytanie pliku z potwierdzeniem nie należy do planu tego obszaru roboczego',
  'book.import.ceiling.noneBody':
    'Podnieś plan, żeby potwierdzenie zostało przeczytane za ciebie. Ręczne dodanie rezerwacji jest dostępne zawsze.',
  'book.import.widget.title': 'Czytamy potwierdzenia',
  'book.import.widget.working': 'Przeczytane {done} z {total}',
  'book.import.widget.file': 'Czytamy „{filename}”',
  'book.import.widget.done': {
    one: 'Jedna rezerwacja gotowa do przejrzenia',
    few: '{count} rezerwacje gotowe do przejrzenia',
    many: '{count} rezerwacji gotowych do przejrzenia',
    other: '{count} rezerwacji gotowych do przejrzenia',
  },
  'book.import.widget.review': 'Przejrzyj',
  'book.import.widget.failed': 'Nie udało się przeczytać „{filename}”',
  'book.import.widget.stalled': 'Trwa to dłużej, niż się spodziewaliśmy',
  'book.import.widget.check': 'Sprawdź jeszcze raz',
  'book.import.widget.dismiss': 'Zamknij',
  'book.import.review.dismissWarning':
    'Odrzucić „{filename}”? Niepotwierdzone wiersze staną się niedostępne przez ten rejestr. Zamknięcie przeglądu zachowuje zadanie. Jeśli wiersze się nie pojawiają, dane tymczasowe mogły wygasnąć; możesz odrzucić zadanie lub sprawdzić ponownie.',
  'book.import.review.title': 'Co przeczytaliśmy',
  'book.import.review.from': 'Z „{filename}”',
  'book.import.review.selectAll': 'Zaznacz wszystko',
  'book.import.review.selectNone': 'Odznacz wszystko',
  'book.import.review.confirm': {
    one: 'Dodaj {count} rezerwację',
    few: 'Dodaj {count} rezerwacje',
    many: 'Dodaj {count} rezerwacji',
    other: 'Dodaj {count} rezerwacji',
  },
  'book.import.review.confirmNone': 'Zaznacz rezerwację do dodania',
  'book.import.review.cancel': 'Anuluj',
  'book.import.review.needsReview': 'Warto zerknąć',
  'book.import.review.needsReviewHint':
    'Części pól nie było w dokumencie. Otwórz rezerwację po dodaniu.',
  'book.import.review.noPrice': 'Ceny nie odczytano',
  'book.import.review.noPriceHint':
    'Dokument nie podawał jej wyraźnie, więc pole zostało puste, a nie zgadnięte.',
  'book.import.review.untitled': 'Rezerwacja bez nazwy',
  'book.import.empty.title': 'Nie znaleźliśmy rezerwacji w tym pliku',
  'book.import.empty.body':
    'W „{filename}” nie było nic, co wygląda na potwierdzenie. Spróbuj innego pliku albo dodaj rezerwację ręcznie.',
  'book.import.failed.title': 'Nie udało się przeczytać „{filename}”',
  'book.import.failed.body':
    'Plik się otworzył, ale nic z niego nie wyszło. Spróbuj innego pliku albo dodaj rezerwację ręcznie.',
  'book.import.failed.retry': 'Spróbuj innego pliku',
  'book.import.uploadFailed': '„{filename}” się nie wysłał',
  'book.import.uploadRetry': 'Spróbuj ponownie',
  'book.import.actionFailed': 'Spróbuj ponownie za chwilę.',
  'book.import.toast.added': {
    one: 'Dodano jedną rezerwację',
    few: 'Dodano {count} rezerwacje',
    many: 'Dodano {count} rezerwacji',
    other: 'Dodano {count} rezerwacji',
  },
  'book.import.partial.title': 'Dodano {written} z {total} rezerwacji',
  'book.import.partial.body':
    'Reszta jest nadal zaznaczona. Ponowne dodanie zapisze tylko ją.',
  'book.import.partial.retry': 'Dodaj resztę',
  'book.journeyLink': 'Na karcie transportu',
  'filter.all': 'Wszystko',
  'book.remove.body':
    'Zniknie z osi czasu na dobre. Jeśli jest tylko odwołana, ustaw jej stan na Odwołana, żeby zachować zapis.',
  'book.remove.confirm': 'Usuń rezerwację',
  'book.menu.edit': 'Edytuj rezerwację…',
  'book.menu.open': 'Otwórz rezerwację',
  'book.noDate': 'Jeszcze bez daty',
  'book.until': 'Do',
  'book.provider': 'Dostawca',
  'book.where': 'Gdzie',
  'book.guests': 'Osoby',
  'book.confirmation': 'Potwierdzenie',
  'book.undated': 'Nadaj im datę i wejdą na oś czasu',
  statusOf: 'Stan: {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Jeszcze bez statusu',
  'book.statusChoice.pending': 'Oczekuje — czekamy na nich',
  'book.dialog.addTitle': 'Dodaj rezerwację',
  'book.dialog.editTitle': 'Edytuj tę rezerwację',
  'book.dialog.typeLegend': 'Jaki to rodzaj rezerwacji',
  'book.field.namePlaceholder': 'ul. Marszałkowska 15',
  'book.field.priceHint': 'Zostaw puste, jeśli jeszcze nie rozliczone.',
  'book.field.confirmation': 'Numer potwierdzenia',
  'book.field.confirmationHint': 'Kod, o który zapytają przy stanowisku.',
  'book.field.day': 'Przypisz do dnia',
  'book.field.dayHint':
    'Przypina to do planu, więc pokaże się w harmonogramie.',
  'book.field.noDay': 'Poza planem dnia',
  'book.field.link': 'Odnośnik',
  'book.field.notesPlaceholder':
    'Umówione późne zameldowanie. Poproś o pokój dalej od windy.',
  'book.action.add': 'Dodaj rezerwację',
  'book.action.save': 'Zapisz rezerwację',
  'book.action.saving': 'Zapisywanie rezerwacji',
  'book.toast.added': 'Rezerwacja dodana',
  'book.toast.addedBody': 'Jest już na osi czasu.',
  'book.toast.addFailed': 'Rezerwacja nie została dodana',
  'book.toast.updated': 'Rezerwacja zaktualizowana',
  'book.toast.updateFailed': 'Rezerwacja nie została zaktualizowana',
  'book.toast.ledgerRefused': 'Zapisane, ale nie dodane do kosztów',
  'book.toast.ledgerRefusedBody':
    'Otwórz rezerwację i zapisz ją ponownie, aby dodać jej pozycję kosztów.',

  'book.emptyFacts':
    'Poza nazwą nic tu jeszcze nie ma. Otwórz, aby dodać godzinę, cenę i numer potwierdzenia.',
  'book.onItinerary': 'W planie: {day}',
  'book.dayNumber': 'Dzień {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Inne',
  'book.field.host': 'Hotel lub gospodarz',
  'book.field.restaurant': 'Restauracja',
  'book.field.operator': 'Organizator',
  'book.field.issuer': 'Wystawca',
  'book.field.carrier': 'Przewoźnik',
  'book.field.address': 'Adres',
  'book.field.meetingPoint': 'Miejsce zbiórki',
  'book.field.venue': 'Obiekt',
  'book.field.fromTo': 'Skąd i dokąd',
  'book.field.checkIn': 'Zameldowanie',
  'book.field.date': 'Data',
  'book.field.validOn': 'Ważny',
  'book.field.departs': 'Odjazd',
  'book.field.checkOut': 'Wymeldowanie',
  'book.field.ends': 'Koniec',
  'book.field.arrives': 'Przyjazd',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Muzeum Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Kto to dla ciebie trzyma',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 pokoje twin',
  'book.example.restaurantTitle': 'Kolacja w Den',
  'book.example.activityTitle': 'teamLab Planets, 4 bilety',
  'book.example.tourTitle': 'Spacer po bambusowym gaju Arashiyama',
  'book.example.ticketTitle': 'Muzeum Ghibli, wejście 10:00',
  'book.example.transportTitle': 'Nozomi 21 do Kioto',
  'book.example.otherTitle': 'Co masz zarezerwowane',
  'book.hint.accommodation': 'Hotel, ryokan, mieszkanie — gdziekolwiek śpisz.',
  'book.hint.restaurant':
    'Zarezerwowany stolik. Godzina jest tym, z czego cię rozliczą.',
  'book.hint.activity': 'Zajęcia, łaźnia, wykupione przeżycie.',
  'book.hint.tour': 'Miejsce, godzina i przewodnik, który czeka.',
  'book.hint.ticket':
    'Wejście na godzinę, karnet do muzeum, mecz. Trzymaj kod pod ręką.',
  'book.hint.transport':
    'Wykupione miejsce. Pełne przejazdy z przewoźnikami i kodami należą do {module}.',
  'book.hint.other':
    'Cokolwiek trzymanego na twoje nazwisko, co nie pasuje do reszty.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Pakowanie',
  'lists.kind.todo': 'Do zrobienia',
  'lists.kind.shopping': 'Zakupy',
  'lists.kind.documents': 'Dokumenty',
  'lists.kind.fallback': 'Lista',
  'colour.none': 'Bez koloru',
  'colour.pine': 'Sosnowy',
  'colour.inkBlue': 'Atramentowy',
  'colour.amber': 'Bursztynowy',
  'colour.green': 'Zielony',
  'colour.red': 'Czerwony',
  'colour.slate': 'Grafit',
  'lists.toast.created': 'Lista utworzona',
  'lists.toast.createdBody':
    'Dodaj pierwszą rzecz, o której nie wolno zapomnieć.',
  'lists.toast.createFailed': 'Lista nie została utworzona',
  'lists.toast.updated': 'Lista zaktualizowana',
  'lists.toast.updateFailed': 'Lista nie została zaktualizowana',
  'lists.error.weightLimit': 'Limit wagi to pełna liczba gramów.',
  'lists.dialog.editTitle': 'Edytuj tę listę',
  'lists.dialog.editBody':
    'Zmień nazwę, rodzaj listy albo przekaż ją jednej osobie.',
  'lists.dialog.addBody':
    'Pakowanie, zadania, zakupy i dokumenty, o których nie wolno zapomnieć — każde dostaje własną listę.',
  'lists.action.new': 'Nowa lista',
  'lists.field.namePlaceholder': 'Bagaż podręczny',
  'lists.field.kind': 'Rodzaj',
  'lists.field.kindAria': 'Rodzaj listy',
  'lists.field.owner': 'Należy do',
  'lists.field.ownerHint': 'Listy wspólne odhacza każdy.',
  'lists.field.everyone': 'Wszyscy na wyjeździe',
  'lists.field.weightLimit': 'Limit wagi',
  'lists.field.weightLimitHint':
    'Gramy. Zostaw puste, jeśli nie ma limitu do pilnowania.',
  'colour.legend': 'Kolor',
  'lists.action.saving': 'Zapisywanie listy',
  'lists.action.save': 'Zapisz listę',
  'lists.action.create': 'Utwórz listę',
  'lists.item.toast.added': 'Pozycja dodana',
  'lists.item.toast.addFailed': 'Pozycja nie została dodana',
  'lists.item.toast.updated': 'Pozycja zaktualizowana',
  'lists.item.toast.updateFailed': 'Pozycja nie została zaktualizowana',
  'lists.item.error.quantity': 'Liczba to pełna liczba od 1 do 999.',
  'lists.item.error.weight': 'Waga to pełna liczba gramów.',
  'lists.item.dialog.editTitle': 'Edytuj tę pozycję',
  'lists.item.dialog.addTitle': 'Dodaj pozycję',
  'lists.item.field.label': 'Pozycja',
  'lists.item.field.placeholder': 'Paszport',
  'field.category': 'Kategoria',
  'lists.item.field.priority': 'Priorytet',
  'lists.priorityChoice.high': 'Wysoki — nie zapomnij',
  'lists.priorityChoice.low': 'Niski — jeśli się zmieści',
  'lists.priorityChoice.normal': 'Zwykły',
  'lists.item.field.quantity': 'Liczba',
  'lists.item.field.weight': 'Waga',
  'lists.item.field.weightHint': 'Gramy, za sztukę.',
  'lists.item.field.owner': 'Czyje to zadanie',
  'lists.item.owner.nobody': 'Nikt konkretny',
  'lists.item.action.saving': 'Zapisywanie pozycji',
  'lists.item.action.save': 'Zapisz pozycję',
  'lists.item.action.add': 'Dodaj do listy',
  'lists.template.loadError': 'Na razie nie udało się wczytać szablonów.',
  'lists.template.toast.added': 'Lista dodana z szablonu',
  'lists.template.toast.addFailed': 'Szablon nie został zastosowany',
  'lists.template.error.apply': 'Nie udało się zastosować',
  'lists.template.error.load': 'Szablony nie wczytały się',
  'lists.template.empty.title': 'Brak szablonów',
  'lists.template.empty.body':
    'Wybierz „{menu}” na liście, a szablon będzie tu na każdą przyszłą podróż.',
  'lists.template.applying': 'Stosowanie szablonu',
  'lists.template.dialogTitle': 'Zacznij od szablonu',
  'lists.template.loading': 'Wczytywanie szablonów',
  'lists.template.apply': 'Zastosuj szablon',
  'lists.template.from': 'Z szablonu',
  'lists.template.save.menu': 'Zapisz jako szablon',
  'lists.template.save.title': 'Zapisz jako szablon',
  'lists.template.save.disclosure':
    'Wszyscy w Twojej przestrzeni zobaczą ten szablon wraz z jego zawartością i będą mogli z niego zacząć listę.',
  'lists.template.save.nameLabel': 'Nazwa szablonu',
  'lists.template.save.submit': 'Zapisz szablon',
  'lists.template.save.saving': 'Zapisywanie szablonu',
  'lists.template.save.toast': 'Szablon zapisany',
  'lists.template.save.toastBody':
    'Zapisano jako „{name}”. Zacznij z niego listę przez „{from}” w dowolnej podróży.',
  'lists.template.save.toastFailed': 'Szablon nie został zapisany',
  'lists.template.save.failed':
    'Szablon nie został zapisany. Sprawdź połączenie i spróbuj ponownie.',
  'lists.template.save.forbidden':
    'Tylko właściciel i redaktorzy podróży mogą zapisywać jej listy jako szablony.',
  'lists.template.save.conflict.title':
    'Twoja przestrzeń ma już szablon o nazwie „{name}”',
  'lists.template.save.conflict.body':
    'Wybierz inną nazwę albo zachowaj oba, zapisując ten jako „{suggested}”.',
  'lists.template.save.conflict.copy': 'Zapisz jako „{suggested}”',
  'lists.template.save.replace.action': 'Zastąp go',
  'lists.template.save.replace.title': 'Zastąpić „{name}”?',
  'lists.template.save.replace.body':
    'Szablon zostanie zastąpiony tą listą dla wszystkich w Twojej przestrzeni. Listy już z niego utworzone pozostaną bez zmian. Tego nie można cofnąć.',
  'lists.template.save.replace.confirm': 'Zastąp szablon',
  'lists.template.save.replace.busy': 'Zastępowanie szablonu',
  'lists.template.save.limit.templates':
    'Twoja przestrzeń przechowuje najwyżej {max} szablonów. Usuń jeden, którego już nie używasz, a potem zapisz ten.',
  'lists.template.save.limit.items':
    'Szablon zawiera najwyżej {max} pozycji, a ta lista ma ich więcej.',
  'lists.template.delete.label': 'Usuń „{name}”',
  'lists.template.delete.title': 'Usunąć „{name}”?',
  'lists.template.delete.body': {
    one: 'Szablon i jego {value} pozycja zostaną usunięte dla wszystkich w Twojej przestrzeni. Listy już z niego utworzone pozostaną bez zmian. Tej operacji nie można cofnąć.',
    few: 'Szablon i jego {value} pozycje zostaną usunięte dla wszystkich w Twojej przestrzeni. Listy już z niego utworzone pozostaną bez zmian. Tej operacji nie można cofnąć.',
    many: 'Szablon i jego {value} pozycji zostaną usunięte dla wszystkich w Twojej przestrzeni. Listy już z niego utworzone pozostaną bez zmian. Tej operacji nie można cofnąć.',
    other:
      'Szablon i jego {value} pozycji zostaną usunięte dla wszystkich w Twojej przestrzeni. Listy już z niego utworzone pozostaną bez zmian. Tej operacji nie można cofnąć.',
  },
  'lists.template.delete.confirm': 'Usuń szablon',
  'lists.template.delete.done': 'Usunięto „{name}”.',
  'lists.template.delete.toastFailed': 'Szablon nie został usunięty',
  'lists.template.delete.failed':
    'Ten szablon nie został usunięty. Sprawdź połączenie i spróbuj ponownie.',
  'lists.template.delete.forbidden':
    'Ten szablon może usunąć tylko osoba, która go zapisała, lub administrator przestrzeni.',
  'lists.template.rename.label': 'Zmień nazwę „{name}”',
  'lists.template.rename.title': 'Zmień nazwę szablonu',
  'lists.template.rename.body':
    'Nową nazwę zobaczą wszyscy w Twojej przestrzeni. Zawartość szablonu się nie zmieni.',
  'lists.template.rename.submit': 'Zmień nazwę',
  'lists.template.rename.saving': 'Zmienianie nazwy szablonu',
  'lists.template.rename.done': 'Zmieniono nazwę na „{name}”.',
  'lists.template.rename.conflict':
    'Twoja przestrzeń ma już szablon o nazwie „{name}”. Wybierz inną nazwę.',
  'lists.template.rename.toastFailed': 'Nazwa szablonu nie została zmieniona',
  'lists.template.rename.failed':
    'Nazwa szablonu nie została zmieniona. Sprawdź połączenie i spróbuj ponownie.',
  'lists.template.rename.forbidden':
    'Nazwę tego szablonu może zmienić tylko osoba, która go zapisała, lub administrator przestrzeni.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Bez przypisania',
  'lists.toast.listRemoved': 'Lista usunięta',
  'lists.toast.listRemoveFailed': 'Lista nie została usunięta',
  'lists.toast.itemRemoved': 'Pozycja usunięta',
  'lists.toast.itemRemoveFailed': 'Pozycja nie została usunięta',
  'lists.toast.reset': 'Lista wyczyszczona',
  'lists.toast.resetBody':
    'Wszystko odhaczone od nowa i gotowe na kolejny wyjazd.',
  'lists.toast.resetFailed': 'Lista nie została wyczyszczona',
  'lists.toast.tickFailed': 'Odhaczenie nie zapisało się',
  'lists.toast.tickFailedBody': 'Pozycja wróciła do poprzedniego stanu.',
  'lists.toast.tickPartlyFailedBody':
    'Zapisała się tylko część pozycji. Reszta jest taka jak przedtem.',
  'lists.toast.assignFailed': 'Przypisanie nie zapisało się',
  'lists.toast.orderFailed': 'Nowa kolejność nie zapisała się',
  'lists.toast.orderFailedBody': 'Lista wróciła do poprzedniego stanu.',
  'lists.filter.todo': 'Jeszcze do zrobienia',
  'lists.filter.done': 'Zrobione',
  'lists.scope.all': 'Wszystkie listy',
  'lists.scope.shared': 'Wspólne',
  'lists.scope.mine': 'Moje',
  'lists.empty.mine.title': 'Nie masz jeszcze własnych list',
  'lists.empty.shared.title': 'Nie ma jeszcze wspólnych list',
  'lists.empty.mine.body':
    'Własna lista należy tylko do ciebie — przydaje się na rzeczy, których nikt inny nie musi widzieć.',
  'lists.empty.shared.body':
    'Wspólną listę odhacza każdy, więc dwie osoby nie zapakują tej samej przejściówki.',
  'lists.remove.list': 'Usuń listę',
  'lists.remove.item': 'Usuń pozycję',
  'lists.remove.itemBody': 'Zniknie z tej listy. Nic więcej się nie zmieni.',
  'lists.menu.editList': 'Edytuj listę…',
  'lists.menu.tickAll': 'Odhacz wszystko',
  'lists.menu.untickAll': 'Odznacz wszystko',
  'lists.menu.reset': 'Wyczyść na kolejny wyjazd',
  'lists.menu.dragOrderLong': 'Przełącz na jedną kolejność do przeciągania',
  'lists.menu.groupAgain': 'Znowu pokaż w grupach',
  'lists.menu.dragOrder': 'Przełącz na kolejność do przeciągania',
  'lists.menu.groupByCategory': 'Pokaż w grupach',
  'lists.weight.packed': 'Zapakowane: {weight}',
  'lists.weight.packedOver': 'Zapakowane: {weight} — ponad limit',
  'lists.weight.packedOf': 'Zapakowane: {weight} z limitu {limit}',
  'lists.weight.packedOfOver':
    'Zapakowane: {weight} z limitu {limit} — ponad limit',
  'lists.progress.ticked': 'Odhaczone {done} z {total}',
  'lists.items.empty.title': 'Ta lista jest pusta',
  'lists.items.empty.body':
    'Dodaj pierwszą rzecz, o której nie wolno zapomnieć — najszybciej przez pole poniżej.',
  'lists.items.doneEmpty.title': 'Nic jeszcze nie odhaczone',
  'lists.items.doneEmpty.body': 'Odhacz cokolwiek i pojawi się tutaj.',
  'lists.items.todoEmpty.title': 'Tutaj wszystko jest zrobione',
  'lists.items.todoEmpty.body':
    'Każda pozycja na tej liście jest odhaczona. Przełącz na „{label}”, aby je zobaczyć.',
  'lists.category.other': 'Wszystko pozostałe',
  'lists.group.add': 'Dodaj grupę',
  'lists.group.addAria': 'Dodaj grupę do listy {list}',
  'lists.group.dialog.addTitle': 'Dodaj grupę',
  'lists.group.field.name': 'Nazwa grupy',
  'lists.group.field.namePlaceholder': 'Ubrania',
  'lists.group.error.name': 'Nazwa grupy ma od 1 do 60 znaków.',
  'lists.group.error.duplicate': 'Na tej liście jest już grupa o tej nazwie.',
  'lists.group.error.ceiling': 'Lista mieści do {max} grup.',
  'lists.item.error.ceiling': 'Lista mieści do {max} pozycji.',
  'lists.group.toast.added': 'Dodano grupę',
  'lists.group.toast.addFailed': 'Nie udało się dodać grupy.',
  'lists.group.toast.addFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.dialog.renameTitle': 'Zmień nazwę tej grupy',
  'lists.group.dialog.save': 'Zapisz nazwę',
  'lists.group.menu.rename': 'Zmień nazwę grupy…',
  'lists.group.menu.delete': 'Usuń grupę',
  'lists.group.menu.up': 'Przenieś w górę',
  'lists.group.menu.down': 'Przenieś w dół',
  'lists.group.menu.tickAll': 'Odhacz wszystko w tej grupie',
  'lists.group.menu.untickAll': 'Odznacz wszystko w tej grupie',
  'lists.group.toast.moved':
    'Grupa {name} jest teraz na pozycji {position} z {total}',
  'lists.group.toast.reorderFailed':
    'Ta kolejność się nie zapisała. Grupy są tak, jak były.',
  'lists.group.toast.reorderFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.toggle': 'Pozycje w grupie {name}',
  'lists.starter.action': 'Dodaj zestaw startowy',
  'lists.starter.preview': {
    one: 'Dokumenty, ubrania, kosmetyki, elektronika i zdrowie. Pozycji na start: {count}.',
    few: 'Dokumenty, ubrania, kosmetyki, elektronika i zdrowie. Pozycji na start: {count}.',
    many: 'Dokumenty, ubrania, kosmetyki, elektronika i zdrowie. Pozycji na start: {count}.',
    other:
      'Dokumenty, ubrania, kosmetyki, elektronika i zdrowie. Pozycji na start: {count}.',
  },
  'lists.starter.toast': 'Dodano zestaw startowy',
  'lists.starter.failed':
    'Nie dodano zestawu startowego. Nic się nie zmieniło.',
  'lists.starter.group.documents': 'Dokumenty',
  'lists.starter.group.clothing': 'Ubrania',
  'lists.starter.group.toiletries': 'Kosmetyki',
  'lists.starter.group.tech': 'Elektronika',
  'lists.starter.group.health': 'Zdrowie',
  'lists.starter.item.passport': 'Paszport lub dowód',
  'lists.starter.item.insurance': 'Ubezpieczenie podróżne',
  'lists.starter.item.tickets': 'Bilety i rezerwacje',
  'lists.starter.item.cards': 'Karty płatnicze i gotówka',
  'lists.starter.item.tshirts': 'Koszulki',
  'lists.starter.item.underwear': 'Bielizna i skarpetki',
  'lists.starter.item.jacket': 'Kurtka',
  'lists.starter.item.shoes': 'Wygodne buty',
  'lists.starter.item.toothbrush': 'Szczoteczka i pasta do zębów',
  'lists.starter.item.shampoo': 'Szampon i mydło',
  'lists.starter.item.deodorant': 'Dezodorant',
  'lists.starter.item.sunscreen': 'Krem z filtrem',
  'lists.starter.item.charger': 'Ładowarka do telefonu',
  'lists.starter.item.powerbank': 'Powerbank',
  'lists.starter.item.adapter': 'Adapter do gniazdka',
  'lists.starter.item.headphones': 'Słuchawki',
  'lists.starter.item.medication': 'Leki na receptę',
  'lists.starter.item.firstAid': 'Apteczka',
  'lists.starter.item.painkillers': 'Leki przeciwbólowe',
  'lists.starter.item.sanitizer': 'Żel antybakteryjny',
  'lists.group.remove.title': 'Usunąć „{name}”?',
  'lists.group.remove.confirm': 'Usuń grupę',
  'lists.group.remove.body': {
    one: '{count} pozycja z tej grupy zostanie na liście, bez grupy.',
    few: '{count} pozycje z tej grupy zostaną na liście, bez grupy.',
    many: '{count} pozycji z tej grupy zostanie na liście, bez grupy.',
    other: '{count} pozycji z tej grupy zostanie na liście, bez grupy.',
  },
  'lists.group.remove.bodyEmpty': 'Nic w niej nie ma.',
  'lists.group.toast.renamed': 'Zmieniono nazwę grupy',
  'lists.group.toast.removed': 'Usunięto grupę',
  'lists.group.toast.renameFailed':
    'Nowa nazwa się nie zapisała. Grupa zachowuje starą nazwę.',
  'lists.group.toast.renameFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.toast.removeFailed':
    'Nie udało się usunąć grupy. Jej pozycje są tam, gdzie były.',
  'lists.group.toast.removeFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.legacy.body':
    'Tych nagłówków nie można jeszcze zmienić ani usunąć.',
  'lists.group.legacy.action': 'Zamień je w grupy',
  'lists.group.legacy.actionAria': 'Zamień nagłówki na liście {list} w grupy',
  'lists.group.legacy.done':
    'Teraz możesz zmieniać ich nazwy, usuwać je, zwijać, przenosić między nimi pozycje i wskazywać, kto je pakuje.',
  'lists.group.people.title': 'Kto to pakuje',
  'lists.group.people.done': 'Gotowe',
  'lists.group.peopleAria': 'Wybierz, kto pakuje „{name}”, teraz: {people}',
  'lists.group.peopleNone': 'Jeszcze nikt',
  'lists.group.toast.peopleSaved': 'Zapisano, kto pakuje „{name}”',
  'lists.group.toast.peopleFailed':
    'Nie zapisano, kto to pakuje. Nic się nie zmieniło.',
  'lists.group.toast.peopleFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.legacy.ceiling':
    'Razem z istniejącymi grupami przekroczyłyby limit {max} grup.',
  'lists.group.legacy.failed':
    'Nie udało się zamienić nagłówków. Nic się nie zmieniło.',
  'lists.group.legacy.failedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.empty': 'W tej grupie nic jeszcze nie ma',
  'lists.group.toast.itemAdded': 'Dodano: {name}',
  'lists.item.menu.moveTo': 'Przenieś do…',
  'lists.item.moveTo.title': 'Przenieś „{name}” do',
  'lists.item.toast.moved': 'Przeniesiono „{item}” do grupy {group}',
  'lists.item.toast.movedOut': 'Przeniesiono „{item}” do „Wszystko pozostałe”',
  'lists.item.toast.moveFailed':
    'Nie udało się zapisać przeniesienia. Pozycja wróciła na swoje miejsce.',
  'lists.item.toast.moveFailedBody': 'Spróbuj ponownie za chwilę.',
  'lists.group.addItem': 'Dodaj pozycję do grupy {name}',
  'lists.item.field.group': 'Grupa',
  'lists.item.field.groupHint':
    'Opcjonalnie. Pozycje bez grupy trafiają do „Wszystko pozostałe”.',
  'lists.item.field.groupNone': 'Bez grupy',
  'lists.item.field.groupLegacy':
    'Teraz pod nagłówkiem „{heading}”, który nie jest jeszcze grupą.',
  'lists.items.empty.viewerBody': 'Do tej listy nic jeszcze nie dodano.',
  'lists.dnd.fallbackName': 'tę pozycję',
  'lists.dnd.picked': 'Podniesiono {name}.',
  'lists.dnd.dropped': 'Upuszczono {name}. Nowa kolejność jest zapisywana.',
  'lists.dnd.cancelled': 'Anulowano. Kolejność bez zmian.',
  'lists.menu.editItem': 'Edytuj pozycję…',
  'lists.quickAdd.placeholder': 'Dodaj pozycję i naciśnij Enter',
  'lists.quickAdd.aria': 'Dodaj pozycję do tej listy',
  'lists.quickAdd.detailsHint': 'Dodaj z wagą, grupą lub osobą',
  'lists.quickAdd.detailsAria': 'Dodaj pozycję ze wszystkimi szczegółami',
  'lists.show': 'Pokaż',
  'lists.priority.high': 'Wysoki',
  'lists.action.add': 'Dodaj',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} pozycja',
    few: '{count} pozycje',
    many: '{count} pozycji',
    other: '{count} pozycji',
  },
  'lists.template.copiedIn': {
    one: 'Skopiowano {count} pozycję, gotową do odhaczenia.',
    few: 'Skopiowano {count} pozycje, gotowe do odhaczenia.',
    many: 'Skopiowano {count} pozycji, gotowych do odhaczenia.',
    other: 'Skopiowano {count} pozycji, gotowych do odhaczenia.',
  },
  'lists.remove.listBody': {
    one: 'Lista i jej {count} pozycja znikną z tego wyjazdu. Zapisane szablony pozostają.',
    few: 'Lista i jej {count} pozycje znikną z tego wyjazdu. Zapisane szablony pozostają.',
    many: 'Lista i jej {count} pozycji znikną z tego wyjazdu. Zapisane szablony pozostają.',
    other:
      'Lista i jej {count} pozycji znikną z tego wyjazdu. Zapisane szablony pozostają.',
  },

  'lists.item.dialog.body':
    'Wszystko poza nazwą jest opcjonalne — waga sprawia, że suma pakowania jest prawdziwa, a grupa umieszcza pozycję pod nagłówkiem.',
  'lists.template.dialogBody':
    'Szablon to lista zachowana przez Twoją przestrzeń. Zastosowanie go kopiuje go jako nową listę w tej podróży — oryginał zostaje bez zmian.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Usunąć „{name}”?',
  actionsFor: 'Działania dla: {name}',
  'lists.dnd.reorder': 'Zmień kolejność: {name}',
  'lists.action.untickItem': 'Odznacz: {name}',
  'lists.action.tickOffItem': 'Odhacz: {name}',
  'lists.item.assignAria': 'Przypisz {name} komuś',
  'lists.item.reassignAria': '{item} należy do: {owner} — zmień osobę',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Nadaj tej rezerwacji nazwę, którą rozpoznasz na liście.',
  'error.titleLong': 'Nazwa nie może przekraczać 160 znaków.',
  'book.error.required': 'Ta rezerwacja wymaga: {field}.',
  'book.error.timeNeedsDate': 'Godzina potrzebuje dnia, w którym wypada.',
  'book.error.endTimeNeedsDate':
    'Godzina zakończenia potrzebuje dnia, w którym wypada.',
  'book.error.endsBeforeStart': 'To kończy się przed rozpoczęciem.',
  'book.fieldName.checkInDay': 'dzień zameldowania',
  'book.fieldName.checkOutDay': 'dzień wymeldowania',
  'book.stay.pickDay': 'Wybierz dzień',
  'book.stay.nights': {
    one: '{count} noc',
    few: '{count} noce',
    many: '{count} nocy',
    other: '{count} nocy',
  },
  'book.stay.range': 'od {from} do {to}',
  'book.stay.label': 'Pobyt',
  'book.remove.keepsNights':
    'Noce zostają w podróży. Usuwana jest tylko rezerwacja.',
  'book.menu.removeWithStay': 'Usuń rezerwację i pobyt',
  'book.removeStay.body': 'Usunięte zostaną rezerwacja i noce, za które płaci.',
  'book.toast.stayRemoved': 'Usunięto rezerwację i pobyt',
  'book.error.endTimeBeforeStart':
    'Godzina zakończenia jest przed godziną rozpoczęcia.',
  'book.error.guests': 'Liczba osób musi być pełną liczbą do 1000.',
  'error.price': 'Tej kwoty nie potrafimy odczytać.',
  'book.error.url': 'Odnośnik musi zaczynać się od http:// lub https://.',
  'book.error.confirmationLong':
    'Ten numer potwierdzenia jest za długi, by go zapisać.',
  'book.error.stopGone': 'Tego przystanku już nie ma na tej wyprawie.',
  'book.ledger.unlinked':
    'Pozycja kosztowa tej rezerwacji zostanie w kosztach wyprawy, ale nie będzie już z nią powiązana.',
  'book.ledger.updated':
    'Pozycja kosztowa tej rezerwacji zostanie zmieniona na {money}.',
  'book.ledger.needsDate':
    'Podaj datę rezerwacji, a jej koszt trafi do kosztów wyprawy.',
  'book.ledger.added':
    'Do kosztów tej wyprawy zostanie dodana pozycja {money}.',
  'book.fieldName.provider': 'dostawca',
  'book.fieldName.location': 'miejsce',
  'book.fieldName.confirmationNumber': 'numer potwierdzenia',
  'book.fieldName.link': 'odnośnik',
  'book.fieldName.date': 'data',
  'book.fieldName.time': 'godzina',
  'book.fieldName.endDate': 'data zakończenia',
  'book.fieldName.endTime': 'godzina zakończenia',
  'book.fieldName.guests': 'liczba osób',
  'book.fieldName.price': 'cena',
  'book.fieldName.stop': 'przystanek',
  'book.field.stop': 'Powiązany przystanek',
  'book.field.stopHint': 'Którego przystanku planu dotyczy ta rezerwacja.',
  'book.field.stopHintEmpty':
    'Najpierw dodaj miejsce do któregoś dnia, wtedy będzie można powiązać z nim tę rezerwację',
  'book.field.stopPlaceholder': 'Bez przystanku',
  'book.field.stopSearch': 'Szukaj wśród przystanków i dni',
  'book.field.stopEmpty': 'Żaden przystanek nie pasuje',
  'book.ledger.splitStale.title': 'Zapisano, ale podział przestał się zgadzać',
  'book.ledger.splitStale.body':
    'Rezerwacja i jej nowa cena są zapisane, ale podział tego kosztu nie mógł podążyć za nową sumą. Otwórz pozycję w Kosztach i popraw podział.',
  'book.action.done': 'Gotowe',
  'book.copyConfirmation': 'numer potwierdzenia dla: {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Lot',
  'transports.mode.train': 'Pociąg',
  'transports.mode.bus': 'Autobus',
  'transports.mode.ferry': 'Prom',
  'transports.mode.car': 'Samochód',
  'transports.mode.taxi': 'Taksówka',
  'transports.mode.transit': 'Komunikacja',
  'transports.mode.metro': 'Metro',
  'transports.mode.tram': 'Tramwaj',
  'transports.mode.bike': 'Rower',
  'transports.mode.walk': 'Pieszo',
  'transports.mode.other': 'Inne',
  'transports.mode.fallback': 'Przejazd',
  'transports.rank.earliest': 'Najwcześniejszy przyjazd',
  'transports.rank.fewestChanges': 'Najmniej przesiadek',
  'transports.connection.findStop': 'Znajdź przystanek',
  'transports.connection.findStopSearch': 'WAW, Centralna, Warszawa…',
  'transports.connection.findStopEmpty':
    'W katalogu nie ma przystanku o tej nazwie.',
  'transports.connection.hideStops': 'Ukryj przystanki',
  'transports.connection.seeStops': 'Pokaż przystanki',
  'transports.connection.saving': 'Zapisuję połączenie',
  'transports.connection.use': 'Wybierz to',
  'transports.connection.onFoot': 'Pieszo',
  'transports.connection.service': 'Kurs',
  'transports.connection.direct': 'bezpośrednio',
  'transports.connection.changes': {
    one: '{changes} przesiadka',
    few: '{changes} przesiadki',
    many: '{changes} przesiadek',
    other: '{changes} przesiadki',
  },
  'transports.connection.tooLong':
    'To połączenie ma więcej niż {max} odcinków, czyli więcej, niż mieści jeden zapis podróży. Poszukaj krótszego odcinka, a resztę zapisz osobno.',
  'transports.connection.refusal.ceiling':
    'W tym miesiącu nie zostały już wyszukiwania',
  'transports.connection.refusal.unconfigured':
    'Wyszukiwanie połączeń jest wyłączone w tym wdrożeniu',
  'transports.connection.refusal.provider': 'Serwis rozkładów nie odpowiedział',
  'transports.connection.refusal.plan':
    'Wyszukiwanie połączeń nie jest częścią tego planu',
  'transports.connection.refusal.planBody':
    'Zmień plan, aby wyszukiwać rozkłady z wnętrza podróży. Przejazd nadal można zapisać ręcznie.',
  'transports.connection.refusal.ceilingBody':
    'Miesięczny limit {ceiling} został wyczerpany i odnawia się pierwszego dnia następnego miesiąca. Przejazd nadal można zapisać ręcznie.',
  'transports.connection.refusal.unconfiguredBody':
    'Nie skonfigurowano tu serwisu rozkładów, więc nic nie zostało wyszukane. Zapisz przejazd ręcznie.',
  'transports.connection.refusal.providerBody':
    'Nie wróciło nic do pokazania. Spróbuj za chwilę albo zapisz przejazd ręcznie.',
  'transports.connection.invitation':
    'Dwa przystanki i data, a rozkład odpowiada. Nic nie zapisuje się, dopóki nie wybierzesz.',
  'transports.connection.empty':
    'Nie znaleziono połączenia między tymi przystankami w tym dniu. Spróbuj sąsiedniej stacji albo poszerz filtr środków.',
  'transports.connection.credit': 'Dane rozkładowe od',
  'transports.connection.searchFailed': 'Wyszukiwanie się nie odbyło',
  'transports.connection.searchFailedBody': 'Spróbuj za chwilę.',
  'transports.connection.saved': 'Połączenie zapisane',
  'transports.connection.replaced': 'Trasa zastąpiona',
  'transports.connection.replacedBody':
    'Kod rezerwacji i miejsce zostają bez zmian.',
  'transports.connection.saveFailed': 'Połączenie nie zostało zapisane',
  'transports.connection.saveError': 'To się nie zapisało',
  'transports.connection.fromHint':
    'Wybierz przystanek — rozkładu pytasz gdzie, a nie jak się nazywa.',
  'transports.connection.toHint': 'Wybierz przystanek z katalogu.',
  'transports.connection.timeHint':
    'Rozkład odpowiada kilkoma najbliższymi odjazdami, więc to decyduje którymi.',
  'transports.connection.onlyModes': 'Tylko te środki',
  'transports.connection.searching': 'Przeszukuję rozkłady',
  'transports.connection.search': 'Szukaj połączeń',
  'transports.connection.title': 'Z {from} do {to}',
  'transports.status.idea': 'Pomysł',
  'transports.status.pending': 'Oczekuje',
  'transports.status.confirmed': 'Potwierdzony',
  'transports.status.completed': 'Zrobiony',
  'transports.status.cancelled': 'Odwołany',
  'transports.end.fromAirport': 'Wylot z',
  'transports.end.toAirport': 'Przylot do',
  'transports.end.fromPort': 'Wypłynięcie z',
  'transports.end.toPort': 'Przypłynięcie do',
  'transports.end.fromStation': 'Odjazd z',
  'transports.end.toStation': 'Przyjazd do',
  'transports.end.from': 'Skąd',
  'transports.end.to': 'Dokąd',
  'transports.end.pickUp': 'Odbiór',
  'transports.end.dropOff': 'Zwrot',
  'transports.end.departureDay': 'Dzień wyjazdu',
  'transports.end.arrivalDay': 'Dzień przyjazdu',
  'transports.end.pickUpDay': 'Dzień odbioru',
  'transports.end.returnDay': 'Dzień zwrotu',
  'transports.dayNumber': 'Dzień {n}',
  'transports.error.titleEmpty':
    'Nadaj temu przejazdowi nazwę, którą rozpoznasz na liście.',
  'transports.error.date': 'Datę zapisuje się jako RRRR-MM-DD.',
  'transports.error.time':
    'Godzinę zapisuje się jako GG:MM w formacie 24-godzinnym.',
  'transports.error.departureNeedsDate':
    'Godzina odjazdu potrzebuje dnia, w którym wypada.',
  'transports.error.arrivalNeedsDate':
    'Godzina przyjazdu potrzebuje dnia, w którym wypada.',
  'transports.error.code': 'Kod ma od 2 do 8 liter lub cyfr.',
  'transports.error.distance': 'Odległość to liczba kilometrów, do 100 000.',
  'transports.error.arrivesBeforeDeparts':
    'Ten przejazd przyjeżdża przed odjazdem.',
  'transports.error.timingHint':
    'Przesuń jedną z godzin, żeby ten przejazd dało się złapać.',
  'transports.error.arrivalDayBeforeDeparture':
    'Dzień przyjazdu wypada przed dniem wyjazdu.',
  'transports.error.returnDayBeforePickUp':
    'Dzień zwrotu wypada przed dniem odbioru.',
  'transports.field.noDay': 'Jeszcze bez dnia',
  'transports.fill.legend': 'Jak to wypełnić',
  'transports.fill.manual': 'Wpisz samodzielnie',
  'transports.fill.searchAgain': 'Szukaj ponownie',
  'transports.fill.search': 'Szukaj połączeń',
  'transports.chain.unsplit': 'Złóż z powrotem w jedną podróż',
  'transports.field.arrivalDayHint':
    'Podróż, która ląduje następnego ranka, mówi to tutaj.',
  'transports.chain.splitHint':
    'Przesiadka po drodze? Zapisz każdą część z własnym numerem kursu, peronem, miejscem i godzinami.',
  'transports.chain.split': 'Podziel na odcinki',
  'transports.chain.stopNumber': 'przystanek {n}',
  'transports.chain.change': 'Przesiadka {n}',
  'transports.chain.removeStation': 'Usuń {label}',
  'transports.chain.findStation': 'Znajdź lotnisko lub stację',
  'transports.chain.findStationFor': 'Znajdź lotnisko lub stację dla {label}',
  'transports.chain.findPlaceholder': 'WAW, Okęcie, Warszawa…',
  'transports.chain.findEmpty':
    'Brak dopasowania — wpisz przystanek samodzielnie poniżej.',
  'transports.chain.stopLabel': 'Przystanek',
  'transports.chain.stopPlaceholder': 'Kraków Główny',
  'transports.chain.timezoneHint': 'Według którego zegara idzie ten przystanek',
  'transports.chain.timezoneAt': 'Strefa czasowa w {label}',
  'transports.chain.timezonePlaceholder': 'Nie podano',
  'transports.chain.timezoneSearch': 'Tokio, Lizbona, UTC…',
  'transports.chain.acrossClocks': '{gap} między dwoma zegarami',
  'transports.chain.addStopAfter': 'Dodaj przystanek po {label}',
  'transports.chain.servicePlaceholder': 'IC 3100 Tatry',
  'transports.chain.leaves': 'Odjazd z {label}',
  'transports.chain.reaches': 'Przyjazd do {label}',
  'transports.chain.dayOfLeg': '{label} odcinka {n}',
  'transports.chain.formError': 'Tego łańcucha nie da się zapisać',
  'transports.chain.atCap':
    'Łańcuch mieści najwyżej {max} odcinków — to granica tego, co udźwignie jeden zapis, a nie tego, ile przesiadek może mieć podróż.',
  'transports.chain.hint':
    'Dodaj przystanek na dowolnym odcinku, żeby zapisać przesiadkę; każdy odcinek trzyma własny numer pociągu, peron i miejsce.',
  'transports.field.timezone': 'Strefa czasowa',
  'transports.field.platform': 'Peron',
  'transports.chain.legNumber': 'Odcinek {n}',
  'transports.chain.platform': 'Peron {value}',
  'transports.chain.seat': 'Miejsce {value}',
  'transports.chain.error.stopName':
    'Każdy przystanek potrzebuje nazwy — to tutaj się przesiadasz.',
  'transports.chain.error.stopNameLong':
    'Nazwa przystanku musi mieć mniej niż 200 znaków.',
  'transports.chain.error.timezone': 'Wybierz strefę czasową z listy.',
  'transports.chain.error.tooManyLegs': 'Trasa mieści najwyżej {max} odcinków.',
  'transports.bookingRefFor': 'numer rezerwacji dla: {title}',
  'transports.doorToDoor': 'To {gap} od drzwi do drzwi.',
  'transports.title.fromTo': '{operator} z {from} do {to}',
  'transports.title.from': '{operator} z {from}',
  'transports.title.to': '{operator} do {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Brak godzin do porównania',
  'transports.junction.unknown.detail':
    'Dodaj datę i godzinę do obu przejazdów, a ta przesiadka zostanie sprawdzona.',
  'transports.junction.impossible.headline':
    'Odjeżdża {gap} przed przyjazdem poprzedniego przejazdu',
  'transports.junction.impossible.detail':
    '„{to}” odjeżdża przed przyjazdem „{from}”, więc nie da się złapać obu. Przesuń jeden z nich.',
  'transports.junction.tight.headline': '{gap} na przesiadkę',
  'transports.junction.tight.detail':
    'Na {mode} zwykle trzeba około {required}. Tu jest ciasno.',
  'transports.junction.tight.detailAt':
    'Na {mode} zwykle trzeba około {required} w {place}. Tu jest ciasno.',
  'transports.junction.ok.headline': '{gap} przerwy',
  'transports.junction.ok.detail':
    'Przyjazd do {landing}, ale następny przejazd odjeżdża z {boarding} — trzeba się przemieścić.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Notatka udostępniona',
  'collab.note.toast.sharedBody': 'Wszyscy na wyjeździe już ją widzą.',
  'collab.note.toast.shareFailed': 'Notatka nie została udostępniona',
  'collab.note.toast.updated': 'Notatka zaktualizowana',
  'collab.note.toast.updateFailed': 'Notatka nie została zaktualizowana',
  'collab.note.dialog.editTitle': 'Edytuj tę notatkę',
  'collab.note.dialog.addTitle': 'Nowa wspólna notatka',
  'collab.note.dialog.body':
    'Polecane restauracje, zasady wizowe, kod do drzwi — wszystko, co cały wyjazd musi pamiętać, w jednym miejscu.',
  'collab.note.field.title': 'Tytuł',
  'collab.note.field.titlePlaceholder': 'Kod do drzwi',
  'collab.note.field.body': 'Treść',
  'collab.note.field.bodyPlaceholder':
    '4821, potem klawisz krzyżyka. Skrzynka na klucze jest po lewej od drzwi.',
  'collab.note.field.categoryHint': 'Grupuje tablicę pod filtrem. Opcjonalnie.',
  'collab.note.field.categoryPlaceholder': 'Logistyka',
  'collab.note.field.pin': 'Przypnij na górze tablicy',
  'collab.note.field.pinHint':
    'Przypięte notatki idą pierwsze, cokolwiek dojdzie później.',
  'collab.note.action.saving': 'Zapisywanie notatki',
  'collab.note.action.save': 'Zapisz notatkę',
  'collab.note.action.share': 'Udostępnij notatkę',
  'collab.poll.toast.opened': 'Sonda otwarta',
  'collab.poll.toast.openedBody': 'Wszyscy na wyjeździe mogą już głosować.',
  'collab.poll.toast.openFailed': 'Sonda nie została otwarta',
  'collab.poll.dialog.addTitle': 'Nowa sonda',
  'collab.poll.field.question': 'Pytanie',
  'collab.poll.field.questionPlaceholder': 'Gdzie jemy ostatniego wieczoru?',
  'collab.poll.field.optionsLegend': 'Opcje',
  'collab.poll.field.option': 'Opcja {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Jeszcze jedna opcja',
  'collab.poll.action.addOption': 'Dodaj opcję',
  'collab.poll.action.removeOption': 'Usuń opcję {n}',
  'collab.poll.field.multi': 'Pozwól wybrać więcej niż jedno',
  'collab.poll.field.multiHint':
    'Wyłączone znaczy jeden głos na osobę, a zmiana zdania go przenosi.',
  'collab.poll.action.opening': 'Otwieranie sondy',
  'collab.poll.action.open': 'Otwórz sondę',
  'collab.poll.error.tooFew':
    'Sonda potrzebuje co najmniej dwóch rzeczy do wyboru.',
  'collab.poll.error.duplicate':
    'Dwie opcje mówią to samo. Nadaj każdej własne brzmienie.',
  'collab.presence.viewingNow': 'oglądają teraz',
  'collab.presence.unnamed': 'Członek bez nazwy',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} otwarta karta',
    few: '{name} — {count} otwarte karty',
    many: '{name} — {count} otwartych kart',
    other: '{name} — {count} otwartej karty',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Zgoda',
  'collab.reaction.love': 'Podoba mi się',
  'collab.reaction.funny': 'Zabawne',
  'collab.reaction.celebrate': 'Świętujemy',
  'collab.reaction.thanks': 'Dziękuję',
  'collab.reaction.looking': 'Patrzę',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, w tym Ty',
  'collab.thread.today': 'Dzisiaj',
  'collab.thread.emptyBody':
    'Wszyscy uczestnicy tej podróży mają wspólny wątek. Podjęte tu decyzje zostają przy podróży, zamiast ginąć w czatach grupowych.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Napisz jako pierwszy',
  'collab.thread.loadOlder': 'Wczytaj wcześniejsze wiadomości',
  'collab.thread.loadingOlder': 'Wczytywanie wcześniejszych wiadomości',
  'collab.thread.loadOlderFailed':
    'Nie udało się wczytać wcześniejszych wiadomości',
  'collab.thread.retry': 'Spróbuj ponownie',
  'collab.thread.start': 'Tu zaczyna się rozmowa',
  'collab.thread.loadedEarlier': {
    one: 'Wczytano {earlier} wcześniejszą wiadomość',
    few: 'Wczytano {earlier} wcześniejsze wiadomości',
    many: 'Wczytano {earlier} wcześniejszych wiadomości',
    other: 'Wczytano {earlier} wcześniejszej wiadomości',
  },
  'collab.thread.newFrom': 'Nowa wiadomość od {name}',
  'collab.thread.newMany': {
    one: '{new} nowa wiadomość',
    few: '{new} nowe wiadomości',
    many: '{new} nowych wiadomości',
    other: '{new} nowej wiadomości',
  },
  'collab.toast.reactionFailed': 'Reakcja nie zapisała się',
  'collab.toast.messageDeleted': 'Wiadomość usunięta',
  'collab.toast.deleteFailed': 'Wiadomość nie została usunięta',
  'collab.toast.notSent': 'Nie wysłano',
  'collab.toast.notSentBody':
    'Nie udało się wysłać wiadomości. Spróbuj za chwilę.',
  'collab.toast.messageUpdated': 'Wiadomość zaktualizowana',
  'collab.toast.editFailed': 'Zmiana nie zapisała się',
  'collab.message.deleteTitle': 'Usunąć tę wiadomość?',
  'collab.message.deleteBody':
    'Tekst znika z wątku. Odpowiedzi na nią zostają na swoim miejscu.',
  'collab.message.delete': 'Usuń wiadomość',
  'collab.message.reply': 'Odpowiedz',
  'collab.message.menuEdit': 'Edytuj wiadomość…',
  'collab.message.react': 'Zareaguj na tę wiadomość',
  'collab.message.edited': 'edytowano',
  'collab.message.actionsFor': 'Działania dla wiadomości od: {name}',
  'collab.compose.editingYours': 'Edytujesz swoją wiadomość',
  'collab.compose.replyingTo': 'Odpowiadasz: {name}',
  'collab.compose.cancelReply': 'Anuluj odpowiedź',
  'collab.compose.cancelEdit': 'Anuluj edycję',
  'collab.compose.placeholder': 'Napisz do wyjazdu',
  'collab.compose.placeholderText': 'Napisz coś do grupy…',
  'collab.compose.editPlaceholder': 'Edytuj swoją wiadomość',
  'collab.compose.editPlaceholderText': 'Zmień to, co napisałeś…',
  'collab.compose.send': 'Wyślij wiadomość',
  'collab.compose.savingEdit': 'Zapisywanie zmiany',
  'collab.compose.save': 'Zapisz',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Naciśnij Enter, aby wysłać, lub Shift i Enter, aby dodać nowy wiersz.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Naciśnij Escape, aby anulować.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Użyj przycisku wysyłania, aby wysłać wiadomość.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Spróbuj ponownie',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Twoje zmiany nadal są w polu tekstowym. Sprawdź połączenie i spróbuj ponownie.',
  'collab.hint.sends': 'wysyła',
  'collab.hint.addsLine': 'dodaje wiersz',
  'collab.hint.cancels': 'anuluje',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Notatka usunięta',
  'collab.toast.noteRemoveFailed': 'Notatka nie została usunięta',
  'collab.notes.empty.title': 'Brak wspólnych notatek',
  'collab.notes.empty.body':
    'Polecane restauracje, zasady wizowe, kod do drzwi — wszystko, co cały wyjazd musi pamiętać.',
  'collab.notes.empty.action': 'Napisz pierwszą notatkę',
  'collab.note.menu.edit': 'Edytuj notatkę…',
  'collab.note.menu.unpin': 'Odepnij',
  'collab.note.menu.pin': 'Przypnij na górze',
  'collab.note.remove': 'Usuń notatkę',
  'collab.note.removeBody': 'Notatka zniknie z tablicy wszystkim na wyjeździe.',
  'collab.note.new': 'Nowa notatka',
  'collab.poll.toast.voteFailed': 'Twój głos nie zapisał się',
  'collab.poll.toast.voteFailedBody': 'Wynik pozostaje bez zmian.',
  'collab.poll.toast.closed': 'Sonda zamknięta',
  'collab.poll.toast.closeFailed': 'Sonda nie została zamknięta',
  'collab.poll.toast.removed': 'Sonda usunięta',
  'collab.poll.toast.removeFailed': 'Sonda nie została usunięta',
  'collab.polls.heading': 'Sondy',
  'collab.polls.empty.title': 'Brak otwartych sond',
  'collab.polls.empty.body':
    'Kiedy grupa nie może się dogadać co do restauracji, poddaj to pod głosowanie i pozwól, żeby odpowiedź rozstrzygnęła się sama.',
  'collab.polls.empty.action': 'Zapytaj grupę',
  'collab.poll.menu.close': 'Zamknij sondę',
  'collab.poll.remove': 'Usuń sondę',
  'collab.poll.removeTitle': 'Usunąć tę sondę?',
  'collab.poll.actionsFor': 'Działania dla sondy „{question}”',
  'collab.badge.pinned': 'Przypięta',
  'collab.badge.closed': 'Zamknięta',
  'collab.badge.open': 'Otwarta',
  'collab.badge.multi': 'Wybór wielu',
  'collab.badge.leading': 'Prowadzi',
  'collab.poll.removeBody': {
    one: '„{question}” i jej {count} głos znikną wszystkim.',
    few: '„{question}” i jej {count} głosy znikną wszystkim.',
    many: '„{question}” i jej {count} głosów zniknie wszystkim.',
    other: '„{question}” i jej {count} głosu zniknie wszystkim.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} z {count} głosu',
    few: '{label} — {votes} z {count} głosów',
    many: '{label} — {votes} z {count} głosów',
    other: '{label} — {votes} z {count} głosu',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} z {count} głosu, w tym Twój',
    few: '{label} — {votes} z {count} głosów, w tym Twój',
    many: '{label} — {votes} z {count} głosów, w tym Twój',
    other: '{label} — {votes} z {count} głosu, w tym Twój',
  },
  'collab.poll.voteCount': {
    one: '{count} głos',
    few: '{count} głosy',
    many: '{count} głosów',
    other: '{count} głosu',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Nie udało się wczytać plików',
  'files.page.empty': 'Nie ma jeszcze załączników',
  'files.page.summary': '{files} · {size} w tej podróży',
  'files.page.thisTrip': 'Ta podróż',
  'files.page.workspaceStorage': 'Miejsce w obszarze roboczym',
  'files.page.photosCaption': 'Obrazy z tej podróży',
  'files.page.documents': 'Bilety i paragony',
  'files.page.documentsCaption': 'Gotowe do kontroli granicznej i rozliczeń',
  'files.count.filtered': '{shown} z {total}',
  'files.storage.meter': '{used} z {limit}',
  'files.storage.meterUnlimited': '{used} z nieograniczonego limitu',
  'files.storage.ofLimit': 'z {limit}',
  'files.storage.percentUsed': 'Wykorzystano {percent}%',
  'files.storage.unlimited': 'bez limitu',
  'files.error.missingTripFile': 'Tego pliku nie ma w tej podróży.',
  'files.error.missingCopy': 'Brakuje zapisanej kopii tego pliku.',
  'files.reject.empty': 'Plik „{name}” jest pusty, więc nie ma czego zapisać.',
  'files.reject.tooLarge':
    'Plik „{name}” zajmuje {size}. Limit na plik to {limit}.',
  'files.reject.unsupportedType':
    'Obszar roboczy nie obsługuje typu pliku „{name}”. Spróbuj dodać PDF, obraz, dokument lub plik kalendarza.',
  'files.reject.quota':
    'Zapisanie pliku „{name}” wymaga {size}, a z {limit} w Twoim planie zostało tylko {remaining}. Usuń plik lub przejdź na wyższy plan.',
  'files.count.attached': {
    one: '{count} plik',
    few: '{count} pliki',
    many: '{count} plików',
    other: '{count} pliku',
  },
  'files.kind.document': 'Dokument',
  'files.kind.photo': 'Zdjęcie',
  'files.kind.ticket': 'Bilet',
  'files.kind.receipt': 'Paragon',
  'files.kind.map': 'Mapa',
  'files.kind.other': 'Inne',
  'files.kindChoice.ticket': 'Bilet lub przepustka',
  'files.kindChoice.map': 'Mapa lub trasa',
  'files.toast.removed': 'Plik usunięty',
  'files.toast.removeFailed': 'Plik nie został usunięty',
  'files.toast.downloadFailed': 'Pobieranie nie ruszyło',
  'files.toast.gone': 'Ten plik nie jest już dostępny w tej karcie.',
  'files.toast.uploadFailed': 'Wysyłanie nie powiodło się. Spróbuj ponownie.',
  'files.toast.updated': 'Plik zaktualizowany',
  'files.toast.updateFailed': 'Plik nie został zaktualizowany',
  'files.storage.full': 'W tej przestrzeni skończyło się miejsce',
  'files.storage.used':
    'Zajęte {used} z {limit}. Usuń plik poniżej albo przejdź na wyższy plan, zanim dodasz cokolwiek jeszcze.',
  'files.storage.perFile': 'do {size} każdy',
  'files.action.add': 'Dodaj pliki',
  'files.action.choose': 'Wybierz pliki',
  'files.action.upload': 'Wyślij pliki',
  'files.places.title': 'Plik miejsc',
  'files.places.description':
    'Pobierz miejsca z tej podróży jako GeoJSON lub GPX. GPX zawiera tylko miejsca z prawidłowymi współrzędnymi; GeoJSON zachowuje wszystkie miejsca.',
  'files.places.action': 'Pobierz miejsca (.geojson)',
  'files.places.gpxAction': 'Pobierz miejsca (.gpx)',
  'files.places.gpxDone':
    'Pobrano GPX. Pominięte miejsca bez prawidłowych współrzędnych: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'Pobrano GPX bez punktów. Pominięto wszystkie miejsca z powodu braku prawidłowych współrzędnych: {formattedCount}.',
  'files.places.empty': 'Dodaj miejsca do tej podróży, aby je pobrać.',
  'files.places.error':
    'Nie udało się przygotować pliku miejsc. Spróbuj ponownie.',
  'files.places.pending': 'Przygotowywanie pliku miejsc…',
  'files.places.done': 'Pobrano plik miejsc.',
  'files.calendar.live.action': 'Aktualizowany link kalendarza',
  'files.calendar.live.title': 'Aktualizowany link kalendarza',
  'files.calendar.warning':
    'Każdy z tym linkiem może bez konta odczytać miejsca, godziny, adresy i notatki tej podróży. Chroń go jak hasło.',
  'files.calendar.enable.action': 'Utwórz link',
  'files.calendar.link.once':
    'Skopiuj go teraz - pokazujemy go tylko raz. Jeśli go zgubisz, utwórz nowy link; stary przestanie działać.',
  'files.calendar.link.address': 'Adres linku',
  'files.calendar.link.copy': 'Kopiuj link',
  'files.calendar.link.copied': 'Link skopiowany',
  'files.calendar.link.copyFailed':
    'Nie udało się skopiować. Zaznacz adres i skopiuj go samodzielnie.',
  'files.calendar.link.open': 'Otwórz w aplikacji kalendarza',
  'files.calendar.link.google': 'Dodaj do Kalendarza Google',
  'files.calendar.link.outlook': 'Dodaj do Outlooka',
  'files.calendar.link.done': 'Gotowe',
  'files.calendar.link.stays':
    'Numery potwierdzeń, ceny i pliki pozostają w planned.travel.',
  'files.calendar.freshness':
    'Aplikacje kalendarza mogą pokazać zmianę po kilku godzinach, czasem później.',
  'files.calendar.state.on': 'Link kalendarza jest włączony',
  'files.calendar.state.lastFetched':
    'Kalendarz ostatnio sprawdził ten link {when}',
  'files.calendar.state.neverFetched': 'Jeszcze nie pobrano',
  'files.calendar.rotate.action': 'Utwórz nowy link',
  'files.calendar.rotate.confirmTitle': 'Utworzyć nowy link?',
  'files.calendar.rotate.confirmBody':
    'Stary link przestanie teraz działać. Kalendarze, które go używają, przestaną się aktualizować, dopóki nie podasz im nowego linku.',
  'files.calendar.rotate.busy': 'Tworzenie nowego linku…',
  'files.calendar.error.rotate':
    'Nie udało się potwierdzić utworzenia nowego linku. Poniżej widać aktualny stan; w razie potrzeby spróbuj ponownie.',
  'files.calendar.rotate.confirm': 'Utwórz nowy link',
  'files.calendar.off.action': 'Wyłącz',
  'files.calendar.off.confirmTitle': 'Wyłączyć ten link kalendarza?',
  'files.calendar.off.confirmBody':
    'Link przestanie działać od razu. Kalendarze zachowają pobrane wydarzenia, ale przestaną je aktualizować.',
  'files.calendar.off.confirm': 'Wyłącz',
  'files.calendar.off.busy': 'Wyłączanie…',
  'files.calendar.closeGuard.title': 'Zamknąć bez kopiowania linku?',
  'files.calendar.closeGuard.body':
    'Nie możemy pokazać go ponownie. Trzeba będzie utworzyć nowy.',
  'files.calendar.closeGuard.confirm': 'Zamknij mimo to',
  'files.calendar.closeGuard.cancel': 'Pozostaw otwarte',
  'files.calendar.error.enable':
    'Nie udało się potwierdzić utworzenia linku. Poniżej jest aktualny stan. Jeśli link jest włączony, ale go nie widzisz, wyłącz go i utwórz ponownie.',
  'files.calendar.error.off':
    'Nie udało się potwierdzić wyłączenia linku. Poniżej jest aktualny stan; w razie potrzeby spróbuj ponownie.',
  'files.calendar.error.load':
    'Nie udało się sprawdzić linku kalendarza tej podróży. Spróbuj ponownie.',
  'files.calendar.retry': 'Spróbuj ponownie',
  'files.calendar.off.confirmBodyUnused':
    'Nikt jeszcze nie użył tego linku. Przestanie działać od razu.',
  'files.calendar.link.fallback':
    'Jeśli nie możesz dodać go na telefonie, otwórz tę stronę na komputerze.',
  'files.calendar.link.newTab': 'otwiera się w nowej karcie',
  'files.calendar.title': 'Kalendarz',
  'files.calendar.description':
    'Przenieś tę podróż do aplikacji kalendarza, której już używasz.',
  'files.calendar.download.action': 'Pobierz plik kalendarza (.ics)',
  'files.calendar.download.hint':
    'Migawka podróży w obecnym stanie. Nie aktualizuje się.',
  'files.calendar.undated':
    'Ta podróż nie ma jeszcze dat, więc pojawią się tylko rezerwacje i przejazdy z datą.',
  'files.calendar.download.error':
    'Nie udało się przygotować pliku. Spróbuj ponownie.',
  'files.calendar.timesNote':
    'Przejazdy ze strefą czasową pokazują się w tym samym momencie na całym świecie. Reszta pokazuje się o zaplanowanej godzinie zegarowej, gdziekolwiek jest Twój kalendarz.',
  'files.drop.active': 'Upuść, aby wysłać',
  'files.drop.pasteHint': 'wkleja skopiowany obraz lub zrzut ekranu',
  'files.reject.blockedType':
    '„{name}” nie został dodany: pliki XML i skompresowane SVG nie są tu przechowywane, ze względów bezpieczeństwa. Zapisz go jako PDF lub obraz i dodaj to zamiast niego.',
  'files.drop.idle': 'Przeciągnij pliki tutaj',
  'files.empty.title': 'Brak plików na tym wyjeździe',
  'files.empty.body':
    'Wszystko, czego inaczej szukałbyś w skrzynce przy stanowisku odprawy, jest tutaj, przy wyjeździe, którego dotyczy.',
  'files.empty.hint':
    'Karty pokładowe, potwierdzenia hoteli, bilety, dokumenty ubezpieczenia i paragony, które potwierdzają wydatki.',
  'files.heading': 'Załączniki',
  'files.tableCaption': 'Pliki dołączone do tego wyjazdu',
  'files.menu.download': 'Pobierz',
  'files.menu.rename': 'Zmień nazwę i opis…',
  'files.menu.remove': 'Usuń plik',
  'files.remove.body':
    'Plik zostanie skasowany z magazynu i z tego wyjazdu, a {size} się zwolni. Tego nie da się cofnąć.',
  'files.queue.clear': 'Wyczyść zakończone',
  'files.column.file': 'Plik',
  'files.column.size': 'Rozmiar',
  'files.column.addedBy': 'Dodane przez',
  'files.column.when': 'Kiedy',
  'files.status.uploaded': 'Wysłany',
  'files.status.failed': 'Nieudany',
  'files.status.cancelled': 'Anulowany',
  'files.status.uploading': 'Wysyłanie',
  'files.status.waiting': 'Oczekuje',
  'files.error.nameEmpty': 'Plik potrzebuje nazwy, po której go znajdziesz.',
  'files.field.kindHint':
    'Decyduje, pod którym filtrem stoi i jaką dostaje ikonę.',
  'files.field.kindAria': 'Rodzaj pliku',
  'files.field.description': 'Opis',
  'files.field.descriptionPlaceholder':
    'Polisa ubezpieczeniowa — obejmuje całą grupę, numer do zgłoszeń na stronie 2.',
  'files.dialog.title': 'Szczegóły pliku',
  'files.action.saving': 'Zapisywanie pliku',
  'files.action.save': 'Zapisz szczegóły',
  'files.queue.someFailed': {
    one: '{count} plik nie został wysłany. Powód jest przy każdym wierszu — nic innego z partii to nie dotknęło.',
    few: '{count} pliki nie zostały wysłane. Powód jest przy każdym wierszu — nic innego z partii to nie dotknęło.',
    many: '{count} plików nie zostało wysłanych. Powód jest przy każdym wierszu — nic innego z partii to nie dotknęło.',
    other:
      '{count} pliku nie zostało wysłane. Powód jest przy każdym wierszu — nic innego z partii to nie dotknęło.',
  },

  'files.action.cancelUploadOf': 'Anuluj wysyłanie: {name}',
  'files.action.dismissOf': 'Odrzuć: {name}',
  'files.status.downloadingOf': 'Pobieranie: {name}',
  'files.status.uploadingOf': 'Wysyłanie: {name}',
  'files.status.uploadingCount': {
    one: 'Wysyłanie {count} pliku',
    few: 'Wysyłanie {count} plików',
    many: 'Wysyłanie {count} plików',
    other: 'Wysyłanie {count} pliku',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - wygenerowano {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Eksport gotowy: {title}',
  'files.export.email.body': {
    one: 'Eksport podróży {title} jest gotowy. Będzie dostępny przez {count} dzień.',
    few: 'Eksport podróży {title} jest gotowy. Będzie dostępny przez {count} dni.',
    many: 'Eksport podróży {title} jest gotowy. Będzie dostępny przez {count} dni.',
    other:
      'Eksport podróży {title} jest gotowy. Będzie dostępny przez {count} dnia.',
  },
  'files.export.email.action': 'Przejdź do eksportu',
  'files.export.email.text': '{body}\n\n{limit}\n\nPrzejdź do eksportu: {url}',
  'files.export.limit': {
    one: 'Podróż zachowuje {count} najnowszy eksport.',
    few: 'Podróż zachowuje {count} najnowsze eksporty.',
    many: 'Podróż zachowuje {count} najnowszych eksportów.',
    other: 'Podróż zachowuje {count} najnowszego eksportu.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Eksport podróży',
  'files.export.description':
    'Drukowalna kopia podróży: dni, przystanki, rezerwacje, transport i noclegi. Przekaż ją komuś, kto nie ma konta.',
  'files.export.kept': {
    one: 'Każdy eksport jest przechowywany przez {count} dzień.',
    few: 'Każdy eksport jest przechowywany przez {count} dni.',
    many: 'Każdy eksport jest przechowywany przez {count} dni.',
    other: 'Każdy eksport jest przechowywany przez {count} dnia.',
  },
  'files.export.empty.title': 'Brak eksportów',
  'files.export.empty.body':
    'Zrób drukowalną kopię podróży, żeby wysłać ją komuś, kto nie ma konta.',
  'files.export.empty.bodyViewer':
    'Eksport może zrobić właściciel lub edytor podróży.',
  'files.export.format.pdf': 'Plik PDF',
  'files.export.format.html': 'Strona do druku',
  'files.export.artifact': 'Eksport podróży, {date}',
  'files.export.download': 'Pobierz',
  'files.export.downloadLabelPdf': 'Pobierz PDF utworzony {date}',
  'files.export.downloadLabelHtml': 'Pobierz stronę do druku utworzoną {date}',
  'files.export.error.list': 'Lista eksportów się nie wczytała.',
  'files.export.retry': 'Spróbuj ponownie',
  'files.export.error.missing':
    'Ten eksport nie jest już przechowywany. Wyeksportuj podróż jeszcze raz.',
  'files.export.error.missingViewer': 'Ten eksport nie jest już przechowywany.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Wysyłanie anulowane.',
  'files.error.badAnswer':
    'Serwer odesłał odpowiedź, której ta przeglądarka nie odczytała.',
  'files.error.connection':
    'Połączenie zerwało się w trakcie wysyłania. Sprawdź sieć i spróbuj ponownie.',
  'files.error.timeout': 'Wysyłanie przekroczyło czas. Spróbuj ponownie.',
  'files.error.refused': 'Serwer odrzucił wysyłkę ({status}).',
  'files.error.downloadShape':
    'Pobieranie wróciło w formie, której nie umiemy zapisać.',
  'files.error.downloadFailed': 'Pobieranie nie powiodło się ({status}).',
  'files.toast.uploadedOne': 'Plik wysłany',
  'files.toast.uploadedManyBody': 'Doszło {size} do tego wyjazdu.',
  'files.toast.failedOne': 'Ten plik nie został wysłany',
  'files.toast.failedManyBody': 'Przy każdym wierszu poniżej jest powód.',
  'files.error.tooMany': {
    one: 'Naraz można dodać tylko {count} plik, więc „{name}” został pominięty. Wrzuć go jeszcze raz osobno.',
    few: 'Naraz można dodać tylko {count} pliki, więc „{name}” został pominięty. Wrzuć go jeszcze raz osobno.',
    many: 'Naraz można dodać tylko {count} plików, więc „{name}” został pominięty. Wrzuć go jeszcze raz osobno.',
    other:
      'Naraz można dodać tylko {count} pliku, więc „{name}” został pominięty. Wrzuć go jeszcze raz osobno.',
  },
  'files.toast.uploadedMany': {
    one: 'Wysłano {count} plik',
    few: 'Wysłano {count} pliki',
    many: 'Wysłano {count} plików',
    other: 'Wysłano {count} pliku',
  },
  'files.toast.failedMany': {
    one: '{count} plik nie został wysłany',
    few: '{count} pliki nie zostały wysłane',
    many: '{count} plików nie zostało wysłanych',
    other: '{count} pliku nie zostało wysłane',
  },

  'files.export.request': 'Eksportuj podróż',
  'files.export.includeReferences': 'Dołącz kody potwierdzeń',
  'files.export.includeReferencesHint':
    'Nie zaznaczaj, jeśli wyślesz plik komuś spoza swojej przestrzeni.',
  'files.export.pending':
    'Przygotowujemy eksport. Możesz opuścić tę stronę; gotowy plik pojawi się na liście.',
  'files.export.slow':
    'Trwa to dłużej niż zwykle. Gotowy plik pojawi się tutaj. Jeśli się nie pojawi, wyeksportuj ponownie.',
  'files.export.refresh': 'Odśwież',
  'files.export.ready': 'Eksport jest gotowy',
  'files.export.quota': {
    one: 'Miesięczny limit eksportów w tej przestrzeni wynosi {count} i został wykorzystany. Licznik odnowi się {date}.',
    few: 'Miesięczny limit eksportów w tej przestrzeni wynosi {count} i został wykorzystany. Licznik odnowi się {date}.',
    many: 'Miesięczny limit eksportów w tej przestrzeni wynosi {count} i został wykorzystany. Licznik odnowi się {date}.',
    other:
      'Miesięczny limit eksportów w tej przestrzeni wynosi {count} i został wykorzystany. Licznik odnowi się {date}.',
  },
  'files.export.error.request': 'Nie rozpoczęto eksportu',
  'files.export.error.requestBody':
    'Ta próba nie została naliczona. Spróbuj ponownie za chwilę.',
  'files.export.doc.overview': 'Przegląd',
  'files.export.doc.timezone': 'Strefa czasowa',
  'files.export.doc.days': 'Dni',
  'files.export.doc.day': {
    one: 'Dzień {count} - {date}',
    few: 'Dzień {count} - {date}',
    many: 'Dzień {count} - {date}',
    other: 'Dzień {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'Dzień {count}',
    few: 'Dzień {count}',
    many: 'Dzień {count}',
    other: 'Dzień {count}',
  },
  'files.export.doc.dayEmpty': 'Nie ma jeszcze planów.',
  'files.export.doc.reservations': 'Rezerwacje',
  'files.export.doc.transport': 'Środki transportu',
  'files.export.doc.reference': 'Nr potw. {code}',
  'files.export.doc.route': '{from} do {to}',
  'files.export.doc.stays': 'Gdzie nocujemy',
  'files.export.doc.nights': {
    one: 'Liczba nocy: {count}',
    few: 'Liczba nocy: {count}',
    many: 'Liczba nocy: {count}',
    other: 'Liczba nocy: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Nie wszystkie dni mieszczą się w dokumencie. Liczba pokazanych dni od początku: {count}.',
    few: 'Nie wszystkie dni mieszczą się w dokumencie. Liczba pokazanych dni od początku: {count}.',
    many: 'Nie wszystkie dni mieszczą się w dokumencie. Liczba pokazanych dni od początku: {count}.',
    other:
      'Nie wszystkie dni mieszczą się w dokumencie. Liczba pokazanych dni od początku: {count}.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Pokazano od początku: {count} z {total}.',
    few: 'Pokazano od początku: {count} z {total}.',
    many: 'Pokazano od początku: {count} z {total}.',
    other: 'Pokazano od początku: {count} z {total}.',
  },
  'files.export.notify': 'Powiadom mnie e-mailem, gdy będzie gotowy',
  'files.export.viewer':
    'Tylko właściciele i edytorzy mogą tworzyć eksporty. Możesz pobrać istniejące.',
  'files.export.jump': 'Przejdź do eksportów',
  'files.export.fromLink': 'Z Twojego linku',
  'files.export.linkGone':
    'Ten eksport nie jest już przechowywany. Utwórz nowy poniżej.',
  'files.export.allowance': {
    one: 'Wykorzystano {used} z {count} eksportu w tym miesiącu',
    few: 'Wykorzystano {used} z {count} eksportów w tym miesiącu',
    many: 'Wykorzystano {used} z {count} eksportów w tym miesiącu',
    other: 'Wykorzystano {used} z {count} eksportów w tym miesiącu',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} eksport w tym miesiącu',
    few: '{count} eksporty w tym miesiącu',
    many: '{count} eksportów w tym miesiącu',
    other: '{count} eksportów w tym miesiącu',
  },
  'files.export.linkGoneViewer': 'Ten eksport nie jest już przechowywany.',
  'files.calendar.tab.trip': 'Ta podróż',
  'files.calendar.tab.workspace': 'Moje podróże',
  'files.calendar.workspace.warning':
    'Każdy, kto ma ten link, może bez konta odczytać niearchiwalne podróże, w których uczestniczysz w tej przestrzeni: {count} z najpóźniejszymi datami rozpoczęcia. Nowe podróże pojawiają się automatycznie. Chroń link jak hasło.',
  'files.calendar.workspace.nameNote':
    'Ten link pojawi się w kalendarzu jako „planned.travel”. Zmień nazwę, jeśli masz więcej niż jeden.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Limit urlopu {year}',
  'vacay.allowance.daysLeft': {
    one: 'Zostało {value} dzień',
    few: 'Zostało {value} dni',
    many: 'Zostało {value} dni',
    other: 'Zostało {value} dnia',
  },
  'vacay.allowance.daysOver': {
    one: 'Przekroczono o {value} dzień',
    few: 'Przekroczono o {value} dni',
    many: 'Przekroczono o {value} dni',
    other: 'Przekroczono o {value} dnia',
  },
  'vacay.allowance.progress': 'Wykorzystane dni: {used} z {total}',
  'vacay.allowance.tile.days': 'Dni',
  'vacay.allowance.tile.used': 'Wykorzystane',
  'vacay.allowance.tile.carried': 'Przeniesione',
  'vacay.allowance.tile.edit.days': 'Edytuj dni, obecnie {value}',
  'vacay.allowance.input.days': 'Twój limit na rok {year}',
  'vacay.allowance.input.invalid': 'Wpisz liczbę całkowitą od 0 do 365.',
  'vacay.allowance.save': 'Zapisz',
  'vacay.allowance.cancel': 'Anuluj',
  'vacay.allowance.saving': 'Zapisywanie…',
  'vacay.allowance.default.hint':
    'Domyślny limit. Wybierz, aby ustawić własny.',
  'vacay.allowance.saved': 'Limit zapisany.',
  'vacay.allowance.error.days': {
    one: 'Nie udało się zapisać Twojego limitu. Rok {year} nadal pokazuje {value} dzień.',
    few: 'Nie udało się zapisać Twojego limitu. Rok {year} nadal pokazuje {value} dni.',
    many: 'Nie udało się zapisać Twojego limitu. Rok {year} nadal pokazuje {value} dni.',
    other:
      'Nie udało się zapisać Twojego limitu. Rok {year} nadal pokazuje {value} dnia.',
  },
  'vacay.allowance.retry': 'Spróbuj ponownie',
  'vacay.allowance.tile.edit.carried':
    'Edytuj przeniesione dni, obecnie {value}',
  'vacay.allowance.input.carried': 'Dni przeniesione na rok {year}',
  'vacay.allowance.carried.from': 'Przeniesione z roku {year}',
  'vacay.allowance.carried.opening':
    'Przeniesione sprzed roku {year}. Wybierz, aby edytować.',
  'vacay.allowance.carried.off': 'Przenoszenie jest wyłączone',
  'vacay.allowance.carried.wholeDays':
    'Na kolejny rok przechodzą tylko pełne dni; pozostałe pół dnia nie jest przenoszone.',
  'vacay.allowance.error.derived':
    'Dni przeniesione na rok {year} są teraz liczone na podstawie roku {previousYear}, więc nie można ich edytować.',
  'vacay.allowance.error.carried': {
    one: 'Nie udało się zapisać przeniesionych dni. Rok {year} nadal pokazuje {value} dzień.',
    few: 'Nie udało się zapisać przeniesionych dni. Rok {year} nadal pokazuje {value} dni.',
    many: 'Nie udało się zapisać przeniesionych dni. Rok {year} nadal pokazuje {value} dni.',
    other:
      'Nie udało się zapisać przeniesionych dni. Rok {year} nadal pokazuje {value} dnia.',
  },
  'vacay.allowance.superseded': {
    one: 'Dni przeniesione na rok {year} są teraz liczone na podstawie roku {previousYear}. Wpisana wcześniej wartość: {value} dzień.',
    few: 'Dni przeniesione na rok {year} są teraz liczone na podstawie roku {previousYear}. Wpisana wcześniej wartość: {value} dni.',
    many: 'Dni przeniesione na rok {year} są teraz liczone na podstawie roku {previousYear}. Wpisana wcześniej wartość: {value} dni.',
    other:
      'Dni przeniesione na rok {year} są teraz liczone na podstawie roku {previousYear}. Wpisana wcześniej wartość: {value} dnia.',
  },
  'vacay.pending.loading': 'Ładowanie',
  'vacay.error.title': 'Nie udało się wczytać planera urlopów',
  'vacay.year.previous': 'Poprzedni rok',
  'vacay.year.next': 'Następny rok',
  'vacay.settings.open': 'Ustawienia planu urlopów',
  'vacay.settings.title': 'Ustawienia planu urlopów',
  'vacay.settings.description':
    'Jak przenoszone są niewykorzystane dni i ile dni masz domyślnie.',
  'vacay.settings.carryOver': 'Przenoś niewykorzystane dni na następny rok',
  'vacay.settings.carryOver.hint':
    'Wyłączenie ukrywa przeniesione dni, ale ich nie usuwa.',
  'vacay.settings.defaultAllowance': 'Domyślny limit (dni w roku)',
  'vacay.settings.defaultAllowance.hint':
    'Dotyczy lat, w których nie ustawiono własnego limitu.',
  'vacay.settings.save': 'Zapisz ustawienia',
  'vacay.settings.cancel': 'Anuluj',
  'vacay.settings.saved': 'Zapisano ustawienia planu urlopów.',
  'vacay.settings.error':
    'Nie udało się zapisać ustawień planu urlopów. Nic nie zostało zmienione.',
  'collections.page.eyebrow': 'Kolekcja',
  'collections.page.all': 'Wszystkie',
  'collections.page.back': 'Wszystkie kolekcje',
  'collections.page.savedPlaces': {
    one: 'Zapisane miejsca: {count}',
    few: 'Zapisane miejsca: {count}',
    many: 'Zapisane miejsca: {count}',
    other: 'Zapisane miejsca: {count}',
  },
  'collections.page.loadErrorTitle': 'Nie udało się wczytać kolekcji',
  'collections.index.eyebrow': 'Zapisane miejsca',
  'collections.index.title': 'Kolekcje',
  'collections.index.intro':
    'Zachowuj znalezione miejsca, zanim wiesz, do której podróży należą',
  'collections.index.collectionCount': {
    one: '{count} kolekcja',
    few: '{count} kolekcje',
    many: '{count} kolekcji',
    other: '{count} kolekcji',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} zapisane miejsce',
    few: '{count} zapisane miejsca',
    many: '{count} zapisanych miejsc',
    other: '{count} zapisanego miejsca',
  },
  'collections.index.placeCount': {
    one: '{count} miejsce',
    few: '{count} miejsca',
    many: '{count} miejsc',
    other: '{count} miejsca',
  },
  'collections.index.emptyTitle': 'Nie masz jeszcze kolekcji',
  'collections.index.emptyBody':
    'Restauracja polecona przez znajomych, hotel z magazynu, szlak, na który w końcu się wybierzesz. Kolekcje przechowają to wszystko, aż przyda się w podróży.',
  'collections.index.countriesTitle': 'Gdzie się znajdują',
  'collections.index.noCountriesTitle': 'Nie ma jeszcze krajów',
  'collections.index.noCountriesBody':
    'Tutaj pojawią się zapisane miejsca z przypisanym krajem, od kraju z największą liczbą.',
  'collections.index.loadErrorTitle': 'Nie udało się wczytać Twoich kolekcji',
  'collections.status.idea': 'Pomysł',
  'collections.status.shortlisted': 'Na krótkiej liście',
  'collections.status.planned': 'Zaplanowane',
  'collections.status.visited': 'Odwiedzone',
  'collections.status.rejected': 'Odrzucone',
  'collections.sharing.everyone': 'Wszyscy w tym obszarze roboczym',
  'collections.sharing.onlyYou': 'Tylko Ty',
  'collections.sharing.button': 'Zmień, kto widzi tę kolekcję',
  'collections.sharing.title': 'Kto widzi tę kolekcję',
  'collections.sharing.everyone.body':
    'Członkowie mogą przeglądać kolekcję oraz dodawać, edytować i etykietować miejsca. Usunąć je może właściciel lub administrator.',
  'collections.sharing.onlyYou.body':
    'Nikt inny w tym obszarze roboczym nie widzi tej kolekcji ani jej miejsc.',
  'collections.sharing.removers':
    'Tylko właściciel lub administrator może usuwać miejsca i usunąć kolekcję.',
  'collections.sharing.warning': {
    one: '{count} miejsce zapisane przez inną osobę przestanie być dla niej widoczne. Po przywróceniu udostępniania pojawi się znowu.',
    few: '{count} miejsca zapisane przez inne osoby przestaną być dla nich widoczne. Po przywróceniu udostępniania pojawią się znowu.',
    many: '{count} miejsc zapisanych przez inne osoby przestanie być dla nich widocznych. Po przywróceniu udostępniania pojawią się znowu.',
    other:
      '{count} miejsca zapisanego przez inne osoby przestanie być dla nich widoczne. Po przywróceniu udostępniania pojawi się znowu.',
  },
  'collections.sharing.save': 'Zapisz',
  'collections.sharing.saved': 'Zaktualizowano udostępnianie.',
  'collections.sharing.failed':
    'Nie udało się zmienić, kto widzi tę kolekcję. Nic nie zostało zmienione.',
  'collections.sharing.unconfirmed':
    'Nie można potwierdzić zapisu. Sprawdź kolekcję przed ponowieniem.',
  'collections.sharing.loadFailed':
    'Nie udało się wczytać ustawień udostępniania.',
  'collections.page.owner': 'Właściciel: {name}',
  'collections.page.ownerLeft': 'Właściciel: były członek',
  'collections.empty.title': 'Nie ma tu jeszcze zapisanych miejsc',
  'collections.empty.body':
    'Dodaj miejsce samodzielnie albo dodaj miejsca z jednej ze swoich podróży.',
  'collections.fromTrip.button': 'Dodaj z podróży',
  'collections.fromTrip.title': 'Dodaj miejsca z podróży',
  'collections.fromTrip.loading': 'Ładowanie',
  'collections.fromTrip.tripsLoadFailed':
    'Nie udało się wczytać Twoich podróży.',
  'collections.fromTrip.placesLoadFailed':
    'Nie udało się wczytać miejsc z tej podróży.',
  'collections.fromTrip.noTrips':
    'Nie masz jeszcze podróży, z których można dodać miejsca.',
  'collections.fromTrip.tripEmpty': 'Ta podróż nie ma miejsc do dodania.',
  'collections.fromTrip.back': 'Wróć do podróży',
  'collections.fromTrip.placesTitle': 'Miejsca w: {trip}',
  'collections.fromTrip.alreadyIn': 'Już w tej kolekcji',
  'collections.fromTrip.addNone': 'Dodaj miejsca',
  'collections.fromTrip.noneTicked': 'Zaznacz miejsca do dodania.',
  'collections.fromTrip.privateNote':
    'Ta podróż nie jest udostępniona Twojemu obszarowi roboczemu, więc jej notatki i opisy nie są kopiowane.',
  'collections.fromTrip.addedNone': 'Nie dodano żadnych miejsc.',
  'collections.fromTrip.failed':
    'Nie udało się dodać tych miejsc. Nic nie dodano.',
  'collections.fromTrip.unconfirmed':
    'Nie udało się potwierdzić dodania miejsc. Sprawdź kolekcję, zanim spróbujesz ponownie.',
  'collections.saveTo.button': 'Zapisz w innych kolekcjach',
  'collections.saveTo.title': 'Zapisz w innych kolekcjach',
  'collections.saveTo.loadFailed': 'Nie udało się wczytać Twoich kolekcji.',
  'collections.saveTo.empty':
    'Nie masz innej kolekcji, w której można zapisać to miejsce.',
  'collections.saveTo.alreadySaved': 'Już zapisano',
  'collections.saveTo.saveNone': 'Zapisz',
  'collections.saveTo.noneChecked': 'Wybierz kolekcje, w których zapisać.',
  'collections.saveTo.failed':
    'Nie udało się zapisać tego miejsca. Nic nie zapisano.',
  'collections.saveTo.unconfirmed':
    'Nie udało się potwierdzić zapisania miejsca. Sprawdź swoje kolekcje, zanim spróbujesz ponownie.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} miejsce',
    few: '{count} miejsca',
    many: '{count} miejsc',
    other: '{count} miejsca',
  },
  'collections.fromTrip.capped': {
    one: 'Wybrano {count}, to najwięcej, ile można dodać naraz',
    few: 'Wybrano {count}, to najwięcej, ile można dodać naraz',
    many: 'Wybrano {count}, to najwięcej, ile można dodać naraz',
    other: 'Wybrano {count}, to najwięcej, ile można dodać naraz',
  },
  'collections.fromTrip.footer': {
    one: 'Zostanie dodane {count} miejsce',
    few: 'Zostaną dodane {count} miejsca',
    many: 'Zostanie dodanych {count} miejsc',
    other: 'Zostanie dodanych {count} miejsca',
  },
  'collections.fromTrip.add': {
    one: 'Dodaj {count} miejsce',
    few: 'Dodaj {count} miejsca',
    many: 'Dodaj {count} miejsc',
    other: 'Dodaj {count} miejsca',
  },
  'collections.fromTrip.added': {
    one: 'Dodano {count} miejsce.',
    few: 'Dodano {count} miejsca.',
    many: 'Dodano {count} miejsc.',
    other: 'Dodano {count} miejsca.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} już tam było.',
    few: '{count} już tam były.',
    many: '{count} już tam było.',
    other: '{count} już tam było.',
  },
  'collections.saveTo.cap': {
    one: 'Miejsce można zapisać naraz w co najwyżej {count} kolekcji.',
    few: 'Miejsce można zapisać naraz w co najwyżej {count} kolekcjach.',
    many: 'Miejsce można zapisać naraz w co najwyżej {count} kolekcjach.',
    other: 'Miejsce można zapisać naraz w co najwyżej {count} kolekcji.',
  },
  'collections.saveTo.save': {
    one: 'Zapisz w {count} kolekcji',
    few: 'Zapisz w {count} kolekcjach',
    many: 'Zapisz w {count} kolekcjach',
    other: 'Zapisz w {count} kolekcji',
  },
  'collections.saveTo.saved': {
    one: 'Zapisano w {count} kolekcji.',
    few: 'Zapisano w {count} kolekcjach.',
    many: 'Zapisano w {count} kolekcjach.',
    other: 'Zapisano w {count} kolekcji.',
  },
  'collections.bulk.region': 'Zaznaczone miejsca',
  'collections.bulk.selected': {
    one: 'Zaznaczono: {count}',
    few: 'Zaznaczono: {count}',
    many: 'Zaznaczono: {count}',
    other: 'Zaznaczono: {count}',
  },
  'collections.bulk.select': 'Zaznacz: {name}',
  'collections.bulk.cap': {
    one: 'Zaznaczono: {count} – to maksimum, na którym możesz działać jednocześnie.',
    few: 'Zaznaczono: {count} – to maksimum, na którym możesz działać jednocześnie.',
    many: 'Zaznaczono: {count} – to maksimum, na którym możesz działać jednocześnie.',
    other:
      'Zaznaczono: {count} – to maksimum, na którym możesz działać jednocześnie.',
  },
  'collections.bulk.status': 'Ustaw status',
  'collections.bulk.label': 'Dodaj etykietę',
  'collections.bulk.noLabels': 'Brak etykiet',
  'collections.bulk.labelFull': {
    one: '{count} miejsce ma już maksymalną liczbę etykiet. Nic nie zostało zmienione.',
    few: '{count} miejsca mają już maksymalną liczbę etykiet. Nic nie zostało zmienione.',
    many: '{count} miejsc ma już maksymalną liczbę etykiet. Nic nie zostało zmienione.',
    other:
      '{count} miejsca ma już maksymalną liczbę etykiet. Nic nie zostało zmienione.',
  },
  'collections.bulk.copy': 'Kopiuj do innych kolekcji',
  'collections.bulk.remove': 'Usuń',
  'collections.bulk.clear': 'Wyczyść zaznaczenie',
  'collections.bulk.removeConfirm': {
    one: 'Usunąć {count} miejsce z tej kolekcji? Tej operacji nie można cofnąć.',
    few: 'Usunąć {count} miejsca z tej kolekcji? Tej operacji nie można cofnąć.',
    many: 'Usunąć {count} miejsc z tej kolekcji? Tej operacji nie można cofnąć.',
    other:
      'Usunąć {count} miejsca z tej kolekcji? Tej operacji nie można cofnąć.',
  },
  'collections.bulk.removeConfirmButton': 'Usuń',
  'collections.bulk.removed': {
    one: 'Usunięto {count} miejsce.',
    few: 'Usunięto {count} miejsca.',
    many: 'Usunięto {count} miejsc.',
    other: 'Usunięto {count} miejsca.',
  },
  'collections.bulk.statusSet': {
    one: 'Ustawiono status {status} dla {count} miejsca.',
    few: 'Ustawiono status {status} dla {count} miejsc.',
    many: 'Ustawiono status {status} dla {count} miejsc.',
    other: 'Ustawiono status {status} dla {count} miejsca.',
  },
  'collections.bulk.labelAdded': {
    one: 'Dodano etykietę {label} do {count} miejsca.',
    few: 'Dodano etykietę {label} do {count} miejsc.',
    many: 'Dodano etykietę {label} do {count} miejsc.',
    other: 'Dodano etykietę {label} do {count} miejsca.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} miejsce już nie pasuje do tego filtra.',
    few: '{count} miejsca już nie pasują do tego filtra.',
    many: '{count} miejsc już nie pasuje do tego filtra.',
    other: '{count} miejsca już nie pasuje do tego filtra.',
  },
  'collections.bulk.removeFailed':
    'Nie udało się usunąć tych miejsc. Nic nie zostało zmienione. Możesz spróbować ponownie.',
  'collections.bulk.statusFailed':
    'Nie udało się zmienić statusu. Nic nie zostało zmienione. Możesz spróbować ponownie.',
  'collections.bulk.labelFailed':
    'Nie udało się dodać etykiety. Nic nie zostało zmienione. Możesz spróbować ponownie.',
  'collections.bulk.unconfirmed':
    'Nie udało się potwierdzić wyniku. Sprawdź kolekcję, zanim spróbujesz ponownie.',
  'collections.filtered.title': 'Nic nie pasuje do tego filtra',
  'collections.filtered.body':
    'Wybierz inny status lub usuń etykiety, według których filtrujesz.',
  'collections.filtered.reset': 'Wyczyść filtry',
  'collections.filtered.showing': {
    one: 'Wyświetlane zapisane miejsca: {count}',
    few: 'Wyświetlane zapisane miejsca: {count}',
    many: 'Wyświetlane zapisane miejsca: {count}',
    other: 'Wyświetlane zapisane miejsca: {count}',
  },
  'collections.map.label': 'Mapa miejsc w tej kolekcji',
  'collections.map.toggle': 'Mapa',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Dodaj położenie do miejsca {name}',
  'collections.map.openFailed': 'Nie udało się otworzyć tego miejsca.',
  'collections.list.showMore': 'Pokaż więcej',
  'collections.list.loading': 'Wczytywanie kolejnych miejsc',
  'collections.list.retry': 'Spróbuj ponownie',
  'collections.list.loadFailed': 'Nie udało się wczytać kolejnych miejsc.',
  'collections.map.empty': {
    one: 'Miejsca bez położenia: {count}',
    few: 'Miejsca bez położenia: {count}',
    many: 'Miejsca bez położenia: {count}',
    other: 'Miejsca bez położenia: {count}',
  },
  'collections.map.partial': {
    one: 'Miejsca poza mapą: {count}',
    few: 'Miejsca poza mapą: {count}',
    many: 'Miejsca poza mapą: {count}',
    other: 'Miejsca poza mapą: {count}',
  },
  'collections.map.truncated': {
    one: 'Pierwsze wyświetlone pinezki: {count}',
    few: 'Pierwsze wyświetlone pinezki: {count}',
    many: 'Pierwsze wyświetlone pinezki: {count}',
    other: 'Pierwsze wyświetlone pinezki: {count}',
  },
  'collections.list.loaded': {
    one: 'Wczytane kolejne miejsca: {count}',
    few: 'Wczytane kolejne miejsca: {count}',
    many: 'Wczytane kolejne miejsca: {count}',
    other: 'Wczytane kolejne miejsca: {count}',
  },
  'collections.filters.statusGroup': 'Filtruj według statusu',
  'collections.labels.filterGroup': 'Filtruj według etykiety',
  'collections.labels.panel': 'Etykiety w tej kolekcji',
  'collections.filtered.hidden': {
    one: 'Zapisane miejsca ukryte przez filtr: {count}',
    few: 'Zapisane miejsca ukryte przez filtr: {count}',
    many: 'Zapisane miejsca ukryte przez filtr: {count}',
    other: 'Zapisane miejsca ukryte przez filtr: {count}',
  },
  'collections.labels.manage': 'Zarządzaj etykietami',
  'collections.labels.count': {
    one: '{count} etykieta',
    few: '{count} etykiety',
    many: '{count} etykiet',
    other: '{count} etykiety',
  },
  'collections.manager.title': 'Etykiety',
  'collections.manager.description': {
    one: 'Grupuj miejsca w tej kolekcji. Maksymalna liczba etykiet na miejsce: {count}.',
    few: 'Grupuj miejsca w tej kolekcji. Maksymalna liczba etykiet na miejsce: {count}.',
    many: 'Grupuj miejsca w tej kolekcji. Maksymalna liczba etykiet na miejsce: {count}.',
    other:
      'Grupuj miejsca w tej kolekcji. Maksymalna liczba etykiet na miejsce: {count}.',
  },
  'collections.manager.empty.title': 'Nie ma jeszcze etykiet',
  'collections.manager.empty.body':
    'Etykieta to Twoje własne słowo, np. „brunch” albo „deszczowy dzień”, które możesz przypisać do dowolnego miejsca.',
  'collections.manager.name': 'Nazwa etykiety',
  'collections.manager.colour': 'Kolor',
  'collections.manager.add': 'Dodaj etykietę',
  'collections.manager.rename': 'Zmień nazwę {name}',
  'collections.manager.save': 'Zapisz',
  'collections.manager.cancel': 'Anuluj',
  'collections.manager.colourOf': 'Kolor etykiety {name}',
  'collections.manager.duplicate':
    'W tej kolekcji jest już etykieta o tej nazwie.',
  'collections.manager.limit': {
    one: 'Ta kolekcja ma już maksymalną liczbę etykiet: {count}.',
    few: 'Ta kolekcja ma już maksymalną liczbę etykiet: {count}.',
    many: 'Ta kolekcja ma już maksymalną liczbę etykiet: {count}.',
    other: 'Ta kolekcja ma już maksymalną liczbę etykiet: {count}.',
  },
  'collections.manager.deleteLabel': 'Usuń {name}',
  'collections.manager.deleteBody': {
    one: '{name}: zapisane miejsca z tą etykietą: {count}. Usunięcie zdejmie ją z tych miejsc; same miejsca zostaną.',
    few: '{name}: zapisane miejsca z tą etykietą: {count}. Usunięcie zdejmie ją z tych miejsc; same miejsca zostaną.',
    many: '{name}: zapisane miejsca z tą etykietą: {count}. Usunięcie zdejmie ją z tych miejsc; same miejsca zostaną.',
    other:
      '{name}: zapisane miejsca z tą etykietą: {count}. Usunięcie zdejmie ją z tych miejsc; same miejsca zostaną.',
  },
  'collections.manager.deleteConfirm': 'Usuń etykietę',
  'collections.manager.deleteCancel': 'Zachowaj etykietę',
  'collections.manager.saved': 'Etykieta zapisana',
  'collections.manager.deleted': 'Etykieta usunięta',
  'collections.manager.error':
    'Nie można potwierdzić zmiany etykiety. Sprawdź etykiety przed ponowieniem.',
  'collections.manager.retry': 'Spróbuj ponownie',
  'collections.manager.nameRequired': 'Nadaj etykiecie nazwę.',
  'collections.manager.nameTooLong': {
    one: 'Maksymalna długość nazwy etykiety w znakach: {count}',
    few: 'Maksymalna długość nazwy etykiety w znakach: {count}',
    many: 'Maksymalna długość nazwy etykiety w znakach: {count}',
    other: 'Maksymalna długość nazwy etykiety w znakach: {count}',
  },
  'collections.placeLabels.button': 'Etykiety',
  'collections.placeLabels.trigger': 'Etykiety miejsca {place}',
  'collections.placeLabels.hiddenNow':
    '{place} nie pasuje już do filtra etykiet i jest ukryte',
  'collections.placeLabels.none':
    'Nie ma jeszcze etykiet. Utwórz ją w sekcji „Zarządzaj etykietami”.',
  'collections.placeLabels.full': {
    one: 'Maksymalna liczba etykiet na miejsce: {count}.',
    few: 'Maksymalna liczba etykiet na miejsce: {count}.',
    many: 'Maksymalna liczba etykiet na miejsce: {count}.',
    other: 'Maksymalna liczba etykiet na miejsce: {count}.',
  },
  'collections.placeLabels.saved': 'Zaktualizowano etykiety miejsca {place}',
  'collections.placeLabels.error':
    'Nie można potwierdzić etykiet miejsca {place}. Sprawdź je przed ponowieniem.',
  'collections.placeLabels.retry': 'Spróbuj ponownie',
  'collections.card.noLocation': 'Brak lokalizacji',
  'collections.card.noPrice': 'Brak ceny',
  'collections.card.website': 'Strona internetowa',
  'collections.actions.trigger': 'Działania dla {name}',
  'collections.actions.edit': 'Edytuj szczegóły',
  'collections.actions.delete': 'Usuń kolekcję…',
  'collections.edit.title': 'Edytuj kolekcję',
  'collections.edit.name': 'Nazwa',
  'collections.edit.description': 'Opis',
  'collections.edit.colour': 'Kolor',
  'collections.edit.submit': 'Zapisz zmiany',
  'collections.edit.saving': 'Zapisywanie',
  'collections.edit.cancel': 'Anuluj',
  'collections.edit.saved': 'Kolekcja zaktualizowana',
  'collections.edit.errorTitle': 'Nie udało się zapisać',
  'collections.edit.error':
    'Nie można potwierdzić zapisu. Sprawdź kolekcję przed ponowieniem.',
  'collections.edit.nameRequired': 'Nadaj kolekcji nazwę.',
  'collections.edit.nameTooLong': {
    one: 'Maksymalna długość nazwy w znakach: {count}',
    few: 'Maksymalna długość nazwy w znakach: {count}',
    many: 'Maksymalna długość nazwy w znakach: {count}',
    other: 'Maksymalna długość nazwy w znakach: {count}',
  },
  'collections.edit.currentColour': 'Obecny kolor',
  'collections.discard.title': 'Odrzucić zmiany?',
  'collections.discard.confirm': 'Odrzuć',
  'collections.discard.keep': 'Kontynuuj edycję',
  'collections.add.button': 'Dodaj miejsce',
  'collections.add.title': 'Dodaj miejsce',
  'collections.add.name': 'Nazwa',
  'collections.add.city': 'Miasto',
  'collections.add.country': 'Kraj',
  'collections.add.address': 'Adres',
  'collections.add.website': 'Strona internetowa',
  'collections.add.phone': 'Telefon',
  'collections.add.notes': 'Notatki',
  'collections.add.price': 'Cena',
  'collections.add.currency': 'Waluta',
  'collections.add.position': 'Pozycja (opcjonalnie)',
  'collections.add.position.hint':
    'Wklej pozycję z mapy: oba pola wypełnią się same.',
  'collections.add.latitude': 'Szerokość geograficzna',
  'collections.add.longitude': 'Długość geograficzna',
  'collections.add.position.pair':
    'Podaj szerokość i długość geograficzną albo zostaw oba pola puste.',
  'collections.add.name.required': 'Podaj nazwę.',
  'collections.add.name.tooLong': {
    one: 'Użyj najwyżej {count} znaków.',
    few: 'Użyj najwyżej {count} znaków.',
    many: 'Użyj najwyżej {count} znaków.',
    other: 'Użyj najwyżej {count} znaków.',
  },
  'collections.add.price.invalid': 'Podaj prawidłową cenę.',
  'collections.add.currency.required': 'Wybierz walutę dla tej ceny.',
  'collections.add.website.invalid':
    'Podaj adres strony zaczynający się od https://.',
  'collections.add.latitude.range':
    'Szerokość geograficzna musi mieścić się w zakresie od -90 do 90.',
  'collections.add.longitude.range':
    'Długość geograficzna musi mieścić się w zakresie od -180 do 180.',
  'collections.add.save': 'Zapisz miejsce',
  'collections.add.saved': 'Dodano {name} do tej kolekcji.',
  'collections.add.failed':
    'Nie udało się zapisać tego miejsca. Wpisane dane nadal tu są.',
  'collections.add.unconfirmed':
    'Nie udało się potwierdzić zapisania tego miejsca. Sprawdź kolekcję, zanim dodasz je ponownie.',
  'collections.sheet.close': 'Zamknij',
  'collections.sheet.edit': 'Edytuj',
  'collections.sheet.cancelEdit': 'Anuluj edycję',
  'collections.sheet.remove': 'Usuń miejsce',
  'collections.sheet.removeHint':
    'Tylko {owner} lub administrator może usuwać miejsca.',
  'collections.sheet.removeHintAdminOnly':
    'Tylko administrator może usuwać miejsca.',
  'collections.sheet.save': 'Zapisz zmiany',
  'collections.sheet.notes': 'Notatki',
  'collections.sheet.noNotes': 'Brak notatek',
  'collections.sheet.phone': 'Telefon',
  'collections.sheet.website': 'Strona internetowa',
  'collections.sheet.savedBy': 'Zapisane przez: {name}',
  'collections.sheet.provenance': 'Zapisano z: {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Zapisano z: {trip}',
  'collections.sheet.provenance.unknown': 'Zapisano z podróży',
  'collections.sheet.saved': 'Zapisano zmiany.',
  'collections.sheet.failed':
    'Nie udało się zapisać zmian. Wpisane dane nadal tu są.',
  'collections.sheet.unconfirmed':
    'Nie udało się potwierdzić zapisania zmian. Sprawdź miejsce, zanim spróbujesz ponownie.',
  'collections.sheet.removeConfirm':
    'Usunąć {name} z tej kolekcji? Tej operacji nie można cofnąć.',
  'collections.sheet.removeConfirmButton': 'Usuń',
  'collections.sheet.removed': 'Usunięto {name} z tej kolekcji.',
  'collections.sheet.removeFailed':
    'Nie udało się usunąć tego miejsca. Nic nie zostało zmienione.',
  'collections.sheet.removeUnconfirmed':
    'Nie udało się potwierdzić usunięcia tego miejsca. Sprawdź kolekcję.',
  'collections.delete.title': 'Usunąć {name}?',
  'collections.delete.loading': 'Wczytywanie zawartości kolekcji',
  'collections.delete.loadErrorTitle': 'Nie udało się sprawdzić kolekcji',
  'collections.delete.loadError':
    'Nie można odczytać bieżącej kolekcji. Spróbuj ponownie.',
  'collections.delete.retry': 'Spróbuj ponownie',
  'collections.delete.places': {
    one: 'Zapisane miejsca: {count}',
    few: 'Zapisane miejsca: {count}',
    many: 'Zapisane miejsca: {count}',
    other: 'Zapisane miejsca: {count}',
  },
  'collections.delete.labels': {
    one: 'Etykiety: {count}',
    few: 'Etykiety: {count}',
    many: 'Etykiety: {count}',
    other: 'Etykiety: {count}',
  },
  'collections.delete.irreversible':
    'Tej operacji nie można cofnąć. Zapisane miejsca i etykiety zostaną usunięte z kolekcją. Miejsca w podróżach pozostaną bez zmian.',
  'collections.delete.typeName': 'Wpisz nazwę kolekcji, aby ją usunąć.',
  'collections.delete.nameLabel': 'Nazwa kolekcji',
  'collections.delete.nameNeeded':
    'Kolekcja zawiera teraz zapisane miejsca. Wpisz jej nazwę, aby ją usunąć.',
  'collections.delete.confirm': 'Usuń kolekcję',
  'collections.delete.deleting': 'Usuwanie',
  'collections.delete.cancel': 'Anuluj',
  'collections.delete.deleted': 'Kolekcja usunięta',
  'collections.delete.error':
    'Nie można potwierdzić usunięcia. Sprawdź kolekcję i spróbuj ponownie.',
  'collections.statusPicker.trigger': '{place}: status {status}. Zmień status',
  'collections.statusPicker.legend': 'Status miejsca {place}',
  'collections.statusPicker.saved': '{place}: ustawiono status {status}',
  'collections.statusPicker.hiddenNow':
    '{place} ma teraz status {status} i jest ukryte przez filtr',
  'collections.statusPicker.error':
    'Nie można potwierdzić statusu miejsca {place}. Sprawdź go przed ponowieniem.',
  'collections.statusPicker.retry': 'Spróbuj ponownie',

  'collections.edit.retry': 'Spróbuj ponownie',
  'files.readOnly.title': 'Pliki tylko do odczytu',
  'files.readOnly.role':
    'Tylko właściciele i edytorzy wyjazdu mogą przesyłać pliki, zmieniać ich nazwy lub je usuwać. Nadal możesz je pobierać.',
  'files.readOnly.archived':
    'Ta podróż jest zarchiwizowana, więc pliki są tylko do odczytu. Nadal możesz je pobierać. Przywróć podróż, aby je zmienić.',
  'lists.readOnly.role':
    'Możesz przeglądać te listy. Zmieniać je mogą tylko właściciel podróży i edytorzy.',
  'lists.readOnly.archived':
    'Ta podróż jest zarchiwizowana, więc listy są tylko do odczytu. Przywróć podróż, aby je zmienić.',
  'vacay.kind.vacation': 'Urlop',
  'vacay.kind.half_day': 'Pół dnia urlopu',
  'vacay.kind.sick': 'Zwolnienie chorobowe',
  'vacay.kind.remote': 'Praca zdalna',
  'vacay.kind.holiday': 'Święto państwowe',
  'vacay.kind.other': 'Inne',
  'vacay.kind.cost.full': 'Wykorzystuje 1 dzień z limitu',
  'vacay.kind.cost.half': 'Wykorzystuje pół dnia z limitu',
  'vacay.kind.cost.none': 'Nie wykorzystuje limitu',
  'vacay.day.clear': 'Wyczyść ten dzień',
  'vacay.day.choose': 'Wybierz rodzaj nieobecności',
  'vacay.day.retry': 'Spróbuj ponownie',
  'vacay.day.title': 'Oznacz {date}',
  'vacay.day.cleared': 'Wyczyszczono {date}.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Mój czas wolny: weekendy są zablokowane w tym planie.',
  'vacay.day.blocked.company':
    'Mój czas wolny: dni wolne w firmie są zablokowane w tym planie.',
  'vacay.day.failed':
    'Nie udało się zapisać {date}. Widać ostatnio zapisany wpis.',
  'vacay.grid.empty': 'Brak oznaczeń w {year}',
  'vacay.grid.gesture': 'Wybierz dowolny dzień, aby oznaczyć czas wolny.',
  'vacay.grid.today': 'Przejdź do dzisiaj',
  'vacay.grid.start': 'Przejdź do początku roku',
  'vacay.grid.help':
    'Strzałki zmieniają dzień lub tydzień, Page Up i Page Down miesiąc, Home i End prowadzą do granic tygodnia. Wybierz dzień, aby go oznaczyć.',
  'vacay.grid.others': 'Inni nieobecni podróżnicy: {value}',
  'vacay.legend.title': 'Legenda',
  'vacay.legend.company': 'Dzień wolny w firmie',
  'vacay.legend.other': 'Nieobecność innej osoby',
  'vacay.legend.weekend': 'Soboty i niedziele',
  'collections.leave.title': 'Wyjść bez zapisywania?',
  'collections.leave.body': 'Zmiany w kolekcji zostaną utracone.',
  'collections.leave.stay': 'Zostań',
  'collections.leave.discard': 'Odrzuć i wyjdź',
  'lists.page.error': 'Nie udało się załadować list',
  'lists.page.noItems': 'Nie ma jeszcze żadnych pozycji',
  'lists.page.packedOf': 'Spakowano {done} z {total}',
  'lists.stat.packed': 'Spakowane',
  'lists.stat.ofTotal': 'z {total}',
  'lists.stat.nothingYet': 'Na listach nic jeszcze nie ma',
  'lists.stat.percentOfEverything': '{percent} z wszystkiego',
  'lists.stat.lists': 'Listy',
  'lists.stat.sharedList': {
    one: '{count} wspólna lista',
    few: '{count} wspólne listy',
    many: '{count} wspólnych list',
    other: '{count} wspólnych list',
  },
  'lists.stat.packWeight': 'Waga plecaka',
  'lists.stat.noWeights': 'Nie zapisano żadnych wag',
  'lists.stat.heaviest': 'najcięższa: {name}',
  'lists.stat.stillOpen': 'Wciąż otwarte',
  'lists.stat.everythingPacked': 'Wszystko spakowane',
  'lists.stat.waitingToBeTicked': 'Pozycje czekające na odhaczenie',
  'lists.progress.everything': 'Wszystko, na wszystkich listach',
} satisfies TranslationOf<typeof En>

export default messages
