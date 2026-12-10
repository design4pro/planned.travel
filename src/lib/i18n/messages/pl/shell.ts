/**
 * Everything the application shell says, in Polish.
 *
 * Authored from `../en/shell.ts` (`docs/SPEC.md` §8.9 — never from another
 * product's catalogue). `TranslationOf<typeof En>` is the key contract;
 * `__tests__/parity.test.ts` checks placeholders, plural branches and that no
 * value is left in English.
 *
 * **Plural.** `pl` needs `one` · `few` · `many` · `other`; `other` is a
 * fraction only, so it carries the genitive singular ("1,5 dnia").
 *
 * **Names of the modules.** `Atlas` is the world map that records where a
 * traveller has been, and Polish has no separate noun for it that a reader
 * would recognise in a nav pill, so it is named for what it is — „Mapa
 * świata”, shortened to „Mapa”. `Journey` is the travel journal, so
 * „Dziennik”; `Vacay` is time off, so „Urlopy”.
 *
 * **Gender.** Polish participles agree with their subject, and a notification
 * names a person whose gender we do not know. Every stored notification below
 * is therefore written so that no word agrees with `{actorName}` — a passive
 * ("Plan zmieniony przez {actorName}"), a verbal noun ("Rozliczenie od
 * {actorName}") or the present tense, which is genderless in Polish.
 *
 * **Etykieta sekcji na dashboardzie — 95 px**, zmierzone w Chromium na
 * `/dashboard` przy 360: licznik obok niej jest `shrink-0`, więc cała reszta
 * wiersza przypada na `.truncate`. „Twoje wyjazdy" wersalikami zajmuje
 * 104 px i zostaje ucięte, dlatego `dashboard.trips.label` to samo
 * „Wyjazdy" (57 px) — polszczyzna w nagłówkach i tak opuszcza zaimek
 * dzierżawczy, który angielski zachowuje.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/shell'

const messages = {
  'validation.visibleName': 'Wpisz co najmniej jeden widoczny znak.',
  'dashboard.mascot.notification': 'Czeka na Ciebie powiadomienie.',
  'dashboard.mascot.actionNotification':
    'Powiadomienie czeka na Twoją odpowiedź.',
  'dashboard.mascot.event': 'Zaplanowane wydarzenie rozpoczyna się {date}.',
  'dashboard.mascot.openEvent': 'Zobacz plan podróży',
  'dashboard.mascot.empty': 'Obecnie brak sugestii.',
  'dashboard.mascot.sourceUnavailable':
    'Nie udało się wczytać niektórych sugestii.',
  'dashboard.mascot.retry': 'Spróbuj ponownie',
  'dashboard.mascot.reservation':
    'Potwierdzona rezerwacja rozpoczyna się {date}.',
  'dashboard.mascot.openReservation': 'Zobacz rezerwacje',
  'dashboard.mascot.openChat': 'Otwórz czat podróżny',
  'dashboard.mascot.chatUnavailableTitle': 'Czat podróżny jest niedostępny',
  'dashboard.mascot.chatUnavailableBody':
    'Nadal możesz sprawdzić powiadomienia i szczegóły podróży.',
  'dashboard.mascot.openInbox': 'Otwórz powiadomienia',
  'dashboard.mascot.pause': 'Wstrzymaj animację',
  'account.platformConsole': 'Konsola platformy',
  'toaster.label': 'Powiadomienia',
  /* -------------------------------------------------------------- navigation */
  'nav.primary': 'Główne sekcje',
  'nav.mobile': 'Sekcje',
  'nav.dashboardLink': 'Pulpit planned.travel',
  'nav.homeLink': 'Strona główna planned.travel',
  'nav.newTrip': 'Nowy wyjazd',

  'nav.trips': 'Moje wyjazdy',
  'nav.trips.short': 'Wyjazdy',
  'nav.vacay': 'Urlopy',
  'nav.vacay.short': 'Urlopy',
  'nav.atlas': 'Mapa świata',
  'nav.atlas.short': 'Mapa',
  'nav.journey': 'Dziennik',
  'nav.journey.short': 'Dziennik',

  /* ---------------------------------------------------------- trip sub-nav */
  'trip.nav.label': 'Sekcje wyjazdu',
  'trip.nav.back': 'Wyjazdy',
  'trip.nav.share': 'Udostępnij',
  'trip.nav.shareLabel': 'Udostępnij ten wyjazd',
  'trip.tab.plan': 'Plan dnia',
  'trip.tab.transports': 'Transport',
  'trip.tab.book': 'Rezerwacje',
  'trip.tab.lists': 'Listy',
  'trip.tab.costs': 'Koszty',
  'trip.tab.files': 'Pliki',
  'trip.tab.collab': 'Współpraca',

  /* ------------------------------------------------------------ user menu */
  'account.menu': '{name}, menu konta',
  'account.settings': 'Ustawienia',
  'account.billing': 'Plan i płatności',
  'account.admin': 'Administracja',
  'account.signOut': 'Wyloguj się',
  'account.signingOut': 'Wylogowywanie…',
  'account.signOutFailed': 'Nie udało się wylogować',
  'account.signOutFailedBody': 'Sprawdź połączenie i spróbuj ponownie.',

  /* ------------------------------------------------------ workspace switcher */
  'workspace.label': 'Przestrzeń',
  'workspace.switched': 'Przełączono na {name}',
  'workspace.switchFailed': 'Nie udało się przełączyć przestrzeni',
  'workspace.switchFailedBody': 'Sprawdź połączenie i spróbuj ponownie.',
  'workspace.switchUnconfirmedBody':
    'Nie udało się potwierdzić aktywnej przestrzeni. Odśwież stronę, zanim przejdziesz dalej.',
  'workspace.switchRateLimitedBody':
    'Zbyt wiele przełączeń przestrzeni. Poczekaj chwilę i spróbuj ponownie.',
  'workspace.create': 'Utwórz przestrzeń',
  'workspace.createTitle': 'Utwórz nową przestrzeń',
  'workspace.createDescription':
    'Osobna przestrzeń z własnymi podróżami, miejscami i osobami. Zaczyna od planu Darmowy i nie dzieli planu przestrzeni, w której jesteś.',
  'workspace.createPermanent':
    'W planned.travel nie ma jeszcze opcji usunięcia przestrzeni. Każda przestrzeń, którą utworzysz lub do której dołączysz, wlicza się do limitu: gdy należysz do {limit} przestrzeni, nie możesz utworzyć kolejnej.',
  'workspace.createName': 'Nazwa przestrzeni',
  'workspace.createNameRequired': 'Wpisz nazwę przestrzeni.',
  'workspace.createUpgrade':
    '„{workspace}” jest w planie Darmowy, a kolejną przestrzeń może utworzyć tylko przestrzeń z planem płatnym. Jeśli któraś z innych Twoich przestrzeni ma plan płatny, przełącz się na nią i utwórz stamtąd. W przeciwnym razie przejdź w „{workspace}” na plan płatny.',
  'workspace.createLimitReached':
    'Należysz do tylu przestrzeni, ile pozwala limit, więc nie możesz utworzyć kolejnej.',
  'workspace.createRoleRequired':
    'Przestrzeń może utworzyć tylko jej administrator. Poproś o to administratora tej przestrzeni albo przełącz się na przestrzeń, którą administrujesz.',
  'workspace.createFailed': 'Nie udało się utworzyć przestrzeni',

  /* --------------------------------------------------------- theme switcher */
  'theme.label': 'Wygląd',
  'theme.light': 'Jasny',
  'theme.dark': 'Ciemny',
  'theme.system': 'Jak w systemie',
  'theme.state.light': 'jasny',
  'theme.state.dark': 'ciemny',
  'theme.state.system': 'jak w systemie',
  'theme.trigger': 'Motyw: {state}. Zmień motyw',
  'language.trigger': 'Język: {language}. Zmień język',
  'language.hint':
    'Zapamiętany na tym urządzeniu. Po zalogowaniu obowiązuje język ustawiony w Twoim koncie; możesz go zmienić w Ustawieniach.',
  'language.announce': 'Zmieniono język na {language}',
  'language.signedIn':
    'Jesteś zalogowany. Obowiązuje teraz język osobisty lub przestrzeni roboczej. Zmienisz go w Ustawieniach.',
  'language.notApplied':
    'Ta przeglądarka nie zachowała Twojego wyboru. Zezwól na pliki cookie dla tej witryny i wybierz ponownie.',

  /* ------------------------------------------------------------------ bell */
  'bell.none': 'Powiadomienia, nic nieprzeczytanego',
  'bell.unread': {
    one: 'Powiadomienia, {unread} nieprzeczytane',
    few: 'Powiadomienia, {unread} nieprzeczytane',
    many: 'Powiadomienia, {unread} nieprzeczytanych',
    other: 'Powiadomienia, {unread} nieprzeczytanego',
  },

  /* ----------------------------------------------------------------- inbox */
  'inbox.eyebrow': 'Skrzynka',
  'inbox.title': 'Powiadomienia',
  'inbox.error': 'Skrzynka się nie wczytała',
  'inbox.allRead': 'Wszystko przeczytane',
  'inbox.unread': {
    one: '{unread} nieprzeczytana wiadomość',
    few: '{unread} nieprzeczytane wiadomości',
    many: '{unread} nieprzeczytanych wiadomości',
    other: '{unread} nieprzeczytanej wiadomości',
  },
  'inbox.markAll': 'Oznacz przeczytane',
  'inbox.markingAll': 'Oznaczanie wszystkiego jako przeczytane',
  'inbox.cleared': 'Skrzynka wyczyszczona',
  'inbox.markAllFailed': 'Nie udało się oznaczyć wszystkiego',
  'inbox.retryHint': 'Sprawdź połączenie i spróbuj ponownie.',
  'inbox.filter.all': 'Wszystko',
  'inbox.filter.unread': 'Nieprzeczytane',
  'inbox.waiting': {
    one: '{invitations} zaproszenie czeka',
    few: '{invitations} zaproszenia czekają',
    many: '{invitations} zaproszeń czeka',
    other: '{invitations} zaproszenia czeka',
  },
  'inbox.empty.title': 'Skrzynka jest pusta',
  'inbox.empty.body':
    'Zaproszenia na wyjazdy, zmiany w planach, przypomnienia o rezerwacjach i rozliczone salda — wszystko trafia tutaj.',
  'inbox.empty.action': 'Powrót do pulpitu',
  'inbox.emptyUnread.title': 'Nic nieprzeczytanego',
  'inbox.emptyUnread.body':
    'Wszystko jest przeczytane. Przejdź do Wszystko, aby zajrzeć w historię.',
  'inbox.emptyUnread.action': 'Pokaż wszystko',
  'inbox.row.new': 'Nowe',
  'inbox.row.accepted': 'Przyjęte',
  'inbox.row.declined': 'Odrzucone',
  'inbox.row.open': 'Otwórz',
  'inbox.row.markRead': 'Przeczytane',
  'inbox.row.markingRead': 'Oznaczanie jako przeczytane',
  'inbox.row.markReadFailed': 'Nie udało się tego oznaczyć',
  'inbox.preferences':
    'Wybierz, które z nich mają trafiać do skrzynki, na e-mail i na telefon.',
  'inbox.preferencesAction': 'Ustawienia powiadomień',

  /* ----------------------------------------------- stored notification copy */
  'notification.trip.invited.title': 'Masz zaproszenie na {tripTitle}',
  'notification.trip.invited.body': 'Zaproszenie wysłane przez {actorName}.',
  'notification.trip.updated.title': 'Zmiany w {tripTitle}',
  'notification.trip.updated.body': 'Plan zmieniony przez {actorName}.',
  'notification.trip.member_added.title': '{memberName} dołącza do {tripTitle}',
  'notification.trip.member_added.body':
    'Ta osoba widzi plan, rezerwacje i rozliczenia.',
  'notification.trip.member_removed.title': '{memberName} opuszcza {tripTitle}',
  'notification.trip.member_removed.body':
    'Dostęp do tego wyjazdu został zakończony.',
  'notification.trip.starting_soon.title': {
    one: '{tripTitle} zaczyna się za {days} dzień',
    few: '{tripTitle} zaczyna się za {days} dni',
    many: '{tripTitle} zaczyna się za {days} dni',
    other: '{tripTitle} zaczyna się za {days} dnia',
  },
  'notification.trip.starting_soon.body':
    'Czas sprawdzić listę rzeczy i rezerwacje.',
  'notification.trip.deletion_due.title': {
    one: '{tripTitle} zostanie usunięty za {days} dzień',
    few: '{tripTitle} zostanie usunięty za {days} dni',
    many: '{tripTitle} zostanie usunięty za {days} dni',
    other: '{tripTitle} zostanie usunięty za {days} dnia',
  },
  'notification.trip.deletion_due.body':
    'Od roku jest w archiwum. Przywróć wyjazd, aby go zachować.',
  'notification.trip.copied.title': '{tripTitle} jest gotowy',
  'notification.trip.copied.body': {
    one: 'Przeniesiony {days} dzień',
    few: 'Przeniesione {days} dni',
    many: 'Przeniesionych {days} dni',
    other: 'Przeniesione {days} dnia',
  },
  'notification.trip.copied.places': {
    one: '{places} miejsce',
    few: '{places} miejsca',
    many: '{places} miejsc',
    other: '{places} miejsca',
  },
  'notification.trip.copied.dropped': {
    one: 'pominięto {dropped} notatkę',
    few: 'pominięto {dropped} notatki',
    many: 'pominięto {dropped} notatek',
    other: 'pominięto {dropped} notatki',
  },
  'notification.trip.copyFailed.title': 'Nie udało się skopiować {tripTitle}',
  'notification.trip.copyFailed.body':
    'Nic nie zostało utracone. Spróbuj ponownie z oryginału.',
  'notification.reservation.reminder.title': '{title} — już blisko',
  'notification.reservation.reminder.body':
    'Sprawdź godzinę i numer potwierdzenia w rezerwacji.',
  'notification.reservation.confirmed.title': '{title} — potwierdzone',
  'notification.reservation.confirmed.body':
    'Rezerwacja w {tripTitle} została oznaczona jako potwierdzona.',
  'notification.expense.added.title': 'Nowy wydatek od {actorName}',
  'notification.expense.added.body': '{title} w {tripTitle}.',
  'notification.expense.settled.title': 'Rozliczenie od {actorName}',
  'notification.expense.settled.body':
    'Saldo w {tripTitle} zostało uregulowane.',
  'notification.list.assigned.title': 'Zadanie przypisane przez {actorName}',
  'notification.list.assigned.body': '{title} w {tripTitle}.',
  'notification.list.category_assigned.title':
    '{actorName} prosi Cię o spakowanie: {categoryName}',
  'notification.list.category_assigned.body':
    'Na liście {listName} dla {tripTitle}.',
  'notification.collab.message.title':
    'Nowa wiadomość od {actorName} w {tripTitle}',
  'notification.collab.message.body': '„{preview}”',
  'notification.collab.poll.title': 'Trwa głosowanie w {tripTitle}',
  'notification.collab.poll.body': '„{question}”',
  'notification.organization.invited.title':
    'Masz zaproszenie do {organizationName}',
  'notification.organization.invited.body':
    'Przyjmij je, aby wejść do przestrzeni i wszystkiego, co w niej udostępnione.',
  'notification.journey.published.title': 'Opublikowano {title}',
  'notification.journey.published.body':
    'Każdy, kto ma link, może teraz czytać ten dziennik.',
  'notification.billing.plan_changed.title': 'Zmiana planu',
  'notification.billing.plan_changed.body':
    '{organizationName} korzysta teraz z planu {plan}.',
  'notification.billing.invoice_paid.title': 'Płatność zaksięgowana',
  'notification.billing.invoice_paid.body':
    'Ostatnia faktura dla {organizationName} została opłacona.',
  'notification.billing.payment_failed.title': 'Płatność się nie powiodła',
  'notification.billing.payment_failed.body':
    '{organizationName} ma zaległą płatność. Zaktualizuj metodę płatności, aby zachować plan.',
  'notification.fallback.title': 'Coś się zmieniło w Twojej przestrzeni',
  'notification.fallback.body': 'Otwórz wyjazd, aby zobaczyć co.',

  /* ------------------------------------------------------------- dashboard */
  'dashboard.error': 'Pulpit się nie wczytał',
  'dashboard.blank.title': 'Tu zaczyna się Twój następny wyjazd',
  'dashboard.blank.body':
    'Utwórz wyjazd, zaznacz na mapie miejsca, które chcesz zobaczyć, a planned.travel zbuduje wokół nich plan dzień po dniu.',
  'dashboard.blank.action': 'Zaplanuj wyjazd',
  'dashboard.blank.secondary': 'Zobacz mapę świata',

  'dashboard.upNext': 'Najbliższy wyjazd',
  'dashboard.openPlan': 'Otwórz plan',
  'dashboard.hero.travellers': 'Podróżni',
  'dashboard.hero.datesMissing': 'Dodaj daty, aby zbudować dni',
  'dashboard.hero.startsIn': 'Start za',
  'dashboard.hero.started': 'Start był',
  'dashboard.hero.today': 'Dziś',
  'dashboard.hero.startUnknown': 'bez daty startu',
  'dashboard.hero.startToday': 'powodzenia w drodze',
  'dashboard.hero.startPast': {
    one: 'dzień temu',
    few: 'dni temu',
    many: 'dni temu',
    other: 'dnia temu',
  },
  'dashboard.hero.startFuture': {
    one: 'dzień',
    few: 'dni',
    many: 'dni',
    other: 'dnia',
  },
  'dashboard.hero.nights': 'Noce',
  'dashboard.hero.companionsHint': 'w tej podróży',
  'dashboard.hero.progress': 'W trakcie',
  'dashboard.hero.places': 'Miejsca',
  'dashboard.hero.placesNone': 'nic jeszcze na mapie',
  'dashboard.hero.placesHint': 'na mapie',

  'dashboard.stat.countries': 'Odwiedzone kraje',
  'dashboard.stat.countriesUnit': 'z {total}',
  'dashboard.stat.countriesNone': 'Zaznacz kraj, aby zacząć swoją mapę świata',
  'dashboard.stat.visits': {
    one: '{visits} zapisana wizyta',
    few: '{visits} zapisane wizyty',
    many: '{visits} zapisanych wizyt',
    other: '{visits} zapisanej wizyty',
  },
  'dashboard.stat.trips': 'Wyjazdy łącznie',
  'dashboard.stat.tripsCaption':
    '{planning} w planowaniu · {booked} zarezerwowanych',
  'dashboard.stat.places': 'Miejsca na mapie',
  'dashboard.stat.placesNone': 'Na mapie jeszcze nic nie ma',
  'dashboard.stat.placesAcross': {
    one: 'w {trips} wyjeździe',
    few: 'w {trips} wyjazdach',
    many: 'w {trips} wyjazdach',
    other: 'w {trips} wyjazdu',
  },
  'dashboard.stat.bookings': 'Potwierdzone rezerwacje',
  'dashboard.stat.bookingsNone': 'Brak nadchodzących rezerwacji',
  'dashboard.stat.bookingsSoon': {
    one: '{bookings} rezerwacja w drodze',
    few: '{bookings} rezerwacje w drodze',
    many: '{bookings} rezerwacji w drodze',
    other: '{bookings} rezerwacji w drodze',
  },

  'dashboard.trips.label': 'Wyjazdy',
  'dashboard.trips.all': 'Wszystkie wyjazdy',
  'dashboard.trips.empty.title': 'Jeszcze żadnych wyjazdów',
  'dashboard.trips.empty.body':
    'Wszystko, co zaplanujesz, pojawi się tutaj — najnowsze na górze.',
  'dashboard.trips.empty.action': 'Utwórz wyjazd',

  'dashboard.bookings.label': 'Nadchodzące rezerwacje',
  'dashboard.bookings.empty.title': 'Jeszcze bez rezerwacji',
  'dashboard.bookings.empty.body':
    'Potwierdzone noclegi, stoliki i bilety pojawią się tutaj, gdy zbliżą się ich daty.',

  'dashboard.pipeline.label': 'Etapy wyjazdów',
  'dashboard.pipeline.empty':
    'Nic w toku. Pierwszy wyjazd rozbije to na etapy.',
  'dashboard.pipeline.favourites': {
    one: '{favourites} ulubiony',
    few: '{favourites} ulubione',
    many: '{favourites} ulubionych',
    other: '{favourites} ulubionego',
  },
  'dashboard.pipeline.archived': {
    one: '{archived} zarchiwizowany wyjazd',
    few: '{archived} zarchiwizowane wyjazdy',
    many: '{archived} zarchiwizowanych wyjazdów',
    other: '{archived} zarchiwizowanego wyjazdu',
  },

  'dashboard.storage.label': 'Miejsce',
  'dashboard.storage.count': '{used} z {limit}',
  'dashboard.storage.files': {
    one: '{files} plik ze wszystkich wyjazdów, razem ze zdjęciami i biletami.',
    few: '{files} pliki ze wszystkich wyjazdów, razem ze zdjęciami i biletami.',
    many: '{files} plików ze wszystkich wyjazdów, razem ze zdjęciami i biletami.',
    other:
      '{files} pliku ze wszystkich wyjazdów, razem ze zdjęciami i biletami.',
  },
  'dashboard.storage.more': 'Mało miejsca?',
  'dashboard.storage.plans': 'Zobacz plany',
  /* 01-S5 — the reference column and its clock */
  'dashboard.widgets.label': 'Podręczne',
  'dashboard.widgets.choose': 'Wybierz widżety',
  'dashboard.widgets.description': 'Widżety, które trzymasz obok pulpitu.',
  'dashboard.clock.label': 'Zegar światowy',
  'dashboard.clock.add': 'Dodaj strefę czasową',
  'dashboard.clock.search': 'Szukaj miast i regionów',
  'dashboard.clock.noMatches': 'Brak strefy czasowej o tej nazwie',
  'dashboard.clock.remove': 'Usuń {zone}',
  'dashboard.clock.offset': '{offset} względem twojego czasu',
  'dashboard.clock.here': 'Twój własny czas',
  'dashboard.clock.empty.title': 'Nie przypięto żadnej strefy czasowej',
  'dashboard.clock.empty.body':
    'Przypnij miejsce i czytaj jego zegar obok swojego.',
  'dashboard.clock.unknown.title': 'To urządzenie nie zna strefy {zone}',
  'dashboard.clock.unknown.body':
    'Nie da się tu odczytać jej czasu. Usuń wiersz, aby to naprawić.',

  /* ----------------------------------------------------------------- admin */
  'admin.error': 'Konsola administratora się nie wczytała',
  'admin.denied.title': 'To miejsce jest tylko dla administratorów przestrzeni',
  'admin.denied.body':
    'Jeśli potrzebujesz tu wejść, poproś właściciela lub administratora tej przestrzeni o zmianę Twojej roli.',
  'admin.denied.action': 'Powrót do pulpitu',
  'admin.nav.label': 'Administracja przestrzenią roboczą',
  'admin.nav.overview': 'Przegląd',
  'admin.nav.members': 'Członkowie',
  'admin.nav.audit': 'Audyt',
  'admin.members.error': 'Nie udało się wczytać członków',
  'admin.audit.error': 'Nie udało się wczytać ostatniej aktywności',
  'admin.eyebrow': 'Konsola przestrzeni',
  'admin.description': 'Abonament {plan} · utworzono {date}',
  'admin.createdUnknown': 'niedawno',
  'admin.workspaceSettings': 'Ustawienia przestrzeni',
  'admin.billing': 'Plan i płatności',

  'admin.invitations.title': {
    one: '{invitations} zaproszenie wciąż otwarte',
    few: '{invitations} zaproszenia wciąż otwarte',
    many: '{invitations} zaproszeń wciąż otwartych',
    other: '{invitations} zaproszenia wciąż otwartego',
  },
  'admin.invitations.body':
    'Każde otwarte zaproszenie zajmuje jedno z miejsc, które opłaca Twój plan.',
  'admin.invitations.action': 'Przejrzyj zaproszenia',

  'admin.stat.members': 'Członkowie',
  'admin.stat.membersCaption': {
    one: '{invitations} zaproszenie w toku',
    few: '{invitations} zaproszenia w toku',
    many: '{invitations} zaproszeń w toku',
    other: '{invitations} zaproszenia w toku',
  },
  'admin.stat.storage': 'Miejsce',
  'admin.stat.storageUnit': 'z {limit}',
  'admin.stat.storageUnlimited': 'bez limitu',
  'admin.stat.storageCaption': 'Pliki, zdjęcia i eksporty',
  'admin.stat.audit': 'Ostatnie wpisy audytu',
  'admin.stat.auditCaption': 'Do 25 najnowszych wpisów w audycie',
  'admin.stat.plan': 'Abonament',
  'admin.stat.planCaption': 'Limity pilnowane są na granicy repozytoriów',

  'admin.quotas.label': 'Limity',
  'admin.quotas.count': {
    one: '{metrics} miara',
    few: '{metrics} miary',
    many: '{metrics} miar',
    other: '{metrics} miary',
  },
  'admin.quotas.unlimited': 'Bez limitu',
  'admin.quotas.value': '{used} z {limit}',

  'admin.members.label': 'Członkowie',
  'admin.members.table': 'Członkowie tej przestrzeni',
  'admin.members.person': 'Osoba',
  'admin.members.role': 'Rola',
  'admin.members.joined': 'Data dołączenia',
  'admin.members.role.label': 'Rola: {name}',
  'admin.members.role.saved': '{name} ma teraz rolę: {role}.',
  'admin.members.role.impersonated':
    'Nie można zmieniać ról w tej sesji. Zaloguj się ponownie lub zakończ działanie jako inne konto, zanim zmienisz role.',
  'admin.members.role.notPermitted':
    'Nie możesz wykonać tej zmiany. Poproś właściciela przestrzeni o nadanie roli właściciela lub zmianę właściciela.',
  'admin.members.role.lastOwner':
    'Przestrzeń musi mieć właściciela. Najpierw nadaj tę rolę innemu członkowi.',
  'admin.members.role.notFound':
    'Tej osoby nie ma już w przestrzeni. Lista została odświeżona.',
  'admin.members.role.failed': 'Nie udało się zmienić roli. Spróbuj ponownie.',
  'admin.members.role.demote.title': 'Zmienić swoją rolę?',
  'admin.members.role.demote.admin':
    'Nie będziesz już zarządzać właścicielami przestrzeni. Twoją rolę może przywrócić tylko inny właściciel.',
  'admin.members.role.demote.member':
    'Utracisz dostęp do konsoli przestrzeni oraz zarządzania rozliczeniami, członkami i ustawieniami. Poproś właściciela przestrzeni o przywrócenie roli.',
  'admin.members.role.demote.confirm': 'Zmień moją rolę',
  'admin.members.role.pending': 'Zmienianie roli…',
  'admin.members.role.promote.title': 'Nadać osobie {name} rolę właściciela?',
  'admin.members.role.promote.body':
    '{name} dostanie takie same uprawnienia jak Ty: rozliczenia, członkowie i ustawienia. Właściciel może obniżyć rolę lub usunąć każdego innego właściciela, także Ciebie.',
  'admin.members.role.promote.confirm': 'Ustanów właścicielem',
  'admin.members.role.promote.cancel': 'Anuluj',

  'admin.activity.label': 'Ostatnia aktywność',
  'admin.activity.empty.title': 'Nic jeszcze nie zostało zapisane',
  'admin.activity.empty.body':
    'Każdy istotny zapis trafia do dziennika audytu w chwili, w której się dzieje.',
  'admin.activity.workspace': 'sama przestrzeń',
  'admin.actions.label': 'Najczęstsze działania',
  'admin.actions.count': {
    one: '{actions} działanie',
    few: '{actions} działania',
    many: '{actions} działań',
    other: '{actions} działania',
  },

  /* ---------------------------------------------------------- domain words */
  'tripStatus.draft': 'Szkic',
  'tripStatus.planning': 'W planowaniu',
  'tripStatus.booked': 'Zarezerwowany',
  'tripStatus.active': 'Aktywny',
  'tripStatus.completed': 'Zakończony',
  'tripStatus.archived': 'Zarchiwizowany',

  'bookingStatus.none': 'Bez rezerwacji',
  'bookingStatus.pending': 'W toku',
  /**
   * The dashboard's reservation rows put this chip beside a truncating date
   * line, so every pixel it takes comes straight off that line. At 360px
   * `Potwierdzona` measured 90px and clipped the Sunday row; `Przyjęta` is the
   * natural answer to `W toku` anyway — the booking has been accepted.
   */
  'bookingStatus.confirmed': 'Przyjęta',
  'bookingStatus.cancelled': 'Anulowana',
  'bookingStatus.completed': 'Zrealizowana',

  'bookingType.accommodation': 'Nocleg',
  'bookingType.restaurant': 'Stolik',
  'bookingType.activity': 'Atrakcja',
  'bookingType.tour': 'Wycieczka',
  'bookingType.ticket': 'Bilet',
  'bookingType.transport': 'Przejazd',
  'bookingType.other': 'Rezerwacja',

  'role.owner': 'Właściciel',
  'role.admin': 'Administrator',
  'role.member': 'Członek',

  /* ------------------------------------------- the trips index */
  'trips.count.trips': {
    one: '{value} wyjazd',
    few: '{value} wyjazdy',
    many: '{value} wyjazdów',
    other: '{value} wyjazdu',
  },
  'trips.count.favourites': {
    one: '{value} ulubiony',
    few: '{value} ulubione',
    many: '{value} ulubionych',
    other: '{value} ulubionego',
  },
  'trips.count.archived': {
    one: '{value} zarchiwizowany',
    few: '{value} zarchiwizowane',
    many: '{value} zarchiwizowanych',
    other: '{value} zarchiwizowanego',
  },
  'trips.atLimit.body':
    'Twój plan obejmuje {trips}. Zarchiwizuj któryś zakończony albo przejdź na wyższy plan, żeby trzymać więcej otwartych naraz.',
  /* --------------------------------------- the new-trip dialog */
  /* ------------------- the journey and collection dialogs */
  'newJourney.trigger': 'Nowy dziennik',
  'newJourney.title': 'Zacznij dziennik',
  'newJourney.description':
    'Dziennik to zapisana strona wyjazdu — wpisy w porządku dat, ze zdjęciami i pogodą, którą pamiętasz.',
  'newJourney.titlePlaceholder': 'Dwa tygodnie w Kioto',
  'newJourney.subtitle': 'Podtytuł',
  'newJourney.subtitleHint': 'Jedna linia pod tytułem, na okładce.',
  'newJourney.subtitlePlaceholder':
    'Świątynie, pociągi i zdecydowanie za dużo matchy',
  'newJourney.trip': 'Na podstawie wyjazdu',
  'newJourney.tripHint': 'Opcjonalnie — wiąże opowieść z jej planem.',
  'newJourney.tripNone': 'Bez powiązania z wyjazdem',
  'newJourney.datesError': 'Data końca jest przed początkiem.',
  'newJourney.submit': 'Utwórz dziennik',
  'newJourney.creating': 'Tworzenie dziennika',
  'newJourney.created': 'Dziennik rozpoczęty',
  'newJourney.createdBody': 'Dodaj pierwszy wpis, żeby zacząć opowieść.',
  'newJourney.error':
    'Nie udało się utworzyć dziennika. Spróbuj ponownie za chwilę.',
  'newCollection.trigger': 'Nowa kolekcja',
  'newCollection.title': 'Zacznij kolekcję',
  'newCollection.description':
    'Miejsce na miejsca, które znajdujesz, zanim wiesz, do którego wyjazdu należą.',
  'newCollection.namePlaceholder': 'Kawa warta przejścia przez miasto',
  'newCollection.descriptionHint': 'Co tu należy, a co nie.',
  'newCollection.submit': 'Utwórz kolekcję',
  'newCollection.creating': 'Tworzenie kolekcji',
  'newCollection.created': 'Kolekcja utworzona',
  'newCollection.createdBody': 'Zacznij zapisywać do niej miejsca.',
  'newCollection.error':
    'Nie udało się utworzyć kolekcji. Spróbuj ponownie za chwilę.',

  'newTrip.title': 'Zacznij nowy wyjazd',
  'newTrip.description':
    'Wystarczy tytuł. Daty zbudują plan dzień po dniu, a resztę można dopisać, gdy będzie wiadoma.',
  'newTrip.name': 'Nazwa wyjazdu',
  'newTrip.namePlaceholder': 'Kioto w czasie kwitnienia wiśni',
  'newTrip.destination': 'Cel',
  'newTrip.destinationHint': 'Miasto, region albo cała trasa.',
  'newTrip.destinationPlaceholder': 'Kioto, Japonia',
  'newTrip.departure': 'Wyjazd',
  'newTrip.return': 'Powrót',
  'newTrip.returnError': 'Data powrotu jest przed wyjazdem.',
  'newTrip.currency': 'Waluta budżetu',
  'newTrip.currencyHint': 'W niej sumujemy każdy wydatek tego wyjazdu.',
  'newTrip.currencySearch': 'Szukaj po kodzie lub nazwie',
  'newTrip.currencyEmpty': 'Żadna waluta nie pasuje.',
  'newTrip.currencyFavourites': 'Ulubione',
  'newTrip.currencyAll': 'Wszystkie waluty',
  'newTrip.summary': 'Podsumowanie',
  'newTrip.summaryPlaceholder': 'Dwa tygodnie świątyń, pociągów i ramenu.',
  'newTrip.duration': 'Czas trwania w dniach',
  'newTrip.durationHint': 'Bez dat wyjazd zaczyna się od tylu dni bez daty.',
  'newTrip.durationDerived': 'Wyliczone z obu dat.',
  'newTrip.reminder': 'Przypomnienie przed wyjazdem',
  'newTrip.reminderNone': 'Brak',
  'newTrip.reminderBefore': {
    one: '{count} dzień przed',
    few: '{count} dni przed',
    many: '{count} dni przed',
    other: '{count} dnia przed',
  },
  'newTrip.reminderCustom': 'Własne',
  'newTrip.reminderCustomDays': 'Dni przed wyjazdem',
  'newTrip.reminderOn': 'Przypomnienie: {date}',
  'newTrip.reminderNoDeparture': 'Wybierz datę wyjazdu, żeby zobaczyć dzień.',
  'newTrip.submit': 'Utwórz wyjazd',
  'newTrip.creating': 'Tworzenie wyjazdu',
  'newTrip.error':
    'Nie udało się utworzyć wyjazdu. Spróbuj ponownie za chwilę.',
  'newTrip.created': 'Wyjazd utworzony',
  'newTrip.createdBody': 'Zacznij nanosić miejsca na mapę.',
  'newTrip.coverChoose': 'Dodaj obraz okładki',
  'newTrip.coverChange': 'Zmień obraz okładki',
  'newTrip.coverHint':
    'Upuść tutaj obraz, wklej go albo wybierz plik. PNG, JPEG, WebP, AVIF lub GIF.',
  'newTrip.coverChosen': 'Obraz okładki: {name}',
  'newTrip.coverRemove': 'Usuń obraz okładki',
  'newTrip.coverTypeError':
    'Plik „{name}” nie może być okładką. Wybierz plik PNG, JPEG, WebP, AVIF lub GIF.',
  'newTrip.coverSizeError':
    'Plik „{name}” jest większy niż {max}. Wybierz mniejszy obraz.',
  'newTrip.coverUploading': 'Przesyłanie obrazu okładki',
  'newTrip.coverFailedTitle': 'Nie dodano obrazu okładki',
  'newTrip.coverFailed':
    'Wyjazd został utworzony, ale nie udało się przesłać pliku „{name}” jako okładki.',
  'newTrip.coverRetry': 'Spróbuj ponownie',
  'newTrip.coverContinue': 'Otwórz wyjazd bez okładki',
  'newTrip.people': 'Osoby',
  'newTrip.peopleHint':
    'Zostaną dodane od razu po utworzeniu wyjazdu. Nadal jesteś jego właścicielem.',
  'newTrip.peoplePlaceholder': 'Wybierz z przestrzeni roboczej',
  'newTrip.peopleSearch': 'Szukaj po nazwie',
  'newTrip.peopleLoading': 'Wczytywanie osób z Twojej przestrzeni',
  'newTrip.peopleLoadError':
    'Nie udało się wczytać osób z Twojej przestrzeni. Utwórz wyjazd i dodaj je na jego ekranie Osoby.',
  'newTrip.peopleNone': 'Na razie jesteś jedyną osobą w tej przestrzeni.',
  'newTrip.peopleNoneMember':
    'Kolejne osoby może zaprosić właściciel lub administrator przestrzeni.',
  'newTrip.peopleInvite': 'Zaproś osoby do przestrzeni',
  'newTrip.peopleChosen': 'Wybrane osoby i ich role',
  'newTrip.peopleFailedTitle':
    'Wyjazd został utworzony, ale nie wszystkich dodano',
  'newTrip.noticeBothTitle': 'Wyjazd został utworzony, ale nie wszystko dodano',
  'newTrip.peopleNotInWorkspace':
    'Nie dodano: {name} nie należy już do tej przestrzeni.',
  'newTrip.peopleAlreadyOn': '{name} jest już na tym wyjeździe.',
  'newTrip.peopleUnconfirmed':
    'Nie udało się potwierdzić dodania: {name}. Sprawdź w Osobach, czy się udało.',
  'newTrip.peopleContinue': 'Dalej',
  'newTrip.peopleRetry': 'Spróbuj ponownie',
  'newTrip.coverRetryOnly': 'Spróbuj ponownie z okładką',
  'newTrip.peopleOpen': 'Otwórz Osoby',
  'newTrip.createdBodyPeople': 'Sprawdź na ekranie Osoby, kogo dodano.',
  'newTrip.peopleAdding': 'Dodawanie osób · {done} z {total}',
  'newTrip.peopleAddingOne': 'Dodawanie osób',
  'newTrip.peopleAddingStarted': {
    one: 'Dodawanie {count} osoby',
    few: 'Dodawanie {count} osób',
    many: 'Dodawanie {count} osób',
    other: 'Dodawanie {count} osoby',
  },
  'newTrip.peopleAddingDone': 'Zakończono dodawanie osób',

  /* ------------------------------- the trip action menu */
  'tripActions.trigger': 'Działania dla „{title}”',
  'tripActions.copy': 'Kopiuj',
  'tripActions.favourite': 'Dodaj do ulubionych',
  'tripActions.unfavourite': 'Usuń z ulubionych',
  'tripActions.edit': 'Edytuj',
  'tripActions.archive': 'Archiwizuj',
  'tripActions.restore': 'Przywróć',
  'tripActions.delete': 'Usuń',
  'tripActions.deleteForGood': 'Usuń trwale',
  'tripActions.starFailed': 'Nie udało się zapisać ulubionego',
  'tripActions.starFallback': 'Wyjazd wrócił do poprzedniego stanu.',
  'tripActions.archived': 'Wyjazd zarchiwizowany',
  'tripActions.archiveFailed': 'Nie udało się zarchiwizować wyjazdu',
  'tripActions.restored': 'Wyjazd przywrócony',
  'tripActions.restoreFailed': 'Nie udało się przywrócić wyjazdu',
  /* --------------------------------- the trip edit sheet */
  'editTrip.title': 'Edytuj wyjazd',
  'editTrip.submit': 'Zapisz zmiany',
  'editTrip.saving': 'Zapisywanie wyjazdu',
  'editTrip.cancel': 'Anuluj',
  'editTrip.saved': 'Wyjazd zaktualizowany',
  'editTrip.errorTitle': 'To się nie zapisało',
  'editTrip.retry': 'Spróbuj ponownie',
  'editTrip.error':
    'Nie udało się zapisać wyjazdu. Spróbuj ponownie za chwilę.',
  'editTrip.coverFailed':
    'Nie udało się przesłać pliku „{name}” jako okładki. Nic więcej nie zostało jeszcze zapisane.',
  'editTrip.coverContinue': 'Zapisz bez nowej okładki',
  'editTrip.currencyLocked':
    'Ten wyjazd ma już ceny, więc nie można tu zmienić waluty budżetu. Użyj przycisku Zmień walutę budżetu na karcie Koszty albo ustaw z powrotem {current}, aby zapisać pozostałe zmiany.',
  'editTrip.currencyReadonly': 'Walutę budżetu zmienia się na karcie Koszty.',
  'editTrip.currencyUnsaved':
    'Zapisz lub anuluj zmiany przed otwarciem karty Koszty.',
  'editTrip.currencyArchived':
    'Waluty budżetu nie można zmienić, gdy wyjazd jest zarchiwizowany.',
  'editTrip.currencyLink': 'Otwórz kartę Koszty',
  /* ------------------------------ the delete-trip dialog */
  'deleteTrip.title': 'Usunąć „{title}” na zawsze?',
  'deleteTrip.description':
    'Nie ma cofnięcia ani kosza. Archiwum zdejmuje wyjazd z listy, nie tracąc go.',
  'deleteTrip.reading': 'Sprawdzamy, co zawiera ten wyjazd',
  'deleteTrip.errorTitle': 'To się nie wczytało',
  'deleteTrip.summaryError': 'Nie udało się odczytać, co zawiera ten wyjazd.',
  'deleteTrip.confirmLabel': 'Wpisz nazwę wyjazdu, aby potwierdzić',
  'deleteTrip.deleting': 'Usuwanie wyjazdu',
  'deleteTrip.deleted': 'Wyjazd usunięty',
  'deleteTrip.failed': 'Nie udało się usunąć wyjazdu',
  'deleteTrip.carried.reservations': {
    one: 'rezerwacja',
    few: 'rezerwacje',
    many: 'rezerwacji',
    other: 'rezerwacji',
  },
  'deleteTrip.carried.transports': {
    one: 'przejazd',
    few: 'przejazdy',
    many: 'przejazdów',
    other: 'przejazdu',
  },
  'deleteTrip.carried.expenses': {
    one: 'wydatek',
    few: 'wydatki',
    many: 'wydatków',
    other: 'wydatku',
  },
  'deleteTrip.carried.files': {
    one: 'plik',
    few: 'pliki',
    many: 'plików',
    other: 'pliku',
  },
  'deleteTrip.carried.members': {
    one: 'osoba',
    few: 'osoby',
    many: 'osób',
    other: 'osoby',
  },
  'copyTrip.title': 'Kopiowanie „{title}”',
  'copyTrip.nameLabel': 'Nazwa kopii',
  'copyTrip.titleRequired': 'Nadaj kopii nazwę.',
  'copyTrip.datesLabel': 'Daty',
  'copyTrip.datesTogether': 'Ustaw obie daty albo wyczyść obie.',
  'copyTrip.clearDates': 'Kopiuj bez dat',
  'copyTrip.carries':
    'Dni, miejsca, notatki i listy (oprócz list zadań) przechodzą do kopii. Rezerwacje, pieniądze, pliki i osoby już nie.',
  'copyTrip.shorter':
    'To krócej niż w oryginale. Miejsca z nadmiarowych dni trafią do pomysłów, a ich notatki przepadną.',
  'copyTrip.submit': 'Kopiuj wyjazd',
  'copyTrip.copying': 'Kopiowanie wyjazdu',
  'copyTrip.cancel': 'Anuluj',
  'copyTrip.started': 'Kopiowanie „{title}”',
  'copyTrip.errorTitle': 'To się nie skopiowało',
  'copyTrip.error':
    'Nie udało się skopiować wyjazdu. Spróbuj ponownie za chwilę.',

  'trips.error': 'Twoje wyjazdy się nie wczytały',
  'trips.eyebrow': 'Przestrzeń',
  'trips.nothingPlanned': 'Nic jeszcze nie zaplanowano',
  'trips.search': 'Szukaj wyjazdów',
  'trips.atLimit.title': 'Wykorzystałeś każdy wyjazd, na jaki pozwala plan',
  'trips.atLimit.action': 'Porównaj plany',
  'trips.noMatch.title': 'Nic nie pasuje do tego filtra',
  'trips.noMatch.body':
    'Zmień etap, wyczyść wyszukiwanie albo zajrzyj do archiwum.',
  'trips.noMatch.action': 'Wyczyść filtry',
  'trips.empty.body':
    'Wyjazd trzyma plan dnia, mapę, rezerwacje, listy pakowania i pieniądze. Zacznij jeden, a reszta pójdzie za nim.',
  'trips.next.title': 'Gdzieś dalej',
  'trips.next.body':
    'Zacznij wyjazd, a planned.travel zbuduje dzień na każdą datę, gotowy na to, co zapisałeś.',
  'trips.savedPlaces': 'Zapisane miejsca',
  'trips.filter.all': 'Wszystkie',
  'trips.filter.favourites': 'Ulubione',
  'trips.view.label': 'Układ',
  'trips.view.grid': 'Siatka',
  'trips.view.list': 'Lista',
  'trips.card.favourite': 'Ulubiony',
  'trips.card.noDestination': 'Cel jeszcze nieustalony',
  'trips.card.noDates': 'Daty do ustalenia',
  'trips.card.startsIn': 'za {days} dni',
  'trips.card.days': '{days} dni',
  'trips.card.copying': 'Kopiowanie',
  'trips.card.copyingLabel': '{title} jest jeszcze kopiowany',
  'trips.card.copyingReason': 'Poczekaj, aż kopiowanie się zakończy.',
  'trips.card.archivedReason': 'Przywróć tę podróż, aby ją edytować.',
  'metric.trips': 'Wyjazdy',
  'metric.places': 'Miejsca',
  'metric.members': 'Członkowie',
  'metric.files': 'Pliki',
  'metric.storage_bytes': 'Miejsce',
  'metric.collections': 'Kolekcje',
  'metric.journeys': 'Dzienniki',

  /* -------------------------------------------------------------- failures */
  'error.title': 'To się nie wczytało',
  'error.body':
    'Nic nie zginęło. Spróbuj ponownie, a jeśli będzie się powtarzać — prześlij nam szczegóły z dołu strony.',
  'error.retry': 'Spróbuj ponownie',
  'error.dashboard': 'Powrót do pulpitu',
  'error.reported': 'Wiemy o tym i już się temu przyglądamy.',
  'error.reference': 'Numer zgłoszenia',
  'error.feedback.open': 'Napisz nam, co się stało',
  'error.feedback.label': 'Co robiłeś, kiedy to się stało?',
  'error.feedback.send': 'Wyślij',
  'error.feedback.sent': 'Dziękujemy — to nam bardzo pomaga.',
  'error.feedback.failed':
    'Nie udało się wysłać. Numer zgłoszenia powyżej i tak do nas trafia.',
  'error.root': 'Zjechaliśmy z trasy',
  'error.session': 'Twój dostęp do przestrzeni się zmienił',

  /* ------------------------------------------------- reporting a problem */
  'feedback.triggerLabel': 'Zgłoś problem',
  'feedback.formTitle': 'Zgłoś problem',
  'feedback.messageLabel': 'Co jest nie tak albo co należy zmienić?',
  'feedback.messagePlaceholder':
    'Co miało się wydarzyć, a co się stało zamiast tego?',
  'feedback.emailLabel': 'Adres e-mail',
  'feedback.emailPlaceholder': 'anna@example.com',
  'feedback.isRequiredLabel': '(wymagane)',
  'feedback.submitButtonLabel': 'Wyślij zgłoszenie',
  'feedback.cancelButtonLabel': 'Anuluj',
  'feedback.confirmButtonLabel': 'Potwierdź',
  'feedback.addScreenshotButtonLabel': 'Dodaj zrzut ekranu',
  'feedback.removeScreenshotButtonLabel': 'Usuń zrzut ekranu',
  'feedback.highlightToolText': 'Zaznacz',
  'feedback.hideToolText': 'Ukryj',
  'feedback.successMessageText': 'Dziękujemy — zgłoszenie do nas dotarło.',
  'feedback.errorEmptyMessageText':
    'Najpierw napisz zdanie — puste zgłoszenie nic nam nie mówi.',
  'feedback.errorTimeoutText':
    'To trwa zbyt długo i nie możemy potwierdzić, że zgłoszenie zostało wysłane.',
  'feedback.errorForbiddenText':
    'Ta strona nie ma uprawnień do wysyłania zgłoszeń.',
  'feedback.errorGenericText':
    'Nie udało się wysłać. Sprawdź połączenie i to, czy nie przeszkadza blokada reklam.',

  'notFound.eyebrow': 'Błąd 404',
  'notFound.title': 'Tej strony nie ma na mapie',
  'notFound.body':
    'Link mógł się przedawnić albo wyjazd, na który wskazywał, został przeniesiony lub usunięty.',
  'notFound.trips': 'Wszystkie wyjazdy',
  'notFound.rootBody':
    'Szukaliśmy na całej trasie. Adres może mieć literówkę albo strona ruszyła dalej.',
  'notFound.home': 'Powrót na stronę główną',
  'notFound.plans': 'Zobacz plany',

  'session.noWorkspace':
    'Twoje konto nie jest jeszcze przypisane do żadnej przestrzeni. Wyloguj się i zaloguj ponownie, aby dokończyć konfigurację.',
  'session.membershipRemoved':
    'Twoje członkostwo w tej przestrzeni zostało usunięte.',
  'session.workspaceChanged':
    'Przestrzeń została zmieniona w innej karcie lub oknie. Nic nie zostało zapisane.',
  'session.workspaceChangedTitle': 'Przestrzeń zmieniła się w innej karcie',
  'session.workspaceChangedBody':
    'Ta karta pokazuje przestrzeń {name}, ale przestrzeń została zmieniona w innej karcie lub oknie. Nic nie zostało zapisane.',
  'session.openCurrentWorkspace': 'Otwórz bieżącą przestrzeń',
  'session.workspaceChangedDismiss': 'Nie teraz',
  'session.workspaceCheck': 'Sprawdź tę przestrzeń',
  'session.workspaceCheckPending': 'Sprawdzanie dostępu do przestrzeni…',
  'session.workspaceCheckFailed':
    'Nie udało się potwierdzić dostępu do tej przestrzeni. Żadna operacja nie została ponowiona. Możesz sprawdzić ponownie.',
  'dashboard.currency.label': 'Przelicznik walut',
  'dashboard.currency.amount': 'Kwota',
  'dashboard.currency.from': 'Waluta źródłowa',
  'dashboard.currency.to': 'Waluta docelowa',
  'dashboard.currency.swap': 'Zamień waluty',
  'dashboard.currency.refresh': 'Odśwież kursy',
  'dashboard.currency.result': 'Przeliczona kwota',
  'dashboard.currency.invalid': 'Wpisz kwotę od 0 do 1 000 000 000.',
  'dashboard.currency.unsupported': 'Ta para walut jest niedostępna.',
  'dashboard.currency.stale': 'Te kursy referencyjne mogą być nieaktualne.',
  'dashboard.currency.blocked': 'Osiągnięto limit usługi kursów.',
  'dashboard.currency.failed': 'Nie udało się odświeżyć kursów.',
  'dashboard.currency.cooldown': 'Spróbuj ponownie po {time}.',
  'dashboard.currency.source': 'Kursy referencyjne EBC przez Frankfurter',
  'dashboard.currency.notice':
    'Obliczenie informacyjne; nie jest ofertą transakcji.',
  'dashboard.currency.free':
    'Kursy referencyjne EBC są dostępne bezpłatnie w EBC.',
  'dashboard.currency.date': 'Data kursu: {date}',
} satisfies TranslationOf<typeof En>

export default messages
