/**
 * Everything the settings module says, in Hungarian.
 *
 * Made from `../en/settings.ts` and from nothing else. `docs/SPEC.md` §1 and
 * §8.9 forbid deriving a catalogue from the reference project's AGPL
 * translations, so every sentence here was written against our English source.
 *
 * **Address.** The polite third person («Ön») throughout, as in
 * `../hu/shell.ts` — an account screen that switched to the familiar «te»
 * halfway down would read as two different products.
 *
 * **A plan's name is a word, not a mark.** `billing.plan.<id>.name` is
 * translated like any other noun, because the id — `free`, `solo`, `crew` — is
 * what `src/lib/plans.ts`, Polar and the invoice carry, and no reader ever sees
 * it. `Polar`, `PDF` and `Face ID` stay as they are: a company, a format and a
 * trademark.
 *
 * **A language is never named in English**, and never named here either: all
 * twenty-three come from the frozen registry in `src/lib/i18n/locales.ts`, so no
 * key below spells one. Currency names take Hungarian's lower-case spelling.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'Kiadási előzmények',
  'nav.releases.hint': 'Tekintsd meg a fejlesztéseket',
  'releases.title': 'Kiadási előzmények',
  'releases.description':
    'A planned.travel megjelent fejlesztései és javításai.',
  'releases.version': '{version} verzió',
  'releases.shipped': 'Megjelent: {date}',
  'releases.updated': 'Jegyzetek frissítve: {date}',
  'releases.features': 'Fejlesztések',
  'releases.fixes': 'Javítások',
  'releases.empty.title': 'Még nincsenek kiadási jegyzetek',
  'releases.empty.body':
    'Itt jelennek majd meg a közzétett fejlesztések és javítások.',
  'releases.error':
    'Nem sikerült betölteni a kiadási előzményeket. Próbáld újra.',
  'releases.olderError':
    'Nem sikerült betölteni a régebbi kiadásokat. A jelenlegi lista továbbra is elérhető.',
  'releases.retry': 'Újrapróbálás',
  'releases.loading': 'Kiadási előzmények betöltése…',
  'releases.older': 'Régebbi kiadások megjelenítése',
  'releases.fallback': 'Ezek a jegyzetek angolul érhetők el.',
  'releases.loaded': {
    one: 'Betöltött régebbi kiadások: {value}.',
    other: 'Betöltött régebbi kiadások: {value}.',
  },

  'workspace.invite.invite': 'Meghívás',
  'workspace.invite.resend': 'Újraküldés',
  'workspace.invite.revoke': 'Visszavonás',
  'workspace.invite.confirm': 'Meghívás visszavonása',
  'workspace.invite.expired': 'Lejárt',
  'workspace.invite.by': 'Meghívó: {name}',
  'workspace.invite.sent': 'Meghívó elküldve',
  'workspace.invite.revoked': 'Meghívó visszavonva',
  'workspace.invite.delivery':
    'A meghívó mentve, de az e-mail küldése sikertelen. Küldje el újra.',
  'workspace.invite.duplicate':
    'Már van függőben lévő meghívó. Küldje el újra.',
  'workspace.invite.existing': 'Ez a személy már a munkaterület tagja.',
  'workspace.invite.failed':
    'A meghívó nem érhető el. Frissítse a listát és próbálja újra.',
  'workspace.invite.reload': 'Meghívók frissítése',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Fiók',
  'page.title': 'Beállítások',
  'page.description':
    'Minden, ami Önről, a munkaterületéről és a planned.travel működéséről szól',
  'page.error': 'A beállítások nem töltődtek be',

  'nav.label': 'Beállítási szakaszok',
  'nav.profile': 'Profil',
  'nav.profile.hint': 'Ön, dátumok és összegek',
  'nav.language': 'Nyelv',
  'nav.language.hint': 'Minden képernyő nyelve',
  'nav.appearance': 'Megjelenés',
  'nav.appearance.hint': 'Téma, mozgás és térkép',
  'nav.security': 'Biztonság',
  'nav.security.hint': 'Jelszó, hitelesítés, kulcsok',
  'nav.notifications': 'Értesítések',
  'nav.notifications.hint': 'Postafiók, e-mail és telefon',
  'nav.workspace': 'Munkaterület',
  'nav.workspace.hint': 'Tagok és közös alapértékek',
  'nav.admin': 'Munkaterület konzol',
  'nav.admin.hint': 'Tagok, meghívók és legutóbbi tevékenység',
  'nav.billing': 'Számlázás',
  'nav.billing.hint': 'Csomag, tagok és számlák',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Változtatások mentése',
  'error.retryBody':
    'Semmi nem veszett el. Ellenőrizze a kapcsolatot, majd próbálja újra.',
  'role.owner': 'Tulajdonos',
  'role.admin': 'Adminisztrátor',
  'role.member': 'Tag',

  /* -------------------------------------------------- regional option labels */
  /* 206px truncating trigger, and Hungarian dates are the longest we ship:
     «A munkaterületről» reached 226px on `2026. szept. 23.`, past English's own
     217px. «Közös alapérték» is the wording `nav.workspace.hint` already uses,
     and it drops a leading article that was carrying no meaning here. */
  'regional.workspaceDefault': 'Közös alapérték — {value}',
  'regional.currency.AUD': 'ausztrál dollár',
  'regional.currency.CAD': 'kanadai dollár',
  'regional.currency.CHF': 'svájci frank',
  'regional.currency.EUR': 'euró',
  'regional.currency.GBP': 'font sterling',
  'regional.currency.JPY': 'japán jen',
  'regional.currency.PLN': 'lengyel zloty',
  'regional.currency.SEK': 'svéd korona',
  'regional.currency.USD': 'amerikai dollár',
  'regional.distance.metric': 'Kilométer',
  'regional.distance.imperial': 'Mérföld',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'A profilja nem töltődött be',
  'profile.account.title': 'A fiókja',
  'profile.account.description':
    'A neve és az e-mail-címe abból a fiókból származik, amellyel belép.',
  'profile.email.verified': 'E-mail megerősítve',
  'profile.email.unverified': 'E-mail nincs megerősítve',
  'profile.twoFactor.on': 'Kétfaktoros belépés bekapcsolva',
  'profile.figure.workspace': 'Munkaterület',
  'profile.figure.role': 'Szerepkör',
  'profile.figure.joined': 'Tag ekkortól',
  'profile.figure.joinedUnknown': 'Nincs rögzítve',
  'profile.regional.title': 'Dátumok, összegek és mértékegységek',
  'profile.regional.description':
    'Ezek csak Önnél írják felül a munkaterület alapértékeit. Ha egyet alapértéken hagy, azt a munkaterülettől veszi át.',
  'profile.regional.saving': 'A beállításai mentése folyik',
  'profile.regional.saved': 'A beállításai elmentve',
  'profile.regional.saveFailed': 'A beállításai nem lettek elmentve',
  'profile.language.label': 'Nyelv',
  'profile.language.hint':
    'Külön képernyőn választható, ahol minden nyelv a saját írásával szerepel.',
  'profile.language.action': 'Módosítás',
  'profile.timezone.label': 'Időzóna',
  'profile.timezone.hint':
    'Az indulási és érkezési időpontok ehhez mérten jelennek meg.',
  'profile.currency.label': 'Pénznem',
  'profile.currency.hint':
    'Az új utazások ebben a pénznemben indulnak; minden utazás felülírhatja.',
  'profile.dateFormat.label': 'Dátumformátum',
  'profile.weekStart.label': 'A hét kezdőnapja',
  'profile.weekStart.hint':
    'Minden naptárra érvényes, a szabadságok évnézetére is.',
  'profile.distance.label': 'Távolság',

  /* --------------------------------------------------------------- language */
  'language.error': 'A nyelvi beállításai nem töltődtek be',
  'language.section.title': 'Nyelv',
  'language.section.description':
    'Minden képernyő, minden gomb és minden dátum azon a nyelven olvasható, amelyet itt kiválaszt — huszonhárom nyelv, mindegyik a saját írásával.',
  'language.label': 'Válasszon nyelvet',
  'language.followWorkspace': 'A munkaterületet követi',
  'language.state.yours': 'Az Ön nyelve',
  'language.state.workspace': 'A munkaterülettől jön',
  'language.state.hint.override':
    'Az Ön saját választása. Csak Önre érvényes, minden eszközön, ahonnan belép.',
  'language.state.hint.workspace':
    'Nincs saját nyelve, ezért azt olvassa, amire a munkaterület be van állítva. Ezt a tulajdonos vagy egy admin a Munkaterület résznél módosíthatja.',
  'language.saved': 'A planned.travel mostantól {language} nyelven beszél',
  'language.saveFailed': 'A nyelve nem változott meg',
  'language.saveFailedBody':
    'Semmi nem veszett el, és továbbra is {language} nyelven olvas. Ellenőrizze a kapcsolatot, majd válasszon újra.',
  'language.reload.title': 'A nyelve elmentve',
  'language.reload.body':
    'Ez az oldal nem tudott átváltani erre: {language}. Töltse be újra, hogy a terméket az új nyelvén olvassa.',
  'language.sample.title': 'Így fognak olvasni a dátumok és a számok',
  'language.sample.description':
    'Ugyanaz a három érték, ahogy ez a nyelv írja őket.',
  'language.sample.date': 'Egy dátum',
  'language.sample.number': 'Egy szám',
  'language.sample.money': 'Egy összeg',
  'language.legal':
    'A feltételek és az adatvédelmi tájékoztató csak angolul jelennek meg. A termékben minden más le van fordítva.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Elrendezés',
  'appearance.layout.label': 'Széles elrendezés',
  'appearance.layout.hint':
    'Használja az alkalmazás teljes szélességét, és igazítsa az áttekintő moduljait a közelgő utazáshoz. Csak ebben a böngészőben mentjük.',
  'appearance.error': 'A megjelenés nem töltődött be',
  'appearance.theme.title': 'Téma',
  'appearance.theme.description':
    'Mind a két téma megtervezett, egyik sem a másik kifordítása. Válassza azt, amelyet kényelmesebben olvas.',
  'appearance.theme.light': 'Világos',
  'appearance.theme.lightHint': 'Meleg papír, egész nap',
  'appearance.theme.dark': 'Sötét',
  'appearance.theme.darkHint': 'Meleg szénszürke, soha nem fekete',
  'appearance.theme.system': 'Rendszer',
  'appearance.theme.systemHint': 'Az eszközt követi',
  'appearance.theme.showing': 'Jelenleg ez a paletta látszik: {palette}.',
  'appearance.theme.showingSystem':
    'Jelenleg ez a paletta látszik: {palette} — az eszközét követve.',
  'appearance.palette.light': 'világos',
  'appearance.palette.dark': 'sötét',
  'appearance.motion.title': 'Mozgás és térképek',
  'appearance.motion.label': 'Kevesebb mozgás',
  'appearance.motion.hint':
    'A belépő animációkat egyszerű áttűnésre fogja vissza. Az operációs rendszer saját mozgáscsökkentő beállítását mindig tiszteletben tartjuk.',
  'appearance.map.label': 'Térkép stílusa',
  'appearance.map.hint': 'A tervezőben és az atlaszban használt alaptérkép.',
  'appearance.map.workspace': 'A munkaterületet követi',
  'appearance.map.workspaceHint': 'Amit a munkaterület tulajdonosa választott.',
  'appearance.map.auto': 'Automatikus',
  'appearance.map.autoHint': 'A világos vagy sötét témádat követi.',
  'appearance.map.paper': 'Papír',
  'appearance.map.paperHint': 'Meleg és világos, bármelyik témában.',
  'appearance.map.charcoal': 'Szénszürke',
  'appearance.map.charcoalHint': 'Meleg és sötét, bármelyik témában.',
  'appearance.map.quiet': 'Csendes',
  'appearance.map.quietHint':
    'Utcanevek nélkül, hogy a tűid látszódjanak először.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Megosztott képernyőn',
  'appearance.privacy.codesLabel':
    'Visszaigazolási kódok elrejtése, amíg meg nem nézem őket',
  'appearance.privacy.codesHint':
    'A foglalási hivatkozások és a visszaigazolási számok a foglalások és az utazások nézetében takarva maradnak, amíg rájuk nem kattint vagy meg nem érinti őket, és újra eltakarjuk őket, amikor továbblép. Az árakat sosem rejtjük el.',
  'appearance.saveFailed': 'Ez a módosítás nem lett eltárolva',
  'appearance.saveFailedBody':
    'Itt látszik, de a következő eszközön, ahonnan belép, már nem lesz meg.',

  /* --------------------------------------------------------------- security */
  'security.error': 'A biztonsági beállítások nem töltődtek be',
  'security.unverified.title': 'Az e-mail-címe még nincs megerősítve',
  'security.unverified.body':
    'A jelszó-visszaállításokat és az utazási meghívókat erre a címre küldjük: {email}. A megerősítés az, ami bizonyítja, hogy a cím az Öné.',
  'security.unverified.action': 'Küldje el újra a linket',
  'security.signin.title': 'Belépés',
  'security.signin.description':
    'Ahogyan bizonyítja, hogy Ön az. A kétfaktoros belépés és a belépési kulcs is erősebb a puszta jelszónál.',
  'security.email.label': 'E-mail-cím',
  'security.email.verified': 'Megerősítve',
  'security.email.unverified': 'Nincs megerősítve',
  'security.password.label': 'Jelszó',
  'security.password.hint':
    'Módosítsa, amikor csak szeretné — egyszer használható linket küldünk, a régit nem kérdezzük.',
  'security.password.action': 'Jelszó módosítása',
  'security.twoFactor.label': 'Kétfaktoros hitelesítés',
  'security.twoFactor.onHint':
    'E-mailes és jelszavas bejelentkezéskor kódot kérünk a hitelesítő alkalmazásból, kivéve, ha megbízol ebben a böngészőben.',
  'security.twoFactor.offHint':
    'Tegyen a jelszava mellé egy hatjegyű kódot egy hitelesítő alkalmazásból.',
  'security.twoFactor.on': 'Be',
  'security.twoFactor.off': 'Ki',
  'security.twoFactor.manage': 'Kezelés',
  'security.twoFactor.enable': 'Bekapcsolás',
  'security.passkeys.label': 'Belépési kulcsok',
  'security.passkeys.hint':
    'Lépjen be ujjlenyomattal, arcfelismeréssel vagy biztonsági kulccsal, gépelés nélkül.',
  'security.passkeys.action': 'Belépési kulcsok kezelése',
  'security.session.title': 'Ez a munkamenet',
  'security.session.description': 'A böngésző, amelyben ezt olvassa.',
  'security.session.label': 'Belépve mint',
  'security.session.expires': 'Lejár: {date}',
  'security.session.expiresSoon': 'hamarosan',
  'security.session.noExpiry': 'Nincs rögzített lejárat',
  'security.signOut.label': 'Kijelentkezés',
  'security.signOut.hint':
    'Lezárja ezt a munkamenetet, és visszaviszi a belépési oldalra. A többi eszköz bejelentkezve marad.',
  'security.signOut.pending': 'Kijelentkezés folyik',
  'security.signOut.failed': 'A kijelentkezés nem történt meg',
  'security.signOut.failedBody':
    'Ellenőrizze a kapcsolatot, majd próbálkozzon újra.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Az értesítési beállítások nem töltődtek be',
  'notifications.title': 'Értesítések',
  'notifications.description':
    'Minden kapcsoló csak Önre érvényes. Ha egyet kikapcsol, az esemény ugyanúgy megtörténik — csak nem szólunk róla.',
  'notifications.caption': 'Melyik értesítés melyik csatornára jut el',
  'notifications.event': 'Esemény',
  'notifications.switch': '{event} – {channel} csatornán',
  'notifications.saveFailed': 'Ez a beállítás nem lett elmentve',
  'notifications.saveFailedBody':
    'A kapcsoló visszaállt. Ellenőrizze a kapcsolatot, majd próbálja újra.',
  'notifications.channel.in_app': 'Alkalmazásban',
  'notifications.channel.in_app.hint': 'A csengő a felső sávban',
  'notifications.channel.email': 'E-mail',
  'notifications.channel.email.hint': 'A belépési címére küldjük',
  'notifications.channel.push': 'Push-értesítés',
  'notifications.channel.push.hint': 'Azokon az eszközökön, ahol engedélyezte',
  'notifications.event.trip.invited': 'Utazási meghívók',
  'notifications.event.trip.invited.hint':
    'Valaki hozzáadja Önt egy utazáshoz, amit tervez.',
  'notifications.event.trip.updated': 'Tervmódosítások',
  'notifications.event.trip.updated.hint':
    'Egy nap, egy megálló vagy egy dátum elmozdul egy utazásban, amelyen részt vesz.',
  'notifications.event.trip.starting_soon': 'Indulási emlékeztetők',
  'notifications.event.trip.starting_soon.hint':
    'Egy figyelmeztetés az utazás kezdete előtti napokban.',
  'notifications.event.reservation.reminder': 'Foglalási emlékeztetők',
  'notifications.event.reservation.reminder.hint':
    'Egy szállás, egy asztal vagy egy jegy közeleg.',
  'notifications.event.expense.added': 'Új költségek',
  'notifications.event.expense.added.hint':
    'Valaki elkönyveli egy közös utazás kiadását.',
  'notifications.event.expense.settled': 'Lezárt egyenlegek',
  'notifications.event.expense.settled.hint':
    'Egy egyenleg, amelyben Ön is benne volt, kifizetésre került.',
  'notifications.event.list.assigned': 'Kiosztott tételek',
  'notifications.event.list.assigned.hint':
    'Egy csomag- vagy tennivalólista eleme Önhöz kerül.',
  'notifications.event.collab.message': 'Utazási beszélgetés',
  'notifications.event.collab.message.hint':
    'Új üzenetek egy utazásban, amelyen Ön is ott van.',
  'notifications.event.organization.invited': 'Munkaterületi meghívók',
  'notifications.event.organization.invited.hint':
    'Meghívják egy munkaterületre.',

  'notifications.event.billing.plan_changed': 'Előfizetés változásai',
  'notifications.event.billing.plan_changed.hint':
    'A munkaterülete másik csomagra vált.',
  'notifications.event.billing.invoice_paid': 'Fizetési visszaigazolások',
  'notifications.event.billing.invoice_paid.hint':
    'Kifizették a munkaterülete egyik számláját.',
  'notifications.event.billing.payment_failed': 'Fizetési gondok',
  'notifications.event.billing.payment_failed.hint':
    'A munkaterülete egyik terhelése nem sikerült.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'A munkaterület nem töltődött be',
  'workspace.summary.description': '{plan} csomag · létrehozva {date}',
  'workspace.summary.createdRecently': 'nemrég',
  'workspace.summary.billingAction': 'Csomag és számlázás',
  'workspace.seats.label': 'Használt helyek',
  'workspace.seats.value': '{used} / {limit}',
  'workspace.seats.note':
    'A nyitott meghívók beleszámítanak a helyekbe, így egy munkaterület soha nem lépheti túl azt a csomagot, amelyet fizet.',
  'workspace.seatsFull.title': 'Ebben a csomagban minden hely betöltve',
  'workspace.seatsFull.body':
    '{members} és {invitations} tölti be az összes helyet ({limit}).',
  'workspace.seatsFull.action': 'Helyek hozzáadása',
  'workspace.members.count': {
    one: '{value} tag',
    other: '{value} tag',
  },
  'workspace.invitations.count': {
    one: '{value} nyitott meghívó',
    other: '{value} nyitott meghívó',
  },
  'workspace.members.title': 'Tagok',
  'workspace.members.description':
    'Mindenki, aki látja a munkaterület utazásait, pénzügyeit és fájljait.',
  'workspace.members.tableLabel': 'Ennek a munkaterületnek a tagjai',
  'workspace.members.person': 'Személy',
  'workspace.members.role': 'Szerepkör',
  'workspace.members.joined': 'Csatlakozott',
  'workspace.invitations.title': 'Meghívók',
  'workspace.invitations.description':
    'Akiket meghívtak, de még nem csatlakoztak.',
  'workspace.invitations.emptyTitle': 'Nincs nyitott meghívó',
  'workspace.invitations.emptyBody':
    'Mindenki, akit erre a munkaterületre meghívtak, már csatlakozott.',
  'workspace.invitations.expires': 'Lejár: {date}',
  'workspace.invitations.expiresSoon': 'hamarosan',
  'workspace.defaults.title': 'Közös alapértékek',
  'workspace.defaults.description':
    'Ezekkel indul egy új utazás és egy új tag. Bárki felülírhatja őket magának a profiljában.',
  'workspace.defaults.readOnly': 'Csak olvasható',
  'workspace.defaults.saving': 'A munkaterületi alapértékek mentése folyik',
  'workspace.defaults.saved': 'A munkaterületi alapértékek elmentve',
  'workspace.defaults.saveFailed':
    'A munkaterületi alapértékek nem lettek elmentve',
  'workspace.defaults.saveFailedBody':
    'Csak tulajdonos vagy admin módosíthatja őket. Ellenőrizze a kapcsolatot, majd próbálja újra.',
  'workspace.currency.label': 'Alapértelmezett pénznem',
  'workspace.currency.hint': 'Az új utazások ebben készítik a költségvetést.',
  'workspace.language.label': 'Nyelv',
  'workspace.language.hint':
    'Amit egy olyan tag olvas, aki nem választott magának nyelvet.',
  'workspace.timezone.label': 'Időzóna',
  'workspace.dateFormat.label': 'Dátumformátum',
  'workspace.weekStart.label': 'A hét kezdőnapja',
  'workspace.distance.label': 'Távolság',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'A számlázás nem töltődött be',
  'billing.loading': 'A csomag és a bizonylatok betöltése folyik',
  'billing.status.none': 'Nincs előfizetés',
  'billing.status.trialing': 'Próbaidő',
  'billing.status.active': 'Aktív',
  'billing.status.past_due': 'A fizetés nem sikerült',
  'billing.status.unpaid': 'Kifizetetlen',
  'billing.status.paused': 'Szüneteltetve',
  'billing.status.canceled': 'Lemondva',
  'billing.status.incomplete': 'Befejezetlen',
  'billing.status.incomplete_expired': 'Lejárt',

  'billing.return.pending': 'A csomagváltás ellenőrzése',
  'billing.return.checking': 'A számlázási állapot ellenőrzése',
  'billing.return.confirmed': 'Csomag megerősítve',
  'billing.return.scheduled': 'Csomagváltás ütemezve',
  'billing.return.delayed': 'A megerősítés tovább tart',
  'billing.return.body':
    'Frissíts az újabb ellenőrzéshez. Ha a változás továbbra sincs megerősítve, fordulj az ügyfélszolgálathoz.',
  'billing.return.scheduledBody':
    'A változás ekkor lép életbe: {date}. Addig a jelenlegi csomagod marad érvényben. Ez nem erősíti meg a helyek számának változását.',

  'billing.checkout.cancelledTitle': 'A fizetés megszakadt',
  'billing.checkout.cancelledBody':
    'Semmit nem vontunk le, és a csomagja sem változott.',
  'billing.portal.backTitle': 'Vissza a Polar-tól',
  'billing.portal.backBody':
    'Amit ott módosított, ide is megérkezik, amint a Polar visszaigazolja.',
  'billing.refresh': 'Frissítés',
  'billing.readOnly.title': 'Ön tagja ennek a munkaterületnek',
  'billing.readOnly.body':
    'Az előfizetést csak tulajdonos vagy admin módosíthatja. Az alábbi minden Önnek csak olvasható.',

  'billing.hero.label': 'Jelenlegi csomag',
  'billing.hero.endsAtPeriod': 'A periódus végén lejár',
  'billing.hero.perYear': '/ év',
  'billing.hero.perMonth': '/ hónap',
  'billing.hero.freeAllowance': '{trips} utazás, egy utazó',
  'billing.hero.perSeatLine': '{seats} tag × {price}',
  'billing.hero.singleTraveller': 'Egy utazó',
  'billing.price.free': 'Ingyenes',
  'billing.provider.opening': 'A Polar megnyitása',
  'billing.renewal.trialEndsToday':
    'A próbaidő ma véget ér. Az első terhelés ezután következik, ha előbb nem mondod le.',
  'billing.renewal.trialEndsIn': {
    one: 'A próbaidő {value} nap múlva véget ér, utána jön az első terhelés, ha előbb nem mondod le.',
    other:
      'A próbaidő {value} nap múlva véget ér, utána jön az első terhelés, ha előbb nem mondod le.',
  },
  'billing.renewal.trialEnded': 'A próbaideje véget ért.',
  'billing.renewal.endsNoDate':
    'Ez a csomag lejáratra van állítva, és nem újul meg.',
  'billing.renewal.endsOn':
    'Ez a csomag {date} napján ér véget. Semmi nem törlődik — a fizetős modulok csak lezárnak.',
  'billing.renewal.pastDue':
    'A legutóbbi fizetés nem ment át. Frissítse a kártyáját, hogy ne veszítse el a fizetős modulokat.',
  'billing.renewal.unpaid':
    'Ez az előfizetés kifizetetlen, és a fizetős modulok le vannak zárva.',
  'billing.renewal.paused':
    'Ez az előfizetés szünetel. Folytassa, amint újra útra készen áll.',
  'billing.renewal.lapsed':
    'Válasszon lentebb csomagot, és újra megnyílnak a foglalások és a napló.',
  'billing.renewal.incomplete':
    'A Polar még várja ennek a fizetésnek a visszaigazolását.',
  'billing.renewal.free':
    'Két utazás egyszerre, a mi vendégségünk. Váltson feljebb, amikor kinövi.',
  'billing.renewal.auto': 'Automatikusan megújul.',
  'billing.renewal.renewsOn': 'Megújul: {date}.',

  'billing.usage.title': 'Használat',
  'billing.usage.description':
    'Élőben számoljuk, így egyetlen mérő sem avul el. A korlátok az éppen érvényes csomagot követik.',
  'billing.quota.seats': 'Tagok',
  'billing.quota.trips': 'Utazások',
  'billing.quota.storageBytes': 'Tárhely',
  'billing.quota.unlimited': 'Korlátlan',
  'billing.quota.places': 'Helyek',
  'billing.quota.placesHint': 'A munkaterület összes utazásában',
  'billing.quota.exhausted.places': 'A helyek kerete elfogyott',
  'billing.quota.over.places': 'A helyek korlátja {value} értékkel túllépve',
  'billing.quota.noLimit': 'Ebben a csomagban nincs korlát',
  'billing.quota.used': 'felhasznált {quota}',
  'billing.quota.value': '{used} a(z) {limit} keretből',
  'billing.quota.over.seats': {
    one: '{value} hellyel a csomag korlátja felett',
    other: '{value} hellyel a csomag korlátja felett',
  },
  'billing.quota.over.trips': {
    one: '{value} utazáshellyel a csomag korlátja felett',
    other: '{value} utazáshellyel a csomag korlátja felett',
  },
  'billing.quota.over.storage': '{value} a csomag korlátja felett',
  'billing.quota.exhausted.seats': 'Ebben a csomagban minden hely betöltve',
  'billing.quota.exhausted.trips':
    'Ebben a csomagban minden utazáshely használatban',
  'billing.quota.exhausted.storage': 'Ennek a csomagnak a tárhelye megtelt',
  'billing.quota.left': '{value} maradt',

  'billing.plans.title': 'Csomagok',
  'billing.plans.description':
    'Csomagot bármikor váltson. A felfelé váltás napra arányosított; a lefelé váltás megvárja, hogy a kifizetett periódus leteljen.',
  'billing.interval.label': 'Számlázási időszak',
  'billing.interval.monthly': 'Havi',
  'billing.interval.yearly': 'Éves',
  'billing.plan.free.name': 'Ingyenes',
  'billing.plan.free.tagline': 'Tervezze meg a következő két utazását',
  'billing.plan.free.feature.trips':
    'Két utazás egyszerre és legfeljebb 150 hely',
  'billing.plan.free.feature.itinerary': 'Napra bontott útiterv és térkép',
  'billing.plan.free.feature.lists': 'Csomaglisták és egyszerű költségvetések',
  'billing.plan.free.feature.atlas':
    'A világtérkép, amely számon tartja, hol járt',
  'billing.plan.solo.name': 'Egyéni',
  'billing.plan.solo.tagline': 'Az utazónak, aki mindent megtervez',
  'billing.plan.solo.feature.trips': 'Korlátlan utazás és hely',
  'billing.plan.solo.feature.modules':
    'Minden tervezőmodul — foglalások, napló, költségvetések, csomagolás',
  'billing.plan.solo.feature.storage': '5 GB fényképekhez és dokumentumokhoz',
  'billing.plan.solo.feature.export': 'PDF- és naptárexport',
  'billing.plan.crew.name': 'Csapat',
  'billing.plan.crew.tagline': 'Családoknak, barátoknak és kis csapatoknak',
  'billing.plan.crew.feature.members':
    'Legfeljebb tíz tag, fejenkénti számlázással',
  'billing.plan.crew.feature.realtime':
    'Valós idejű együttműködés élő kurzorokkal',
  'billing.plan.crew.feature.everything':
    'Korlátlan utazás és hely, valamint minden modul',
  'billing.plan.crew.feature.storage':
    'Közös hely mindenki fotóinak és dokumentumainak',

  'billing.plan.current': 'Jelenlegi csomag',
  'billing.plan.currentBadge': 'Jelenlegi',
  'billing.plan.popular': 'Népszerű',
  'billing.plan.switchYearly': 'Váltás évesre',
  'billing.plan.switchMonthly': 'Váltás havira',
  'billing.plan.upgradeTo': 'Váltás feljebb: {plan}',
  'billing.plan.changeTo': 'Módosítás erre: {plan}',
  'billing.plan.perMemberMonth': '/ tag / hónap',
  'billing.plan.perMonth': '/ hónap',
  'billing.plan.alwaysFree': 'Mindig ingyenes, kártya nélkül',
  'billing.plan.billedYearly': '{amount} évente számlázva',
  'billing.plan.billedMonthly': '{amount} havonta számlázva',
  'billing.plan.members': 'Tagok',
  'billing.plan.membersHint': 'Módosítsa bármikor — a számlázás követi.',
  'billing.plan.seatOption': {
    one: '{value} tag',
    other: '{value} tag',
  },

  'billing.invoices.number': 'Számla',
  'billing.invoices.date': 'Dátum',
  'billing.invoices.amount': 'Összeg',
  'billing.invoices.status': 'Állapot',
  'billing.invoice.paid': 'Fizetve',
  'billing.invoice.draft': 'Vázlat',
  'billing.invoice.void': 'Érvénytelen',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'A fizetési szolgáltató elutasította a kérést. Próbáld újra egy pillanat múlva.',
  'billing.failure.reference':
    'Hivatkozási szám az ügyfélszolgálatnak: {reference}',
  'billing.failure.forbidden':
    'A szereped ezt nem engedi a munkaterület számlázásán. Kérd egy tulajdonost vagy adminisztrátort.',
  'billing.failure.providerRefused':
    'A Polar nem fogadta el a módosítást. Vesd össze a helyek számát a tagjaiddal, majd próbáld újra, vagy használd a számlázási portált.',
  'billing.failure.rateLimited':
    'A Polar most túlterhelt. Semmi sem változott. Próbáld újra egy perc múlva.',
  'billing.failure.notConnected':
    'A számlázás ezen a telepítésen még nincs összekötve, ezért semmi sem változott. Fordulj az ügyfélszolgálathoz.',
  'billing.failure.orderNotInvoiceable':
    'A Polar nem tud számlát kiállítani erre a rendelésre. Ha hiányzik a számlázási név vagy cím, add meg a számlázási portálon, és próbáld újra; egyébként fordulj az ügyfélszolgálathoz.',
  'billing.discount.toggle': 'Van promóciós kódod?',
  'billing.discount.label': 'Promóciós kód',
  'billing.discount.hint': 'A következőként választott csomagra érvényes.',
  'billing.discount.hintCurrent':
    'Alkalmazza a jelenlegi csomagjára, vagy válasszon egy csomagot lent.',
  'billing.discount.applyCurrent': 'Alkalmazás a jelenlegi csomagra',
  'billing.discount.applying': 'Kód alkalmazása…',
  'billing.discount.invalidFormat': 'A kód 3–64 betűből és számjegyből áll.',
  'billing.discount.rejected.invalid':
    'Ez a kód érvénytelen. Ellenőrizd, és próbáld újra.',
  'billing.discount.rejected.rateLimited':
    'Túl sok kódot próbáltál. Próbáld újra egy óra múlva.',
  'billing.discount.rejected.notApplicable':
    'Ez a kód erre a csomagra nem érvényes.',
  'billing.discount.rejected.busy':
    'A kódokat most nem lehet ellenőrizni. Próbáld újra egy perc múlva.',
  'billing.discount.nextRenewal':
    'A promóciós kód a következő megújítástól érvényes.',
  'billing.discount.appliedTitle': 'Promóciós kód alkalmazva',
  'billing.hero.manage': 'Számlázás kezelése',
  'billing.hero.manageHint':
    'A kártyák, a számlázási cím, az adószám, a nyugták és a lemondás a Polarnál vannak, amely a számlát kiállítja.',
  'billing.hero.manageHintNone':
    'Még nincs számlázási profil. Ha lentebb fizetős csomagot választasz, létrejön, és onnantól megnyílik a portál.',
  'billing.portal.opening': 'Számlázási portál megnyitása',
  'billing.plan.notApplied': 'Ez a változás nem lépett érvénybe',
  'billing.plan.cancelInPortal': 'Lemondás a portálon',
  'billing.plan.seatsOverMax': {
    one: 'Ennek a munkaterületnek {members} tagja van, a {plan} pedig legfeljebb {max} tagot számláz. Váltás előtt távolíts el {value} tagot.',
    other:
      'Ennek a munkaterületnek {members} tagja van, a {plan} pedig legfeljebb {max} tagot számláz. Váltás előtt távolíts el {value} tagot.',
  },
  'billing.plan.seatsBelowMembers':
    '{members} tagod van. Válassz legalább ennyi helyet — a Polar elutasítja az előfizetést, ha kevesebb hely van, mint hozzárendelés.',
  'billing.orders.title': 'Megrendelések',
  'billing.orders.description':
    'Ennek a munkaterületnek minden megrendelése, a legújabbtól.',
  'billing.orders.receipts': 'Minden nyugta',
  'billing.orders.unavailableTitle': 'A megrendelések nem töltődnek be',
  'billing.orders.unavailableBody':
    'A Polar nem válaszolt időben az előzményekre. Minden fentebbi élő — próbáld újra egy pillanat múlva, vagy nézd meg a teljes nyilvántartást a számlázási portálon.',
  'billing.orders.emptyTitle': 'Még nincs megrendelés',
  'billing.orders.emptyCustomer':
    'Az első számla akkor jelenik meg itt, amint egy számlázási időszak lezárul.',
  'billing.orders.emptyNoCustomer':
    'Ezt a munkaterületet még soha nem terhelték meg. Válassz fizetős csomagot, és a számlák itt gyűlnek majd.',
  'billing.orders.tableLabel': 'Megrendelési előzmények',
  'billing.orders.document': 'Dokumentum',
  'billing.orders.dateUnknown': 'Ismeretlen dátum',
  'billing.order.pending': 'Folyamatban',
  'billing.order.refunded': 'Visszatérítve',
  'billing.order.partiallyRefunded': 'Részben visszatérítve',
  'billing.order.noInvoiceDraft': 'Amíg a megrendelés piszkozat, nincs számla',
  'billing.order.preparing': 'Készül',
  'billing.order.renderingHint':
    'A Polar még készíti a(z) {number} számlát. A letöltés néhány másodperc múlva visszatér.',
  'billing.order.fetching': 'Számla betöltése',
  'billing.order.generating': 'A Polar készíti a számlát',
  'billing.order.pdfLabel': '{number} számla PDF-ben',
  'billing.order.stillWritingTitle': 'A Polar még írja azt a számlát',
  'billing.order.stillWritingBody':
    'A(z) {number} számla készül. A letöltés magától visszatér néhány másodperc múlva.',
  'billing.order.openFailed': 'Az a számla nem nyílt meg',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Fiók',
  'passkeys.page.title': 'Belépési kulcsok',
  'passkeys.page.description':
    'A belépési kulccsal ujjlenyomattal, arcfelismeréssel vagy biztonsági kulccsal léphet be, gépelés nélkül.',
  'passkeys.page.back': 'Vissza a biztonsághoz',
  'passkeys.list.label': 'Az Ön belépési kulcsai',
  'passkeys.add.action': 'Belépési kulcs hozzáadása',
  'passkeys.add.loading': 'Várakozás az eszközére',
  'passkeys.add.added': 'Belépési kulcs hozzáadva',
  'passkeys.add.dismissed': 'Nem lett belépési kulcs hozzáadva',
  'passkeys.add.exists': 'Ezen az eszközön már van belépési kulcs a fiókjához',
  'passkeys.add.failed': 'A belépési kulcs nem lett hozzáadva. Próbálja újra.',
  'passkeys.add.stale':
    'A biztonsága érdekében a belépési kulcsok kezeléséhez friss bejelentkezés szükséges. Ha a „Bejelentkezés újra” lehetőséget választja, előbb kijelentkeztetjük, majd a bejelentkezési oldalra irányítjuk.',
  'passkeys.error.sessionEnded':
    'A munkamenete véget ért. A belépési kulcsok kezelésének folytatásához jelentkezzen be újra.',
  'passkeys.signInAgain': 'Bejelentkezés újra',
  'passkeys.add.limit':
    'Elérte a(z) {value} belépési kulcsos korlátot. Távolítson el egyet, hogy újat adhasson hozzá.',
  'passkeys.add.unsupported':
    'Ez a böngésző nem tud belépési kulcsot létrehozni. Próbáljon másik böngészőt vagy eszközt.',
  'passkeys.empty.title': 'Még nincs belépési kulcs',
  'passkeys.empty.body':
    'Adjon hozzá egyet, és ujjlenyomattal, arcfelismeréssel vagy biztonsági kulccsal léphet be, gépelés nélkül.',
  'passkeys.row.fallbackName': 'Belépési kulcs · hozzáadva: {date}',
  'passkeys.row.added': 'Hozzáadva: {date}',
  'passkeys.row.lastUsed': 'Utoljára használva: {date}',
  'passkeys.row.neverUsed': 'Belépéshez még nem használták',
  'passkeys.badge.synced': 'Szinkronizált',
  'passkeys.badge.singleDevice': 'Csak egy eszközön',
  'passkeys.error.title': 'A belépési kulcsok nem töltődtek be',
  'passkeys.error.retry': 'Újra',
  'passkeys.error.rateLimited':
    'Túl sok próbálkozás. Próbálja újra néhány perc múlva.',
  'passkeys.error.generic': 'Ellenőrizze a kapcsolatot, és próbálja újra.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} átnevezése',
  'passkeys.rename.fieldLabel': 'Nevezze el ezt a belépési kulcsot',
  'passkeys.rename.placeholder': 'Adjon neki nevet, például Munkahelyi telefon',
  'passkeys.rename.saving': 'A név mentése',
  'passkeys.rename.saved': 'Név elmentve',
  'passkeys.rename.cancel': 'Mégse',
  'passkeys.rename.save': 'Mentés',
  'passkeys.rename.failed': 'A név mentése nem sikerült. Próbáld újra.',
  'passkeys.rename.missing':
    'A név mentése nem sikerült. Töltsd be újra az oldalt, és ellenőrizd a hozzáférési kulcsok listáját.',
  'passkeys.rename.unknown':
    'A mentést nem sikerült megerősíteni. Töltsd újra az oldalt, és ellenőrizd a hozzáférési kulcsok listáját.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': '{name} eltávolítása',
  'passkeys.delete.title': 'Eltávolítja ezt a belépési kulcsot?',
  'passkeys.delete.body':
    'Ebbe a fiókba többé nem tudsz bejelentkezni ezzel: {name}.',
  'passkeys.delete.password': 'Jelszó',
  'passkeys.delete.passwordHint': 'A megerősítéshez adja meg a jelszavát.',
  'passkeys.delete.unnamed': 'ez a névtelen hozzáférési kulcs',
  'passkeys.delete.savedEntry':
    'A mentett bejegyzés az eszközödön vagy a jelszókezelőben maradhat.',
  'passkeys.delete.confirmOnly':
    'A többi beállított bejelentkezési módot továbbra is használhatod. Az eltávolításhoz friss bejelentkezés szükséges. Ha régebben jelentkeztél be, jelentkezz be újra.',
  'passkeys.delete.impersonated':
    'Másik fiók nevében nem távolíthatsz el hozzáférési kulcsot.',
  'passkeys.delete.refreshed':
    'Ez a hozzáférési kulcs nem volt elérhető. A lista frissült.',
  'passkeys.delete.unknown':
    'Az eltávolítást nem sikerült megerősíteni. A hozzáférési kulcsok listája frissült.',
  'passkeys.delete.confirm': 'Belépési kulcs eltávolítása',
  'passkeys.delete.cancel': 'Mégse',
  'passkeys.delete.wrongPassword': 'Ez a jelszó nem helyes.',
  'passkeys.delete.stale':
    'A biztonsága érdekében a belépési kulcs eltávolításához friss bejelentkezés szükséges. Ha a „Bejelentkezés újra” lehetőséget választja, előbb kijelentkeztetjük, majd a bejelentkezési oldalra irányítjuk.',
  'passkeys.delete.removed': 'Belépési kulcs eltávolítva',
  'passkeys.delete.failed':
    'A belépési kulcs eltávolítása nem sikerült. Próbálja újra.',
  'passkeys.delete.removing': 'A belépési kulcs eltávolítása folyamatban',
  'passkeys.delete.passwordRequired':
    'A belépési kulcs eltávolításához adja meg a jelszavát.',
  'workspace.departure.leave': 'Munkaterület elhagyása',
  'workspace.departure.remove': 'Tag eltávolítása',
  'workspace.departure.title': 'Megszünteti a tagságot itt: {workspace}?',
  'workspace.departure.body':
    '{name} elveszíti a hozzáférést ehhez: {workspace}. A fiókja, valamint a megőrzött utak és költségnyilvántartások megmaradnak.',
  'workspace.departure.cancel': 'Mégse',
  'workspace.departure.pending': 'Tagság megszüntetése…',
  'workspace.departure.lastOwner':
    'Távozás vagy a tulajdonos eltávolítása előtt nevezzen ki egy másik tagot tulajdonosnak.',
  'workspace.departure.notPermitted':
    'Jelenlegi szerepköre nem teszi lehetővé a tag eltávolítását. Újabb próbálkozás előtt frissítse a tagok listáját.',
  'workspace.departure.notFound':
    'Ez a személy már nem tagja ennek a munkaterületnek.',
  'workspace.departure.impersonated':
    'A munkaterületi tagság módosítása előtt fejezze be a másik felhasználó megszemélyesítését.',
  'workspace.departure.failed':
    'Az eredmény nem erősíthető meg. Újabb próbálkozás előtt töltse újra a munkaterületet.',
  'workspace.departure.removed': 'Tag eltávolítva',
  'workspace.departure.reload': 'Munkaterület újratöltése',
  'workspace.departure.activationFailed':
    'Kiléptél ebből a munkaterületből. A folytatáshoz nyisd meg a következőt.',
  'workspace.departure.recover': 'Következő munkaterület megnyitása',
  'twoFactor.back': 'Vissza a biztonsághoz',
  'twoFactor.title': 'Kétlépcsős hitelesítés',
  'twoFactor.description':
    'Adj hozzá egy második lépést az e-mailes és jelszavas bejelentkezéshez.',
  'twoFactor.error':
    'Nem sikerült betölteni a kétlépcsős hitelesítés beállításait.',
  'twoFactor.steps.label': 'Kétlépcsős hitelesítés beállítása',
  'twoFactor.steps.password': 'Igazold a személyazonosságod',
  'twoFactor.steps.key': 'Add hozzá a hitelesítő alkalmazáshoz',
  'twoFactor.steps.confirm': 'Írj be egy kódot',
  'twoFactor.steps.state.done': 'Kész',
  'twoFactor.steps.state.current': 'Jelenlegi lépés',
  'twoFactor.steps.state.todo': 'Még nem kezdődött el',
  'twoFactor.password.label': 'A jelszavad',
  'twoFactor.password.hint': 'A bejelentkezés módosítása előtt újra elkérjük.',
  'twoFactor.password.submit': 'Tovább',
  'twoFactor.password.pending': 'Beállítás folyamatban',
  'twoFactor.password.invalid': 'Ez a jelszó helytelen.',
  'twoFactor.key.intro':
    'Adja hozzá ezt az új kulcsot a hitelesítő alkalmazáshoz, majd erősítsen meg egy kódot. A jelenlegi bejelentkezési mód a megerősítésig változatlan marad.',
  'twoFactor.key.matrixLabel':
    'Beállítási kód. Ugyanez a kulcs szövegként is elérhető',
  'twoFactor.key.matrixFailed':
    'Nem sikerült kódot létrehozni ehhez a kulcshoz. Add meg a beállítási kulcsot az alkalmazásban.',
  'twoFactor.key.label': 'Beállítási kulcs',
  'twoFactor.key.copy': 'Kulcs másolása',
  'twoFactor.key.copied': 'Kulcs másolva',
  'twoFactor.key.copyFailed':
    'A böngésző nem tudta másolni a kulcsot. Jelöld ki, és másold kézzel.',
  'twoFactor.key.open': 'Megnyitás a hitelesítő alkalmazásban',
  'twoFactor.key.startOver': 'Újrakezdés',
  'twoFactor.key.startOverHint':
    'A beállítás elvetése nem változtatja meg a jelenlegi bejelentkezési módot.',
  'twoFactor.key.next': 'Hozzáadtam',
  'twoFactor.code.label': 'Kód az alkalmazásból',
  'twoFactor.code.submit': 'Kétlépcsős hitelesítés bekapcsolása',
  'twoFactor.code.pending': 'Ellenőrzés',
  'twoFactor.code.invalid':
    'A kód nem egyezik. Ellenőrizd a telefon óráját, és írd be az alkalmazás legfrissebb kódját.',
  'twoFactor.rateLimited.title': 'Túl sok próbálkozás rövid idő alatt',
  'twoFactor.rateLimited.password':
    'Várja meg, amíg ez a művelet újra elérhető lesz, majd próbálja újra. A beírt adatok megmaradtak.',
  'twoFactor.rateLimited.code':
    'Várja meg, amíg ez a művelet újra elérhető lesz, majd próbálja újra. A beírt adatok megmaradtak.',
  'twoFactor.codes.title': 'A tartalékkódjaid',
  'twoFactor.codes.body':
    'Minden kód egyszer használható, ha elveszíted a telefonod. Csak most láthatók, ezért tárold őket biztonságosan.',
  'twoFactor.codes.copyAll': 'Összes másolása',
  'twoFactor.codes.copied': 'Tartalékkódok másolva',
  'twoFactor.codes.download': 'Letöltés szövegfájlként',
  'twoFactor.codes.copyFailed':
    'A böngésző nem tudta másolni a kódokat. Jelöld ki, és másold kézzel.',
  'twoFactor.codes.stored': 'Elmentettem ezeket a tartalékkódokat',
  'twoFactor.codes.done': 'Befejezés',
  'twoFactor.codes.gate': 'Jelöld be a négyzetet a folytatáshoz.',
  'twoFactor.codes.lost':
    'Ha előbb elhagyod ezt az oldalt, itt készíthetsz új kódkészletet. A régi nem fog működni.',
  'twoFactor.codes.leave.title': 'Kilépsz a kódok mentése nélkül?',
  'twoFactor.codes.leave.body':
    'A tartalékkódok csak egyszer láthatók. Ha most kilépsz, itt készíthetsz új készletet. A régi nem fog működni.',
  'twoFactor.codes.leave.stay': 'Maradok',
  'twoFactor.codes.leave.go': 'Kilépés',
  'twoFactor.on.title': 'A kétlépcsős hitelesítés be van kapcsolva',
  'twoFactor.codes.remaining': {
    one: '{value} tartalékkód maradt',
    other: '{value} tartalékkód maradt',
  },
  'twoFactor.codes.none':
    'Nincs több tartalékkódod. Hozz létre új készletet, amíg használhatod a hitelesítő alkalmazásodat.',
  'twoFactor.codes.failed':
    'Nem tudtuk ellenőrizni a tartalékkódjaidat. Próbáld újra.',
  'twoFactor.codes.checking': 'Tartalékkódok ellenőrzése',
  'twoFactor.codes.generate': 'Új tartalékkódok létrehozása',
  'twoFactor.codes.stale':
    'Jelentkezz be újra, hogy lásd, hány tartalékkódod maradt.',
  'twoFactor.on.badge': 'Bekapcsolva',
  'twoFactor.on.body':
    'E-mailes és jelszavas bejelentkezéskor kódot kérünk az alkalmazásból, kivéve, ha megbízol ebben a böngészőben. A Google-, Apple- vagy hozzáférési kulcsos bejelentkezés nem kér kódot.',
  'twoFactor.replace.action': 'Tartalékkódok cseréje',
  'twoFactor.replace.title': 'Lecseréled a tartalékkódjaidat?',
  'twoFactor.replace.body':
    'Új készletet kapsz. A jelenlegi a folytatás pillanatában érvénytelenné válik.',
  'twoFactor.replace.confirm': 'Csere',
  'twoFactor.replace.pending': 'Csere folyamatban',
  'twoFactor.nopassword.title': 'Először állíts be jelszót',
  'twoFactor.nopassword.body':
    'Ehhez a fiókhoz jelszó szükséges a kétlépcsős hitelesítéshez. A következő oldal elkéri az e-mail-címed, és beállítási hivatkozást küld. A jelszó beállítása mindenhol kijelentkeztet. Jelentkezz be újra, és térj vissza ide.',
  'twoFactor.nopassword.action': 'Jelszó beállítása',
  'twoFactor.setup.pending': 'Ellenőrzés',
  'twoFactor.off.action': 'Kétlépcsős hitelesítés kikapcsolása',
  'twoFactor.off.title': 'Kikapcsolod a kétlépcsős hitelesítést?',
  'twoFactor.off.body':
    'Bárki, aki ismeri a jelszavát, kód nélkül bejelentkezhet.',
  'twoFactor.off.confirm': 'Kikapcsolás',
  'twoFactor.off.pending': 'Kikapcsolás folyamatban',
  'twoFactor.off.cancel': 'Maradjon bekapcsolva',
  'security.other.label': 'Más eszközök kijelentkeztetése',
  'security.other.description':
    'A többi eszközön újra be kell jelentkezni. A kapcsolatok késleltetve zárulnak le; a megbízható böngészők, a Google, az Apple és a hozzáférési kulcsok elérhetők maradnak.',
  'security.other.committed':
    'A többi eszköz kijelentkezett. Ez az eszköz bejelentkezve marad.',
  'security.other.refused':
    'Ez a művelet nem módosított semmit. Jelentkezz be újra, és öt percen belül erősítsd meg.',
  'security.other.unknown':
    'Az eredmény nem ismert. Új művelet előtt ellenőrizd az állapotot.',
  'security.other.pending':
    'A többi munkamenet visszavonva. A kapcsolatok lezárása tovább tarthat.',
  'security.other.check': 'Állapot ellenőrzése',
  'twoFactor.security.effect':
    'Ez a módosítás kijelentkezteti a többi eszközt, és megszünteti a böngészők korábbi megbízhatóságát. Ez az eszköz új munkamenetet kap.',
  'twoFactor.security.currentStep':
    'Használja a hitelesítő aktuális kódját. Ha már használta biztonsági módosításhoz, várjon új kódra.',
  'twoFactor.security.invalidProof':
    'A kód érvénytelen vagy már felhasználták. Adjon meg új hitelesítőkódot vagy fel nem használt tartalék kódot.',
  'twoFactor.security.replace': 'Hitelesítő cseréje',
  'twoFactor.security.codesLost':
    'A módosítás kész, de az új tartalék kódok nem jeleníthetők meg újra. Jelentkezzen be újra a beállítások ellenőrzéséhez.',
  'twoFactor.security.changed': 'A biztonsági beállítások megváltoztak.',
  'twoFactor.security.fresh':
    'Jelentkezzen be újra, majd öt percen belül erősítse meg a biztonsági módosítást.',
  'twoFactor.security.expired':
    'A beállítás lejárt. Kezdje újra; az aktív hitelesítő nem változott.',
  'twoFactor.security.stale':
    'A biztonsági állapot megváltozott. Újabb módosítás előtt töltse be újra.',
  'twoFactor.security.upgrade':
    'Frissítse az oldalt az új biztonsági ellenőrzések használatához.',
  'twoFactor.security.unavailable':
    'A biztonsági módosítások nem érhetők el. Töltse be újra az oldalt.',
  'workspace.delete.email.deleted': 'Munkaterület törölve',
  'workspace.delete.email.receipt':
    'A(z) {name} véglegesen törölve lett. A fiókod továbbra is aktív.',
  'workspace.delete.email.refused': 'A munkaterület törlése elutasítva',
  'workspace.delete.email.refusal': 'A(z) {name} nem törölhető. {reason}',
  'workspace.delete.email.billing-unavailable':
    'A számlázást nem sikerült ellenőrizni. Próbáld újra.',
  'workspace.delete.email.live-subscription':
    'Egy élő előfizetés megakadályozza a törlést.',
  'workspace.delete.email.has-other-members':
    'Más tagok még mindig ehhez a munkaterülethez tartoznak.',
  'workspace.delete.email.footer': 'Kérted ennek a munkaterületnek a törlését.',

  'taxonomy.title': 'Helykategóriák',
  'taxonomy.description': 'Rendezd a munkaterület helyeit.',
  'taxonomy.addCategory': 'Kategória hozzáadása',
  'taxonomy.readOnly':
    'A kategóriákat a munkaterület tulajdonosai és rendszergazdái kezelhetik.',
  'taxonomy.empty':
    'Még nincsenek kategóriák. A helyek kategória nélkül is maradhatnak.',
  'taxonomy.placeCount': 'Helyek: {count}',
  'taxonomy.moveUp': '{name} feljebb mozgatása',
  'taxonomy.moveDown': '{name} lejjebb mozgatása',
  'taxonomy.rename': '{name} átnevezése',
  'taxonomy.delete': '{name} törlése',
  'taxonomy.deleteTitle': 'Törlöd a(z) {name} kategóriát?',
  'taxonomy.deleteImpact': 'Kategória nélkül maradó helyek: {count}.',
  'taxonomy.deletePreserves':
    'A helyek megmaradnak. A szám mások szerkesztése közben változhat. A kategóriához tartozó mentett helyek is kategória nélkül maradnak.',
  'taxonomy.loadFailed': 'A kategóriák nem tölthetők be. Próbáld újra.',
  'taxonomy.unknownOutcome': 'A módosítás mentésének ellenőrzése.',
  'taxonomy.reconcileFailed':
    'A mentett állapot nem erősíthető meg. Újabb próbálkozás előtt töltsd újra.',
  'taxonomy.stale':
    'A kategóriák szerkesztés közben megváltoztak. Nézd át az aktuális listát.',
  'taxonomy.permissionChanged':
    'A munkaterületi jogosultságod megváltozott. A kategóriákat továbbra is láthatod.',
  'taxonomy.usage': 'Felhasznált kategória- és címkehelyek: {used}/{limit}',
  'taxonomy.unlimited':
    'Felhasznált kategória- és címkehelyek: {used}. Nincs korlát.',
  'taxonomy.limitReached':
    'Elérted a kategóriák és címkék korlátját. Új hozzáadása előtt távolíts el egy nem használt elemet.',
  'taxonomy.moved': '{name} áthelyezve.',
  'taxonomy.saved': 'Kategória mentve.',
  'taxonomy.deleted': 'Kategória törölve. A helyek megmaradtak.',
  'taxonomy.reload': 'Újratöltés',
  'taxonomy.review':
    'Újabb próbálkozás előtt nézd át az aktuális listát. A piszkozat megmarad.',
  'taxonomy.colourInvalid': 'Adj meg egy hexadecimális színt, például #3b82f6.',
  'taxonomy.categoryRemoved':
    'Ezt a kategóriát eltávolították. Válassz másikat, vagy hagyd a helyet kategória nélkül.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Kézikönyv',
  'help.eyebrow': 'Kézikönyv',
  'help.title': 'A planned.travel használata',
  'help.description':
    'Hogyan kapcsolódnak egymáshoz a képernyők, egyszerű szavakkal.',
  'help.search.label': 'Cikk keresése cím alapján',
  'help.search.placeholder': 'Keresés cím szerint',
  'help.search.count': {
    one: '{count} cikk',
    other: '{count} cikk',
  },
  'help.search.clear': 'Keresés törlése',
  'help.empty.title': 'Nincs találat',
  'help.empty.body':
    'Próbálkozz rövidebb szóval, vagy töröld a keresést, hogy minden cikket láss.',
  'help.contents': 'Tartalom',
  'help.contents.label': 'A kézikönyv tartalma',
  'help.next': 'Következő: {title}',
  'help.anchor.copy': 'Hivatkozás másolása ehhez: {section}',
  'help.anchor.copied': 'Hivatkozás másolva',
  'help.anchor.failed':
    'A hivatkozást nem sikerült másolni. A címsor most erre a szakaszra mutat.',
  'help.notFound.title': 'Ez a cikk nem létezik',
  'help.notFound.body':
    'A hivatkozás lehet régi vagy elgépelt. Az aktuális lista a kézikönyvben található.',
  'help.notFound.back': 'Vissza a kézikönyvhöz',
  'help.error': 'A kézikönyv nem töltődött be',
  'help.article.getting-started.title': 'Első lépések',
  'help.article.getting-started.summary':
    'A munkaterületed, az első utazásod és hogy mit hol találsz.',
  'help.article.getting-started.intro':
    'A planned.travel egy helyen tartja az utazást: a napokat, a foglalásokat, a csomagolást és a pénzt.',
  'help.article.getting-started.workspace.heading':
    'A munkaterületed és az utazásaid',
  'help.article.getting-started.workspace.body':
    'Minden, amit tervezel, egy munkaterületen van, és minden utazás pontosan egyhez tartozik. Egy új utazást csak a tagjai látnak, amíg a láthatóságát meg nem változtatják.',
  'help.article.getting-started.workspace.switch':
    'Egyszerre egy munkaterületen dolgozol. A fiókmenü felsorolja azokat, amelyeknek tagja vagy, így válthatsz közöttük, vagy létrehozhatsz egy újat.',
  'help.article.getting-started.trip.heading': 'Utazás indítása',
  'help.article.getting-started.trip.open.title': 'Nyisd meg az utazásaidat',
  'help.article.getting-started.trip.open.detail':
    'Válaszd a navigációban az Utazásaim, majd az Összes utazás lehetőséget. Ha még nincs utazásod, az első képernyő felajánlja, hogy indíts egyet.',
  'help.article.getting-started.trip.new.title':
    'Válaszd az Új utazás lehetőséget',
  'help.article.getting-started.trip.new.detail':
    'Adj nevet az utazásnak. Ennyi elég: az úti cél, a dátumok és a költségvetés pénzneme ráér.',
  'help.article.getting-started.trip.create.title': 'Hozd létre az utazást',
  'help.article.getting-started.trip.create.detail':
    'Válaszd az Utazás létrehozása gombot. Ha megadtál dátumokat, ezekből épül fel a napokra bontott terv.',
  'help.article.getting-started.trip.undated.title': 'Még nincsenek dátumok?',
  'help.article.getting-started.trip.undated.body':
    'A dátum nélküli utazásnak is vannak számozott napjai, így már azelőtt tervezhetsz, hogy bármit lefoglalnál.',
  'help.article.getting-started.around.heading': 'Eligazodás',
  'help.article.getting-started.around.body':
    'Négy szakasz mindig ott van a navigációban: széles képernyőn felül, telefonon alul:',
  'help.article.getting-started.around.trips':
    'Utazásaim: ami hamarosan következik, és minden utazás, amelyet tervezel.',
  'help.article.getting-started.around.vacay':
    'Szabadság: a napok, amikor távol vagy, mindenki más napjai mellett.',
  'help.article.getting-started.around.atlas':
    'Atlasz: térkép azokról az országokról, ahol már jártál.',
  'help.article.getting-started.around.journey':
    'Napló: az utazásaidból készülő útinapló.',
  'help.article.getting-started.around.tabs':
    'Egy utazáson belül ezek a fülek vannak: Terv, Közlekedés, Foglalás, Listák, Költségek, Fájlok és Csapat.',
  'help.article.getting-started.around.menu':
    'A profilképed mögötti fiókmenüben találod a Beállítások, valamint a Csomag és számlázás menüpontot, és ezt a kézikönyvet.',
  'help.article.getting-started.next.heading': 'Merre tovább',
  'help.article.getting-started.next.trips.label': 'Az utazásaid',
  'help.article.getting-started.next.trips.description':
    'Nézd meg az összes utazást, vagy indíts újat.',
  'help.article.getting-started.next.settings.label': 'Beállítások',
  'help.article.getting-started.next.settings.description':
    'A profilod, a nyelv, a megjelenés és az értesítések.',
  'help.article.planning-a-trip-day-by-day.title':
    'Utazás tervezése napról napra',
  'help.article.planning-a-trip-day-by-day.summary':
    'Adj hozzá helyeket, oszd be őket napokra, és tartsd mellettük a jegyzeteket és az utakat.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Egy utazás Terv füle napról napra mutatja az utat, mellette egy térképpel és az összegyűjtött helyek paneljével.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Napok és megállók',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Minden napnak egy listája van, abban a sorrendben, ahogyan haladni fogsz: megállók, jegyzetek és utak. A megálló egy olyan hely, amelyet betettél valamelyik napra.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'A nap nélküli hely a Helyek panelen vár, amíg napot nem adsz neki.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Ki módosíthatja a tervet',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Az utazás tulajdonosa és szerkesztői módosíthatják. Mindenki más csak olvashatja, az archivált utazás pedig csak olvasható.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Hely hozzáadása',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Válaszd a Hely hozzáadása gombot',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Megnyílik az új hely űrlapja.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Adj nevet neki',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Kezdésnek elég egy név. A helyzetét később is megadhatod.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Válassz napot, vagy hagyd tervezetlenül',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Ha napot adsz meg, megálló lesz belőle azon a napon. Nap nélkül a Helyek panelen marad.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Ha inkább a térképről indulnál, nyisd meg a Hely hozzáadása gomb melletti menüt, válaszd az Elhelyezés a térképen lehetőséget, és jelöld ki a pontot.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Áthelyezés a napok között',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Húzd a megállót vagy a jegyzetet a fogantyújánál fogva, ha át szeretnéd rendezni, vagy másik napra vinnéd. A megálló menüjében az Áthelyezés másik napra és a Vissza a tervezetlenek közé lehetőség is megtalálható.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Egy hely egy napon csak egyszer szerepelhet, a jegyzet pedig mindig tartozik valamelyik naphoz.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Ha az átrendező fogantyún van a fókusz: vedd fel az elemet, mozgasd a nyílbillentyűkkel, majd nyomd meg újra a letételhez. Az Escape visszateszi a helyére.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Időponttal rendelkező megállók',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Ha az új hely ellentmond az elemen lévő időpontnak, előbb megkérdezünk. Az áthelyezés törli az időpontot.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Jegyzetek',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Egy napnál válaszd a Jegyzet hozzáadása lehetőséget mindenhez, ami nem hely, például egy emlékeztetőhöz, hogy vedd át a jegyeket.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'A nap a jegyzet egyetlen sorát mutatja. Hosszabb részleteket, időpontot és ikont is hozzáadhatsz.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Foglalások és közlekedés a napon belül',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Válassz ki egy napot, hogy együtt lásd a szállásait, jegyzeteit és foglalásait. Szállást is hozzáadhatsz onnan.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'A Közlekedés fülön hozzáadott utak azokon a napokon jelennek meg, amikor megtörténnek. Az út napja a dátumaiból következik, ezért azokat azon a fülön módosítsd.',
  'help.article.getting-started.next.planning.label':
    'Utazás tervezése napról napra',
  'help.article.getting-started.next.planning.description':
    'Adj hozzá helyeket, rendezd a napjaidat, és vezess jegyzeteket.',
  'help.article.money-and-who-owes-what.title': 'Pénz, és ki kinek tartozik',
  'help.article.money-and-who-owes-what.summary':
    'Jegyezd fel, mibe kerül egy utazás, oszd el, és nézd meg, ki kinek tartozik.',
  'help.article.money-and-who-owes-what.intro':
    'Nyiss meg egy utazást, és válaszd a Költségek lapot. Ott vannak az utazás kiadásai, és hogy ki mennyivel tartozik, illetve mennyi jár neki.',
  'help.article.money-and-who-owes-what.expense.heading': 'Kiadás rögzítése',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Válaszd a Kiadás hozzáadása gombot',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'A gomb a Költségek lap tetején van.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Írd le, mire ment',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Adj neki nevet és összeget. Megadhatod a kategóriát és a dátumot is, és fűzhetsz hozzá jegyzetet.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Válaszd ki, ki fizetett',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'A Fizette mező kezdetben a Még senki értéken áll. Válaszd ki, ki fizetett, hogy a többiek neki tartozzanak, majd válaszd a Kiadás hozzáadása gombot.',
  'help.article.money-and-who-owes-what.expense.change':
    'A kiadást a saját sorában szerkesztheted vagy törölheted. A törlés nem vonható vissza.',
  'help.article.money-and-who-owes-what.split.heading': 'Elosztás',
  'help.article.money-and-who-owes-what.split.body':
    'Az új kiadás egyenlően oszlik el az utazás minden résztvevője között. Vedd ki a pipát annál, akit nem érint, vagy válassz másik elosztást.',
  'help.article.money-and-who-owes-what.split.equal':
    'Egyenlően: mindenki, aki benne van, ugyanannyit fizet.',
  'help.article.money-and-who-owes-what.split.exact':
    'Pontosan: beírod, ki mennyivel tartozik, és az összegeknek ki kell adniuk a végösszeget.',
  'help.article.money-and-who-owes-what.split.shares':
    'Részek: súlyozod az elosztást, például 2 rész egy párnak, 1 rész mindenki másnak.',
  'help.article.money-and-who-owes-what.split.percent':
    'Százalék: mindenkinek adsz egy százalékot, és ezeknek 100-at kell kiadniuk.',
  'help.article.money-and-who-owes-what.currency.heading': 'Pénznemek',
  'help.article.money-and-who-owes-what.currency.budget':
    'Minden utazásnak van költségvetési pénzneme, amelyet a létrehozásakor választanak ki. Az összesítések és az egyenlegek ebben vannak.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Ha más pénznemben fizettél, válaszd ki a kiadásnál, és írd be, mennyi lett a költségvetés pénznemében a számlakivonatod szerint. Mindkét összeg megmarad, és a köztük lévő árfolyam nem változik a piaci árfolyamokkal. Ha az utazásnak már van árfolyama erre a pénznemre, az űrlap javasol egy összeget, amelyet átírhatsz.',
  'help.article.money-and-who-owes-what.currency.display':
    'A Megjelenítési pénznem egy második, hozzávetőleges értéket mutat a választott pénznemben, csak neked. A rögzített árfolyam nélküli érték Nincs átváltva jelölést kap.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'A költségvetés pénznemének módosítása',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Ezt csak az utazás tulajdonosa teheti meg a Költségek lapon. A tulajdonos megerősít egy árfolyamot, és ezen váltódnak át az összesítések és az egyenlegek.',
  'help.article.money-and-who-owes-what.settle.heading': 'Elszámolás egymással',
  'help.article.money-and-who-owes-what.settle.body':
    'Az Elszámolás javaslatot tesz arra, ki kinek fizessen, hogy mindenki kvitt legyen. Az Egyenlegek megmutatja, ki hol tart.',
  'help.article.money-and-who-owes-what.settle.record':
    'Ha valaki fizetett, válaszd a javaslat melletti Elszámolás gombot, ellenőrizd az adatokat, és rögzítsd a fizetést. Bármely más fizetéshez válaszd a Fizetés hozzáadása gombot.',
  'help.article.money-and-who-owes-what.settle.fix':
    'A fizetés nem szerkeszthető. Ha hibás, töröld, és rögzítsd újra.',
  'help.article.money-and-who-owes-what.settle.money.title': 'Pénz nem mozog',
  'help.article.money-and-who-owes-what.settle.money.body':
    'A fizetés rögzítése csak az egyenlegeket frissíti. A pénzt te küldöd el, például átutalással vagy készpénzben.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Ki módosíthatja a költségeket',
  'help.article.money-and-who-owes-what.roles.write':
    'Az utazás tulajdonosai és szerkesztői adhatnak hozzá, szerkeszthetnek és törölhetnek kiadásokat, és rögzíthetnek fizetéseket.',
  'help.article.money-and-who-owes-what.roles.read':
    'A megtekintők, valamint a munkaterület azon tagjai, akik látják az utazást, de nem résztvevői, olvashatják a költségeket, de nem módosíthatják. Archivált utazásnál senki sem módosíthatja őket, amíg vissza nem állítják.',
  'help.article.getting-started.next.money.label': 'Pénz, és ki kinek tartozik',
  'help.article.getting-started.next.money.description':
    'Rögzítsd a költségeket, oszd el őket, és számoljatok el.',
  'help.article.packing-lists.title': 'Csomagolási listák',
  'help.article.packing-lists.summary':
    'Készítsen csomagolási és tennivalólistákat, pipálja ki a tételeket, és másoljon utazást.',
  'help.article.packing-lists.intro':
    'Nyisson meg egy utazást, és válassza a Listák fület. Itt vannak az utazás csomagolási listái és tennivalói.',
  'help.article.packing-lists.packs.heading': 'Csomagolás és tennivalók',
  'help.article.packing-lists.packs.add.title': 'Válassza az Új lista gombot',
  'help.article.packing-lists.packs.add.detail':
    'A gomb a Listák fül tetején található.',
  'help.article.packing-lists.packs.shape.title': 'Adja meg, mire való a lista',
  'help.article.packing-lists.packs.shape.detail':
    'Nevezze el, és válassza ki a fajtáját: Csomagolás, Tennivalók, Bevásárlás vagy Iratok. Az Ehhez tartozik mezőben hagyja a Mindenki az úton értéket, vagy válasszon egy személyt.',
  'help.article.packing-lists.packs.items.title': 'Vegye fel a tételeket',
  'help.article.packing-lists.packs.items.detail':
    'Írjon be egy tételt a lista alatti mezőbe, és nyomja meg az Enter billentyűt. A mező melletti gomb megnyitja a teljes űrlapot, ahol súlyt, csoportot vagy felelőst adhat meg.',
  'help.article.packing-lists.packs.groups':
    'A Csoport hozzáadása gombbal a tételeket címsorok alá rendezheti, például Ruházat. Az üres csomagolási lista A kezdőcsomag hozzáadása lehetőséget is kínálja, gyakori dolgokkal a kezdéshez.',
  'help.article.packing-lists.packs.templates':
    'Ha egy listát újra használna, válassza a menüjében a Mentés sablonként pontot. A sablont a munkaterület minden tagja látja, a Sablonból gomb pedig új listát ad belőle egy utazáshoz.',
  'help.article.packing-lists.packs.roles.title': 'Ki módosíthatja a listákat',
  'help.article.packing-lists.packs.roles.body':
    'A listákat az utazás tulajdonosa és szerkesztői módosíthatják. Mások, akik látják az utazást, olvashatják őket. Archivált utazásnál a visszaállításig senki sem módosíthatja őket.',
  'help.article.packing-lists.ticking.heading': 'Kipipálás',
  'help.article.packing-lists.ticking.body':
    'Pipálja ki a tétel melletti jelölőnégyzetet, ha becsomagolta vagy elintézte. A listát megnyitók mind ugyanazt a pipát látják, és a folyamatjelző is halad.',
  'help.article.packing-lists.ticking.filters':
    'A Még hátravan és a Kész a pipa szerint szűri a tételeket. A Közös az úton lévő mindenki listáit mutatja, a Sajátom pedig az Önhöz tartozókat.',
  'help.article.packing-lists.ticking.all':
    'A lista menüjében ott a Mindet kipipálom, a Minden pipa levétele és a Visszaállítás a következő útra, amely megtartja a tételeket, és leveszi a pipákat.',
  'help.article.packing-lists.copy.heading': 'Utazás másolása',
  'help.article.packing-lists.copy.body':
    'Az Utazásaim oldalon nyissa meg egy utazás menüjét, és válassza a Másolás pontot. Nevezze el a másolatot, adja meg a dátumokat, vagy válassza a Másolás dátumok nélkül lehetőséget, majd az Utazás másolása gombot. Aki látja az utazást, lemásolhatja, és a másolat az övé lesz.',
  'help.article.packing-lists.copy.carries':
    'Átkerülnek a napok, a helyek, a jegyzetek és a listák, a tennivalólisták kivételével. A lemásolt listán semmi nincs kipipálva, és senki nincs hozzárendelve.',
  'help.article.packing-lists.copy.stays.title': 'Ami nem kerül át',
  'help.article.packing-lists.copy.stays.body':
    'A foglalások, a közlekedés, a szállások, a kiadások, a fájlok és az utazás résztvevői nem másolódnak.',
  'help.article.getting-started.next.packing.label': 'Csomagolási listák',
  'help.article.getting-started.next.packing.description':
    'Csomagoljon, pipáljon ki, és másoljon utazást.',
  'help.article.sharing-a-trip.title': 'Utazás megosztása',
  'help.article.sharing-a-trip.summary':
    'Adj hozzá embereket egy utazáshoz, válaszd ki, mit tehetnek, és döntsd el, ki láthatja.',
  'help.article.sharing-a-trip.intro':
    'Az utazás tetején lévő Megosztás gomb az Emberek képernyőt nyitja meg. Itt látszik, ki vesz részt az utazáson, és ki találhatja meg.',
  'help.article.sharing-a-trip.members.heading':
    'Az utazás tagjai és szerepeik',
  'help.article.sharing-a-trip.members.body':
    'Az utazás tagja olyan fiókkal rendelkező személy, aki részt vesz az utazásban. Minden tagnak egy szerepe van.',
  'help.article.sharing-a-trip.members.owner':
    'Tulajdonos: mindent megtehet, amit a szerkesztő, és ezen felül módosítja az utazás adatait, archiválja vagy törli, és kezeli a résztvevőket.',
  'help.article.sharing-a-trip.members.editor':
    'Szerkesztő: módosítja a tervet és a költségeket, és részt vesz az utazás beszélgetésében, jegyzeteiben és szavazásaiban.',
  'help.article.sharing-a-trip.members.viewer':
    'Megtekintő: olvashatja az utazást a költségekkel és a beszélgetéssel együtt, de semmit sem módosít.',
  'help.article.sharing-a-trip.members.add':
    'Valaki hozzáadásához a tulajdonos a Valaki hozzáadása részben megkeres egy személyt a munkaterületről, az Így csatlakozik mezőben szerepet választ, majd a Hozzáadás az utazáshoz gombot választja.',
  'help.article.sharing-a-trip.members.change':
    'A tulajdonos megváltoztathatja egy tag szerepét, vagy eltávolíthatja a listáról. Egy utazásnak több tulajdonosa is lehet.',
  'help.article.sharing-a-trip.members.link':
    'A tulajdonos meghívóhivatkozást is létrehozhat. A munkaterület tagjai, akik megnyitják, megtekintőként vagy szerkesztőként csatlakozhatnak, tulajdonosként soha. Ha a hivatkozást lecserélik vagy kikapcsolják, a korábban elküldött példányok nem működnek tovább.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Valaki a munkaterületen kívülről',
  'help.article.sharing-a-trip.members.workspace.body':
    'Az utazásnak csak a munkaterületed tagjai lehetnek tagjai. Új embert először a munkaterület tulajdonosa vagy adminisztrátora hív meg a Beállításokban.',
  'help.article.sharing-a-trip.guests.heading': 'Vendégek',
  'help.article.sharing-a-trip.guests.body':
    'A vendég veled utazik, de nincs fiókja. A vendég csak egy név: nem tud bejelentkezni, és nem kap értesítéseket.',
  'help.article.sharing-a-trip.guests.add':
    'Vendég hozzáadásához a tulajdonos beír egy nevet a Veled utaznak részben, majd a Vendég hozzáadása gombot választja. Egy utazáson két vendégnek nem lehet ugyanaz a neve, és legfeljebb 50 vendég lehet.',
  'help.article.sharing-a-trip.guests.manage':
    'A tulajdonos átnevezhet vagy eltávolíthat egy vendéget. Ha az illető később tagként csatlakozik, a tulajdonos összevonhatja a vendéget ezzel a taggal. Ez nem vonható vissza.',
  'help.article.sharing-a-trip.visibility.heading': 'Ki láthat egy utazást',
  'help.article.sharing-a-trip.visibility.private':
    'Az új utazás privát: csak a tagjai látják.',
  'help.article.sharing-a-trip.visibility.workspace':
    'A Ki találhatja meg ezt az utazást részben a tulajdonos bekapcsolhatja a Látható a munkaterület minden tagjának beállítást. Ekkor a munkaterületen bárki megnyithatja és olvashatja, de a tervet csak a tulajdonosok és a szerkesztők módosíthatják.',
  'help.article.sharing-a-trip.leaving.heading': 'Kilépés egy utazásból',
  'help.article.sharing-a-trip.leaving.body':
    'Bármelyik tag kiléphet: az Emberek képernyőn a neved mellett válaszd a Kilépés az utazásból lehetőséget, és erősítsd meg.',
  'help.article.sharing-a-trip.leaving.private':
    'Amit hozzáadtál, az utazásban marad. Privát utazást csak akkor nyithatsz meg újra, ha ismét hozzáadnak. Ha az utazás látható a munkaterületen, továbbra is olvashatod.',
  'help.article.sharing-a-trip.leaving.costs':
    'A kilépés nem törli a részedet a költségekből: a részesedéseid megmaradnak, a rendezetlen összegek pedig az egyenlegekben maradnak.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Az utolsó tulajdonos',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Egy utazásnak mindig van legalább egy tulajdonosa. Ha te vagy az egyetlen, előbb tégy valaki mást tulajdonossá.',
  'help.article.getting-started.next.sharing.label': 'Utazás megosztása',
  'help.article.getting-started.next.sharing.description':
    'Adj hozzá embereket, ossz ki szerepeket, és válaszd ki, ki látja.',
  'help.article.your-account-and-security.title': 'A fiókod és a biztonság',
  'help.article.your-account-and-security.summary':
    'A profilod, a megjelenés és az értesítések, a bejelentkezés és a munkaterületed.',
  'help.article.your-account-and-security.intro':
    'A fiókmenüben a(z) „Beállítások” gyűjti össze a fiókod és a munkaterületed beállításait.',
  'help.article.your-account-and-security.profile.heading': 'A profilod',
  'help.article.your-account-and-security.profile.body':
    'A(z) „Profil” oldal mutatja a neved, az e-mail-címed és a szerepedet a munkaterületen. A név és az e-mail-cím abból a fiókból származik, amellyel bejelentkezel.',
  'help.article.your-account-and-security.profile.regional':
    'A(z) „Dátumok, összegek és mértékegységek” részben saját időzónát, pénznemet, dátumformátumot, hétkezdő napot és távolságegységet választhatsz. Ami a munkaterület alapértékén marad, azt követi. A választásod a(z) „Változtatások mentése” gombbal marad meg.',
  'help.article.your-account-and-security.preferences.heading':
    'Nyelv, megjelenés és értesítések',
  'help.article.your-account-and-security.preferences.language':
    'A(z) „Nyelv” oldalon választhatod ki, milyen nyelven olvasod a terméket. A választás csak rád vonatkozik, minden eszközön, ahol bejelentkezel. A(z) „A munkaterületet követi” visszaállít a munkaterület nyelvére.',
  'help.article.your-account-and-security.preferences.appearance':
    'A(z) „Megjelenés” oldalon a következőket teheted:',
  'help.article.your-account-and-security.preferences.theme':
    'Választhatsz a(z) „Világos”, a(z) „Sötét” és a(z) „Rendszer” téma közül. A(z) „Rendszer” az eszközödet követi.',
  'help.article.your-account-and-security.preferences.layout':
    'Bekapcsolhatod a(z) „Széles elrendezés” lehetőséget, hogy az alkalmazás teljes szélességét használd. Ez csak ebben a böngészőben mentődik.',
  'help.article.your-account-and-security.preferences.motion':
    'Bekapcsolhatod a(z) „Kevesebb mozgás” lehetőséget az animációk visszafogásához.',
  'help.article.your-account-and-security.preferences.map':
    'A(z) „Térkép stílusa” alatt kiválaszthatod a tervező és az atlasz térképét.',
  'help.article.your-account-and-security.preferences.codes':
    'Bekapcsolhatod a(z) „Visszaigazolási kódok elrejtése, amíg meg nem nézem őket” lehetőséget, így a foglalások és közlekedések visszaigazoló kódjai rejtve maradnak, amíg rá nem kattintasz vagy koppintasz egyre.',
  'help.article.your-account-and-security.preferences.notifications':
    'A(z) „Értesítések” oldalon minden eseménytípusnak saját kapcsolói vannak, köztük a(z) „Alkalmazásban” és az „E-mail”. Csak rád vonatkoznak: egy kikapcsolása azt változtatja meg, miről értesülsz, nem azt, ami történik.',
  'help.article.your-account-and-security.security.heading':
    'Bejelentkezés és biztonság',
  'help.article.your-account-and-security.security.body':
    'A(z) „Biztonság” oldal mutatja, hogy az e-mail-címed igazolt-e, és hogyan jelentkezel be.',
  'help.article.your-account-and-security.security.password':
    'Új jelszóhoz válaszd a(z) „Jelszó módosítása”, majd a(z) „Új hivatkozás kérése” lehetőséget. E-mailben kapsz egy linket, amely egyszer használható és egy óra múlva lejár.',
  'help.article.your-account-and-security.security.two-factor':
    'A(z) „Kétfaktoros hitelesítés” e-mail-cím és jelszó használatakor egy hitelesítő alkalmazás kódját kéri. Válaszd a(z) „Bekapcsolás” gombot, erősítsd meg a jelszavad, add hozzá a beállítókulcsot az alkalmazáshoz, és írd be a megjelenő kódot.',
  'help.article.your-account-and-security.security.passkeys':
    'A(z) „Belépési kulcsok kezelése” alatt jelkulcsokat adhatsz hozzá, nevezhetsz át és törölhetsz; ezekkel ujjlenyomattal, arccal vagy biztonsági kulccsal jelentkezhetsz be.',
  'help.article.your-account-and-security.security.backup.title':
    'Őrizd meg a tartalék kódokat',
  'help.article.your-account-and-security.security.backup.body':
    'A kétlépcsős azonosítás bekapcsolásakor tartalék kódokat kapsz, amelyek csak akkor jelennek meg. Mindegyik egyszer használható, ha nem éred el a hitelesítő alkalmazást.',
  'help.article.your-account-and-security.security.sessions':
    'A(z) „Kijelentkezés” az ebben a böngészőben futó munkamenetet zárja le, a többi eszköz bejelentkezve marad. Azokhoz válaszd a(z) „Más eszközök kijelentkeztetése” lehetőséget, ha elérhető.',
  'help.article.your-account-and-security.workspace.heading':
    'A munkaterületed',
  'help.article.your-account-and-security.workspace.body':
    'Egy munkaterületnek saját utazásai, helyei és tagjai vannak. Ha több is van, a fiókmenüben válthatsz köztük.',
  'help.article.your-account-and-security.workspace.settings':
    'A(z) „Beállítások” alatti „Munkaterület” oldal mutatja a tagokat és szerepüket, a foglalt helyeket és a függő meghívókat. A(z) „Közös alapértékek” részben a munkaterület tulajdonosa vagy adminisztrátora adja meg a pénznemet, nyelvet, időzónát, dátumformátumot, hétkezdő napot és távolságegységet, amellyel a tagok indulnak.',
  'help.article.your-account-and-security.workspace.invite':
    'Meghíváshoz a tulajdonos vagy adminisztrátor a fiókmenüben megnyitja az „Adminisztráció”, majd a(z) „Tagok” oldalt.',
  'help.article.your-account-and-security.workspace.leave':
    'Kilépéshez válaszd a taglistában a neved mellett a(z) „Munkaterület elhagyása” lehetőséget, és erősítsd meg. Elveszíted a hozzáférést a munkaterülethez. A fiókod megmarad, ahogy a munkaterület utazásai és költségbejegyzései is.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Az utolsó tulajdonos',
  'help.article.your-account-and-security.workspace.owner.body':
    'Egy munkaterületnek mindig van legalább egy tulajdonosa. Ha te vagy az egyetlen, nem léphetsz ki.',
  'help.article.getting-started.next.account.label': 'A fiókod és a biztonság',
  'help.article.getting-started.next.account.description':
    'Állítsd be a nyelvet és a témát, kezeld a bejelentkezést, és nézd meg a munkaterületed.',
  'help.article.keyboard-shortcuts.title': 'Billentyűparancsok',
  'help.article.keyboard-shortcuts.summary':
    'A billentyűk, amelyek beszélgetésben íráskor, a tervező elemeinek mozgatásakor, valamint a térkép és listái használatakor működnek.',
  'help.article.keyboard-shortcuts.intro':
    'Ez a termék összes billentyűparancsa. Egyik sem működik mindenhol: mindegyik csak ott érvényes, ahol le van írva.',
  'help.article.keyboard-shortcuts.conv.heading': 'Írás egy beszélgetésben',
  'help.article.keyboard-shortcuts.conv.body':
    'Egy beszélgetés üzenetmezőjében, egérrel vagy érintőpaddal rendelkező eszközön:',
  'help.article.keyboard-shortcuts.conv.send': 'Elküldi az üzenetet.',
  'help.article.keyboard-shortcuts.conv.line': 'Új sort ad hozzá.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Megszakítja az üzenet szerkesztését vagy a válaszadást.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Érintőképernyőn az Enter új sort ad hozzá. Küldéshez használd a küldés gombot.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Elemek mozgatása a tervezőben',
  'help.article.keyboard-shortcuts.planner.body':
    'A nap minden megállójának, jegyzetének és szállításának van egy átrendezési fogantyúja. Fókuszban lévő fogantyúval:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Felveszi az elemet, és amíg fogod, arra a napra ejti le, amely fölött van. Az Enter ugyanezt teszi.',
  'help.article.keyboard-shortcuts.planner.move':
    'A fogott elemet az útitervben fel és le, valamint napok között mozgatja.',
  'help.article.keyboard-shortcuts.planner.putback':
    'A fogott elemet visszateszi oda, ahol volt.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Ha semmi sincs fogva, előbb abbahagyja a térképi tű elhelyezését, majd törli a kijelölést.',
  'help.article.keyboard-shortcuts.map.heading': 'A térkép és listái',
  'help.article.keyboard-shortcuts.map.list':
    'Az atlaszban az országlista egyetlen állomás a Tab billentyűnek. Ha a lista egy országa van fókuszban:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Fel és le lép a listában, egyszerre egy országot.',
  'help.article.keyboard-shortcuts.map.page':
    'Öt országgal feljebb lép. A Page Down öttel lejjebb.',
  'help.article.keyboard-shortcuts.map.home':
    'Az első országra lép. Az End az utolsóra.',
  'help.article.keyboard-shortcuts.map.type':
    'Egy ország nevének elejét begépelve odaugrik.',
  'help.article.keyboard-shortcuts.map.bars':
    'A térkép feletti kategóriaszűrő és a térkép vezérlői eszköztárak. Ha az egyikben egy gomb van fókuszban:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Gombok között lép: a szűrő mentén, vagy fel és le a vezérlőkön.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Az első gombra lép. Az End az utolsóra.',
  'help.article.getting-started.next.shortcuts.label': 'Billentyűparancsok',
  'help.article.getting-started.next.shortcuts.description':
    'Nézd meg, mely billentyűk írnak, mozgatnak és lapoznak helyetted.',
  'help.article.plans-and-billing.title': 'Csomagok és számlázás',
  'help.article.plans-and-billing.summary':
    'Olvasd le a munkaterület csomagját és korlátait, válts csomagot, és kezeld a fizetést.',
  'help.article.plans-and-billing.intro':
    'A csomag egy munkaterülethez tartozik, nem egy személyhez. Minden a Beállítások „Számlázás” képernyőjén van.',
  'help.article.plans-and-billing.read.heading':
    'A csomag és a korlátok leolvasása',
  'help.article.plans-and-billing.read.body':
    'A képernyő teteje megnevezi a jelenlegi csomagot, és hogy megújul-e vagy lejár. Alatta a használat mutatja, hogy a munkaterület az egyes korlátokból mennyit használt: tagokat, utakat, tárhelyet és helyeket.',
  'help.article.plans-and-billing.read.live':
    'A használatot élőben számoljuk, és az éppen érvényes csomagot követi. A mérő jelzi, ha a korlát elfogyott, és ha a csomagnak nincs korlátja.',
  'help.article.plans-and-billing.read.role.title':
    'Csak tulajdonosok és adminok módosíthatnak',
  'help.article.plans-and-billing.read.role.body':
    'Ha a munkaterület tagja vagy, a „Számlázás” képernyőt elolvashatod, de nem módosíthatod.',
  'help.article.plans-and-billing.change.heading': 'Csomagváltás',
  'help.article.plans-and-billing.change.interval.title':
    'Válassz havit vagy évit',
  'help.article.plans-and-billing.change.interval.detail':
    'Használd a csomagok feletti „Számlázási időszak” kapcsolót.',
  'help.article.plans-and-billing.change.members.title': 'A tagok beállítása',
  'help.article.plans-and-billing.change.members.detail':
    'A tagonként számlázott csomagnál előbb válaszd ki a tagok számát. Nem lehet kevesebb, mint ahány ember már a munkaterületen van.',
  'help.article.plans-and-billing.change.choose.title': 'A csomag kiválasztása',
  'help.article.plans-and-billing.change.choose.detail':
    'Nyomd meg a kívánt csomag gombját. A változástól függően a Polarhoz mész fizetni, vagy a változás életbe lép, és visszajössz ide.',
  'help.article.plans-and-billing.change.confirm':
    'A képernyő ezután megerősíti az új csomagot, vagy jelzi, hogy a váltás ütemezett, és mikortól él. Ha még vár, használd a „Frissítés” gombot.',
  'help.article.plans-and-billing.change.code':
    'Van promóciós kódod? Nyisd meg a „Van promóciós kódod?” részt a csomagok felett, és írd be. A következő megújulástól érvényes.',
  'help.article.plans-and-billing.pay.heading': 'A fizetés kezelése',
  'help.article.plans-and-billing.pay.body':
    'A „Számlázás kezelése” megnyitja a Polar számlázási portálját, a fizetési szolgáltatónkét. A kártyát, a számlázási címet és a nyugtákat ott kezeled, a lemondást is.',
  'help.article.plans-and-billing.pay.none':
    'Amíg egy munkaterület nem választott fizetős csomagot, nincs számlázási profilja, és a „Számlázás kezelése” ki van kapcsolva. A fizetős csomag kiválasztása létrehozza.',
  'help.article.plans-and-billing.pay.orders':
    'A „Megrendelések” lejjebb a képernyőn a munkaterület rendeléseit listázza, legújabbal kezdve.',
  'help.article.plans-and-billing.pay.failed':
    'Ha az utolsó fizetés nem ment át, a felül lévő csomagblokk jelzi. Frissítsd a kártyádat a portálon.',
  'help.article.getting-started.next.billing.label': 'Csomagok és számlázás',
  'help.article.getting-started.next.billing.description':
    'Olvasd le a csomagot és a korlátokat, válts csomagot, és kezeld a fizetést.',
} satisfies TranslationOf<typeof En>

export default messages
