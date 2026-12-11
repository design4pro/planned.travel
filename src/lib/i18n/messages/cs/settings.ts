/**
 * Everything the settings module says, in Czech.
 *
 * Authored from `../en/settings.ts` (`docs/SPEC.md` §8.9). The English file is
 * the schema; `__tests__/parity.test.ts` checks the placeholders, the plural
 * branches and that nothing English is left sitting here (§8.6).
 *
 * **Plural.** Czech `one` (1) · `few` (2–4) · `other` (0 and 5 up) · `many` for
 * fractions only.
 *
 * **Currency names are lower case**, as Czech writes them: „euro“, „britská
 * libra“, „japonský jen“. The ISO code beside them is derived in the route.
 *
 * **Plan names are words, not proper nouns** (see the English file's note on
 * `billing.plan.*`): the stable identifier is the plan *id*, which no reader
 * ever sees. `Solo` is travelling alone, so „Sólo“; `Crew` is the group, so
 * „Parta“.
 *
 * **„Tarif“, not „plán“**: Czech keeps „plán“ for a trip's itinerary, so the
 * subscription is a tariff everywhere it is named on its own.
 *
 * **Dva tvrdé pixelové rozpočty**, změřené v Chromiu na `/settings` při 1440
 * (obojí `.truncate`, takže přetečení text uřízne, ne zalomí): nápověda pod
 * každým odkazem v postranní navigaci má 196 px a spouštěč regionálního
 * `Select` 206 px. Anglický originál jde na 189 px, resp. 212 px, takže
 * doslovný delší překlad se ořízne. Proto je `nav.language.hint` „Jazyk,
 * kterým mluví celá aplikace" (184 px) a `regional.workspaceDefault` začíná
 * „Podle prostoru — " (185 px i s nejdelší hodnotou), ne rozvláčnějším
 * „Nastavení prostoru — " (211 px).
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Historie vydání',
  'nav.releases.hint': 'Podívejte se na vylepšení',
  'releases.title': 'Historie vydání',
  'releases.description': 'Vylepšení a opravy vydané v planned.travel.',
  'releases.version': 'Verze {version}',
  'releases.shipped': 'Vydáno {date}',
  'releases.updated': 'Poznámky aktualizovány {date}',
  'releases.features': 'Vylepšení',
  'releases.fixes': 'Opravy',
  'releases.empty.title': 'Zatím žádné poznámky k vydání',
  'releases.empty.body': 'Zde se objeví zveřejněná vylepšení a opravy.',
  'releases.error': 'Historii vydání se nepodařilo načíst. Zkuste to znovu.',
  'releases.olderError':
    'Starší vydání se nepodařilo načíst. Aktuální seznam je stále k dispozici.',
  'releases.retry': 'Zkusit znovu',
  'releases.loading': 'Načítání historie vydání…',
  'releases.older': 'Zobrazit starší vydání',
  'releases.fallback': 'Tyto poznámky jsou dostupné v angličtině.',
  'releases.loaded': {
    one: 'Načteno {value} starší vydání.',
    few: 'Načtena {value} starší vydání.',
    many: 'Načteno {value} staršího vydání.',
    other: 'Načteno {value} starších vydání.',
  },

  'workspace.invite.invite': 'Pozvat',
  'workspace.invite.resend': 'Odeslat znovu',
  'workspace.invite.revoke': 'Odvolat',
  'workspace.invite.confirm': 'Odvolat pozvánku',
  'workspace.invite.expired': 'Platnost vypršela',
  'workspace.invite.by': 'Pozval(a) {name}',
  'workspace.invite.sent': 'Pozvánka odeslána',
  'workspace.invite.revoked': 'Pozvánka odvolána',
  'workspace.invite.delivery':
    'Pozvánka uložena, ale odeslání e-mailu selhalo. Odešlete ji znovu.',
  'workspace.invite.duplicate':
    'Pozvánka již čeká na vyřízení. Odešlete ji znovu.',
  'workspace.invite.existing': 'Tato osoba je již členem pracovního prostoru.',
  'workspace.invite.failed':
    'Pozvánka není dostupná. Obnovte seznam a zkuste to znovu.',
  'workspace.invite.reload': 'Obnovit pozvánky',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Účet',
  'page.title': 'Nastavení',
  'page.description':
    'Všechno o vás, o vašem prostoru a o tom, jak se planned.travel chová',
  'page.error': 'Nastavení se nenačetlo',

  'nav.label': 'Sekce nastavení',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Vy a zápis dat i peněz',
  'nav.language': 'Jazyk',
  'nav.language.hint': 'Jazyk, kterým mluví celá aplikace',
  'nav.appearance': 'Vzhled',
  'nav.appearance.hint': 'Téma, animace a mapa',
  'nav.security': 'Zabezpečení',
  'nav.security.hint': 'Heslo, druhý faktor, přístupové klíče',
  'nav.notifications': 'Oznámení',
  'nav.notifications.hint': 'Doručené, e-mail a telefon',
  'nav.workspace': 'Prostor',
  'nav.workspace.hint': 'Členové a společná nastavení',
  'nav.admin': 'Konzole pracovního prostoru',
  'nav.admin.hint': 'Členové, pozvánky a nedávná aktivita',
  'nav.billing': 'Platby',
  'nav.billing.hint': 'Tarif, členové a faktury',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Uložit změny',
  'error.retryBody':
    'Nic se neztratilo. Zkontrolujte připojení a zkuste to znovu.',
  'role.owner': 'Vlastník',
  'role.admin': 'Správce',
  'role.member': 'Člen',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Podle prostoru — {value}',
  'regional.currency.AUD': 'australský dolar',
  'regional.currency.CAD': 'kanadský dolar',
  'regional.currency.CHF': 'švýcarský frank',
  'regional.currency.EUR': 'euro',
  'regional.currency.GBP': 'britská libra',
  'regional.currency.JPY': 'japonský jen',
  'regional.currency.PLN': 'polský zlotý',
  'regional.currency.SEK': 'švédská koruna',
  'regional.currency.USD': 'americký dolar',
  'regional.distance.metric': 'Kilometry',
  'regional.distance.imperial': 'Míle',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Váš profil se nenačetl',
  'profile.account.title': 'Váš účet',
  'profile.account.description':
    'Jméno a e-mail pocházejí z účtu, kterým se přihlašujete.',
  'profile.email.verified': 'E-mail ověřen',
  'profile.email.unverified': 'E-mail neověřen',
  'profile.twoFactor.on': 'Druhý faktor zapnutý',
  'profile.figure.workspace': 'Prostor',
  'profile.figure.role': 'Funkce',
  'profile.figure.joined': 'Členem od',
  'profile.figure.joinedUnknown': 'Nezaznamenáno',
  'profile.regional.title': 'Data, peníze a jednotky',
  'profile.regional.description':
    'Tohle přepisuje nastavení prostoru jen pro vás. Nechte volbu na výchozí a půjde za prostorem.',
  'profile.regional.saving': 'Ukládám vaše volby',
  'profile.regional.saved': 'Vaše volby jsou uložené',
  'profile.regional.saveFailed': 'Vaše volby se neuložily',
  'profile.language.label': 'Jazyk',
  'profile.language.hint':
    'Vybírá se na vlastní obrazovce, kde je každý jazyk napsaný svým písmem.',
  'profile.language.action': 'Změnit',
  'profile.timezone.label': 'Časové pásmo',
  'profile.timezone.hint': 'Časy odjezdů a příjezdů ukazujeme podle něj.',
  'profile.currency.label': 'Měna',
  'profile.currency.hint':
    'Nové cesty začínají v této měně; každá cesta ji může změnit.',
  'profile.dateFormat.label': 'Formát data',
  'profile.weekStart.label': 'Týden začíná',
  'profile.weekStart.hint':
    'Platí pro každý kalendář, i pro roční mřížku dovolených.',
  'profile.distance.label': 'Vzdálenost',

  /* --------------------------------------------------------------- language */
  'language.error': 'Nastavení jazyka se nenačetlo',
  'language.section.title': 'Jazyk',
  'language.section.description':
    'Každá obrazovka, každé tlačítko a každé datum se čtou v jazyce, který si tu vyberete — je jich dvacet tři a každý je napsaný svým písmem.',
  'language.label': 'Vyberte jazyk',
  'language.followWorkspace': 'Podle prostoru',
  'language.state.yours': 'Váš jazyk',
  'language.state.workspace': 'Z nastavení prostoru',
  'language.state.hint.override':
    'Vaše vlastní volba. Platí jen pro vás, na každém zařízení, ze kterého se přihlásíte.',
  'language.state.hint.workspace':
    'Nemáte vlastní jazyk, takže čtete ten, na který je nastavený prostor. Vlastník nebo správce to může změnit v sekci Prostor.',
  'language.saved': 'planned.travel teď mluví jazykem {language}',
  'language.saveFailed': 'Jazyk se nezměnil',
  'language.saveFailedBody':
    'Nic se neztratilo a dál čtete jazyk {language}. Zkontrolujte připojení a vyberte znovu.',
  'language.reload.title': 'Váš jazyk je uložený',
  'language.reload.body':
    'Této stránce se nepodařilo přepnout na {language}. Obnovte ji a produkt si přečtete ve svém novém jazyce.',
  'language.sample.title': 'Jak se budou číst data a čísla',
  'language.sample.description':
    'Tři stejné hodnoty, zapsané tak, jak je zapisuje tento jazyk.',
  'language.sample.date': 'Datum',
  'language.sample.number': 'Číslo',
  'language.sample.money': 'Částka',
  'language.legal':
    'Podmínky a zásady ochrany osobních údajů vydáváme jen v angličtině. Všechno ostatní v produktu je přeložené.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Rozložení',
  'appearance.layout.label': 'Široké rozložení',
  'appearance.layout.hint':
    'Využijte celou šířku aplikace a zarovnejte widgety přehledu s nadcházející cestou. Ukládá se pouze v tomto prohlížeči.',
  'appearance.error': 'Vzhled se nenačetl',
  'appearance.theme.title': 'Téma',
  'appearance.theme.description':
    'Obě témata jsou navržená, ne převrácená. Vyberte to, které se vám čte pohodlněji.',
  'appearance.theme.light': 'Světlé',
  'appearance.theme.lightHint': 'Teplý papír, celý den',
  'appearance.theme.dark': 'Tmavé',
  'appearance.theme.darkHint': 'Teplý grafit, nikdy černá',
  'appearance.theme.system': 'Podle systému',
  'appearance.theme.systemHint': 'Podle zařízení',
  'appearance.theme.showing': 'Právě platí paleta {palette}.',
  'appearance.theme.showingSystem':
    'Právě platí paleta {palette}, podle nastavení vašeho zařízení.',
  'appearance.palette.light': 'světlá',
  'appearance.palette.dark': 'tmavá',
  'appearance.motion.title': 'Animace a mapy',
  'appearance.motion.label': 'Omezit animace',
  'appearance.motion.hint':
    'Sbalí nástupní animace na jednoduché prolnutí. Nastavení omezení pohybu ve vašem systému respektujeme vždy.',
  'appearance.map.label': 'Styl mapy',
  'appearance.map.hint': 'Podkladová mapa v plánovači a na mapě světa.',
  'appearance.map.workspace': 'Podle prostoru',
  'appearance.map.workspaceHint': 'To, co zvolil vlastník prostoru.',
  'appearance.map.auto': 'Automatický',
  'appearance.map.autoHint': 'Řídí se vaším světlým nebo tmavým motivem.',
  'appearance.map.paper': 'Papír',
  'appearance.map.paperHint': 'Teplá a světlá v každém motivu.',
  'appearance.map.charcoal': 'Grafit',
  'appearance.map.charcoalHint': 'Teplá a tmavá v každém motivu.',
  'appearance.map.quiet': 'Tichý',
  'appearance.map.quietHint': 'Bez názvů ulic, aby vaše špendlíky vynikly.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Na sdílené obrazovce',
  'appearance.privacy.codesLabel':
    'Skrývat potvrzovací kódy, dokud si je nevyžádám',
  'appearance.privacy.codesHint':
    'Rezervační reference a potvrzovací čísla zůstanou v přehledu rezervací i u dopravy zakrytá, dokud na ně nekliknete nebo neklepnete, a když přejdete jinam, znovu se zakryjí. Ceny se neskrývají nikdy.',
  'appearance.saveFailed': 'Tato změna se neuložila',
  'appearance.saveFailedBody':
    'Tady se projevila, ale další zařízení, ze kterého se přihlásíte, ji mít nebude.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Zabezpečení se nenačetlo',
  'security.unverified.title': 'Vaše e-mailová adresa ještě není ověřená',
  'security.unverified.body':
    'Obnovy hesla a pozvánky na cesty chodí na {email}. Ověření je to, co dokazuje, že adresa je vaše.',
  'security.unverified.action': 'Poslat odkaz znovu',
  'security.signin.title': 'Přihlašování',
  'security.signin.description':
    'Čím dokazujete, že jste to vy. Druhý faktor i přístupové klíče jsou silnější než samotné heslo.',
  'security.email.label': 'E-mailová adresa',
  'security.email.verified': 'Ověřená',
  'security.email.unverified': 'Neověřená',
  'security.password.label': 'Heslo',
  'security.password.hint':
    'Změňte ho, kdykoli chcete — pošleme vám jednorázový odkaz, nebudeme se ptát na to staré.',
  'security.password.action': 'Změnit heslo',
  'security.twoFactor.label': 'Dvoufázové ověření',
  'security.twoFactor.onHint':
    'Při přihlášení e-mailem a heslem je vyžadován kód z ověřovací aplikace, pokud tento prohlížeč není důvěryhodný.',
  'security.twoFactor.offHint':
    'Přidejte k heslu šestimístný kód z autentizační aplikace.',
  'security.twoFactor.on': 'Zap.',
  'security.twoFactor.off': 'Vyp.',
  'security.twoFactor.manage': 'Spravovat',
  'security.twoFactor.enable': 'Zapnout',
  'security.passkeys.label': 'Přístupové klíče',
  'security.passkeys.hint':
    'Přihlašujte se otiskem prstu, obličejem nebo bezpečnostním klíčem, bez psaní.',
  'security.passkeys.action': 'Spravovat klíče',
  'security.session.title': 'Toto sezení',
  'security.session.description': 'Prohlížeč, ve kterém tohle čtete.',
  'security.session.label': 'Přihlášeno jako',
  'security.session.expires': 'Platí do {date}',
  'security.session.expiresSoon': 'brzy',
  'security.session.noExpiry': 'Bez zaznamenané platnosti',
  'security.signOut.label': 'Odhlásit se',
  'security.signOut.hint':
    'Ukončí toto sezení a vrátí vás na přihlašovací stránku. Ostatní zařízení zůstanou přihlášená.',
  'security.signOut.pending': 'Odhlašování',
  'security.signOut.failed': 'Odhlášení se nepovedlo',
  'security.signOut.failedBody': 'Zkontrolujte připojení a zkuste to znovu.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Nastavení oznámení se nenačetlo',
  'notifications.title': 'Oznámení',
  'notifications.description':
    'Každý přepínač platí jen pro vás. Vypnutím se událost nezastaví — zastaví se jen naše zpráva o ní.',
  'notifications.caption': 'Která oznámení chodí do kterého kanálu',
  'notifications.event': 'Událost',
  'notifications.switch': '{event} – {channel}',
  'notifications.saveFailed': 'Tato volba se neuložila',
  'notifications.saveFailedBody':
    'Přepínač jsme vrátili zpátky. Zkontrolujte připojení a zkuste to znovu.',
  'notifications.channel.in_app': 'V aplikaci',
  'notifications.channel.in_app.hint': 'Zvonek v horní liště',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'Na adresu, kterou se přihlašujete',
  'notifications.channel.push': 'Do telefonu',
  'notifications.channel.push.hint': 'Na zařízeních, kde to povolíte',
  'notifications.event.trip.invited': 'Pozvánky na cesty',
  'notifications.event.trip.invited.hint':
    'Někdo vás přidá k cestě, kterou plánuje.',
  'notifications.event.trip.updated': 'Změny v plánu',
  'notifications.event.trip.updated.hint':
    'Na cestě, kde jste, se posune den, zastávka nebo termín.',
  'notifications.event.trip.starting_soon': 'Upomínky před odjezdem',
  'notifications.event.trip.starting_soon.hint':
    'Malé pošťouchnutí ve dnech před začátkem cesty.',
  'notifications.event.reservation.reminder': 'Upomínky k rezervacím',
  'notifications.event.reservation.reminder.hint':
    'Blíží se nocleh, stůl nebo vstupenka.',
  'notifications.event.expense.added': 'Nové výdaje',
  'notifications.event.expense.added.hint':
    'Někdo zapíše peníze utracené na společné cestě.',
  'notifications.event.expense.settled': 'Vyrovnané zůstatky',
  'notifications.event.expense.settled.hint':
    'Zůstatek, kterého jste se týkali, je zaplacený.',
  'notifications.event.list.assigned': 'Přidělené úkoly',
  'notifications.event.list.assigned.hint':
    'Něco ze seznamu věcí nebo úkolů se stane vaším.',
  'notifications.event.collab.message': 'Hovor o cestě',
  'notifications.event.collab.message.hint':
    'Nové zprávy u cesty, na kterou jedete.',
  'notifications.event.organization.invited': 'Pozvánky do prostoru',
  'notifications.event.organization.invited.hint':
    'Někdo vás zve do pracovního prostoru.',

  'notifications.event.billing.plan_changed': 'Změny předplatného',
  'notifications.event.billing.plan_changed.hint':
    'Váš prostor přechází na jiný tarif.',
  'notifications.event.billing.invoice_paid': 'Potvrzení plateb',
  'notifications.event.billing.invoice_paid.hint':
    'Faktura vašeho prostoru byla zaplacena.',
  'notifications.event.billing.payment_failed': 'Problémy s platbou',
  'notifications.event.billing.payment_failed.hint':
    'Platba za váš prostor neproběhla.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Prostor se nenačetl',
  'workspace.summary.description': 'Tarif {plan} · vytvořeno {date}',
  'workspace.summary.createdRecently': 'nedávno',
  'workspace.summary.billingAction': 'Tarif a platby',
  'workspace.seats.label': 'Obsazená místa',
  'workspace.seats.value': '{used} z {limit}',
  'workspace.seats.note':
    'Otevřené pozvánky zabírají místa, takže prostor nikdy nepřeroste tarif, který platí.',
  'workspace.seatsFull.title': 'Všechna místa v tomto tarifu jsou obsazená',
  'workspace.seatsFull.body':
    '{members} a {invitations} zaplní limit {limit} míst.',
  'workspace.seatsFull.action': 'Přidat místa',
  'workspace.members.count': {
    one: '{value} člen',
    few: '{value} členové',
    many: '{value} člena',
    other: '{value} členů',
  },
  'workspace.invitations.count': {
    one: '{value} čekající pozvánka',
    few: '{value} čekající pozvánky',
    many: '{value} čekající pozvánky',
    other: '{value} čekajících pozvánek',
  },
  'workspace.members.title': 'Členové',
  'workspace.members.description':
    'Všichni, kdo v tomto prostoru vidí cesty, peníze a soubory.',
  'workspace.members.tableLabel': 'Členové tohoto prostoru',
  'workspace.members.person': 'Osoba',
  'workspace.members.role': 'Funkce',
  'workspace.members.joined': 'Členem od',
  'workspace.invitations.title': 'Pozvánky',
  'workspace.invitations.description':
    'Lidé, kteří dostali pozvánku, ale ještě nevstoupili.',
  'workspace.invitations.emptyTitle': 'Žádné otevřené pozvánky',
  'workspace.invitations.emptyBody':
    'Všichni pozvaní do tohoto prostoru už vstoupili.',
  'workspace.invitations.expires': 'Platí do {date}',
  'workspace.invitations.expiresSoon': 'brzy',
  'workspace.defaults.title': 'Společná nastavení',
  'workspace.defaults.description':
    'S čím začíná nová cesta a nový člověk. Každý si to může ve svém profilu přepsat pro sebe.',
  'workspace.defaults.readOnly': 'Jen ke čtení',
  'workspace.defaults.saving': 'Ukládám nastavení prostoru',
  'workspace.defaults.saved': 'Nastavení prostoru je uložené',
  'workspace.defaults.saveFailed': 'Nastavení prostoru se neuložilo',
  'workspace.defaults.saveFailedBody':
    'Měnit je smí jen vlastník nebo správce. Zkontrolujte připojení a zkuste to znovu.',
  'workspace.currency.label': 'Výchozí měna',
  'workspace.currency.hint': 'V ní se rozpočtují nové cesty.',
  'workspace.language.label': 'Jazyk',
  'workspace.language.hint': 'Co čte člověk, který si vlastní jazyk nevybral.',
  'workspace.timezone.label': 'Časové pásmo',
  'workspace.dateFormat.label': 'Formát data',
  'workspace.weekStart.label': 'Týden začíná',
  'workspace.distance.label': 'Vzdálenost',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Platby se nenačetly',
  'billing.loading': 'Načítám tarif a doklady',
  'billing.status.none': 'Bez předplatného',
  'billing.status.trialing': 'Zkušební doba',
  'billing.status.active': 'Aktivní',
  'billing.status.past_due': 'Platba neprošla',
  'billing.status.unpaid': 'Nezaplaceno',
  'billing.status.paused': 'Pozastaveno',
  'billing.status.canceled': 'Zrušeno',
  'billing.status.incomplete': 'Nedokončeno',
  'billing.status.incomplete_expired': 'Vypršelo',

  'billing.return.pending': 'Ověřujeme změnu tarifu',
  'billing.return.checking': 'Ověřujeme stav fakturace',
  'billing.return.confirmed': 'Tarif potvrzen',
  'billing.return.scheduled': 'Změna tarifu naplánována',
  'billing.return.delayed': 'Potvrzení trvá déle',
  'billing.return.body':
    'Obnovte stránku a ověřte stav znovu. Pokud změna zůstane nepotvrzená, kontaktujte podporu.',
  'billing.return.scheduledBody':
    'Změna začne platit {date}. Do té doby platí současný tarif. Tím se nepotvrzuje změna počtu míst.',

  'billing.checkout.cancelledTitle': 'Platba přerušena',
  'billing.checkout.cancelledBody':
    'Nic jsme neúčtovali a váš tarif se nezměnil.',
  'billing.portal.backTitle': 'Zpátky ze Polar',
  'billing.portal.backBody':
    'Cokoli jste tam změnili, se tady objeví, jak to Polar potvrdí.',
  'billing.refresh': 'Obnovit',
  'billing.readOnly.title': 'Jste členem tohoto prostoru',
  'billing.readOnly.body':
    'Předplatné může měnit jen vlastník nebo správce. Všechno níže je pro vás jen ke čtení.',

  'billing.hero.label': 'Aktuální tarif',
  'billing.hero.endsAtPeriod': 'Končí s koncem období',
  'billing.hero.perYear': '/ rok',
  'billing.hero.perMonth': '/ měsíc',
  'billing.hero.freeAllowance': '{trips} cesty, jeden cestující',
  'billing.hero.perSeatLine': '{seats} × {price}',
  'billing.hero.singleTraveller': 'Jeden cestující',
  'billing.price.free': 'Bez platby',
  'billing.provider.opening': 'Otevírám Polar',
  'billing.renewal.trialEndsToday':
    'Zkušební období končí dnes. První platba pak proběhne, pokud ji předtím nezrušíte.',
  'billing.renewal.trialEndsIn': {
    one: 'Zkušební období končí za {value} den a pak proběhne první platba, pokud ji předtím nezrušíte.',
    few: 'Zkušební období končí za {value} dny a pak proběhne první platba, pokud ji předtím nezrušíte.',
    many: 'Zkušební období končí za {value} dne a pak proběhne první platba, pokud ji předtím nezrušíte.',
    other:
      'Zkušební období končí za {value} dní a pak proběhne první platba, pokud ji předtím nezrušíte.',
  },
  'billing.renewal.trialEnded': 'Zkušební doba skončila.',
  'billing.renewal.endsNoDate': 'Tento tarif má skončit a už se neobnoví.',
  'billing.renewal.endsOn':
    'Tento tarif končí {date}. Nic se nesmaže — placené moduly se jen zamknou.',
  'billing.renewal.pastDue':
    'Poslední platba neprošla. Aktualizujte kartu, ať placené moduly nepřijdete.',
  'billing.renewal.unpaid':
    'Toto předplatné je nezaplacené a placené moduly jsou zamčené.',
  'billing.renewal.paused':
    'Toto předplatné je pozastavené. Obnovte ho, až budete zase na cestách.',
  'billing.renewal.lapsed':
    'Vyberte níže tarif a znovu odemknete rezervace a deník.',
  'billing.renewal.incomplete': 'Polar stále čeká, až se tato platba potvrdí.',
  'billing.renewal.free':
    'Dvě cesty naráz, na náš účet. Vyšší tarif si vezmete, až vám to přestane stačit.',
  'billing.renewal.auto': 'Obnovuje se automaticky.',
  'billing.renewal.renewsOn': 'Obnoví se {date}.',

  'billing.usage.title': 'Spotřeba',
  'billing.usage.description':
    'Počítá se naživo, takže ukazatel nikdy není starý. Limity jdou za tarifem, který platí právě teď.',
  'billing.quota.seats': 'Členové',
  'billing.quota.trips': 'Cesty',
  'billing.quota.storageBytes': 'Úložiště',
  'billing.quota.unlimited': 'Bez limitu',
  'billing.quota.places': 'Místa',
  'billing.quota.placesHint': 'Ve všech cestách tohoto pracovního prostoru',
  'billing.quota.exhausted.places': 'Limit míst je vyčerpán',
  'billing.quota.over.places': 'Limit míst je překročen o {value}',
  'billing.quota.noLimit': 'V tomto tarifu bez limitu',
  'billing.quota.used': 'Využito: {quota}',
  'billing.quota.value': '{used} z {limit}',
  'billing.quota.over.seats': {
    one: '{value} místo nad limit tohoto tarifu',
    few: '{value} místa nad limit tohoto tarifu',
    many: '{value} místa nad limit tohoto tarifu',
    other: '{value} míst nad limit tohoto tarifu',
  },
  'billing.quota.over.trips': {
    one: '{value} místo na cestu nad limit tohoto tarifu',
    few: '{value} místa na cesty nad limit tohoto tarifu',
    many: '{value} místa na cesty nad limit tohoto tarifu',
    other: '{value} míst na cesty nad limit tohoto tarifu',
  },
  'billing.quota.over.storage': '{value} nad limit tohoto tarifu',
  'billing.quota.exhausted.seats': 'Všechna místa v tomto tarifu jsou obsazená',
  'billing.quota.exhausted.trips':
    'Všechna místa na cesty v tomto tarifu jsou využitá',
  'billing.quota.exhausted.storage': 'Úložiště v tomto tarifu je plné',
  'billing.quota.left': 'Zbývá {value}',

  'billing.plans.title': 'Tarify',
  'billing.plans.description':
    'Tarif změníte, kdykoli chcete. Vyšší doúčtujeme po dnech, nižší počká na konec zaplaceného období.',
  'billing.interval.label': 'Fakturační období',
  'billing.interval.monthly': 'Měsíčně',
  'billing.interval.yearly': 'Ročně',
  'billing.plan.free.name': 'Zdarma',
  'billing.plan.free.tagline': 'Naplánujte si dvě nejbližší cesty',
  'billing.plan.free.feature.trips': 'Dvě cesty naráz a až 150 míst',
  'billing.plan.free.feature.itinerary': 'Itinerář den po dni a mapa',
  'billing.plan.free.feature.lists': 'Seznamy věcí a jednoduché rozpočty',
  'billing.plan.free.feature.atlas':
    'Mapa světa, která si pamatuje navštívené země',
  'billing.plan.solo.name': 'Sólo',
  'billing.plan.solo.tagline': 'Pro cestovatele, který plánuje všechno',
  'billing.plan.solo.feature.trips': 'Cesty a místa bez limitu',
  'billing.plan.solo.feature.modules':
    'Každý plánovací modul — rezervace, deník, rozpočty, balení',
  'billing.plan.solo.feature.storage': '5 GB na fotky a dokumenty',
  'billing.plan.solo.feature.export': 'Export do PDF a do kalendáře',
  'billing.plan.crew.name': 'Parta',
  'billing.plan.crew.tagline': 'Pro rodiny, přátele a malé týmy',
  'billing.plan.crew.feature.members': 'Až deset lidí, účtováno po osobách',
  'billing.plan.crew.feature.realtime':
    'Spolupráce naživo s viditelnými kurzory',
  'billing.plan.crew.feature.everything':
    'Cesty a místa bez limitu a všechny moduly',
  'billing.plan.crew.feature.storage':
    'Společné místo na fotky a dokumenty celé skupiny',

  'billing.plan.current': 'Aktuální tarif',
  'billing.plan.currentBadge': 'Nynější',
  'billing.plan.popular': 'Oblíbený',
  'billing.plan.switchYearly': 'Platit ročně',
  'billing.plan.switchMonthly': 'Platit měsíčně',
  'billing.plan.upgradeTo': 'Povýšit na {plan}',
  'billing.plan.changeTo': 'Změnit na {plan}',
  'billing.plan.perMemberMonth': '/ osoba / měsíc',
  'billing.plan.perMonth': '/ měsíc',
  'billing.plan.alwaysFree': 'Vždycky zdarma, bez karty',
  'billing.plan.billedYearly': '{amount} účtováno ročně',
  'billing.plan.billedMonthly': '{amount} účtováno měsíčně',
  'billing.plan.members': 'Členové',
  'billing.plan.membersHint': 'Měňte kdykoli — platba jde za tím.',
  'billing.plan.seatOption': {
    one: '{value} člen',
    few: '{value} členové',
    many: '{value} člena',
    other: '{value} členů',
  },

  'billing.invoices.number': 'Faktura',
  'billing.invoices.date': 'Datum',
  'billing.invoices.amount': 'Částka',
  'billing.invoices.status': 'Stav',
  'billing.invoice.paid': 'Zaplaceno',
  'billing.invoice.draft': 'Koncept',
  'billing.invoice.void': 'Neplatná',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Poskytovatel platby žádost odmítl. Zkuste to za chvíli znovu.',
  'billing.failure.reference': 'Referenční číslo pro podporu: {reference}',
  'billing.failure.forbidden':
    'Vaše role to u fakturace tohoto pracovního prostoru nedovoluje. Požádejte vlastníka nebo správce.',
  'billing.failure.providerRefused':
    'Polar tuto změnu nepřijal. Porovnejte počet míst s počtem členů a zkuste to znovu, nebo použijte fakturační portál.',
  'billing.failure.rateLimited':
    'Polar je teď vytížený. Nic se nezměnilo. Zkuste to znovu za minutu.',
  'billing.failure.notConnected':
    'Fakturace v tomto nasazení ještě není propojená, takže se nic nezměnilo. Obraťte se na podporu.',
  'billing.failure.orderNotInvoiceable':
    'Polar nemůže k této objednávce vystavit fakturu. Chybí-li fakturační jméno nebo adresa, doplňte je ve fakturačním portálu a zkuste to znovu; jinak se obraťte na podporu.',
  'billing.discount.toggle': 'Máte promo kód?',
  'billing.discount.label': 'Promo kód',
  'billing.discount.hint': 'Použije se u tarifu, který zvolíte příště.',
  'billing.discount.hintCurrent':
    'Použijte ho u současného tarifu, nebo níže zvolte jiný.',
  'billing.discount.applyCurrent': 'Použít na současný tarif',
  'billing.discount.applying': 'Používání kódu…',
  'billing.discount.invalidFormat': 'Kód má 3 až 64 písmen a číslic.',
  'billing.discount.rejected.invalid':
    'Tento kód není platný. Zkontrolujte ho a zkuste to znovu.',
  'billing.discount.rejected.rateLimited':
    'Vyzkoušeno příliš mnoho kódů. Zkuste to znovu za hodinu.',
  'billing.discount.rejected.notApplicable':
    'Tento kód neplatí pro tento tarif.',
  'billing.discount.rejected.busy':
    'Kódy teď nelze ověřit. Zkuste to znovu za minutu.',
  'billing.discount.nextRenewal': 'Promo kód platí od příštího obnovení.',
  'billing.discount.appliedTitle': 'Promo kód použit',
  'billing.hero.manage': 'Správa fakturace',
  'billing.hero.manageHint':
    'Karty, fakturační adresa, DIČ, potvrzení a zrušení jsou u Polaru, který vystavuje fakturu.',
  'billing.hero.manageHintNone':
    'Fakturační profil zatím není. Volbou placeného tarifu níže vznikne a portál se od té doby otevře.',
  'billing.portal.opening': 'Otevírá se fakturační portál',
  'billing.plan.notApplied': 'Tato změna nebyla provedena',
  'billing.plan.cancelInPortal': 'Zrušit v portálu',
  'billing.plan.seatsOverMax': {
    one: 'Tento prostor má {members} členů a {plan} účtuje nejvýše {max}. Před přechodem odeberte {value} člena.',
    few: 'Tento prostor má {members} členů a {plan} účtuje nejvýše {max}. Před přechodem odeberte {value} členy.',
    many: 'Tento prostor má {members} členů a {plan} účtuje nejvýše {max}. Před přechodem odeberte {value} člena.',
    other:
      'Tento prostor má {members} členů a {plan} účtuje nejvýše {max}. Před přechodem odeberte {value} členů.',
  },
  'billing.plan.seatsBelowMembers':
    'Máte {members} členů. Zvolte alespoň tolik míst — Polar odmítne předplatné s méně místy než přiřazeními.',
  'billing.orders.title': 'Objednávky',
  'billing.orders.description':
    'Každá objednávka tohoto prostoru, od nejnovější.',
  'billing.orders.receipts': 'Všechna potvrzení',
  'billing.orders.unavailableTitle': 'Objednávky se nenačítají',
  'billing.orders.unavailableBody':
    'Polar neodpověděl na historii včas. Vše výše je aktuální — zkuste to za chvíli nebo si přečtěte celý záznam ve fakturačním portálu.',
  'billing.orders.emptyTitle': 'Zatím žádné objednávky',
  'billing.orders.emptyCustomer':
    'První faktura se tu objeví, jakmile se uzavře fakturační období.',
  'billing.orders.emptyNoCustomer':
    'Tomuto prostoru nebylo nikdy nic účtováno. Zvolte placený tarif a faktury se tu začnou sbírat.',
  'billing.orders.tableLabel': 'Historie objednávek',
  'billing.orders.document': 'Dokument',
  'billing.orders.dateUnknown': 'Datum neznámé',
  'billing.order.pending': 'Probíhá',
  'billing.order.refunded': 'Vráceno',
  'billing.order.partiallyRefunded': 'Částečně vráceno',
  'billing.order.noInvoiceDraft': 'Dokud je objednávka koncept, faktura není',
  'billing.order.preparing': 'Připravuje se',
  'billing.order.renderingHint':
    'Polar fakturu {number} stále vytváří. Stahování se za pár sekund vrátí.',
  'billing.order.fetching': 'Načítá se faktura',
  'billing.order.generating': 'Polar připravuje fakturu',
  'billing.order.pdfLabel': 'Faktura {number} v PDF',
  'billing.order.stillWritingTitle': 'Polar tu fakturu stále píše',
  'billing.order.stillWritingBody':
    'Faktura {number} se vytváří. Stahování se samo za pár sekund vrátí.',
  'billing.order.openFailed': 'Tuto fakturu nešlo otevřít',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Účet',
  'passkeys.page.title': 'Přístupové klíče',
  'passkeys.page.description':
    'Přístupový klíč vám umožní přihlásit se otiskem prstu, obličejem nebo bezpečnostním klíčem, bez psaní.',
  'passkeys.page.back': 'Zpět na zabezpečení',
  'passkeys.list.label': 'Vaše přístupové klíče',
  'passkeys.add.action': 'Přidat přístupový klíč',
  'passkeys.add.loading': 'Čekáme na vaše zařízení',
  'passkeys.add.added': 'Přístupový klíč byl přidán',
  'passkeys.add.dismissed': 'Žádný přístupový klíč nebyl přidán',
  'passkeys.add.exists': 'Toto zařízení už má přístupový klíč k vašemu účtu',
  'passkeys.add.failed': 'Přístupový klíč nebyl přidán. Zkuste to znovu.',
  'passkeys.add.stale':
    'Pro vaši bezpečnost vyžaduje správa přístupových klíčů nedávné přihlášení. Volba „Přihlásit se znovu“ vás nejprve odhlásí a poté přesměruje na přihlašovací stránku.',
  'passkeys.error.sessionEnded':
    'Vaše sezení skončilo. Přihlaste se znovu a pokračujte ve správě přístupových klíčů.',
  'passkeys.signInAgain': 'Přihlásit se znovu',
  'passkeys.add.limit':
    'Dosáhli jste limitu {value} přístupových klíčů. Odeberte jeden, abyste mohli přidat další.',
  'passkeys.add.unsupported':
    'Tento prohlížeč neumí vytvářet přístupové klíče. Zkuste jiný prohlížeč nebo zařízení.',
  'passkeys.empty.title': 'Zatím žádné přístupové klíče',
  'passkeys.empty.body':
    'Přidejte jeden a přihlásíte se otiskem prstu, obličejem nebo bezpečnostním klíčem, bez psaní.',
  'passkeys.row.fallbackName': 'Přístupový klíč · přidán {date}',
  'passkeys.row.added': 'Přidáno {date}',
  'passkeys.row.lastUsed': 'Naposledy použito {date}',
  'passkeys.row.neverUsed': 'Zatím nepoužito k přihlášení',
  'passkeys.badge.synced': 'Synchronizovaný',
  'passkeys.badge.singleDevice': 'Jen na jednom zařízení',
  'passkeys.error.title': 'Vaše přístupové klíče se nenačetly',
  'passkeys.error.retry': 'Zkusit znovu',
  'passkeys.error.rateLimited':
    'Příliš mnoho pokusů. Zkuste to znovu za pár minut.',
  'passkeys.error.generic': 'Zkontrolujte připojení a zkuste to znovu.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Přejmenovat {name}',
  'passkeys.rename.fieldLabel': 'Pojmenujte tento přístupový klíč',
  'passkeys.rename.placeholder': 'Pojmenujte ho, například Pracovní telefon',
  'passkeys.rename.saving': 'Ukládáme název',
  'passkeys.rename.saved': 'Název byl uložen',
  'passkeys.rename.cancel': 'Zrušit',
  'passkeys.rename.save': 'Uložit',
  'passkeys.rename.failed': 'Název se neuložil. Zkuste to znovu.',
  'passkeys.rename.missing':
    'Název se neuložil. Načtěte stránku znovu a zkontrolujte seznam přístupových klíčů.',
  'passkeys.rename.unknown':
    'Uložení se nepodařilo potvrdit. Načtěte stránku znovu a zkontrolujte seznam přístupových klíčů.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Odebrat {name}',
  'passkeys.delete.title': 'Odebrat tento přístupový klíč?',
  'passkeys.delete.body': 'Pomocí {name} se už k tomuto účtu nepřihlásíte.',
  'passkeys.delete.password': 'Heslo',
  'passkeys.delete.passwordHint': 'Pro potvrzení zadejte své heslo.',
  'passkeys.delete.unnamed': 'tohoto přístupového klíče bez názvu',
  'passkeys.delete.savedEntry':
    'Uložená položka může zůstat v zařízení nebo ve správci hesel.',
  'passkeys.delete.confirmOnly':
    'Ostatní nastavené způsoby přihlášení můžete dál používat. Odebrání přístupového klíče vyžaduje nedávné přihlášení. Pokud je relace starší, budete se muset přihlásit znovu.',
  'passkeys.delete.impersonated':
    'Při vystupování za jiný účet nelze odebrat přístupový klíč.',
  'passkeys.delete.refreshed':
    'Přístupový klíč nebyl dostupný. Seznam se obnovil.',
  'passkeys.delete.unknown':
    'Odebrání se nepodařilo potvrdit. Seznam přístupových klíčů byl obnoven.',
  'passkeys.delete.confirm': 'Odebrat přístupový klíč',
  'passkeys.delete.cancel': 'Zrušit',
  'passkeys.delete.wrongPassword': 'Toto heslo není správné.',
  'passkeys.delete.stale':
    'Pro vaši bezpečnost vyžaduje odebrání přístupového klíče nedávné přihlášení. Volba „Přihlásit se znovu“ vás nejprve odhlásí a poté přesměruje na přihlašovací stránku.',
  'passkeys.delete.removed': 'Přístupový klíč byl odebrán',
  'passkeys.delete.failed': 'Přístupový klíč nebyl odebrán. Zkuste to znovu.',
  'passkeys.delete.removing': 'Odebíráme přístupový klíč',
  'passkeys.delete.passwordRequired':
    'Pro odebrání tohoto přístupového klíče zadejte své heslo.',
  'workspace.departure.leave': 'Opustit pracovní prostor',
  'workspace.departure.remove': 'Odebrat člena',
  'workspace.departure.title': 'Ukončit členství v {workspace}?',
  'workspace.departure.body':
    '{name} ztratí přístup k {workspace}. Účet této osoby i uchované cesty a záznamy nákladů zůstanou zachovány.',
  'workspace.departure.cancel': 'Zrušit',
  'workspace.departure.pending': 'Ukončování členství…',
  'workspace.departure.lastOwner':
    'Před odchodem nebo odebráním tohoto vlastníka nastavte jiného člena jako vlastníka.',
  'workspace.departure.notPermitted':
    'Vaše aktuální role neumožňuje odebrat tohoto člena. Před dalším pokusem obnovte seznam členů.',
  'workspace.departure.notFound':
    'Tato osoba již není členem tohoto pracovního prostoru.',
  'workspace.departure.impersonated':
    'Před změnou členství v pracovním prostoru ukončete vydávání se za jiného uživatele.',
  'workspace.departure.failed':
    'Výsledek se nepodařilo potvrdit. Před dalším pokusem znovu načtěte pracovní prostor.',
  'workspace.departure.removed': 'Člen byl odebrán',
  'workspace.departure.reload': 'Znovu načíst pracovní prostor',
  'workspace.departure.activationFailed':
    'Tento pracovní prostor jste opustili. Pokračujte otevřením dalšího.',
  'workspace.departure.recover': 'Otevřít další prostor',
  'twoFactor.back': 'Zpět na zabezpečení',
  'twoFactor.title': 'Dvoufaktorové ověřování',
  'twoFactor.description':
    'Přidejte druhý krok při přihlášení e-mailem a heslem.',
  'twoFactor.error':
    'Nastavení dvoufaktorového ověřování se nepodařilo načíst.',
  'twoFactor.steps.label': 'Nastavit dvoufaktorové ověřování',
  'twoFactor.steps.password': 'Potvrďte svou totožnost',
  'twoFactor.steps.key': 'Přidejte klíč do ověřovací aplikace',
  'twoFactor.steps.confirm': 'Zadejte kód',
  'twoFactor.steps.state.done': 'Hotovo',
  'twoFactor.steps.state.current': 'Aktuální krok',
  'twoFactor.steps.state.todo': 'Nezahájeno',
  'twoFactor.password.label': 'Vaše heslo',
  'twoFactor.password.hint':
    'Před změnou způsobu přihlašování se zeptáme znovu.',
  'twoFactor.password.submit': 'Pokračovat',
  'twoFactor.password.pending': 'Nastavování',
  'twoFactor.password.invalid': 'Toto heslo není správné.',
  'twoFactor.key.intro':
    'Přidejte tento nový klíč do ověřovací aplikace a potvrďte kód. Současný způsob přihlašování se do potvrzení nezmění.',
  'twoFactor.key.matrixLabel':
    'Kód pro nastavení. Stejný klíč je dostupný jako text',
  'twoFactor.key.matrixFailed':
    'Pro tento klíč se nepodařilo vytvořit kód. Zadejte klíč pro nastavení do aplikace.',
  'twoFactor.key.label': 'Nastavovací klíč',
  'twoFactor.key.copy': 'Kopírovat klíč',
  'twoFactor.key.copied': 'Klíč zkopírován',
  'twoFactor.key.copyFailed':
    'Prohlížeč klíč nezkopíroval. Označte ho a zkopírujte ručně.',
  'twoFactor.key.open': 'Otevřít v ověřovací aplikaci',
  'twoFactor.key.startOver': 'Začít znovu',
  'twoFactor.key.startOverHint':
    'Zahození tohoto nastavení nezmění současný způsob přihlašování.',
  'twoFactor.key.next': 'Klíč je přidaný',
  'twoFactor.code.label': 'Kód z aplikace',
  'twoFactor.code.submit': 'Zapnout dvoufaktorové ověřování',
  'twoFactor.code.pending': 'Kontrola',
  'twoFactor.code.invalid':
    'Kód nesouhlasí. Zkontrolujte čas v telefonu a zadejte nejnovější kód z aplikace.',
  'twoFactor.rateLimited.title': 'Příliš mnoho pokusů za krátkou dobu',
  'twoFactor.rateLimited.password':
    'Počkejte, až bude tato akce znovu dostupná, a zkuste to znovu. Zadané údaje se neztratily.',
  'twoFactor.rateLimited.code':
    'Počkejte, až bude tato akce znovu dostupná, a zkuste to znovu. Zadané údaje se neztratily.',
  'twoFactor.codes.title': 'Vaše záložní kódy',
  'twoFactor.codes.body':
    'Každý kód funguje jednou, pokud ztratíte telefon. Zobrazují se jen nyní, proto je bezpečně uložte.',
  'twoFactor.codes.copyAll': 'Kopírovat vše',
  'twoFactor.codes.copied': 'Záložní kódy zkopírovány',
  'twoFactor.codes.download': 'Stáhnout jako textový soubor',
  'twoFactor.codes.copyFailed':
    'Prohlížeč kódy nezkopíroval. Označte je a zkopírujte ručně.',
  'twoFactor.codes.stored': 'Tyto záložní kódy mám uložené',
  'twoFactor.codes.done': 'Dokončit',
  'twoFactor.codes.gate': 'Pokračujte zaškrtnutím políčka.',
  'twoFactor.codes.lost':
    'Pokud stránku nejdříve opustíte, můžete zde vytvořit novou sadu. Stará přestane fungovat.',
  'twoFactor.codes.leave.title': 'Odejít bez uložení kódů?',
  'twoFactor.codes.leave.body':
    'Záložní kódy se zobrazují pouze jednou. Pokud nyní odejdete, můžete zde vytvořit novou sadu. Stará přestane fungovat.',
  'twoFactor.codes.leave.stay': 'Zůstat zde',
  'twoFactor.codes.leave.go': 'Odejít',
  'twoFactor.on.title': 'Dvoufaktorové ověřování je zapnuté',
  'twoFactor.codes.remaining': {
    one: 'Zbývá {value} záložní kód',
    few: 'Zbývají {value} záložní kódy',
    many: 'Zbývá {value} záložního kódu',
    other: 'Zbývá {value} záložních kódů',
  },
  'twoFactor.codes.none':
    'Nezbývají vám žádné záložní kódy. Vytvořte novou sadu, dokud můžete používat svou ověřovací aplikaci.',
  'twoFactor.codes.failed':
    'Nepodařilo se nám zkontrolovat vaše záložní kódy. Zkuste to znovu.',
  'twoFactor.codes.checking': 'Kontrolujeme vaše záložní kódy',
  'twoFactor.codes.generate': 'Vytvořit nové záložní kódy',
  'twoFactor.codes.stale':
    'Přihlaste se znovu a uvidíte, kolik záložních kódů vám zbývá.',
  'twoFactor.on.badge': 'Zapnuto',
  'twoFactor.on.body':
    'Při přihlášení e-mailem a heslem žádáme kód z aplikace, pokud tento prohlížeč není důvěryhodný. Přihlášení přes Google, Apple nebo přístupový klíč kód nevyžaduje.',
  'twoFactor.replace.action': 'Nahradit záložní kódy',
  'twoFactor.replace.title': 'Nahradit vaše záložní kódy?',
  'twoFactor.replace.body':
    'Dostanete novou sadu. Současná přestane fungovat, jakmile budete pokračovat.',
  'twoFactor.replace.confirm': 'Nahradit',
  'twoFactor.replace.pending': 'Nahrazování',
  'twoFactor.nopassword.title': 'Nejprve nastavte heslo',
  'twoFactor.nopassword.body':
    'Dvoufaktorové ověřování vyžaduje heslo k tomuto účtu. Další stránka požádá o e-mail a pošle odkaz k nastavení. Nastavení hesla vás všude odhlásí. Přihlaste se znovu a vraťte se sem.',
  'twoFactor.nopassword.action': 'Nastavit heslo',
  'twoFactor.setup.pending': 'Ověřování',
  'twoFactor.off.action': 'Vypnout dvoufaktorové ověřování',
  'twoFactor.off.title': 'Vypnout dvoufaktorové ověřování?',
  'twoFactor.off.body':
    'Kdokoli s vaším heslem se bude moci přihlásit bez kódu.',
  'twoFactor.off.confirm': 'Vypnout',
  'twoFactor.off.pending': 'Vypínání',
  'twoFactor.off.cancel': 'Ponechat zapnuté',
  'security.other.label': 'Odhlásit ostatní zařízení',
  'security.other.description':
    'Na ostatních zařízeních je nutné se znovu přihlásit. Spojení se uzavírají asynchronně; důvěryhodné prohlížeče, Google, Apple a přístupové klíče zůstávají dostupné.',
  'security.other.committed':
    'Ostatní zařízení jsou odhlášena. Toto zařízení zůstává přihlášeno.',
  'security.other.refused':
    'Tato operace nic nezměnila. Přihlaste se znovu a potvrďte do pěti minut.',
  'security.other.unknown':
    'Výsledek není znám. Před další operací zkontrolujte stav.',
  'security.other.pending':
    'Ostatní relace byly zneplatněny. Uzavření spojení může trvat déle.',
  'security.other.check': 'Zkontrolovat stav',
  'twoFactor.security.effect':
    'Tato změna odhlásí ostatní zařízení a zruší dosavadní důvěru v prohlížeče. Toto zařízení získá novou relaci.',
  'twoFactor.security.currentStep':
    'Použijte aktuální kód z autentizátoru. Pokud jste jej už použili ke změně zabezpečení, počkejte na nový.',
  'twoFactor.security.invalidProof':
    'Kód je neplatný nebo už použitý. Zadejte nový kód z autentizátoru nebo nepoužitý záložní kód.',
  'twoFactor.security.replace': 'Vyměnit autentizátor',
  'twoFactor.security.codesLost':
    'Změna byla dokončena, ale nové záložní kódy už nelze zobrazit. Přihlaste se znovu a zkontrolujte nastavení.',
  'twoFactor.security.changed': 'Nastavení zabezpečení se změnilo.',
  'twoFactor.security.fresh':
    'Přihlaste se znovu a potvrďte změnu zabezpečení do pěti minut.',
  'twoFactor.security.expired':
    'Platnost nastavení vypršela. Začněte znovu; aktivní autentizátor se nezměnil.',
  'twoFactor.security.stale':
    'Stav zabezpečení se změnil. Před další změnou jej znovu načtěte.',
  'twoFactor.security.upgrade':
    'Obnovte stránku a použijte nové bezpečnostní kontroly.',
  'twoFactor.security.unavailable':
    'Změny zabezpečení nejsou dostupné. Obnovte stránku a zkuste to znovu.',
  'workspace.delete.email.deleted': 'Pracovní prostor odstraněn',
  'workspace.delete.email.receipt':
    'Prostor {name} byl trvale odstraněn. Váš účet zůstává aktivní.',
  'workspace.delete.email.refused': 'Odstranění prostoru odmítnuto',
  'workspace.delete.email.refusal':
    'Prostor {name} se nepodařilo odstranit. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Fakturaci se nepodařilo ověřit. Zkuste to znovu.',
  'workspace.delete.email.live-subscription':
    'Aktivní předplatné brání odstranění.',
  'workspace.delete.email.has-other-members':
    'Do tohoto prostoru stále patří další členové.',
  'workspace.delete.email.footer':
    'Požádali jste o odstranění tohoto pracovního prostoru.',

  'taxonomy.title': 'Kategorie míst',
  'taxonomy.description': 'Uspořádejte místa v tomto pracovním prostoru.',
  'taxonomy.addCategory': 'Přidat kategorii',
  'taxonomy.readOnly':
    'Kategorie mohou spravovat vlastníci a správci prostoru.',
  'taxonomy.empty': 'Zatím žádné kategorie. Místa mohou zůstat bez kategorie.',
  'taxonomy.placeCount': 'Místa: {count}',
  'taxonomy.moveUp': 'Přesunout {name} nahoru',
  'taxonomy.moveDown': 'Přesunout {name} dolů',
  'taxonomy.rename': 'Přejmenovat {name}',
  'taxonomy.delete': 'Smazat {name}',
  'taxonomy.deleteTitle': 'Smazat kategorii {name}?',
  'taxonomy.deleteImpact': 'Místa, která zůstanou bez kategorie: {count}.',
  'taxonomy.deletePreserves':
    'Místa zůstanou zachována. Počet se může měnit při úpravách ostatních. Uložená místa s touto kategorií také zůstanou bez kategorie.',
  'taxonomy.loadFailed': 'Kategorie se nepodařilo načíst. Zkuste to znovu.',
  'taxonomy.unknownOutcome': 'Ověřování, zda byla změna uložena.',
  'taxonomy.reconcileFailed':
    'Uložený stav se nepodařilo potvrdit. Před dalším pokusem načtěte znovu.',
  'taxonomy.stale':
    'Kategorie se během úprav změnily. Zkontrolujte aktuální seznam.',
  'taxonomy.permissionChanged':
    'Vaše oprávnění v prostoru se změnilo. Kategorie můžete stále prohlížet.',
  'taxonomy.usage': 'Využito {used} z {limit} míst pro kategorie a štítky',
  'taxonomy.unlimited':
    'Využitá místa pro kategorie a štítky: {used}. Bez omezení.',
  'taxonomy.limitReached':
    'Byl dosažen limit kategorií a štítků. Před přidáním další položky odstraňte nepoužívanou.',
  'taxonomy.moved': 'Kategorie {name} byla přesunuta.',
  'taxonomy.saved': 'Kategorie uložena.',
  'taxonomy.deleted': 'Kategorie smazána. Místa byla zachována.',
  'taxonomy.reload': 'Načíst znovu',
  'taxonomy.review':
    'Před dalším pokusem zkontrolujte aktuální seznam. Koncept je zachován.',
  'taxonomy.colourInvalid': 'Zadejte hexadecimální barvu, například #3b82f6.',
  'taxonomy.categoryRemoved':
    'Tato kategorie byla odstraněna. Vyberte jinou nebo ponechte místo bez kategorie.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Příručka',
  'help.eyebrow': 'Příručka',
  'help.title': 'Jak používat planned.travel',
  'help.description': 'Jak spolu obrazovky souvisejí, jednoduše vysvětleno.',
  'help.search.label': 'Najít článek podle názvu',
  'help.search.placeholder': 'Hledat podle názvu',
  'help.search.count': {
    one: '{count} článek',
    few: '{count} články',
    many: '{count} článku',
    other: '{count} článků',
  },
  'help.search.clear': 'Vymazat hledání',
  'help.empty.title': 'Nic tomu neodpovídá',
  'help.empty.body':
    'Zkuste kratší slovo, nebo vymažte hledání a zobrazte všechny články.',
  'help.contents': 'Obsah',
  'help.contents.label': 'Obsah příručky',
  'help.next': 'Další: {title}',
  'help.anchor.copy': 'Kopírovat odkaz na sekci {section}',
  'help.anchor.copied': 'Odkaz zkopírován',
  'help.anchor.failed':
    'Odkaz se nepodařilo zkopírovat. Adresní řádek nyní ukazuje na tuto sekci.',
  'help.notFound.title': 'Takový článek neexistuje',
  'help.notFound.body':
    'Odkaz může být starý nebo chybně napsaný. Aktuální seznam najdete v příručce.',
  'help.notFound.back': 'Zpět do příručky',
  'help.error': 'Příručku se nepodařilo načíst',
  'help.article.getting-started.title': 'Začínáme',
  'help.article.getting-started.summary':
    'Váš prostor, vaše první cesta a kde co najdete.',
  'help.article.getting-started.intro':
    'planned.travel drží celou cestu na jednom místě: dny, rezervace, balení i peníze.',
  'help.article.getting-started.workspace.heading': 'Váš prostor a vaše cesty',
  'help.article.getting-started.workspace.body':
    'Všechno, co plánujete, je v nějakém prostoru a každá cesta patří právě do jednoho. Nová cesta je soukromá pro své členy, dokud se nezmění její viditelnost.',
  'help.article.getting-started.workspace.switch':
    'Vždy pracujete v jednom prostoru. V nabídce účtu jsou ty, do kterých patříte, takže mezi nimi můžete přepínat nebo vytvořit další.',
  'help.article.getting-started.trip.heading': 'Jak začít cestu',
  'help.article.getting-started.trip.open.title': 'Otevřete své cesty',
  'help.article.getting-started.trip.open.detail':
    'V navigaci zvolte Moje cesty a potom Všechny cesty. Pokud zatím žádnou cestu nemáte, první obrazovka vám nabídne ji založit.',
  'help.article.getting-started.trip.new.title': 'Zvolte Nová cesta',
  'help.article.getting-started.trip.new.detail':
    'Pojmenujte cestu. Víc není potřeba: cíl, termín i měna rozpočtu mohou počkat.',
  'help.article.getting-started.trip.create.title': 'Vytvořte cestu',
  'help.article.getting-started.trip.create.detail':
    'Zvolte Vytvořit cestu. Pokud jste zadali data, sestaví se z nich plán den po dni.',
  'help.article.getting-started.trip.undated.title': 'Ještě nemáte termín?',
  'help.article.getting-started.trip.undated.body':
    'I cesta bez dat má očíslované dny, takže můžete začít plánovat dřív, než cokoli zarezervujete.',
  'help.article.getting-started.around.heading': 'Jak se vyznat',
  'help.article.getting-started.around.body':
    'V navigaci jsou vždy čtyři sekce, na široké obrazovce nahoře a na telefonu dole:',
  'help.article.getting-started.around.trips':
    'Moje cesty: co vás čeká a všechny cesty, které plánujete.',
  'help.article.getting-started.around.vacay':
    'Dovolená: dny, kdy jste pryč, v porovnání se všemi ostatními.',
  'help.article.getting-started.around.atlas':
    'Mapa světa: mapa zemí, které jste navštívili.',
  'help.article.getting-started.around.journey':
    'Deník: cestovní deník sestavený z vašich cest.',
  'help.article.getting-started.around.tabs':
    'Uvnitř cesty najdete karty Plán, Doprava, Rezervace, Seznamy, Náklady, Soubory a Spolupráce.',
  'help.article.getting-started.around.menu':
    'V nabídce účtu pod vaším obrázkem najdete Nastavení, Tarif a platby a tuto příručku.',
  'help.article.getting-started.next.heading': 'Kam dál',
  'help.article.getting-started.next.trips.label': 'Vaše cesty',
  'help.article.getting-started.next.trips.description':
    'Prohlédněte si všechny cesty, nebo začněte novou.',
  'help.article.getting-started.next.settings.label': 'Nastavení',
  'help.article.getting-started.next.settings.description':
    'Váš profil, jazyk, vzhled a oznámení.',
  'help.article.planning-a-trip-day-by-day.title': 'Plánování cesty den po dni',
  'help.article.planning-a-trip-day-by-day.summary':
    'Přidávejte místa, přiřazujte jim dny a mějte u nich poznámky i přesuny.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Karta Plán v cestě ji rozkládá den po dni, vedle mapy a panelu s místy, která jste nasbírali.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Dny a zastávky',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Každý den má jeden seznam v pořadí, v jakém ho projdete: zastávky, poznámky a přesuny. Zastávka je místo, které jste zařadili do některého dne.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Místo bez dne čeká v panelu Místa, dokud mu nějaký nepřiřadíte.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Kdo může plán měnit',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Měnit ho může vlastník cesty a ti, kdo mohou upravovat. Všichni ostatní ho mohou jen číst a archivovaná cesta je pouze pro čtení.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Přidání místa',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Zvolte Přidat místo',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Otevře se formulář pro nové místo.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Pojmenujte ho',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Na začátek stačí název. Polohu můžete nastavit později.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Vyberte den, nebo místo nechte nenaplánované',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'S vybraným dnem se z něj v tom dni stane zastávka. Bez dne zůstane v panelu Místa.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Chcete-li raději začít od mapy, otevřete nabídku vedle tlačítka Přidat místo, zvolte Umístit na mapu a vyberte bod.',
  'help.article.planning-a-trip-day-by-day.move.heading': 'Přesouvání mezi dny',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Přetažením za úchyt změníte pořadí zastávky nebo poznámky, případně ji přesunete na jiný den. V nabídce zastávky najdete také Přesunout na jiný den a Zpět mezi nenaplánovaná.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Místo se v jednom dni může objevit jen jednou a poznámka vždy patří k některému dni.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Když je vybraný úchyt pro změnu pořadí: zvedněte položku, posuňte ji šipkami a dalším stisknutím ji pusťte. Klávesa Escape ji vrátí zpět.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Zastávky s časem',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Pokud nová pozice odporuje času u některé položky, nejprve se vás zeptáme. Přesunutím se čas vymaže.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Poznámky',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'U dne zvolte Přidat poznámku pro cokoli, co není místo, třeba pro připomínku vyzvednout vstupenky.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'V přehledu dne se zobrazuje jeden řádek poznámky. Můžete k ní doplnit delší podrobnosti, čas a ikonu.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Rezervace a doprava v rámci dne',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Vyberte den a uvidíte pohromadě jeho ubytování, poznámky a rezervace. Ubytování můžete přidat přímo odtud.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Přesuny, které přidáte na kartě Doprava, se zobrazí ve dnech, kdy se konají. Den přesunu vychází z jeho dat, takže je měňte na této kartě.',
  'help.article.getting-started.next.planning.label':
    'Plánování cesty den po dni',
  'help.article.getting-started.next.planning.description':
    'Přidávejte místa, uspořádejte si dny a pište si poznámky.',
  'help.article.money-and-who-owes-what.title': 'Peníze a kdo komu dluží',
  'help.article.money-and-who-owes-what.summary':
    'Zapisujte, co cesta stojí, rozdělte to a podívejte se, kdo komu dluží.',
  'help.article.money-and-who-owes-what.intro':
    'Otevřete cestu a zvolte Náklady. Najdete tam výdaje cesty a to, kolik kdo dluží a kolik se dluží jemu.',
  'help.article.money-and-who-owes-what.expense.heading': 'Zapsání výdaje',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Zvolte Přidat výdaj',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Tlačítko je nahoře na kartě Náklady.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Napište, za co to bylo',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Zadejte název a částku. Můžete také nastavit kategorii a datum a přidat poznámku.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Vyberte, kdo platil',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Pole Zaplatil začíná na hodnotě Ještě nikdo. Vyberte, kdo platil, aby mu ostatní dlužili, a pak zvolte Přidat výdaj.',
  'help.article.money-and-who-owes-what.expense.change':
    'Výdaj můžete upravit nebo smazat přímo v jeho řádku. Smazání nelze vrátit.',
  'help.article.money-and-who-owes-what.split.heading': 'Rozdělení',
  'help.article.money-and-who-owes-what.split.body':
    'Nový výdaj se dělí rovným dílem mezi všechny na cestě. Odškrtněte ty, kterých se netýká, nebo zvolte jiný způsob rozdělení.',
  'help.article.money-and-who-owes-what.split.equal':
    'Rovným dílem: každý zahrnutý platí stejně.',
  'help.article.money-and-who-owes-what.split.exact':
    'Přesně: napíšete, kolik kdo dluží, a částky musí dohromady dát celkovou sumu.',
  'help.article.money-and-who-owes-what.split.shares':
    'Podíly: rozdělení vážíte, například 2 podíly pro pár a 1 pro každého dalšího.',
  'help.article.money-and-who-owes-what.split.percent':
    'Procenta: každému přidělíte procenta a ta musí dohromady dát 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Měny',
  'help.article.money-and-who-owes-what.currency.budget':
    'Každá cesta má měnu rozpočtu, zvolenou při jejím vytvoření. Součty a zůstatky jsou v této měně.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Pokud jste platili v jiné měně, vyberte ji u výdaje a zadejte, kolik to podle výpisu dělalo v měně rozpočtu. Uloží se obě částky a kurz mezi nimi se se změnami na trhu nemění. Pokud už cesta pro tuto měnu kurz má, formulář navrhne částku, kterou můžete změnit.',
  'help.article.money-and-who-owes-what.currency.display':
    'Zobrazená měna přidá druhý, přibližný údaj v měně, kterou si zvolíte jen pro sebe. Údaj bez zaznamenaného kurzu je označen Nepřepočteno.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Změna měny rozpočtu',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Může to udělat jen vlastník cesty na kartě Náklady. Vlastník potvrdí jeden kurz a součty a zůstatky se jím přepočtou.',
  'help.article.money-and-who-owes-what.settle.heading': 'Vyrovnání',
  'help.article.money-and-who-owes-what.settle.body':
    'Panel Vyrovnání navrhuje, kdo má komu zaplatit, aby byli všichni vyrovnaní. Zůstatky ukazují, jak na tom kdo je.',
  'help.article.money-and-who-owes-what.settle.record':
    'Když někdo zaplatí, zvolte u návrhu Vyrovnat, zkontrolujte údaje a platbu zapište. Pro jakoukoli jinou platbu zvolte Přidat platbu.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Platbu nelze upravit. Je-li chybná, smažte ji a zapište znovu.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Žádné peníze se nepřevádějí',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Zapsání platby jen aktualizuje zůstatky. Peníze posíláte sami, například převodem nebo v hotovosti.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Kdo může měnit náklady',
  'help.article.money-and-who-owes-what.roles.write':
    'Vlastníci cesty a ti, kdo ji mohou upravovat, mohou přidávat, upravovat a mazat výdaje a zapisovat platby.',
  'help.article.money-and-who-owes-what.roles.read':
    'Čtenáři a členové pracovního prostoru, kteří cestu vidí, ale nejsou na ní, mohou náklady číst, ale ne měnit. U archivované cesty je nemůže měnit nikdo, dokud se neobnoví.',
  'help.article.getting-started.next.money.label': 'Peníze a kdo komu dluží',
  'help.article.getting-started.next.money.description':
    'Zapisujte náklady, dělte je a vyrovnejte se.',
  'help.article.packing-lists.title': 'Balicí seznamy',
  'help.article.packing-lists.summary':
    'Vytvářejte balicí seznamy a úkoly, odškrtávejte položky a kopírujte cesty.',
  'help.article.packing-lists.intro':
    'Otevřete cestu a zvolte Seznamy. Najdete tam balicí seznamy a úkoly k cestě.',
  'help.article.packing-lists.packs.heading': 'Balení a úkoly',
  'help.article.packing-lists.packs.add.title': 'Zvolte Nový seznam',
  'help.article.packing-lists.packs.add.detail':
    'Tlačítko je nahoře na kartě Seznamy.',
  'help.article.packing-lists.packs.shape.title': 'Určete, k čemu seznam je',
  'help.article.packing-lists.packs.shape.detail':
    'Pojmenujte ho a vyberte druh: Balení, Úkoly, Nákupy nebo Doklady. V poli Patří nechte Všichni na cestě, nebo vyberte jednoho člověka.',
  'help.article.packing-lists.packs.items.title': 'Přidejte položky',
  'help.article.packing-lists.packs.items.detail':
    'Napište položku do pole pod seznamem a stiskněte Enter. Tlačítko vedle pole otevře celý formulář, kde můžete zadat váhu, skupinu nebo odpovědnou osobu.',
  'help.article.packing-lists.packs.groups':
    'Volbou Přidat skupinu zařadíte položky pod nadpisy, například Oblečení. Prázdný balicí seznam také nabízí Přidat startovní sadu s běžnými věcmi do začátku.',
  'help.article.packing-lists.packs.templates':
    'Chcete-li seznam použít znovu, zvolte v jeho nabídce Uložit jako šablonu. Šablonu vidí všichni ve vašem pracovním prostoru a volba Ze šablony z ní přidá k cestě nový seznam.',
  'help.article.packing-lists.packs.roles.title': 'Kdo může seznamy měnit',
  'help.article.packing-lists.packs.roles.body':
    'Seznamy může měnit vlastník cesty a editoři. Ostatní, kdo cestu vidí, je mohou číst. U archivované cesty je nemůže měnit nikdo, dokud se neobnoví.',
  'help.article.packing-lists.ticking.heading': 'Odškrtávání',
  'help.article.packing-lists.ticking.body':
    'Až věc zabalíte nebo vyřídíte, zaškrtněte políčko u položky. Stejné odškrtnutí vidí každý, kdo seznam otevře, a ukazatel postupu se posune.',
  'help.article.packing-lists.ticking.filters':
    'Filtry Ještě zbývá a Hotovo rozlišují položky podle odškrtnutí. Společné ukáže seznamy pro všechny na cestě, Moje ty, které patří vám.',
  'help.article.packing-lists.ticking.all':
    'V nabídce seznamu najdete Odškrtnout vše, Zrušit všechna odškrtnutí a Vyčistit na další cestu, které položky ponechá a odškrtnutí odstraní.',
  'help.article.packing-lists.copy.heading': 'Kopírování cesty',
  'help.article.packing-lists.copy.body':
    'Na stránce Moje cesty otevřete nabídku cesty a zvolte Kopírovat. Kopii pojmenujte, nastavte termín nebo zvolte Kopírovat bez termínu a pak Kopírovat cestu. Cestu může zkopírovat každý, kdo ji vidí, a kopie patří jemu.',
  'help.article.packing-lists.copy.carries':
    'Přenesou se dny, místa, poznámky a seznamy kromě úkolů. Zkopírovaný seznam nemá nic odškrtnuto a nikdo k němu není přiřazen.',
  'help.article.packing-lists.copy.stays.title': 'Co se nekopíruje',
  'help.article.packing-lists.copy.stays.body':
    'Nekopírují se rezervace, doprava, pobyty, výdaje, soubory ani lidé na cestě.',
  'help.article.getting-started.next.packing.label': 'Balicí seznamy',
  'help.article.getting-started.next.packing.description':
    'Sbalte se, odškrtávejte a zkopírujte cestu.',
  'help.article.sharing-a-trip.title': 'Sdílení cesty',
  'help.article.sharing-a-trip.summary':
    'Přidávejte lidi na cestu, určete, co smějí, a rozhodněte, kdo ji uvidí.',
  'help.article.sharing-a-trip.intro':
    'Tlačítko Sdílet nahoře u cesty otevře obrazovku Lidé. Ukazuje, kdo na cestu jede a kdo ji může najít.',
  'help.article.sharing-a-trip.members.heading':
    'Účastníci cesty a jejich role',
  'help.article.sharing-a-trip.members.body':
    'Účastník cesty je člověk s účtem, který k cestě patří. Každý účastník má jednu roli.',
  'help.article.sharing-a-trip.members.owner':
    'Vlastník: smí vše jako ten, kdo může upravovat, a navíc mění údaje o cestě, archivuje ji nebo maže a spravuje lidi.',
  'help.article.sharing-a-trip.members.editor':
    'Může upravovat: mění plán a výdaje a zapojuje se do konverzace, poznámek a anket cesty.',
  'help.article.sharing-a-trip.members.viewer':
    'Může prohlížet: čte cestu včetně výdajů a konverzace, ale nic nemění.',
  'help.article.sharing-a-trip.members.add':
    'Chce-li vlastník někoho přidat, v části Přidat někoho najde člověka z prostoru, v poli Připojí se jako vybere roli a zvolí Přidat na cestu.',
  'help.article.sharing-a-trip.members.change':
    'Vlastník může účastníkovi změnit roli nebo ho ze seznamu odebrat. Cesta může mít více vlastníků.',
  'help.article.sharing-a-trip.members.link':
    'Vlastník může také vytvořit odkaz na pozvání. Lidé z prostoru, kteří ho otevřou, se mohou připojit s právem prohlížet nebo upravovat, nikdy jako vlastníci. Po nahrazení nebo vypnutí odkazu přestanou dříve odeslané kopie fungovat.',
  'help.article.sharing-a-trip.members.workspace.title': 'Někdo mimo prostor',
  'help.article.sharing-a-trip.members.workspace.body':
    'Účastníky cesty mohou být jen lidé z vašeho prostoru. Nového člověka nejprve v Nastavení pozve vlastník nebo správce prostoru.',
  'help.article.sharing-a-trip.guests.heading': 'Hosté',
  'help.article.sharing-a-trip.guests.body':
    'Host je někdo, kdo cestuje s vámi a nemá účet. Host je jen jméno: nemůže se přihlásit a nedostává oznámení.',
  'help.article.sharing-a-trip.guests.add':
    'Vlastník ho přidá tak, že v části Cestují s tebou napíše jméno a zvolí Přidat hosta. Dva hosté jedné cesty nemohou mít stejné jméno a cesta pojme až 50 hostů.',
  'help.article.sharing-a-trip.guests.manage':
    'Vlastník může hosta přejmenovat nebo odebrat. Pokud se dotyčný později připojí jako účastník, vlastník může hosta s tímto účastníkem sloučit. To nelze vrátit.',
  'help.article.sharing-a-trip.visibility.heading': 'Kdo cestu vidí',
  'help.article.sharing-a-trip.visibility.private':
    'Nová cesta je soukromá: vidí ji jen její účastníci.',
  'help.article.sharing-a-trip.visibility.workspace':
    'V části Kdo může tuto cestu najít může vlastník zapnout Viditelné pro všechny v prostoru. Pak ji každý z prostoru může otevřít a číst, ale plán mění jen vlastníci a ti, kdo mohou upravovat.',
  'help.article.sharing-a-trip.leaving.heading': 'Opuštění cesty',
  'help.article.sharing-a-trip.leaving.body':
    'Odejít může každý účastník: na obrazovce Lidé zvolte u svého jména Opustit tuto cestu a potvrďte.',
  'help.article.sharing-a-trip.leaving.private':
    'Co jste přidali, na cestě zůstane. Soukromou cestu už neotevřete, dokud vás někdo znovu nepřidá. Je-li cesta viditelná pro prostor, můžete ji dál číst.',
  'help.article.sharing-a-trip.leaving.costs':
    'Odchodem váš podíl na výdajích nezmizí: podíly zůstávají a nevyrovnané peníze jsou dál v zůstatcích.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Poslední vlastník',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Cesta má vždy aspoň jednoho vlastníka. Jste-li jediný, nejprve udělejte vlastníkem někoho dalšího.',
  'help.article.getting-started.next.sharing.label': 'Sdílení cesty',
  'help.article.getting-started.next.sharing.description':
    'Přidávejte lidi, přidělujte role a určete, kdo cestu vidí.',
  'help.article.your-account-and-security.title': 'Váš účet a zabezpečení',
  'help.article.your-account-and-security.summary':
    'Profil, vzhled a oznámení, přihlašování a váš pracovní prostor.',
  'help.article.your-account-and-security.intro':
    '„Nastavení“ v nabídce účtu obsahuje možnosti vašeho účtu a pracovního prostoru.',
  'help.article.your-account-and-security.profile.heading': 'Váš profil',
  'help.article.your-account-and-security.profile.body':
    '„Profil“ ukazuje vaše jméno, e-mailovou adresu a roli v prostoru. Jméno a e-mail pocházejí z účtu, kterým se přihlašujete.',
  'help.article.your-account-and-security.profile.regional':
    'V části „Data, peníze a jednotky“ si můžete zvolit vlastní časové pásmo, měnu, formát data, první den týdne a jednotku vzdálenosti. Co zůstane na výchozí hodnotě, řídí se prostorem. Volbou „Uložit změny“ výběr uložíte.',
  'help.article.your-account-and-security.preferences.heading':
    'Jazyk, vzhled a oznámení',
  'help.article.your-account-and-security.preferences.language':
    'V části „Jazyk“ si vyberte jazyk, ve kterém produkt čtete. Volba platí jen pro vás, na každém zařízení, kde se přihlásíte. „Podle prostoru“ vás vrátí k jazyku prostoru.',
  'help.article.your-account-and-security.preferences.appearance':
    'V části „Vzhled“ můžete:',
  'help.article.your-account-and-security.preferences.theme':
    'Zvolit motiv „Světlé“, „Tmavé“ nebo „Podle systému“. „Podle systému“ se řídí zařízením.',
  'help.article.your-account-and-security.preferences.layout':
    'Zapnout „Široké rozložení“ a využít celou šířku aplikace. Ukládá se jen v tomto prohlížeči.',
  'help.article.your-account-and-security.preferences.motion':
    'Zapnout „Omezit animace“ a ztlumit animace.',
  'help.article.your-account-and-security.preferences.map':
    'V poli „Styl mapy“ vybrat mapu pro plánovač a atlas.',
  'help.article.your-account-and-security.preferences.codes':
    'Zapnout „Skrývat potvrzovací kódy, dokud si je nevyžádám“, aby potvrzovací kódy u rezervací a dopravy zůstaly skryté, dokud na některý nekliknete nebo neklepnete.',
  'help.article.your-account-and-security.preferences.notifications':
    'V části „Oznámení“ má každý druh události vlastní přepínače, například „V aplikaci“ a „E-mail“. Platí jen pro vás: vypnutím měníte, co se dozvíte, ne to, co se děje.',
  'help.article.your-account-and-security.security.heading':
    'Přihlašování a zabezpečení',
  'help.article.your-account-and-security.security.body':
    '„Zabezpečení“ ukazuje, zda je vaše e-mailová adresa ověřená a jak se přihlašujete.',
  'help.article.your-account-and-security.security.password':
    'Nové heslo nastavíte volbou „Změnit heslo“ a poté „Vyžádat nový odkaz“. E-mailem dostanete odkaz, který funguje jednou a za hodinu vyprší.',
  'help.article.your-account-and-security.security.two-factor':
    '„Dvoufázové ověření“ vyžaduje při přihlášení e-mailem a heslem kód z ověřovací aplikace. Zvolte „Zapnout“, potvrďte heslo, přidejte nastavovací klíč do aplikace a zadejte kód, který ukáže.',
  'help.article.your-account-and-security.security.passkeys':
    'V části „Spravovat klíče“ přidáváte, přejmenováváte a odebíráte přístupové klíče, díky nimž se přihlásíte otiskem prstu, obličejem nebo bezpečnostním klíčem.',
  'help.article.your-account-and-security.security.backup.title':
    'Uschovejte si záložní kódy',
  'help.article.your-account-and-security.security.backup.body':
    'Při zapnutí dvoufázového ověření dostanete záložní kódy, které se zobrazí jen tehdy. Každý funguje jednou, když nemůžete použít ověřovací aplikaci.',
  'help.article.your-account-and-security.security.sessions':
    '„Odhlásit se“ ukončí relaci v tomto prohlížeči, ostatní zařízení zůstanou přihlášená. Ta odhlásíte volbou „Odhlásit ostatní zařízení“, pokud je nabízena.',
  'help.article.your-account-and-security.workspace.heading':
    'Váš pracovní prostor',
  'help.article.your-account-and-security.workspace.body':
    'Pracovní prostor má vlastní cesty, místa a lidi. Patříte-li do více prostorů, přepínáte mezi nimi v nabídce účtu.',
  'help.article.your-account-and-security.workspace.settings':
    '„Prostor“ v části „Nastavení“ ukazuje členy a jejich role, obsazená místa a čekající pozvánky. V části „Společná nastavení“ vlastník nebo správce prostoru nastavuje měnu, jazyk, časové pásmo, formát data, první den týdne a jednotku vzdálenosti, se kterými členové začínají.',
  'help.article.your-account-and-security.workspace.invite':
    'Chce-li vlastník nebo správce někoho pozvat, otevře v nabídce účtu „Správa“ a pak „Členové“.',
  'help.article.your-account-and-security.workspace.leave':
    'Chcete-li odejít, zvolte „Opustit pracovní prostor“ u svého jména v seznamu členů a potvrďte. Ztratíte přístup k prostoru. Váš účet zůstane, stejně jako cesty a záznamy nákladů v prostoru.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Poslední vlastník',
  'help.article.your-account-and-security.workspace.owner.body':
    'Prostor má vždy aspoň jednoho vlastníka. Jste-li jediný, nemůžete jej opustit.',
  'help.article.getting-started.next.account.label': 'Váš účet a zabezpečení',
  'help.article.getting-started.next.account.description':
    'Nastavte jazyk a motiv, spravujte přihlašování a prohlédněte si svůj prostor.',
  'help.article.keyboard-shortcuts.title': 'Klávesové zkratky',
  'help.article.keyboard-shortcuts.summary':
    'Klávesy, které fungují při psaní v konverzaci, přesouvání položek v plánovači a práci s mapou a jejími seznamy.',
  'help.article.keyboard-shortcuts.intro':
    'Toto jsou všechny klávesové zkratky produktu. Žádná nefunguje všude: každá platí jen tam, kde je popsána.',
  'help.article.keyboard-shortcuts.conv.heading': 'Psaní v konverzaci',
  'help.article.keyboard-shortcuts.conv.body':
    'V poli zprávy v konverzaci, na zařízení s myší nebo touchpadem:',
  'help.article.keyboard-shortcuts.conv.send': 'Odešle zprávu.',
  'help.article.keyboard-shortcuts.conv.line': 'Přidá nový řádek.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Zruší úpravu zprávy nebo odpověď na ni.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Na dotykové obrazovce Enter přidá řádek. K odeslání použijte tlačítko odeslat.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Přesouvání položek v plánovači',
  'help.article.keyboard-shortcuts.planner.body':
    'Každá zastávka, poznámka a doprava v dni má úchyt pro změnu pořadí. S úchytem v zaměření:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Zvedne položku a po dobu, kdy je držena, ji upustí na dni, nad kterým je. Enter dělá totéž.',
  'help.article.keyboard-shortcuts.planner.move':
    'Posouvá drženou položku nahoru a dolů po itineráři a mezi dny.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Vrátí drženou položku tam, kde byla.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Když se nic nedrží, nejprve přestane umisťovat špendlík na mapě a poté zruší výběr.',
  'help.article.keyboard-shortcuts.map.heading': 'Mapa a její seznamy',
  'help.article.keyboard-shortcuts.map.list':
    'V atlasu je seznam zemí jedinou zastávkou pro klávesu Tab. Se zemí v seznamu v zaměření:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Pohybuje se po seznamu nahoru a dolů, po jedné zemi.',
  'help.article.keyboard-shortcuts.map.page':
    'Posune o pět zemí nahoru. Page Down posune o pět dolů.',
  'help.article.keyboard-shortcuts.map.home':
    'Přejde na první zemi. End přejde na poslední.',
  'help.article.keyboard-shortcuts.map.type':
    'Napsání začátku názvu země na ni skočí.',
  'help.article.keyboard-shortcuts.map.bars':
    'Filtr kategorií nad mapou a ovládací prvky mapy jsou panely nástrojů. S tlačítkem v jednom z nich v zaměření:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Přesouvá mezi tlačítky: podél filtru nebo nahoru a dolů po ovládacích prvcích.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Přejde na první tlačítko. End přejde na poslední.',
  'help.article.getting-started.next.shortcuts.label': 'Klávesové zkratky',
  'help.article.getting-started.next.shortcuts.description':
    'Podívejte se, které klávesy za vás píší, přesouvají a procházejí.',
  'help.article.plans-and-billing.title': 'Tarify a platby',
  'help.article.plans-and-billing.summary':
    'Přečtěte si tarif a limity pracovního prostoru, změňte tarif a spravujte platbu.',
  'help.article.plans-and-billing.intro':
    'Tarif patří pracovnímu prostoru, ne osobě. Vše je na obrazovce „Platby“ v Nastavení.',
  'help.article.plans-and-billing.read.heading': 'Jak číst tarif a jeho limity',
  'help.article.plans-and-billing.read.body':
    'Horní část obrazovky uvádí současný tarif a zda se obnoví, nebo skončí. Pod ní využití ukazuje, kolik z každého limitu prostor spotřeboval: členů, cest, úložiště a míst.',
  'help.article.plans-and-billing.read.live':
    'Využití se počítá živě a řídí se tarifem, který platí právě teď. Měřič řekne, kdy je limit vyčerpán a kdy tarif limit nemá.',
  'help.article.plans-and-billing.read.role.title':
    'Měnit mohou jen vlastníci a správci',
  'help.article.plans-and-billing.read.role.body':
    'Jste-li členem pracovního prostoru, obrazovku „Platby“ si přečtete, ale nezměníte ji.',
  'help.article.plans-and-billing.change.heading': 'Změna tarifu',
  'help.article.plans-and-billing.change.interval.title':
    'Zvolte měsíčně, nebo ročně',
  'help.article.plans-and-billing.change.interval.detail':
    'Použijte přepínač „Fakturační období“ nad tarify.',
  'help.article.plans-and-billing.change.members.title': 'Nastavte členy',
  'help.article.plans-and-billing.change.members.detail':
    'U tarifu účtovaného za člena nejdřív zvolte počet členů. Nemůže být nižší než počet lidí, kteří už v prostoru jsou.',
  'help.article.plans-and-billing.change.choose.title': 'Zvolte tarif',
  'help.article.plans-and-billing.change.choose.detail':
    'Stiskněte tlačítko u tarifu, který chcete. Podle změny přejdete k platbě do Polaru, nebo se změna použije a vrátíte se sem.',
  'help.article.plans-and-billing.change.confirm':
    'Obrazovka pak potvrdí nový tarif, nebo uvede, že změna je naplánovaná, a od kdy platí. Pokud ještě čeká, použijte „Obnovit“.',
  'help.article.plans-and-billing.change.code':
    'Máte promo kód? Otevřete „Máte promo kód?“ nad tarify a zadejte ho. Platí od dalšího obnovení.',
  'help.article.plans-and-billing.pay.heading': 'Správa platby',
  'help.article.plans-and-billing.pay.body':
    '„Správa fakturace“ otevře fakturační portál Polaru, našeho poskytovatele plateb. Karta, fakturační adresa i doklady se spravují tam, stejně jako zrušení.',
  'help.article.plans-and-billing.pay.none':
    'Dokud prostor nezvolí placený tarif, nemá fakturační profil a „Správa fakturace“ je vypnuté. Zvolení placeného tarifu jej vytvoří.',
  'help.article.plans-and-billing.pay.orders':
    '„Objednávky“ níže na obrazovce uvádí objednávky prostoru, nejnovější první.',
  'help.article.plans-and-billing.pay.failed':
    'Pokud poslední platba neprošla, řekne to blok tarifu nahoře. Aktualizujte kartu v portálu.',
  'help.article.getting-started.next.billing.label': 'Tarify a platby',
  'help.article.getting-started.next.billing.description':
    'Přečtěte si tarif a limity, změňte tarif a spravujte platbu.',
} satisfies TranslationOf<typeof En>

export default messages
