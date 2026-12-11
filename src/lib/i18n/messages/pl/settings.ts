/**
 * Everything the settings module says, in Polish.
 *
 * Authored from `../en/settings.ts` (`docs/SPEC.md` §8.9). The English file is
 * the schema; `__tests__/parity.test.ts` checks the placeholders, the plural
 * branches and that nothing English is left sitting here (§8.6).
 *
 * **Plural.** `pl` needs `one` · `few` · `many` · `other`; `other` is reached
 * by a fraction only and takes the genitive singular.
 *
 * **Currency names are lower case**, because Polish writes them that way:
 * "euro", "funt szterling", "złoty polski". Only the ISO code beside them is
 * capitalised, and that code is derived in the route rather than translated.
 *
 * **Plan names are words, not proper nouns** (see the English file's note on
 * `billing.plan.*`): the stable identifier is the plan *id*, which no reader
 * sees. `Solo` is the traveller who plans alone, so „Podróżnik”; `Crew` is the
 * group, so „Ekipa”.
 *
 * **„Plan” means two things** in English — an itinerary and a subscription.
 * Polish keeps „plan” for the itinerary and says „abonament” where the sentence
 * is about what the workspace pays for, so a bare `Plan` label never reads as
 * the day-by-day plan of a trip.
 *
 * **Dwa twarde budżety pikselowe**, zmierzone w Chromium na `/settings` przy
 * 1440 (oba `.truncate`, więc nadmiar zostaje ucięty, a nie zawinięty):
 * podpowiedź pod każdym odnośnikiem nawigacji bocznej ma 196 px, a przycisk
 * regionalnego `Select` 206 px. Angielski oryginał sięga odpowiednio 189 px i
 * 212 px, więc dosłowny, dłuższy przekład zostaje przycięty. Dlatego
 * `nav.security.hint` brzmi „Hasło, drugi składnik i klucze" (159 px), a
 * `regional.workspaceDefault` zaczyna się od „Z przestrzeni — " (175 px z
 * najdłuższą wartością), nie od „Ustawienie przestrzeni — " (235 px).
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Historia wydań',
  'nav.releases.hint': 'Zobacz, co ulepszyliśmy',
  'releases.title': 'Historia wydań',
  'releases.description': 'Ulepszenia i poprawki wprowadzone w planned.travel.',
  'releases.version': 'Wersja {version}',
  'releases.shipped': 'Wydano {date}',
  'releases.updated': 'Opis zaktualizowano {date}',
  'releases.features': 'Ulepszenia',
  'releases.fixes': 'Poprawki',
  'releases.empty.title': 'Nie ma jeszcze opisów wydań',
  'releases.empty.body':
    'Tutaj pojawią się opublikowane ulepszenia i poprawki.',
  'releases.error': 'Nie udało się wczytać historii wydań. Spróbuj ponownie.',
  'releases.olderError':
    'Nie udało się wczytać starszych wydań. Obecna lista jest nadal dostępna.',
  'releases.retry': 'Spróbuj ponownie',
  'releases.loading': 'Wczytywanie historii wydań…',
  'releases.older': 'Pokaż starsze wydania',
  'releases.fallback': 'Te opisy są dostępne w języku angielskim.',
  'releases.loaded': {
    one: 'Wczytano {value} starsze wydanie.',
    few: 'Wczytano {value} starsze wydania.',
    many: 'Wczytano {value} starszych wydań.',
    other: 'Wczytano {value} starszego wydania.',
  },

  'workspace.invite.invite': 'Zaproś',
  'workspace.invite.resend': 'Wyślij ponownie',
  'workspace.invite.revoke': 'Cofnij',
  'workspace.invite.confirm': 'Cofnij zaproszenie',
  'workspace.invite.expired': 'Wygasło',
  'workspace.invite.by': 'Zaprasza: {name}',
  'workspace.invite.sent': 'Zaproszenie wysłane',
  'workspace.invite.revoked': 'Zaproszenie cofnięte',
  'workspace.invite.delivery':
    'Zaproszenie zapisane, ale wysyłka nie powiodła się. Wyślij je ponownie.',
  'workspace.invite.duplicate': 'Zaproszenie już oczekuje. Wyślij je ponownie.',
  'workspace.invite.existing': 'Ta osoba jest już członkiem przestrzeni.',
  'workspace.invite.failed':
    'Zaproszenie niedostępne. Odśwież listę i spróbuj ponownie.',
  'workspace.invite.reload': 'Odśwież zaproszenia',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Konto',
  'page.title': 'Ustawienia',
  'page.description':
    'Wszystko o Tobie, Twojej przestrzeni i o tym, jak zachowuje się planned.travel',
  'page.error': 'Ustawienia się nie wczytały',

  'nav.label': 'Sekcje ustawień',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Ty oraz zapis dat i pieniędzy',
  'nav.language': 'Język',
  'nav.language.hint': 'Język, którym mówi każdy ekran',
  'nav.appearance': 'Wygląd',
  'nav.appearance.hint': 'Motyw, animacje i mapa',
  'nav.security': 'Bezpieczeństwo',
  'nav.security.hint': 'Hasło, drugi składnik i klucze',
  'nav.notifications': 'Powiadomienia',
  'nav.notifications.hint': 'Skrzynka, e-mail i telefon',
  'nav.workspace': 'Przestrzeń',
  'nav.workspace.hint': 'Członkowie i wspólne ustawienia',
  'nav.admin': 'Konsola przestrzeni roboczej',
  'nav.admin.hint': 'Członkowie, zaproszenia i ostatnia aktywność',
  'nav.billing': 'Płatności',
  'nav.billing.hint': 'Plan, członkowie i faktury',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Zapisz zmiany',
  'error.retryBody': 'Nic nie zginęło. Sprawdź połączenie i spróbuj ponownie.',
  'role.owner': 'Właściciel',
  'role.admin': 'Administrator',
  'role.member': 'Członek',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Z przestrzeni — {value}',
  'regional.currency.AUD': 'dolar australijski',
  'regional.currency.CAD': 'dolar kanadyjski',
  'regional.currency.CHF': 'frank szwajcarski',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'funt szterling',
  'regional.currency.JPY': 'jen japoński',
  'regional.currency.PLN': 'złoty polski',
  'regional.currency.SEK': 'korona szwedzka',
  'regional.currency.USD': 'dolar amerykański',
  'regional.distance.metric': 'Kilometry',
  'regional.distance.imperial': 'Mile',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Twój profil się nie wczytał',
  'profile.account.title': 'Twoje konto',
  'profile.account.description':
    'Imię i adres e-mail pochodzą z konta, którym się logujesz.',
  'profile.email.verified': 'E-mail potwierdzony',
  'profile.email.unverified': 'E-mail niepotwierdzony',
  'profile.twoFactor.on': 'Drugi składnik włączony',
  'profile.figure.workspace': 'Przestrzeń',
  'profile.figure.role': 'Rola',
  'profile.figure.joined': 'Członek od',
  'profile.figure.joinedUnknown': 'Nie zapisano',
  'profile.regional.title': 'Daty, pieniądze i jednostki',
  'profile.regional.description':
    'To nadpisuje ustawienia przestrzeni tylko dla Ciebie. Pozostaw wybór domyślny, a pole pójdzie za przestrzenią.',
  'profile.regional.saving': 'Zapisywanie preferencji',
  'profile.regional.saved': 'Twoje preferencje są zapisane',
  'profile.regional.saveFailed': 'Twoje preferencje nie zostały zapisane',
  'profile.language.label': 'Język',
  'profile.language.hint':
    'Wybierany na własnym ekranie, gdzie każdy język zapisany jest swoim pismem.',
  'profile.language.action': 'Zmień',
  'profile.timezone.label': 'Strefa czasowa',
  'profile.timezone.hint':
    'Godziny wyjazdów i przyjazdów pokazujemy względem niej.',
  'profile.currency.label': 'Waluta',
  'profile.currency.hint':
    'Nowe wyjazdy startują w tej walucie; każdy wyjazd może ją zmienić.',
  'profile.dateFormat.label': 'Format daty',
  'profile.weekStart.label': 'Tydzień zaczyna się od',
  'profile.weekStart.hint':
    'Dotyczy każdego kalendarza, także rocznej siatki urlopów.',
  'profile.distance.label': 'Odległość',

  /* --------------------------------------------------------------- language */
  'language.error': 'Ustawienia języka się nie wczytały',
  'language.section.title': 'Język',
  'language.section.description':
    'Każdy ekran, każdy przycisk i każda data czytają się w języku, który tu wybierzesz — jest ich dwadzieścia trzy, każdy zapisany swoim pismem.',
  'language.label': 'Wybierz język',
  'language.followWorkspace': 'Idź za przestrzenią',
  'language.state.yours': 'Twój język',
  'language.state.workspace': 'Z ustawień przestrzeni',
  'language.state.hint.override':
    'Twój własny wybór. Dotyczy tylko Ciebie, na każdym urządzeniu, z którego się logujesz.',
  'language.state.hint.workspace':
    'Nie masz własnego języka, więc czytasz w tym, na który ustawiona jest przestrzeń. Właściciel albo administrator może to zmienić w sekcji Przestrzeń.',
  'language.saved': 'planned.travel mówi teraz w języku {language}',
  'language.saveFailed': 'Język nie został zmieniony',
  'language.saveFailedBody':
    'Nic nie zginęło i nadal czytasz w języku {language}. Sprawdź połączenie i wybierz ponownie.',
  'language.reload.title': 'Twój język jest zapisany',
  'language.reload.body':
    'Ta strona nie zdążyła przełączyć się na {language}. Odśwież ją, aby czytać produkt w nowym języku.',
  'language.sample.title': 'Jak będą się czytać daty i liczby',
  'language.sample.description':
    'Te same trzy wartości, zapisane tak, jak zapisuje je ten język.',
  'language.sample.date': 'Data',
  'language.sample.number': 'Liczba',
  'language.sample.money': 'Kwota',
  'language.legal':
    'Regulamin i informacja o prywatności są publikowane tylko po angielsku. Wszystko inne w produkcie jest przetłumaczone.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Układ',
  'appearance.layout.label': 'Szeroki układ',
  'appearance.layout.hint':
    'Wykorzystaj pełną szerokość aplikacji i wyrównaj widżety pulpitu do nadchodzącej podróży. Ustawienie zapisuje się tylko w tej przeglądarce.',
  'appearance.error': 'Wygląd się nie wczytał',
  'appearance.theme.title': 'Motyw',
  'appearance.theme.description':
    'Oba motywy są zaprojektowane, a nie odwrócone. Wybierz ten, który czyta się wygodniej.',
  'appearance.theme.light': 'Jasny',
  'appearance.theme.lightHint': 'Ciepły papier, przez cały dzień',
  'appearance.theme.dark': 'Ciemny',
  'appearance.theme.darkHint': 'Ciepły grafit, nigdy czerń',
  'appearance.theme.system': 'Systemowy',
  'appearance.theme.systemHint': 'Zgodnie z urządzeniem',
  'appearance.theme.showing': 'W tej chwili obowiązuje paleta {palette}.',
  'appearance.theme.showingSystem':
    'W tej chwili obowiązuje paleta {palette}, zgodnie z ustawieniem urządzenia.',
  'appearance.palette.light': 'jasna',
  'appearance.palette.dark': 'ciemna',
  'appearance.motion.title': 'Animacje i mapy',
  'appearance.motion.label': 'Ogranicz animacje',
  'appearance.motion.hint':
    'Zwija animacje wejścia do zwykłego przejścia. Systemowe ustawienie ograniczania ruchu jest zawsze respektowane.',
  'appearance.map.label': 'Styl mapy',
  'appearance.map.hint': 'Mapa bazowa planera i mapy świata.',
  'appearance.map.workspace': 'Idź za przestrzenią',
  'appearance.map.workspaceHint': 'To, co wybrał właściciel przestrzeni.',
  'appearance.map.auto': 'Automatyczny',
  'appearance.map.autoHint': 'Zgodnie z twoim jasnym lub ciemnym motywem.',
  'appearance.map.paper': 'Papier',
  'appearance.map.paperHint': 'Ciepła i jasna w każdym motywie.',
  'appearance.map.charcoal': 'Grafit',
  'appearance.map.charcoalHint': 'Ciepła i ciemna w każdym motywie.',
  'appearance.map.quiet': 'Spokojny',
  'appearance.map.quietHint':
    'Bez nazw ulic, żeby twoje pinezki czytały się pierwsze.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Na wspólnym ekranie',
  'appearance.privacy.codesLabel':
    'Ukrywaj kody potwierdzeń, dopóki o nie nie poproszę',
  'appearance.privacy.codesHint':
    'Numery rezerwacji i kody potwierdzeń pozostają zasłonięte w rezerwacjach i w transporcie, dopóki ich nie klikniesz albo nie dotkniesz, i zasłaniają się ponownie, gdy przejdziesz dalej. Ceny nigdy nie są ukrywane.',
  'appearance.saveFailed': 'Ta zmiana nie została zapisana',
  'appearance.saveFailedBody':
    'Widać ją tutaj, ale kolejne urządzenie, z którego się zalogujesz, jej nie będzie miało.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Bezpieczeństwo się nie wczytało',
  'security.unverified.title':
    'Twój adres e-mail nie jest jeszcze potwierdzony',
  'security.unverified.body':
    'Resety hasła i zaproszenia na wyjazdy trafiają na {email}. Potwierdzenie jest dowodem, że ten adres jest Twój.',
  'security.unverified.action': 'Wyślij link ponownie',
  'security.signin.title': 'Logowanie',
  'security.signin.description':
    'Czym dowodzisz, że to Ty. Drugi składnik i klucze dostępu są mocniejsze niż samo hasło.',
  'security.email.label': 'Adres e-mail',
  'security.email.verified': 'Potwierdzony',
  'security.email.unverified': 'Niepotwierdzony',
  'security.password.label': 'Hasło',
  'security.password.hint':
    'Zmieniaj je, kiedy chcesz — dostaniesz jednorazowy link, a nie pytanie o stare hasło.',
  'security.password.action': 'Zmień hasło',
  'security.twoFactor.label': 'Uwierzytelnianie dwuskładnikowe',
  'security.twoFactor.onHint':
    'Kod z aplikacji uwierzytelniającej jest wymagany przy logowaniu adresem e-mail i hasłem, chyba że przeglądarka jest zaufana.',
  'security.twoFactor.offHint':
    'Dodaj do hasła sześciocyfrowy kod z aplikacji uwierzytelniającej.',
  'security.twoFactor.on': 'Wł.',
  'security.twoFactor.off': 'Wył.',
  'security.twoFactor.manage': 'Zarządzaj',
  'security.twoFactor.enable': 'Włącz',
  'security.passkeys.label': 'Klucze dostępu',
  'security.passkeys.hint':
    'Loguj się odciskiem palca, twarzą lub kluczem sprzętowym, bez wpisywania czegokolwiek.',
  'security.passkeys.action': 'Zarządzaj kluczami',
  'security.session.title': 'Ta sesja',
  'security.session.description': 'Przeglądarka, w której to czytasz.',
  'security.session.label': 'Zalogowano jako',
  'security.session.expires': 'Wygasa {date}',
  'security.session.expiresSoon': 'wkrótce',
  'security.session.noExpiry': 'Brak zapisanego terminu',
  'security.signOut.label': 'Wyloguj się',
  'security.signOut.hint':
    'Kończy tę sesję i wraca na stronę logowania. Inne urządzenia zostają zalogowane.',
  'security.signOut.pending': 'Wylogowywanie',
  'security.signOut.failed': 'Nie udało się wylogować',
  'security.signOut.failedBody': 'Sprawdź połączenie i spróbuj ponownie.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Ustawienia powiadomień się nie wczytały',
  'notifications.title': 'Powiadomienia',
  'notifications.description':
    'Każdy przełącznik dotyczy tylko Ciebie. Wyłączenie go nie zatrzymuje zdarzenia — zatrzymuje tylko naszą wiadomość o nim.',
  'notifications.caption': 'Które powiadomienia docierają do którego kanału',
  'notifications.event': 'Zdarzenie',
  'notifications.switch': '{event} – {channel}',
  'notifications.saveFailed': 'Ta preferencja nie została zapisana',
  'notifications.saveFailedBody':
    'Przełącznik wrócił na miejsce. Sprawdź połączenie i spróbuj ponownie.',
  'notifications.channel.in_app': 'W aplikacji',
  'notifications.channel.in_app.hint': 'Dzwonek na górnym pasku',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'Na adres, którym się logujesz',
  'notifications.channel.push': 'Na telefon',
  'notifications.channel.push.hint':
    'Na urządzeniach, na których na to pozwolisz',
  'notifications.event.trip.invited': 'Zaproszenia na wyjazdy',
  'notifications.event.trip.invited.hint':
    'Ktoś dodaje Cię do wyjazdu, który planuje.',
  'notifications.event.trip.updated': 'Zmiany w planie',
  'notifications.event.trip.updated.hint':
    'Dzień, przystanek albo data przesuwa się w wyjeździe, w którym jesteś.',
  'notifications.event.trip.starting_soon': 'Przypomnienia o wyjeździe',
  'notifications.event.trip.starting_soon.hint':
    'Delikatne przypomnienie w dniach przed startem wyjazdu.',
  'notifications.event.reservation.reminder': 'Przypomnienia o rezerwacjach',
  'notifications.event.reservation.reminder.hint':
    'Zbliża się nocleg, stolik albo bilet.',
  'notifications.event.expense.added': 'Nowe wydatki',
  'notifications.event.expense.added.hint':
    'Ktoś zapisuje pieniądze wydane na wspólnym wyjeździe.',
  'notifications.event.expense.settled': 'Rozliczone salda',
  'notifications.event.expense.settled.hint':
    'Saldo, które Cię dotyczyło, zostało uregulowane.',
  'notifications.event.list.assigned': 'Przypisane zadania',
  'notifications.event.list.assigned.hint':
    'Coś z listy pakowania albo listy zadań staje się Twoje.',
  'notifications.event.collab.message': 'Rozmowa o wyjeździe',
  'notifications.event.collab.message.hint':
    'Nowe wiadomości w wyjeździe, na który jedziesz.',
  'notifications.event.organization.invited': 'Zaproszenia do przestrzeni',
  'notifications.event.organization.invited.hint':
    'Ktoś zaprasza Cię do przestrzeni roboczej.',

  'notifications.event.billing.plan_changed': 'Zmiany subskrypcji',
  'notifications.event.billing.plan_changed.hint':
    'Twoja przestrzeń przechodzi na inny plan.',
  'notifications.event.billing.invoice_paid': 'Potwierdzenia płatności',
  'notifications.event.billing.invoice_paid.hint':
    'Faktura Twojej przestrzeni została opłacona.',
  'notifications.event.billing.payment_failed': 'Problemy z płatnością',
  'notifications.event.billing.payment_failed.hint':
    'Obciążenie Twojej przestrzeni się nie powiodło.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Przestrzeń się nie wczytała',
  'workspace.summary.description': 'Abonament {plan} · utworzono {date}',
  'workspace.summary.createdRecently': 'niedawno',
  'workspace.summary.billingAction': 'Plan i płatności',
  'workspace.seats.label': 'Zajęte miejsca',
  'workspace.seats.value': '{used} z {limit}',
  'workspace.seats.note':
    'Otwarte zaproszenia zajmują miejsca, więc przestrzeń nigdy nie wyjdzie ponad plan, który opłaca.',
  'workspace.seatsFull.title': 'Wszystkie miejsca w tym planie są zajęte',
  'workspace.seatsFull.body':
    '{members} i {invitations} wypełniają limit {limit} miejsc.',
  'workspace.seatsFull.action': 'Dodaj miejsca',
  'workspace.members.count': {
    one: '{value} członek',
    few: '{value} członkowie',
    many: '{value} członków',
    other: '{value} członka',
  },
  'workspace.invitations.count': {
    one: '{value} zaproszenie w toku',
    few: '{value} zaproszenia w toku',
    many: '{value} zaproszeń w toku',
    other: '{value} zaproszenia w toku',
  },
  'workspace.members.title': 'Członkowie',
  'workspace.members.description':
    'Wszyscy, którzy widzą wyjazdy, pieniądze i pliki w tej przestrzeni.',
  'workspace.members.tableLabel': 'Członkowie tej przestrzeni',
  'workspace.members.person': 'Osoba',
  'workspace.members.role': 'Rola',
  'workspace.members.joined': 'Data dołączenia',
  'workspace.invitations.title': 'Zaproszenia',
  'workspace.invitations.description':
    'Osoby, które zostały zaproszone, ale jeszcze nie dołączyły.',
  'workspace.invitations.emptyTitle': 'Brak otwartych zaproszeń',
  'workspace.invitations.emptyBody':
    'Wszyscy zaproszeni do tej przestrzeni już dołączyli.',
  'workspace.invitations.expires': 'Wygasa {date}',
  'workspace.invitations.expiresSoon': 'wkrótce',
  'workspace.defaults.title': 'Wspólne ustawienia',
  'workspace.defaults.description':
    'Z czym startuje nowy wyjazd i nowa osoba. Każdy może nadpisać to dla siebie w swoim profilu.',
  'workspace.defaults.readOnly': 'Tylko do odczytu',
  'workspace.defaults.saving': 'Zapisywanie ustawień przestrzeni',
  'workspace.defaults.saved': 'Ustawienia przestrzeni są zapisane',
  'workspace.defaults.saveFailed':
    'Ustawienia przestrzeni nie zostały zapisane',
  'workspace.defaults.saveFailedBody':
    'Zmieniać je może tylko właściciel albo administrator. Sprawdź połączenie i spróbuj ponownie.',
  'workspace.currency.label': 'Domyślna waluta',
  'workspace.currency.hint': 'W niej budżetowane są nowe wyjazdy.',
  'workspace.language.label': 'Język',
  'workspace.language.hint':
    'To, co czyta osoba, która nie wybrała własnego języka.',
  'workspace.timezone.label': 'Strefa czasowa',
  'workspace.dateFormat.label': 'Format daty',
  'workspace.weekStart.label': 'Tydzień zaczyna się od',
  'workspace.distance.label': 'Odległość',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Płatności się nie wczytały',
  'billing.loading': 'Wczytywanie planu i rachunków',
  'billing.status.none': 'Brak subskrypcji',
  'billing.status.trialing': 'Okres próbny',
  'billing.status.active': 'Aktywna',
  'billing.status.past_due': 'Płatność nieudana',
  'billing.status.unpaid': 'Nieopłacona',
  'billing.status.paused': 'Wstrzymana',
  'billing.status.canceled': 'Anulowana',
  'billing.status.incomplete': 'Niedokończona',
  'billing.status.incomplete_expired': 'Wygasła',

  'billing.return.pending': 'Sprawdzamy zmianę planu',
  'billing.return.checking': 'Sprawdzamy status rozliczeń',
  'billing.return.confirmed': 'Plan potwierdzony',
  'billing.return.scheduled': 'Zmiana planu zaplanowana',
  'billing.return.delayed': 'Potwierdzenie trwa dłużej',
  'billing.return.body':
    'Odśwież, aby sprawdzić ponownie. Jeśli zmiana nadal nie jest potwierdzona, skontaktuj się z pomocą techniczną.',
  'billing.return.scheduledBody':
    'Zmiana wejdzie w życie {date}. Do tego czasu obowiązuje obecny plan. Nie potwierdza to zmiany liczby miejsc.',

  'billing.checkout.cancelledTitle': 'Płatność przerwana',
  'billing.checkout.cancelledBody':
    'Nic nie zostało obciążone, a plan się nie zmienił.',
  'billing.portal.backTitle': 'Powrót ze Polar',
  'billing.portal.backBody':
    'Wszystko, co tam zmieniono, pojawi się tutaj, gdy Polar to potwierdzi.',
  'billing.refresh': 'Odśwież',
  'billing.readOnly.title': 'Jesteś członkiem tej przestrzeni',
  'billing.readOnly.body':
    'Subskrypcję może zmienić tylko właściciel albo administrator. Wszystko poniżej jest dla Ciebie tylko do odczytu.',

  'billing.hero.label': 'Aktualny plan',
  'billing.hero.endsAtPeriod': 'Kończy się z końcem okresu',
  'billing.hero.perYear': '/ rok',
  'billing.hero.perMonth': '/ mies.',
  'billing.hero.freeAllowance': '{trips} wyjazdy, jeden podróżny',
  'billing.hero.perSeatLine': '{seats} × {price}',
  'billing.hero.singleTraveller': 'Jeden podróżny',
  'billing.price.free': 'Bezpłatnie',
  'billing.provider.opening': 'Otwieranie Polar',
  'billing.renewal.trialEndsToday':
    'Okres próbny kończy się dziś. Pierwsze obciążenie nastąpi potem, o ile wcześniej nie zrezygnujesz.',
  'billing.renewal.trialEndsIn': {
    one: 'Okres próbny kończy się za {value} dzień, a potem nastąpi pierwsze obciążenie, o ile wcześniej nie zrezygnujesz.',
    few: 'Okres próbny kończy się za {value} dni, a potem nastąpi pierwsze obciążenie, o ile wcześniej nie zrezygnujesz.',
    many: 'Okres próbny kończy się za {value} dni, a potem nastąpi pierwsze obciążenie, o ile wcześniej nie zrezygnujesz.',
    other:
      'Okres próbny kończy się za {value} dnia, a potem nastąpi pierwsze obciążenie, o ile wcześniej nie zrezygnujesz.',
  },
  'billing.renewal.trialEnded': 'Okres próbny się skończył.',
  'billing.renewal.endsNoDate':
    'Ten plan ma się zakończyć i nie odnowi się ponownie.',
  'billing.renewal.endsOn':
    'Ten plan kończy się {date}. Nic nie zostanie usunięte — płatne moduły po prostu się zablokują.',
  'billing.renewal.pastDue':
    'Ostatnia płatność nie przeszła. Zaktualizuj kartę, aby nie stracić płatnych modułów.',
  'billing.renewal.unpaid':
    'Ta subskrypcja jest nieopłacona, a płatne moduły są zablokowane.',
  'billing.renewal.paused':
    'Ta subskrypcja jest wstrzymana. Wznów ją, kiedy znów będziesz w drodze.',
  'billing.renewal.lapsed':
    'Wybierz plan poniżej, aby znów odblokować rezerwacje i dziennik.',
  'billing.renewal.incomplete':
    'Polar wciąż czeka na potwierdzenie tej płatności.',
  'billing.renewal.free':
    'Dwa wyjazdy naraz, na nasz koszt. Wyższy plan wybierzesz, kiedy zrobi się ciasno.',
  'billing.renewal.auto': 'Odnawia się automatycznie.',
  'billing.renewal.renewsOn': 'Odnawia się {date}.',

  'billing.usage.title': 'Zużycie',
  'billing.usage.description':
    'Liczone na żywo, więc licznik nigdy nie jest przedawniony. Limity idą za planem obowiązującym w tej chwili.',
  'billing.quota.seats': 'Członkowie',
  'billing.quota.trips': 'Wyjazdy',
  'billing.quota.storageBytes': 'Przestrzeń dyskowa',
  'billing.quota.unlimited': 'Bez limitu',
  'billing.quota.places': 'Miejsca',
  'billing.quota.placesHint':
    'We wszystkich wyjazdach tej przestrzeni roboczej',
  'billing.quota.exhausted.places': 'Limit miejsc został wykorzystany',
  'billing.quota.over.places': 'Limit miejsc przekroczony o {value}',
  'billing.quota.noLimit': 'W tym planie bez limitu',
  'billing.quota.used': 'Zużyte: {quota}',
  'billing.quota.value': '{used} z {limit}',
  'billing.quota.over.seats': {
    one: '{value} miejsce powyżej limitu tego planu',
    few: '{value} miejsca powyżej limitu tego planu',
    many: '{value} miejsc powyżej limitu tego planu',
    other: '{value} miejsca powyżej limitu tego planu',
  },
  'billing.quota.over.trips': {
    one: '{value} miejsce na wyjazd powyżej limitu tego planu',
    few: '{value} miejsca na wyjazdy powyżej limitu tego planu',
    many: '{value} miejsc na wyjazdy powyżej limitu tego planu',
    other: '{value} miejsca na wyjazd powyżej limitu tego planu',
  },
  'billing.quota.over.storage': '{value} powyżej limitu tego planu',
  'billing.quota.exhausted.seats': 'Wszystkie miejsca w tym planie są zajęte',
  'billing.quota.exhausted.trips':
    'Wszystkie miejsca na wyjazdy w tym planie są w użyciu',
  'billing.quota.exhausted.storage': 'Miejsce w tym planie się skończyło',
  'billing.quota.left': 'Zostało {value}',

  'billing.plans.title': 'Plany',
  'billing.plans.description':
    'Plan zmieniasz, kiedy chcesz. Wyższy rozliczamy proporcjonalnie do dnia, a niższy czeka na koniec opłaconego okresu.',
  'billing.interval.label': 'Okres rozliczeniowy',
  /**
   * The two cadences ride inside one pill above the plan cards, and that pill
   * has 326px at 360px wide. `Miesięcznie` / `Rocznie` / `Oszczędzasz` pushed it
   * 20px past the card edge, so the adverbs give way to the equally ordinary
   * `Co miesiąc` / `Co rok`, and the badge says how much cheaper rather than
   * who is doing the saving.
   */
  'billing.interval.monthly': 'Co miesiąc',
  'billing.interval.yearly': 'Co rok',
  'billing.plan.free.name': 'Darmowy',
  'billing.plan.free.tagline': 'Zaplanuj dwa najbliższe wyjazdy',
  'billing.plan.free.feature.trips': 'Dwa wyjazdy naraz i do 150 miejsc',
  'billing.plan.free.feature.itinerary': 'Plan dzień po dniu i mapa',
  'billing.plan.free.feature.lists': 'Listy pakowania i proste budżety',
  'billing.plan.free.feature.atlas':
    'Mapa świata, która pamięta odwiedzone kraje',
  'billing.plan.solo.name': 'Podróżnik',
  'billing.plan.solo.tagline': 'Dla osoby, która planuje wszystko',
  'billing.plan.solo.feature.trips': 'Wyjazdy i miejsca bez limitu',
  'billing.plan.solo.feature.modules':
    'Każdy moduł planowania — rezerwacje, dziennik, budżety, pakowanie',
  'billing.plan.solo.feature.storage': '5 GB na zdjęcia i dokumenty',
  'billing.plan.solo.feature.export': 'Eksport do PDF i kalendarza',
  'billing.plan.crew.name': 'Ekipa',
  'billing.plan.crew.tagline': 'Dla rodzin, przyjaciół i małych zespołów',
  'billing.plan.crew.feature.members':
    'Do dziesięciu osób, rozliczane od osoby',
  'billing.plan.crew.feature.realtime':
    'Współpraca na żywo z widocznymi kursorami',
  'billing.plan.crew.feature.everything':
    'Wyjazdy i miejsca bez limitu oraz wszystkie moduły',
  'billing.plan.crew.feature.storage':
    'Wspólne miejsce na zdjęcia i dokumenty całej grupy',

  'billing.plan.current': 'Aktualny plan',
  'billing.plan.currentBadge': 'Obecny',
  'billing.plan.popular': 'Popularny',
  'billing.plan.switchYearly': 'Rozliczaj rocznie',
  'billing.plan.switchMonthly': 'Rozliczaj miesięcznie',
  'billing.plan.upgradeTo': 'Podnieś do {plan}',
  'billing.plan.changeTo': 'Zmień na {plan}',
  'billing.plan.perMemberMonth': '/ os. / mies.',
  'billing.plan.perMonth': '/ mies.',
  'billing.plan.alwaysFree': 'Zawsze darmowy, bez karty',
  'billing.plan.billedYearly': '{amount} rozliczane rocznie',
  'billing.plan.billedMonthly': '{amount} rozliczane miesięcznie',
  'billing.plan.members': 'Członkowie',
  'billing.plan.membersHint': 'Zmieniaj, kiedy chcesz — płatność idzie za tym.',
  'billing.plan.seatOption': {
    one: '{value} członek',
    few: '{value} członkowie',
    many: '{value} członków',
    other: '{value} członka',
  },

  'billing.invoices.number': 'Faktura',
  'billing.invoices.date': 'Data',
  'billing.invoices.amount': 'Kwota',
  'billing.invoices.status': 'Stan',
  'billing.invoice.paid': 'Zapłacona',
  'billing.invoice.draft': 'Szkic',
  'billing.invoice.void': 'Unieważniona',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Dostawca płatności odrzucił to żądanie. Spróbuj ponownie za chwilę.',
  'billing.failure.reference': 'Numer referencyjny dla wsparcia: {reference}',
  'billing.failure.forbidden':
    'Twoja rola nie pozwala na to w rozliczeniach tego obszaru roboczego. Poproś właściciela lub administratora.',
  'billing.failure.providerRefused':
    'Polar nie przyjął tej zmiany. Porównaj liczbę miejsc z liczbą członków, potem spróbuj ponownie albo skorzystaj z portalu rozliczeń.',
  'billing.failure.rateLimited':
    'Polar jest teraz przeciążony. Nic się nie zmieniło. Spróbuj ponownie za minutę.',
  'billing.failure.notConnected':
    'Rozliczenia nie są jeszcze podłączone w tym wdrożeniu, więc nic się nie zmieniło. Skontaktuj się z pomocą techniczną.',
  'billing.failure.orderNotInvoiceable':
    'Polar nie może wystawić faktury do tego zamówienia. Jeśli brakuje na nim nazwy lub adresu rozliczeniowego, dodaj je w portalu rozliczeń i spróbuj ponownie; w przeciwnym razie skontaktuj się z pomocą techniczną.',
  'billing.discount.toggle': 'Masz kod promocyjny?',
  'billing.discount.label': 'Kod promocyjny',
  'billing.discount.hint': 'Zostanie użyty przy planie, który wybierzesz.',
  'billing.discount.hintCurrent':
    'Użyj go w obecnym planie albo wybierz plan poniżej.',
  'billing.discount.applyCurrent': 'Zastosuj do obecnego planu',
  'billing.discount.applying': 'Stosowanie kodu…',
  'billing.discount.invalidFormat': 'Kod ma od 3 do 64 liter i cyfr.',
  'billing.discount.rejected.invalid':
    'Ten kod jest nieprawidłowy. Sprawdź go i spróbuj ponownie.',
  'billing.discount.rejected.rateLimited':
    'Wypróbowano zbyt wiele kodów. Spróbuj ponownie za godzinę.',
  'billing.discount.rejected.notApplicable': 'Ten kod nie dotyczy tego planu.',
  'billing.discount.rejected.busy':
    'Nie można teraz sprawdzić kodów. Spróbuj ponownie za minutę.',
  'billing.discount.nextRenewal':
    'Kod promocyjny obowiązuje od następnego odnowienia.',
  'billing.discount.appliedTitle': 'Kod promocyjny zastosowany',
  'billing.hero.manage': 'Zarządzaj płatnościami',
  'billing.hero.manageHint':
    'Karty, adres rozliczeniowy, numer VAT, potwierdzenia i rezygnacja są u Polara, który wystawia fakturę.',
  'billing.hero.manageHintNone':
    'Nie ma jeszcze profilu rozliczeniowego. Wybór płatnego planu poniżej go utworzy i od tego momentu portal będzie się otwierał.',
  'billing.portal.opening': 'Otwieranie portalu płatności',
  'billing.plan.notApplied': 'Ta zmiana nie została wprowadzona',
  'billing.plan.cancelInPortal': 'Zrezygnuj w portalu',
  'billing.plan.seatsOverMax': {
    one: 'Ta przestrzeń ma {members} członków, a {plan} rozlicza najwyżej {max}. Usuń {value} osobę przed zmianą.',
    few: 'Ta przestrzeń ma {members} członków, a {plan} rozlicza najwyżej {max}. Usuń {value} osoby przed zmianą.',
    many: 'Ta przestrzeń ma {members} członków, a {plan} rozlicza najwyżej {max}. Usuń {value} osób przed zmianą.',
    other:
      'Ta przestrzeń ma {members} członków, a {plan} rozlicza najwyżej {max}. Usuń {value} osoby przed zmianą.',
  },
  'billing.plan.seatsBelowMembers':
    'Masz {members} członków. Wybierz co najmniej tyle stanowisk — Polar odrzuca subskrypcję z mniejszą liczbą stanowisk niż przypisań.',
  'billing.orders.title': 'Zamówienia',
  'billing.orders.description':
    'Każde zamówienie tej przestrzeni, od najnowszego.',
  'billing.orders.receipts': 'Wszystkie potwierdzenia',
  'billing.orders.unavailableTitle': 'Zamówienia się nie wczytują',
  'billing.orders.unavailableBody':
    'Polar nie odpowiedział na czas w sprawie historii. Wszystko powyżej jest aktualne — spróbuj za chwilę albo przejrzyj pełny zapis w portalu płatności.',
  'billing.orders.emptyTitle': 'Brak zamówień',
  'billing.orders.emptyCustomer':
    'Pierwsza faktura pojawi się tutaj, gdy zamknie się okres rozliczeniowy.',
  'billing.orders.emptyNoCustomer':
    'Ta przestrzeń nigdy nie była obciążona. Wybierz płatny plan, a faktury zaczną się tu zbierać.',
  'billing.orders.tableLabel': 'Historia zamówień',
  'billing.orders.document': 'Dokument',
  'billing.orders.dateUnknown': 'Data nieznana',
  'billing.order.pending': 'W toku',
  'billing.order.refunded': 'Zwrócone',
  'billing.order.partiallyRefunded': 'Częściowo zwrócone',
  'billing.order.noInvoiceDraft':
    'Brak faktury, dopóki zamówienie jest szkicem',
  'billing.order.preparing': 'Przygotowywanie',
  'billing.order.renderingHint':
    'Polar nadal generuje fakturę {number}. Pobieranie wróci za kilka sekund.',
  'billing.order.fetching': 'Pobieranie faktury',
  'billing.order.generating': 'Polar przygotowuje fakturę',
  'billing.order.pdfLabel': 'Faktura {number} w formacie PDF',
  'billing.order.stillWritingTitle': 'Polar nadal wystawia tę fakturę',
  'billing.order.stillWritingBody':
    'Faktura {number} jest generowana. Pobieranie wróci samo za kilka sekund.',
  'billing.order.openFailed': 'Ta faktura się nie otworzyła',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Konto',
  'passkeys.page.title': 'Klucze dostępu',
  'passkeys.page.description':
    'Klucz dostępu pozwala zalogować się odciskiem palca, twarzą lub kluczem sprzętowym, bez wpisywania czegokolwiek.',
  'passkeys.page.back': 'Wróć do ustawień bezpieczeństwa',
  'passkeys.list.label': 'Twoje klucze dostępu',
  'passkeys.add.action': 'Dodaj klucz dostępu',
  'passkeys.add.loading': 'Czekamy na Twoje urządzenie',
  'passkeys.add.added': 'Dodano klucz dostępu',
  'passkeys.add.dismissed': 'Nie dodano klucza dostępu',
  'passkeys.add.exists': 'To urządzenie ma już klucz dostępu do Twojego konta',
  'passkeys.add.failed': 'Nie dodano klucza dostępu. Spróbuj ponownie.',
  'passkeys.add.stale':
    'Ze względów bezpieczeństwa zarządzanie kluczami dostępu wymaga niedawnego logowania. Wybranie „Zaloguj się ponownie” najpierw wyloguje Cię, a potem przeniesie na stronę logowania.',
  'passkeys.error.sessionEnded':
    'Twoja sesja wygasła. Zaloguj się ponownie, aby dalej zarządzać kluczami dostępu.',
  'passkeys.signInAgain': 'Zaloguj się ponownie',
  'passkeys.add.limit':
    'Osiągnięto limit {value} kluczy dostępu. Usuń jeden, aby dodać kolejny.',
  'passkeys.add.unsupported':
    'Ta przeglądarka nie potrafi tworzyć kluczy dostępu. Spróbuj w innej przeglądarce lub na innym urządzeniu.',
  'passkeys.empty.title': 'Brak kluczy dostępu',
  'passkeys.empty.body':
    'Dodaj jeden, a zalogujesz się odciskiem palca, twarzą lub kluczem sprzętowym, bez wpisywania czegokolwiek.',
  'passkeys.row.fallbackName': 'Klucz dostępu · dodano {date}',
  'passkeys.row.added': 'Dodano {date}',
  'passkeys.row.lastUsed': 'Ostatnio użyty {date}',
  'passkeys.row.neverUsed': 'Jeszcze nie używany do logowania',
  'passkeys.badge.synced': 'Synchronizowany',
  'passkeys.badge.singleDevice': 'Tylko na jednym urządzeniu',
  'passkeys.error.title': 'Nie udało się wczytać Twoich kluczy dostępu',
  'passkeys.error.retry': 'Spróbuj ponownie',
  'passkeys.error.rateLimited':
    'Za dużo prób. Spróbuj ponownie za kilka minut.',
  'passkeys.error.generic': 'Sprawdź połączenie i spróbuj ponownie.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Zmień nazwę: {name}',
  'passkeys.rename.fieldLabel': 'Nazwij ten klucz dostępu',
  'passkeys.rename.placeholder': 'Nadaj nazwę, na przykład Telefon służbowy',
  'passkeys.rename.saving': 'Zapisujemy nazwę',
  'passkeys.rename.saved': 'Zapisano nazwę',
  'passkeys.rename.cancel': 'Anuluj',
  'passkeys.rename.save': 'Zapisz',
  'passkeys.rename.failed': 'Nie zapisano nazwy. Spróbuj ponownie.',
  'passkeys.rename.missing':
    'Nie zapisano nazwy. Odśwież stronę i sprawdź listę kluczy dostępu.',
  'passkeys.rename.unknown':
    'Nie udało się potwierdzić zapisu. Odśwież stronę i sprawdź listę kluczy dostępu.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Usuń: {name}',
  'passkeys.delete.title': 'Usunąć ten klucz dostępu?',
  'passkeys.delete.body':
    'Nie zalogujesz się już na to konto przy użyciu {name}.',
  'passkeys.delete.password': 'Hasło',
  'passkeys.delete.passwordHint': 'Wpisz hasło, aby potwierdzić.',
  'passkeys.delete.unnamed': 'tego klucza dostępu bez nazwy',
  'passkeys.delete.savedEntry':
    'Zapis klucza może pozostać na urządzeniu lub w menedżerze haseł.',
  'passkeys.delete.confirmOnly':
    'Nadal możesz korzystać z innych skonfigurowanych metod logowania. Usunięcie klucza dostępu wymaga niedawnego logowania. Jeśli sesja trwa dłużej, zaloguj się ponownie.',
  'passkeys.delete.impersonated':
    'Nie możesz usunąć klucza dostępu podczas działania w imieniu innego konta.',
  'passkeys.delete.refreshed':
    'Ten klucz dostępu był niedostępny. Lista została odświeżona.',
  'passkeys.delete.unknown':
    'Nie udało się potwierdzić usunięcia. Lista kluczy dostępu została odświeżona.',
  'passkeys.delete.confirm': 'Usuń klucz dostępu',
  'passkeys.delete.cancel': 'Anuluj',
  'passkeys.delete.wrongPassword': 'To hasło jest nieprawidłowe.',
  'passkeys.delete.stale':
    'Ze względów bezpieczeństwa usunięcie klucza dostępu wymaga niedawnego logowania. Wybranie „Zaloguj się ponownie” najpierw wyloguje Cię, a potem przeniesie na stronę logowania.',
  'passkeys.delete.removed': 'Usunięto klucz dostępu',
  'passkeys.delete.failed': 'Nie usunięto klucza dostępu. Spróbuj ponownie.',
  'passkeys.delete.removing': 'Usuwamy klucz dostępu',
  'passkeys.delete.passwordRequired':
    'Wpisz hasło, aby usunąć ten klucz dostępu.',
  'workspace.departure.leave': 'Opuść przestrzeń roboczą',
  'workspace.departure.remove': 'Usuń członka',
  'workspace.departure.title': 'Zakończyć członkostwo w {workspace}?',
  'workspace.departure.body':
    '{name} utraci dostęp do {workspace}. Konto tej osoby oraz zachowane podróże i zapisy kosztów pozostaną.',
  'workspace.departure.cancel': 'Anuluj',
  'workspace.departure.pending': 'Kończenie członkostwa…',
  'workspace.departure.lastOwner':
    'Nadaj innemu członkowi rolę właściciela, zanim opuścisz przestrzeń lub usuniesz tego właściciela.',
  'workspace.departure.notPermitted':
    'Twoja obecna rola nie pozwala usunąć tego członka. Odśwież listę członków przed ponowną próbą.',
  'workspace.departure.notFound':
    'Ta osoba nie jest już członkiem tej przestrzeni roboczej.',
  'workspace.departure.impersonated':
    'Zakończ podszywanie się przed zmianą członkostwa w przestrzeni roboczej.',
  'workspace.departure.failed':
    'Nie udało się potwierdzić wyniku. Przeładuj przestrzeń roboczą przed ponowną próbą.',
  'workspace.departure.removed': 'Usunięto członka',
  'workspace.departure.reload': 'Przeładuj przestrzeń roboczą',
  'workspace.departure.activationFailed':
    'Opuszczono tę przestrzeń roboczą. Otwórz następną, aby kontynuować.',
  'workspace.departure.recover': 'Otwórz następną przestrzeń',
  'twoFactor.back': 'Wróć do zabezpieczeń',
  'twoFactor.title': 'Uwierzytelnianie dwuskładnikowe',
  'twoFactor.description':
    'Dodaj drugi krok przy logowaniu adresem e-mail i hasłem.',
  'twoFactor.error':
    'Nie udało się wczytać ustawień uwierzytelniania dwuskładnikowego.',
  'twoFactor.steps.label': 'Skonfiguruj uwierzytelnianie dwuskładnikowe',
  'twoFactor.steps.password': 'Potwierdź swoją tożsamość',
  'twoFactor.steps.key': 'Dodaj klucz do aplikacji uwierzytelniającej',
  'twoFactor.steps.confirm': 'Wpisz kod',
  'twoFactor.steps.state.done': 'Gotowe',
  'twoFactor.steps.state.current': 'Bieżący krok',
  'twoFactor.steps.state.todo': 'Nie rozpoczęto',
  'twoFactor.password.label': 'Twoje hasło',
  'twoFactor.password.hint': 'Pytamy ponownie przed zmianą sposobu logowania.',
  'twoFactor.password.submit': 'Dalej',
  'twoFactor.password.pending': 'Konfigurowanie',
  'twoFactor.password.invalid': 'To hasło jest nieprawidłowe.',
  'twoFactor.key.intro':
    'Dodaj ten nowy klucz do aplikacji uwierzytelniającej, a następnie potwierdź kod. Obecna metoda logowania nie zmieni się do czasu potwierdzenia.',
  'twoFactor.key.matrixLabel':
    'Kod konfiguracji. Ten sam klucz jest dostępny jako tekst',
  'twoFactor.key.matrixFailed':
    'Nie udało się wygenerować kodu dla tego klucza. Wpisz klucz konfiguracji w aplikacji.',
  'twoFactor.key.label': 'Klucz konfiguracji',
  'twoFactor.key.copy': 'Kopiuj klucz',
  'twoFactor.key.copied': 'Skopiowano klucz',
  'twoFactor.key.copyFailed':
    'Przeglądarka nie skopiowała klucza. Zaznacz go i skopiuj ręcznie.',
  'twoFactor.key.open': 'Otwórz w aplikacji uwierzytelniającej',
  'twoFactor.key.startOver': 'Zacznij od nowa',
  'twoFactor.key.startOverHint':
    'Odrzucenie tej konfiguracji nie zmieni obecnej metody logowania.',
  'twoFactor.key.next': 'Klucz został dodany',
  'twoFactor.code.label': 'Kod z aplikacji',
  'twoFactor.code.submit': 'Włącz uwierzytelnianie dwuskładnikowe',
  'twoFactor.code.pending': 'Sprawdzanie',
  'twoFactor.code.invalid':
    'Kod jest nieprawidłowy. Sprawdź godzinę w telefonie i wpisz najnowszy kod z aplikacji.',
  'twoFactor.rateLimited.title': 'Zbyt wiele prób w krótkim czasie',
  'twoFactor.rateLimited.password':
    'Poczekaj, aż ta czynność znów będzie dostępna, i spróbuj ponownie. Wpisane dane nie zostały utracone.',
  'twoFactor.rateLimited.code':
    'Poczekaj, aż ta czynność znów będzie dostępna, i spróbuj ponownie. Wpisane dane nie zostały utracone.',
  'twoFactor.codes.title': 'Twoje kody zapasowe',
  'twoFactor.codes.body':
    'Każdy kod działa raz, jeśli stracisz telefon. Pokazujemy je tylko teraz, więc przechowuj je w bezpiecznym miejscu.',
  'twoFactor.codes.copyAll': 'Kopiuj wszystkie',
  'twoFactor.codes.copied': 'Skopiowano kody zapasowe',
  'twoFactor.codes.download': 'Pobierz jako plik tekstowy',
  'twoFactor.codes.copyFailed':
    'Przeglądarka nie skopiowała kodów. Zaznacz je i skopiuj ręcznie.',
  'twoFactor.codes.stored': 'Mam zapisane te kody zapasowe',
  'twoFactor.codes.done': 'Gotowe',
  'twoFactor.codes.gate': 'Zaznacz pole, aby kontynuować.',
  'twoFactor.codes.lost':
    'Jeśli najpierw opuścisz tę stronę, możesz tutaj utworzyć nowy zestaw. Stary przestanie działać.',
  'twoFactor.codes.leave.title': 'Opuścić stronę bez zapisania kodów?',
  'twoFactor.codes.leave.body':
    'Kody zapasowe pokazujemy tylko raz. Jeśli teraz wyjdziesz, możesz tutaj utworzyć nowy zestaw. Stary przestanie działać.',
  'twoFactor.codes.leave.stay': 'Zostań tutaj',
  'twoFactor.codes.leave.go': 'Opuść stronę',
  'twoFactor.on.title': 'Uwierzytelnianie dwuskładnikowe jest włączone',
  'twoFactor.codes.remaining': {
    one: 'Pozostał {value} kod zapasowy',
    few: 'Pozostały {value} kody zapasowe',
    many: 'Pozostało {value} kodów zapasowych',
    other: 'Pozostało {value} kodu zapasowego',
  },
  'twoFactor.codes.none':
    'Nie masz już kodów zapasowych. Wygeneruj nowy zestaw, dopóki możesz korzystać z aplikacji uwierzytelniającej.',
  'twoFactor.codes.failed':
    'Nie udało się sprawdzić Twoich kodów zapasowych. Spróbuj ponownie.',
  'twoFactor.codes.checking': 'Sprawdzamy Twoje kody zapasowe',
  'twoFactor.codes.generate': 'Wygeneruj nowe kody zapasowe',
  'twoFactor.codes.stale':
    'Zaloguj się ponownie, aby zobaczyć, ile kodów zapasowych Ci zostało.',
  'twoFactor.on.badge': 'Włączone',
  'twoFactor.on.body':
    'Pytamy o kod z aplikacji przy logowaniu adresem e-mail i hasłem, chyba że ta przeglądarka jest zaufana. Logowanie przez Google, Apple lub klucz dostępu nie wymaga kodu.',
  'twoFactor.replace.action': 'Wymień kody zapasowe',
  'twoFactor.replace.title': 'Wymienić kody zapasowe?',
  'twoFactor.replace.body':
    'Otrzymasz nowy zestaw. Obecny przestanie działać natychmiast po kontynuowaniu.',
  'twoFactor.replace.confirm': 'Wymień',
  'twoFactor.replace.pending': 'Wymienianie',
  'twoFactor.nopassword.title': 'Najpierw ustaw hasło',
  'twoFactor.nopassword.body':
    'Uwierzytelnianie dwuskładnikowe wymaga hasła do tego konta. Następna strona poprosi o e-mail i wyśle link do ustawienia hasła. Ustawienie hasła wyloguje Cię wszędzie. Zaloguj się ponownie i wróć tutaj.',
  'twoFactor.nopassword.action': 'Ustaw hasło',
  'twoFactor.setup.pending': 'Sprawdzanie',
  'twoFactor.off.action': 'Wyłącz uwierzytelnianie dwuskładnikowe',
  'twoFactor.off.title': 'Wyłączyć uwierzytelnianie dwuskładnikowe?',
  'twoFactor.off.body':
    'Każdy, kto zna Twoje hasło, będzie mógł zalogować się bez kodu.',
  'twoFactor.off.confirm': 'Wyłącz',
  'twoFactor.off.pending': 'Wyłączanie',
  'twoFactor.off.cancel': 'Pozostaw włączone',
  'security.other.label': 'Wyloguj inne urządzenia',
  'security.other.description':
    'Na innych urządzeniach trzeba zalogować się ponownie. Połączenia zamykają się z opóźnieniem; zaufane przeglądarki, Google, Apple i klucze dostępu pozostają dostępne.',
  'security.other.committed':
    'Inne urządzenia są wylogowane. To urządzenie pozostaje zalogowane.',
  'security.other.refused':
    'Ta operacja nie wprowadziła zmian. Zaloguj się ponownie i potwierdź w ciągu pięciu minut.',
  'security.other.unknown':
    'Wynik jest nieznany. Sprawdź stan przed rozpoczęciem kolejnej operacji.',
  'security.other.pending':
    'Inne sesje zostały unieważnione. Zamykanie połączeń może potrwać dłużej.',
  'security.other.check': 'Sprawdź stan',
  'twoFactor.security.effect':
    'Ta zmiana wylogowuje inne urządzenia i usuwa dotychczasowe zaufanie do przeglądarek. To urządzenie otrzyma nową sesję.',
  'twoFactor.security.currentStep':
    'Użyj aktualnego kodu z aplikacji. Jeśli użyto go już do zmiany zabezpieczeń, poczekaj na nowy.',
  'twoFactor.security.invalidProof':
    'Kod jest nieprawidłowy lub został już użyty. Wpisz nowy kod z aplikacji albo nieużywany kod zapasowy.',
  'twoFactor.security.replace': 'Zmień aplikację uwierzytelniającą',
  'twoFactor.security.codesLost':
    'Zmiana została zapisana, ale nowych kodów zapasowych nie można wyświetlić ponownie. Zaloguj się ponownie, aby sprawdzić ustawienia.',
  'twoFactor.security.changed': 'Ustawienia zabezpieczeń zostały zmienione.',
  'twoFactor.security.fresh':
    'Zaloguj się ponownie i potwierdź zmianę zabezpieczeń w ciągu pięciu minut.',
  'twoFactor.security.expired':
    'Konfiguracja wygasła. Zacznij ponownie; aktywny czynnik nie został zmieniony.',
  'twoFactor.security.stale':
    'Stan zabezpieczeń się zmienił. Odśwież go przed kolejną zmianą.',
  'twoFactor.security.upgrade':
    'Odśwież stronę, aby użyć nowych mechanizmów zabezpieczeń.',
  'twoFactor.security.unavailable':
    'Zmiany zabezpieczeń są niedostępne. Odśwież stronę, aby sprawdzić ponownie.',
  'workspace.delete.email.deleted': 'Obszar roboczy usunięty',
  'workspace.delete.email.receipt':
    'Obszar roboczy {name} został trwale usunięty. Twoje konto pozostaje aktywne.',
  'workspace.delete.email.refused': 'Odmowa usunięcia obszaru roboczego',
  'workspace.delete.email.refusal':
    'Nie udało się usunąć obszaru roboczego {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Nie udało się zweryfikować rozliczeń. Spróbuj ponownie.',
  'workspace.delete.email.live-subscription':
    'Aktywna subskrypcja uniemożliwia usunięcie.',
  'workspace.delete.email.has-other-members':
    'Do tego obszaru roboczego nadal należą inni członkowie.',
  'workspace.delete.email.footer':
    'Poproszono o usunięcie tego obszaru roboczego.',

  'taxonomy.title': 'Kategorie miejsc',
  'taxonomy.description': 'Uporządkuj miejsca w tej przestrzeni roboczej.',
  'taxonomy.addCategory': 'Dodaj kategorię',
  'taxonomy.readOnly':
    'Właściciele i administratorzy przestrzeni mogą zarządzać kategoriami.',
  'taxonomy.empty':
    'Nie ma jeszcze kategorii. Miejsca mogą pozostać bez kategorii.',
  'taxonomy.placeCount': 'Miejsca: {count}',
  'taxonomy.moveUp': 'Przenieś {name} wyżej',
  'taxonomy.moveDown': 'Przenieś {name} niżej',
  'taxonomy.rename': 'Zmień nazwę {name}',
  'taxonomy.delete': 'Usuń {name}',
  'taxonomy.deleteTitle': 'Usunąć kategorię {name}?',
  'taxonomy.deleteImpact': 'Miejsca, które pozostaną bez kategorii: {count}.',
  'taxonomy.deletePreserves':
    'Miejsca zostaną zachowane. Ich liczba może się zmieniać podczas edycji przez innych. Zapisane miejsca z tą kategorią także pozostaną bez kategorii.',
  'taxonomy.loadFailed': 'Nie udało się wczytać kategorii. Spróbuj ponownie.',
  'taxonomy.unknownOutcome': 'Sprawdzanie, czy zmiana została zapisana.',
  'taxonomy.reconcileFailed':
    'Nie udało się potwierdzić zapisu. Wczytaj ponownie przed kolejną próbą.',
  'taxonomy.stale':
    'Kategorie zmieniły się podczas edycji. Sprawdź aktualną listę.',
  'taxonomy.permissionChanged':
    'Twoje uprawnienia w przestrzeni uległy zmianie. Nadal możesz przeglądać kategorie.',
  'taxonomy.usage':
    'Wykorzystane miejsca na kategorie i tagi: {used} z {limit}',
  'taxonomy.unlimited':
    'Wykorzystane miejsca na kategorie i tagi: {used}. Bez limitu.',
  'taxonomy.limitReached':
    'Osiągnięto limit kategorii i tagów. Usuń nieużywany wpis przed dodaniem kolejnego.',
  'taxonomy.moved': 'Przeniesiono {name}.',
  'taxonomy.saved': 'Kategoria zapisana.',
  'taxonomy.deleted': 'Kategoria usunięta. Miejsca zostały zachowane.',
  'taxonomy.reload': 'Wczytaj ponownie',
  'taxonomy.review':
    'Sprawdź aktualną listę przed kolejną próbą. Szkic został zachowany.',
  'taxonomy.colourInvalid': 'Wpisz kolor szesnastkowy, np. #3b82f6.',
  'taxonomy.categoryRemoved':
    'Ta kategoria została usunięta. Wybierz inną lub pozostaw miejsce bez kategorii.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Poradnik',
  'help.eyebrow': 'Poradnik',
  'help.title': 'Jak korzystać z planned.travel',
  'help.description': 'Jak łączą się ze sobą ekrany, prostymi słowami.',
  'help.search.label': 'Znajdź artykuł po tytule',
  'help.search.placeholder': 'Szukaj po tytule',
  'help.search.count': {
    one: '{count} artykuł',
    few: '{count} artykuły',
    many: '{count} artykułów',
    other: '{count} artykułu',
  },
  'help.search.clear': 'Wyczyść wyszukiwanie',
  'help.empty.title': 'Nic nie pasuje',
  'help.empty.body':
    'Spróbuj krótszego słowa albo wyczyść wyszukiwanie, aby zobaczyć wszystkie artykuły.',
  'help.contents': 'Spis treści',
  'help.contents.label': 'Spis treści poradnika',
  'help.next': 'Dalej: {title}',
  'help.anchor.copy': 'Kopiuj link do sekcji {section}',
  'help.anchor.copied': 'Skopiowano link',
  'help.anchor.failed':
    'Nie udało się skopiować linku. Pasek adresu wskazuje teraz tę sekcję.',
  'help.notFound.title': 'Nie ma takiego artykułu',
  'help.notFound.body':
    'Link może być stary albo błędnie wpisany. Aktualna lista jest w poradniku.',
  'help.notFound.back': 'Wróć do poradnika',
  'help.error': 'Nie udało się wczytać poradnika',
  'help.article.getting-started.title': 'Pierwsze kroki',
  'help.article.getting-started.summary':
    'Twoja przestrzeń, pierwszy wyjazd i gdzie co znaleźć.',
  'help.article.getting-started.intro':
    'planned.travel trzyma cały wyjazd w jednym miejscu: dni, rezerwacje, pakowanie i pieniądze.',
  'help.article.getting-started.workspace.heading':
    'Twoja przestrzeń i wyjazdy',
  'help.article.getting-started.workspace.body':
    'Wszystko, co planujesz, znajduje się w przestrzeni, a każdy wyjazd należy do dokładnie jednej. Nowy wyjazd widzą tylko jego członkowie, dopóki nie zmieni się jego widoczności.',
  'help.article.getting-started.workspace.switch':
    'Pracujesz w jednej przestrzeni naraz. Menu konta pokazuje te, do których należysz, więc możesz się między nimi przełączać albo utworzyć kolejną.',
  'help.article.getting-started.trip.heading': 'Rozpoczynanie wyjazdu',
  'help.article.getting-started.trip.open.title': 'Otwórz swoje wyjazdy',
  'help.article.getting-started.trip.open.detail':
    'Wybierz w nawigacji Moje wyjazdy, a potem Wszystkie wyjazdy. Jeśli nie masz jeszcze wyjazdów, pierwszy ekran zaproponuje rozpoczęcie.',
  'help.article.getting-started.trip.new.title': 'Wybierz Nowy wyjazd',
  'help.article.getting-started.trip.new.detail':
    'Nadaj wyjazdowi nazwę. To wystarczy: cel, daty i waluta budżetu mogą poczekać.',
  'help.article.getting-started.trip.create.title': 'Utwórz wyjazd',
  'help.article.getting-started.trip.create.detail':
    'Wybierz Utwórz wyjazd. Jeśli podasz daty, na ich podstawie powstanie plan dzień po dniu.',
  'help.article.getting-started.trip.undated.title': 'Nie masz jeszcze dat?',
  'help.article.getting-started.trip.undated.body':
    'Wyjazd bez dat i tak ma ponumerowane dni, więc możesz zacząć planować, zanim cokolwiek zarezerwujesz.',
  'help.article.getting-started.around.heading': 'Jak się poruszać',
  'help.article.getting-started.around.body':
    'Cztery sekcje są zawsze w nawigacji: na szerokim ekranie u góry, a na telefonie na dole:',
  'help.article.getting-started.around.trips':
    'Moje wyjazdy: to, co przed tobą, i wszystkie wyjazdy, które planujesz.',
  'help.article.getting-started.around.vacay':
    'Urlopy: dni, kiedy cię nie ma, zestawione z dniami innych osób.',
  'help.article.getting-started.around.atlas':
    'Mapa świata: mapa krajów, w których udało ci się być.',
  'help.article.getting-started.around.journey':
    'Dziennik: dziennik podróży tworzony z twoich wyjazdów.',
  'help.article.getting-started.around.tabs':
    'Wewnątrz wyjazdu są karty Plan dnia, Transport, Rezerwacje, Listy, Koszty, Pliki i Współpraca.',
  'help.article.getting-started.around.menu':
    'Menu konta, pod twoim zdjęciem, zawiera Ustawienia, Plan i płatności oraz ten poradnik.',
  'help.article.getting-started.next.heading': 'Co dalej',
  'help.article.getting-started.next.trips.label': 'Twoje wyjazdy',
  'help.article.getting-started.next.trips.description':
    'Zobacz wszystkie wyjazdy albo zacznij nowy.',
  'help.article.getting-started.next.settings.label': 'Ustawienia',
  'help.article.getting-started.next.settings.description':
    'Twój profil, język, wygląd i powiadomienia.',
  'help.article.planning-a-trip-day-by-day.title':
    'Planowanie wyjazdu dzień po dniu',
  'help.article.planning-a-trip-day-by-day.summary':
    'Dodawaj miejsca, przypisuj im dni i trzymaj obok nich notatki oraz przejazdy.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Karta Plan dnia pokazuje wyjazd dzień po dniu, obok mapy i panelu z zebranymi przez ciebie miejscami.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dni i przystanki',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Każdy dzień to jedna lista w kolejności, w jakiej go spędzisz: przystanki, notatki i przejazdy. Przystanek to miejsce przypisane do któregoś dnia.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Miejsce bez dnia czeka w panelu Miejsca, dopóki go nie przypiszesz.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Kto może zmieniać plan',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Plan mogą zmieniać właściciel wyjazdu i osoby z prawem edycji. Pozostali mogą go tylko czytać, a zarchiwizowany wyjazd jest tylko do odczytu.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Dodawanie miejsca',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Wybierz Dodaj miejsce',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Otworzy się formularz nowego miejsca.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Nadaj mu nazwę',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Na początek wystarczy nazwa. Położenie możesz ustawić później.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Wybierz dzień albo zostaw bez planu',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Z wybranym dniem miejsce staje się przystankiem tego dnia. Bez niego zostaje w panelu Miejsca.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Aby zacząć od mapy, otwórz menu obok przycisku Dodaj miejsce, wybierz Umieść na mapie i wskaż punkt.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Przenoszenie między dniami',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Przeciągnij przystanek lub notatkę za uchwyt, aby zmienić kolejność albo przenieść je na inny dzień. W menu przystanku znajdziesz też opcje Przenieś do innego dnia i Przenieś do niezaplanowanych.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Miejsce może wystąpić w danym dniu tylko raz, a notatka zawsze należy do któregoś dnia.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Gdy fokus jest na uchwycie zmiany kolejności: podnieś element, przesuń go strzałkami, a potem naciśnij ponownie, aby go upuścić. Escape przywraca go na miejsce.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Przystanki z godziną',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Jeśli nowe położenie jest sprzeczne z godziną elementu, najpierw zapytamy. Przeniesienie usuwa godzinę.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Notatki',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Wybierz przy danym dniu Dodaj notatkę, aby zapisać coś, co nie jest miejscem, na przykład przypomnienie o odbiorze biletów.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'W planie dnia widać jedną linijkę notatki. Możesz dodać dłuższy opis, godzinę i ikonę.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Rezerwacje i transport w planie dnia',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Wybierz dzień, aby zobaczyć razem jego noclegi, notatki i rezerwacje. Możesz stamtąd dodać nocleg.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Przejazdy dodane na karcie Transport pojawiają się w dniach, w których się odbywają. Dzień przejazdu wynika z jego dat, więc zmieniaj je na tej karcie.',
  'help.article.getting-started.next.planning.label':
    'Planowanie wyjazdu dzień po dniu',
  'help.article.getting-started.next.planning.description':
    'Dodawaj miejsca, układaj dni i rób notatki.',
  'help.article.money-and-who-owes-what.title':
    'Pieniądze i kto komu ile jest winien',
  'help.article.money-and-who-owes-what.summary':
    'Zapisuj, ile kosztuje wyjazd, dziel koszty i sprawdzaj, kto komu jest winien.',
  'help.article.money-and-who-owes-what.intro':
    'Otwórz wyjazd i wybierz Koszty. Znajdziesz tam wydatki wyjazdu oraz to, ile każda osoba jest winna i ile należy się jej.',
  'help.article.money-and-who-owes-what.expense.heading': 'Zapisywanie wydatku',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Wybierz Dodaj wydatek',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Przycisk znajduje się u góry karty Koszty.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Napisz, na co to było',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Podaj nazwę i kwotę. Możesz też ustawić kategorię i datę oraz dodać notatkę.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Wskaż, kto zapłacił',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pole Zapłacił ma na początku wartość Jeszcze nikt. Wybierz osobę, która zapłaciła, aby pozostali byli jej winni, a potem wybierz Dodaj wydatek.',
  'help.article.money-and-who-owes-what.expense.change':
    'Wydatek możesz edytować lub usunąć w jego wierszu. Usunięcia nie można cofnąć.',
  'help.article.money-and-who-owes-what.split.heading': 'Podział',
  'help.article.money-and-who-owes-what.split.body':
    'Nowy wydatek dzieli się po równo między wszystkich na wyjeździe. Odznacz osoby, których nie dotyczy, albo wybierz inny sposób podziału.',
  'help.article.money-and-who-owes-what.split.equal':
    'Po równo: każda uwzględniona osoba płaci tyle samo.',
  'help.article.money-and-who-owes-what.split.exact':
    'Co do kwoty: wpisujesz, ile kto jest winien, a kwoty muszą dać razem całą sumę.',
  'help.article.money-and-who-owes-what.split.shares':
    'Udziały: ważysz podział, na przykład 2 udziały dla pary i 1 dla każdej pozostałej osoby.',
  'help.article.money-and-who-owes-what.split.percent':
    'Procenty: przypisujesz każdej osobie procent, a razem musi być 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Waluty',
  'help.article.money-and-who-owes-what.currency.budget':
    'Każdy wyjazd ma walutę budżetu, wybraną przy jego tworzeniu. Sumy i salda są w tej walucie.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Jeśli płacisz w innej walucie, wybierz ją przy wydatku i wpisz, ile to było w walucie budżetu według wyciągu. Zachowywane są obie kwoty, a kurs między nimi nie zmienia się wraz z kursami na rynku. Jeśli wyjazd ma już kurs dla tej waluty, formularz podpowiada kwotę, którą możesz zmienić.',
  'help.article.money-and-who-owes-what.currency.display':
    'Waluta wyświetlania dodaje drugą, przybliżoną kwotę w wybranej walucie, widoczną tylko dla ciebie. Kwota bez zapisanego kursu ma oznaczenie Nieprzeliczone.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Zmiana waluty budżetu',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Może to zrobić tylko właściciel wyjazdu na karcie Koszty. Właściciel potwierdza jeden kurs i po nim przeliczane są sumy i salda.',
  'help.article.money-and-who-owes-what.settle.heading': 'Rozliczanie',
  'help.article.money-and-who-owes-what.settle.body':
    'Rozliczenie podpowiada, kto komu powinien zapłacić, aby wszyscy byli kwita. Salda pokazują, jak stoi każda osoba.',
  'help.article.money-and-who-owes-what.settle.record':
    'Gdy ktoś zapłaci, wybierz Rozlicz przy podpowiedzi, sprawdź dane i zapisz wpłatę. Dla każdej innej wpłaty wybierz Dodaj wpłatę.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Wpłaty nie można edytować. Jeśli jest błędna, usuń ją i zapisz ponownie.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Pieniądze nie są przesyłane',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Zapisanie wpłaty tylko aktualizuje salda. Pieniądze przekazujesz samodzielnie, na przykład przelewem lub gotówką.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Kto może zmieniać koszty',
  'help.article.money-and-who-owes-what.roles.write':
    'Właściciele wyjazdu i osoby z prawem edycji mogą dodawać, edytować i usuwać wydatki oraz zapisywać wpłaty.',
  'help.article.money-and-who-owes-what.roles.read':
    'Osoby z prawem podglądu oraz członkowie przestrzeni roboczej, którzy widzą wyjazd, ale w nim nie uczestniczą, mogą czytać koszty, ale ich nie zmieniają. W zarchiwizowanym wyjeździe nikt nie może ich zmieniać, dopóki nie zostanie przywrócony.',
  'help.article.getting-started.next.money.label':
    'Pieniądze i kto komu ile jest winien',
  'help.article.getting-started.next.money.description':
    'Zapisuj koszty, dziel je i rozliczaj się.',
  'help.article.packing-lists.title': 'Listy pakowania',
  'help.article.packing-lists.summary':
    'Twórz listy pakowania i zadań, odhaczaj pozycje i kopiuj wyjazdy.',
  'help.article.packing-lists.intro':
    'Otwórz wyjazd i wybierz Listy. Znajdziesz tam listy pakowania i zadania tego wyjazdu.',
  'help.article.packing-lists.packs.heading': 'Pakowanie i zadania',
  'help.article.packing-lists.packs.add.title': 'Wybierz Nowa lista',
  'help.article.packing-lists.packs.add.detail':
    'Przycisk jest u góry karty Listy.',
  'help.article.packing-lists.packs.shape.title':
    'Określ, do czego służy lista',
  'help.article.packing-lists.packs.shape.detail':
    'Nazwij ją i wybierz rodzaj: Pakowanie, Do zrobienia, Zakupy lub Dokumenty. W polu Należy do zostaw Wszyscy na wyjeździe albo wskaż jedną osobę.',
  'help.article.packing-lists.packs.items.title': 'Dodaj pozycje',
  'help.article.packing-lists.packs.items.detail':
    'Wpisz pozycję w polu pod listą i naciśnij Enter. Przycisk obok pola otwiera pełny formularz, w którym ustawisz wagę, grupę lub osobę odpowiedzialną.',
  'help.article.packing-lists.packs.groups':
    'Wybierz Dodaj grupę, aby ułożyć pozycje pod nagłówkami, na przykład Ubrania. Pusta lista pakowania proponuje też Dodaj zestaw startowy z typowymi rzeczami na początek.',
  'help.article.packing-lists.packs.templates':
    'Aby użyć listy ponownie, wybierz w jej menu Zapisz jako szablon. Szablon widzą wszyscy w twojej przestrzeni roboczej, a przycisk Z szablonu dodaje z niego nową listę do wyjazdu.',
  'help.article.packing-lists.packs.roles.title': 'Kto może zmieniać listy',
  'help.article.packing-lists.packs.roles.body':
    'Listy mogą zmieniać właściciel i edytorzy wyjazdu. Inne osoby, które widzą wyjazd, mogą je czytać. W zarchiwizowanym wyjeździe nikt nie może ich zmieniać, dopóki nie zostanie przywrócony.',
  'help.article.packing-lists.ticking.heading': 'Odhaczanie',
  'help.article.packing-lists.ticking.body':
    'Zaznacz pole przy pozycji, gdy ją spakujesz lub załatwisz. Każdy, kto otworzy listę, widzi to samo zaznaczenie, a pasek postępu się przesuwa.',
  'help.article.packing-lists.ticking.filters':
    'Jeszcze do zrobienia i Zrobione filtrują pozycje według zaznaczenia. Wspólne pokazuje listy dla wszystkich na wyjeździe, a Moje te, które należą do ciebie.',
  'help.article.packing-lists.ticking.all':
    'W menu listy znajdziesz Odhacz wszystko, Odznacz wszystko oraz Wyczyść na kolejny wyjazd, które zachowuje pozycje i usuwa zaznaczenia.',
  'help.article.packing-lists.copy.heading': 'Kopiowanie wyjazdu',
  'help.article.packing-lists.copy.body':
    'Na stronie Moje wyjazdy otwórz menu wyjazdu i wybierz Kopiuj. Nazwij kopię, ustaw daty lub wybierz Kopiuj bez dat, a potem Kopiuj wyjazd. Wyjazd może skopiować każdy, kto go widzi, i kopia należy do tej osoby.',
  'help.article.packing-lists.copy.carries':
    'Przenoszą się dni, miejsca, notatki i listy z wyjątkiem list zadań. W skopiowanej liście nic nie jest odhaczone i nikt nie jest przypisany.',
  'help.article.packing-lists.copy.stays.title': 'Co nie jest kopiowane',
  'help.article.packing-lists.copy.stays.body':
    'Nie są kopiowane rezerwacje, transport, pobyty, wydatki, pliki ani uczestnicy wyjazdu.',
  'help.article.getting-started.next.packing.label': 'Listy pakowania',
  'help.article.getting-started.next.packing.description':
    'Spakuj się, odhaczaj i skopiuj wyjazd.',
  'help.article.sharing-a-trip.title': 'Udostępnianie wycieczki',
  'help.article.sharing-a-trip.summary':
    'Dodawaj osoby do wycieczki, wybieraj, co mogą robić, i decyduj, kto ją widzi.',
  'help.article.sharing-a-trip.intro':
    'Przycisk Udostępnij na górze wycieczki otwiera ekran Osoby. Widać na nim, kto jedzie i kto może znaleźć wycieczkę.',
  'help.article.sharing-a-trip.members.heading':
    'Uczestnicy wycieczki i ich role',
  'help.article.sharing-a-trip.members.body':
    'Uczestnik wycieczki to osoba z kontem, która do niej należy. Każdy ma jedną rolę.',
  'help.article.sharing-a-trip.members.owner':
    'Właściciel: może to samo co edytor, a ponadto zmienia dane wycieczki, archiwizuje ją lub usuwa i zarządza osobami.',
  'help.article.sharing-a-trip.members.editor':
    'Edytor: zmienia plan i koszty oraz bierze udział w rozmowie, notatkach i ankietach wycieczki.',
  'help.article.sharing-a-trip.members.viewer':
    'Obserwator: czyta wycieczkę, w tym koszty i rozmowę, ale niczego nie zmienia.',
  'help.article.sharing-a-trip.members.add':
    'Aby kogoś dodać, właściciel w sekcji Dodaj kogoś wyszukuje osobę z przestrzeni, wybiera rolę w polu Dołącza jako, a potem Dodaj do wycieczki.',
  'help.article.sharing-a-trip.members.change':
    'Właściciel może zmienić rolę uczestnika lub usunąć go z listy. Wycieczka może mieć kilku właścicieli.',
  'help.article.sharing-a-trip.members.link':
    'Właściciel może też utworzyć link do podróży. Osoby z przestrzeni, które go otworzą, mogą dołączyć jako obserwatorzy lub edytorzy, nigdy jako właściciele. Po zastąpieniu lub wyłączeniu linku wysłane wcześniej kopie przestają działać.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Ktoś spoza przestrzeni',
  'help.article.sharing-a-trip.members.workspace.body':
    'Uczestnikami wycieczki mogą być tylko osoby z twojej przestrzeni. Nową osobę najpierw zaprasza w Ustawieniach właściciel lub administrator przestrzeni.',
  'help.article.sharing-a-trip.guests.heading': 'Goście',
  'help.article.sharing-a-trip.guests.body':
    'Gość to osoba, która jedzie z tobą i nie ma konta. Gość to tylko imię: nie może się zalogować i nie dostaje powiadomień.',
  'help.article.sharing-a-trip.guests.add':
    'Aby go dodać, właściciel wpisuje imię w sekcji Podróżują z tobą i wybiera Dodaj gościa. Dwoje gości jednej wycieczki nie może mieć tego samego imienia, a wycieczka mieści do 50 gości.',
  'help.article.sharing-a-trip.guests.manage':
    'Właściciel może zmienić imię gościa lub go usunąć. Jeśli ta osoba dołączy później jako uczestnik, właściciel może połączyć gościa z tym uczestnikiem. Tego nie można cofnąć.',
  'help.article.sharing-a-trip.visibility.heading': 'Kto widzi wycieczkę',
  'help.article.sharing-a-trip.visibility.private':
    'Nowa wycieczka jest prywatna: widzą ją tylko uczestnicy.',
  'help.article.sharing-a-trip.visibility.workspace':
    'W sekcji Kto może znaleźć tę wycieczkę właściciel może włączyć opcję Widoczna dla wszystkich w przestrzeni. Wtedy każdy z przestrzeni może ją otworzyć i przeczytać, ale plan zmieniają tylko właściciele i edytorzy.',
  'help.article.sharing-a-trip.leaving.heading': 'Opuszczanie wycieczki',
  'help.article.sharing-a-trip.leaving.body':
    'Każdy uczestnik może odejść: na ekranie Osoby wybierz obok swojego imienia Opuść tę wycieczkę i potwierdź.',
  'help.article.sharing-a-trip.leaving.private':
    'To, co dodałeś, zostaje w wycieczce. Prywatnej wycieczki nie otworzysz, dopóki ktoś nie doda cię ponownie. Jeśli wycieczka jest widoczna dla przestrzeni, nadal możesz ją czytać.',
  'help.article.sharing-a-trip.leaving.costs':
    'Odejście nie usuwa twojego udziału w kosztach: twoje udziały zostają, a nierozliczone pieniądze pozostają w saldach.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Ostatni właściciel',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Wycieczka zawsze ma co najmniej jednego właściciela. Jeśli jesteś jedynym, najpierw mianuj właścicielem kogoś innego.',
  'help.article.getting-started.next.sharing.label': 'Udostępnianie wycieczki',
  'help.article.getting-started.next.sharing.description':
    'Dodawaj osoby, przydzielaj role i wybieraj, kto widzi wycieczkę.',
  'help.article.your-account-and-security.title':
    'Twoje konto i bezpieczeństwo',
  'help.article.your-account-and-security.summary':
    'Profil, wygląd i powiadomienia, logowanie oraz Twoja przestrzeń robocza.',
  'help.article.your-account-and-security.intro':
    '„Ustawienia” w menu konta zbiera opcje Twojego konta i przestrzeni roboczej.',
  'help.article.your-account-and-security.profile.heading': 'Twój profil',
  'help.article.your-account-and-security.profile.body':
    '„Profil” pokazuje Twoje imię i nazwisko, adres e-mail i rolę w przestrzeni. Nazwa i adres pochodzą z konta, którym się logujesz.',
  'help.article.your-account-and-security.profile.regional':
    'W sekcji „Daty, pieniądze i jednostki” możesz wybrać własną strefę czasową, walutę, format daty, pierwszy dzień tygodnia i jednostkę odległości. To, co zostaje na domyślnym ustawieniu, podąża za przestrzenią. Wybierz „Zapisz zmiany”, aby zachować wybór.',
  'help.article.your-account-and-security.preferences.heading':
    'Język, wygląd i powiadomienia',
  'help.article.your-account-and-security.preferences.language':
    'W sekcji „Język” wybierz język, w którym czytasz produkt. Wybór dotyczy tylko Ciebie, na każdym urządzeniu, na którym się logujesz. „Idź za przestrzenią” przywraca język przestrzeni.',
  'help.article.your-account-and-security.preferences.appearance':
    'W sekcji „Wygląd” możesz:',
  'help.article.your-account-and-security.preferences.theme':
    'Wybrać motyw „Jasny”, „Ciemny” lub „Systemowy”. „Systemowy” podąża za urządzeniem.',
  'help.article.your-account-and-security.preferences.layout':
    'Włączyć „Szeroki układ”, aby korzystać z całej szerokości aplikacji. To ustawienie zapisuje się tylko w tej przeglądarce.',
  'help.article.your-account-and-security.preferences.motion':
    'Włączyć „Ogranicz animacje”, aby ograniczyć animacje.',
  'help.article.your-account-and-security.preferences.map':
    'Wybrać w polu „Styl mapy” mapę dla planera i atlasu.',
  'help.article.your-account-and-security.preferences.codes':
    'Włączyć „Ukrywaj kody potwierdzeń, dopóki o nie nie poproszę”, aby kody potwierdzeń przy rezerwacjach i transportach były zasłonięte, dopóki któregoś nie klikniesz lub nie dotkniesz.',
  'help.article.your-account-and-security.preferences.notifications':
    'W sekcji „Powiadomienia” każdy rodzaj zdarzenia ma własne przełączniki, między innymi „W aplikacji” i „E-mail”. Dotyczą tylko Ciebie: wyłączenie zmienia to, o czym się dowiadujesz, a nie to, co się dzieje.',
  'help.article.your-account-and-security.security.heading':
    'Logowanie i bezpieczeństwo',
  'help.article.your-account-and-security.security.body':
    '„Bezpieczeństwo” pokazuje, czy Twój adres e-mail jest zweryfikowany i jak się logujesz.',
  'help.article.your-account-and-security.security.password':
    'Aby ustawić nowe hasło, wybierz „Zmień hasło”, a potem „Poproś o nowy link”. Dostaniesz e-mailem link, który działa raz i wygasa po godzinie.',
  'help.article.your-account-and-security.security.two-factor':
    '„Uwierzytelnianie dwuskładnikowe” wymaga kodu z aplikacji uwierzytelniającej przy logowaniu e-mailem i hasłem. Wybierz „Włącz”, potwierdź hasło, dodaj klucz konfiguracyjny do aplikacji i wpisz kod, który pokaże.',
  'help.article.your-account-and-security.security.passkeys':
    'W „Zarządzaj kluczami” dodajesz, nazywasz i usuwasz klucze dostępu, dzięki którym logujesz się odciskiem palca, twarzą lub kluczem bezpieczeństwa.',
  'help.article.your-account-and-security.security.backup.title':
    'Zachowaj kody zapasowe',
  'help.article.your-account-and-security.security.backup.body':
    'Po włączeniu logowania dwuskładnikowego dostajesz kody zapasowe, pokazywane tylko wtedy. Każdy działa raz, gdy nie możesz użyć aplikacji uwierzytelniającej.',
  'help.article.your-account-and-security.security.sessions':
    '„Wyloguj się” kończy sesję w tej przeglądarce, a inne urządzenia pozostają zalogowane. Aby je wylogować, wybierz „Wyloguj inne urządzenia”, gdy ta opcja jest dostępna.',
  'help.article.your-account-and-security.workspace.heading':
    'Twoja przestrzeń robocza',
  'help.article.your-account-and-security.workspace.body':
    'Przestrzeń robocza ma własne wycieczki, miejsca i osoby. Jeśli należysz do kilku, przełączasz je w menu konta.',
  'help.article.your-account-and-security.workspace.settings':
    '„Przestrzeń” w „Ustawienia” pokazuje członków i ich role, zajęte miejsca i oczekujące zaproszenia. W sekcji „Wspólne ustawienia” właściciel lub administrator przestrzeni ustawia walutę, język, strefę czasową, format daty, pierwszy dzień tygodnia i jednostkę odległości, z którymi zaczynają członkowie.',
  'help.article.your-account-and-security.workspace.invite':
    'Aby kogoś zaprosić, właściciel lub administrator otwiera w menu konta „Administracja”, a potem „Członkowie”.',
  'help.article.your-account-and-security.workspace.leave':
    'Aby odejść, wybierz „Opuść przestrzeń roboczą” obok swojego nazwiska na liście członków i potwierdź. Tracisz dostęp do przestrzeni. Twoje konto zostaje, podobnie jak wycieczki i zapisy kosztów w przestrzeni.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Ostatni właściciel',
  'help.article.your-account-and-security.workspace.owner.body':
    'Przestrzeń zawsze ma co najmniej jednego właściciela. Jeśli jesteś jedynym, nie możesz z niej odejść.',
  'help.article.getting-started.next.account.label':
    'Twoje konto i bezpieczeństwo',
  'help.article.getting-started.next.account.description':
    'Ustaw język i motyw, zarządzaj logowaniem i zobacz swoją przestrzeń.',
  'help.article.keyboard-shortcuts.title': 'Skróty klawiszowe',
  'help.article.keyboard-shortcuts.summary':
    'Klawisze, które działają podczas pisania w rozmowie, przesuwania elementów w planerze oraz w mapie i jej listach.',
  'help.article.keyboard-shortcuts.intro':
    'To wszystkie skróty klawiszowe w produkcie. Żaden nie działa wszędzie: każdy działa tylko tam, gdzie jest opisany.',
  'help.article.keyboard-shortcuts.conv.heading': 'Pisanie w rozmowie',
  'help.article.keyboard-shortcuts.conv.body':
    'W polu wiadomości w rozmowie, na urządzeniu z myszą lub gładzikiem:',
  'help.article.keyboard-shortcuts.conv.send': 'Wysyła wiadomość.',
  'help.article.keyboard-shortcuts.conv.line': 'Dodaje nowy wiersz.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Anuluje podczas edytowania wiadomości lub odpowiadania na nią.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Na ekranie dotykowym Enter dodaje wiersz. Aby wysłać, użyj przycisku wysyłania.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Przesuwanie elementów w planerze',
  'help.article.keyboard-shortcuts.planner.body':
    'Każdy przystanek, notatka i transport w dniu ma uchwyt zmiany kolejności. Gdy uchwyt ma fokus:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Podnosi element, a gdy jest trzymany, upuszcza go w dniu, nad którym się znajduje. Enter robi to samo.',
  'help.article.keyboard-shortcuts.planner.move':
    'Przesuwa trzymany element w górę i w dół planu oraz między dniami.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Odkłada trzymany element tam, gdzie był.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Gdy nic nie jest trzymane, najpierw przestaje stawiać pinezkę na mapie, potem czyści zaznaczenie.',
  'help.article.keyboard-shortcuts.map.heading': 'Mapa i jej listy',
  'help.article.keyboard-shortcuts.map.list':
    'W atlasie lista krajów jest jednym przystankiem dla klawisza Tab. Gdy fokus jest na kraju z listy:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Przechodzi w górę i w dół listy, po jednym kraju.',
  'help.article.keyboard-shortcuts.map.page':
    'Przechodzi o pięć krajów w górę. Page Down przechodzi o pięć w dół.',
  'help.article.keyboard-shortcuts.map.home':
    'Przechodzi do pierwszego kraju. End przechodzi do ostatniego.',
  'help.article.keyboard-shortcuts.map.type':
    'Wpisanie początku nazwy kraju przenosi do niego.',
  'help.article.keyboard-shortcuts.map.bars':
    'Filtr kategorii nad mapą i przyciski sterowania mapą to paski narzędzi. Gdy fokus jest na przycisku w jednym z nich:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Przechodzi między przyciskami: wzdłuż filtra albo w górę i w dół sterowania.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Przechodzi do pierwszego przycisku. End przechodzi do ostatniego.',
  'help.article.getting-started.next.shortcuts.label': 'Skróty klawiszowe',
  'help.article.getting-started.next.shortcuts.description':
    'Zobacz, które klawisze piszą, przesuwają i przeglądają za Ciebie.',
  'help.article.plans-and-billing.title': 'Plany i płatności',
  'help.article.plans-and-billing.summary':
    'Sprawdź plan i limity swojego obszaru roboczego, zmień plan i zarządzaj płatnością.',
  'help.article.plans-and-billing.intro':
    'Plan należy do obszaru roboczego, a nie do osoby. Wszystko jest na ekranie „Płatności” w Ustawieniach.',
  'help.article.plans-and-billing.read.heading':
    'Odczytanie planu i jego limitów',
  'help.article.plans-and-billing.read.body':
    'U góry ekranu widać aktualny plan i to, czy się odnawia, czy kończy. Niżej zużycie pokazuje, ile z każdego limitu obszar już wykorzystał: członków, podróży, miejsca na pliki i miejsc.',
  'help.article.plans-and-billing.read.live':
    'Zużycie liczy się na żywo i dotyczy planu obowiązującego teraz. Miernik mówi, kiedy limit jest wyczerpany i kiedy plan nie ma limitu.',
  'help.article.plans-and-billing.read.role.title':
    'Zmieniać mogą tylko właściciele i administratorzy',
  'help.article.plans-and-billing.read.role.body':
    'Jeśli jesteś członkiem obszaru roboczego, możesz czytać ekran „Płatności”, ale nie możesz go zmieniać.',
  'help.article.plans-and-billing.change.heading': 'Zmiana planu',
  'help.article.plans-and-billing.change.interval.title':
    'Wybierz miesięcznie lub rocznie',
  'help.article.plans-and-billing.change.interval.detail':
    'Użyj przełącznika „Okres rozliczeniowy” nad planami.',
  'help.article.plans-and-billing.change.members.title': 'Ustaw członków',
  'help.article.plans-and-billing.change.members.detail':
    'W planie rozliczanym od członka najpierw wybierz liczbę członków. Nie może być mniejsza niż liczba osób już w obszarze.',
  'help.article.plans-and-billing.change.choose.title': 'Wybierz plan',
  'help.article.plans-and-billing.change.choose.detail':
    'Naciśnij przycisk przy wybranym planie. Zależnie od zmiany przejdziesz do Polar, by zapłacić, albo zmiana zostanie zastosowana i wrócisz tutaj.',
  'help.article.plans-and-billing.change.confirm':
    'Ekran potwierdzi nowy plan albo poda, że zmiana jest zaplanowana, i kiedy zacznie działać. Jeśli nadal czeka, użyj „Odśwież”.',
  'help.article.plans-and-billing.change.code':
    'Masz kod promocyjny? Otwórz „Masz kod promocyjny?” nad planami i wpisz go. Działa od następnego odnowienia.',
  'help.article.plans-and-billing.pay.heading': 'Zarządzanie płatnością',
  'help.article.plans-and-billing.pay.body':
    '„Zarządzaj płatnościami” otwiera portal rozliczeń Polar, naszego operatora płatności. Karta, adres rozliczeniowy i potwierdzenia są tam zarządzane, tak samo jak anulowanie.',
  'help.article.plans-and-billing.pay.none':
    'Dopóki obszar nie wybierze płatnego planu, nie ma profilu rozliczeń, a „Zarządzaj płatnościami” jest wyłączone. Wybór płatnego planu go tworzy.',
  'help.article.plans-and-billing.pay.orders':
    '„Zamówienia”, niżej na ekranie, wymienia zamówienia obszaru, od najnowszego.',
  'help.article.plans-and-billing.pay.failed':
    'Jeśli ostatnia płatność nie przeszła, mówi o tym blok planu u góry. Zaktualizuj kartę w portalu.',
  'help.article.getting-started.next.billing.label': 'Plany i płatności',
  'help.article.getting-started.next.billing.description':
    'Sprawdź plan i limity, zmień plan i zarządzaj płatnością.',
} satisfies TranslationOf<typeof En>

export default messages
