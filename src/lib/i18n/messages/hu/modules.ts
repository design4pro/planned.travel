/**
 * The trip modules' own copy, in hu.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Többes szám.** `one` · `other`; a magyar szám után egyes számot használ.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} / {total}',
  'files.preview.download': '{name} letöltése',
  'files.preview.loading': 'Előnézet betöltése',
  'files.preview.missing': 'A tárolt példány hiányzik.',
  'files.preview.failed':
    'Az előnézet nem tölthető be. Próbálja újra, vagy töltse le a fájlt.',
  'files.preview.previous': 'Előző kép',
  'files.preview.next': 'Következő kép',
  'vacay.page.eyebrow': 'Szabadidő',
  'vacay.page.title': 'Szabadság',
  'vacay.page.description':
    'Tervezd meg a távolléted napjait, és vesd össze őket a többiekével',
  'vacay.people.title': 'Utazók',
  'vacay.people.you': '{name} (te)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Nincs beállítva',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Kapcsolódás',
  'presence.connecting.body': 'Belépünk az utazás élő szobájába.',
  'presence.live.title': 'Élő',
  'presence.live.body':
    'Az üzenetek, jegyzetek és szavazatok azonnal ideérnek.',
  'presence.reconnecting.title': 'Újrakapcsolódás',
  'presence.reconnecting.body':
    'A kapcsolat megszakadt. Újrapróbáljuk — amit elküldesz, akkor is mentve lesz.',
  'presence.offline.title': 'Nincs élő kapcsolat',
  'presence.offline.body':
    'Az élő frissítések ki vannak kapcsolva. A mentés működik; töltsd újra vagy próbáld újra a felzárkózáshoz.',
  'presence.reconnect': 'Újrakapcsolódás',
  'presence.workspaceChanged.title': 'Az élő frissítések leálltak',
  'presence.workspaceChanged.body':
    'Ez a lap olyan munkaterülethez tartozik, amelyet egy másik lapon vagy ablakban megváltoztattak. Az itt végzett módosítások nem kerülnek mentésre.',
  'presence.workspaceChanged.discard':
    'Az ezen a lapon el nem küldött szöveg elvész.',
  'presence.workspaceChanged.confirm': 'Megnyitás mégis',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Minden út',
  'transports.empty.title': 'Még nincs egy út sem',
  'transports.empty.body':
    'A repülők, vonatok, kompok és a reptérről vezető út mind itt lakik, foglalási kódokkal és üléshelyekkel kézre esően az adott napon — és minden átszállás az előzőhöz mérve ellenőrizve.',
  'transports.empty.action': 'Add hozzá az első utat',
  'transports.filtered.title': 'Nincs ilyen fajta út',
  'transports.filtered.body':
    'Ezen az utazáson minden út máshogy megy. Lépj vissza a „{label}” szűrőre, hogy mindet lásd.',
  'transports.filtered.action': 'Minden út megjelenítése',
  'transports.alert.impossible.title': {
    one: '{value} átszállás nem megy',
    other: '{value} átszállás nem megy',
  },
  'transports.alert.impossible.body':
    'Egy út előbb indul, mint hogy az előző megérkezne. A lenti csomópontok megmondják, melyek és mennyivel.',
  'transports.alert.tight.title': {
    one: '{value} átszállás szoros',
    other: '{value} átszállás szoros',
  },
  'transports.alert.tight.body':
    'Van idő, de nem sok arra a járműre, amit el kell érni. A lenti csomópontok mutatják, mennyit hagy mindegyik.',
  'transports.badge.impossible': {
    one: '{value} elszakadt átszállás',
    other: '{value} elszakadt átszállás',
  },
  'transports.badge.tight': {
    one: '{value} szoros átszállás',
    other: '{value} szoros átszállás',
  },
  'transports.badge.ok': 'Minden átszállás összejön',
  'transports.remove.body':
    'Az út végleg lekerül erről az utazásról, a foglalási számával és az ülésével együtt. Ha csak törölték, inkább állítsd az állapotát „Törölve” értékre.',
  'transports.remove.confirm': 'Út eltávolítása',
  'transports.menu.edit': 'Út szerkesztése…',
  'transports.field.service': 'Járat',
  'transports.field.bookingRef': 'Foglalási szám',
  'transports.field.seat': 'Ülés',
  'transports.field.distance': 'Távolság',
  'transports.noTime': 'Még nincs időpont',
  'transports.toast.statusFailed.title': 'Az állapot nem változott',
  'transports.toast.statusFailed.body': 'Az út a korábbi állapotában maradt.',
  'transports.refusal.gone':
    'Ezt az utazást törölték, amíg az ablak nyitva volt. Mentsd a piszkozatot új utazásként, vagy zárd be az ablakot a frissített lista megtekintéséhez.',
  'transports.action.saveAsNew': 'Mentés új utazásként',
  'transports.refusal.goneTitle': 'Ez az út már nem létezik',
  'transports.error.saveFallback': 'Próbáld újra egy pillanat múlva.',
  'transports.toast.removed': 'Út eltávolítva',
  'transports.toast.removeFailed': 'Az út nem lett eltávolítva',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Út hozzáadása',
  'transports.dialog.editTitle': 'Ennek az útnak a szerkesztése',
  'transports.dialog.description':
    'Repülők, vonatok, kompok és a reptérről vezető út. Az időpontok a jegyre nyomtatott helyi időpontok.',
  'transports.form.modeLegend': 'Mivel utazol',
  'transports.form.timingError': 'Ellenőrizd az időpontokat',
  'transports.field.namePlaceholder': 'Wizz Air BUD-ról HND-re',
  'transports.field.place': 'Hely',
  'transports.field.code': 'Kód',
  'transports.field.date': 'Dátum',
  'transports.field.time': 'Indulás ettől',
  'transports.field.departurePlaceholder': 'Budapest Liszt Ferenc',
  'transports.field.arrivalPlaceholder': 'Tokió Haneda',
  'transports.field.carrier': 'Szolgáltató',
  'transports.field.serviceNumber': 'Járatszám',
  'transports.field.bookingRefHint': 'A kód, amit a pultnál felolvasol.',
  'transports.field.notesPlaceholder':
    'Folyosó melletti ülést kértünk. A csomag Kiotóig fel van adva.',
  'transports.action.add': 'Út hozzáadása',
  'transports.action.save': 'Út mentése',
  'transports.action.saving': 'Út mentése folyamatban',
  'transports.toast.added': 'Út hozzáadva',
  'transports.toast.addedBody': 'Már benne van az utazás sorrendjében.',
  'transports.toast.addFailed': 'Az út nem lett hozzáadva',
  'transports.toast.updated': 'Út frissítve',
  'transports.toast.updateFailed': 'Az út nem lett frissítve',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Megnevezés',
  'field.time': 'Időpont',
  'field.price': 'Ár',
  'field.notes': 'Jegyzetek',
  'field.status': 'Állapot',
  'form.saveError': 'Ez nem mentődött el',
  'action.cancel': 'Mégse',
  'action.showCode': '{label} megjelenítése',
  'book.status.none': 'Állapot nélkül',
  'book.status.pending': 'Várakozik',
  'book.status.confirmed': 'Megerősítve',
  'book.status.completed': 'Lezárva',
  'book.status.cancelled': 'Törölve',
  'book.toast.statusFailed': 'Az állapot nem változott',
  'book.toast.statusFailedBody': 'A foglalás a korábbi állapotában maradt.',
  'book.toast.removed': 'Foglalás eltávolítva',
  'book.toast.removeFailed': 'A foglalás nem lett eltávolítva',
  'book.empty.title': 'Még nincs foglalás',
  'book.empty.body':
    'A szállások, asztalok, túrák és jegyek ide tartoznak — a visszaigazolási számmal ott, ahol az ajtóban megtalálod, és a dátummal, ami felteszi őket az időszalagra.',
  'book.empty.action': 'Add hozzá az első foglalást',
  'book.filtered.title': 'Ilyesmi még nincs',
  'book.filtered.body':
    'A kiválasztott típusokból itt nincs foglalás. Töröld a szűrőt, és látod a pult többi részét.',
  'book.filtered.action': 'Szűrő törlése',
  'book.panel.outstanding': 'Még rendezni kell',
  'book.panel.outstandingEmpty':
    'Nincs függőben semmi — itt minden rendezve van.',
  'book.panel.settled': 'Rendezve',
  'book.panel.settledEmpty':
    'Még semmi sincs rendezve — mindennek utána kell járni.',
  'book.import.badge': 'Ellenőrizetlen import',
  'book.import.hint':
    'Egy visszaigazolásból importálva. Nyisd meg és mentsd el, ezzel ellenőrzöttnek jelölöd.',
  'book.import.action': 'Importálás',
  'book.import.title': 'Foglalások importálása fájlból',
  'book.import.description':
    'Dobj ide egy visszaigazolást, és elolvassuk. Semmi nem kerül az útra, amíg meg nem nézted.',
  'book.import.drop.idle': 'Dobd ide a fájlokat, vagy válaszd ki őket',
  'book.import.drop.active': 'Engedd el, és bekerül',
  'book.import.drop.formats':
    'PDF, mentett e-mail, weboldal, fotó, Word, Excel, naptárfájl vagy JSON-export.',
  'book.import.drop.limits':
    'Egyszerre legfeljebb {files} fájl, egyenként {size} méretig.',
  'book.import.drop.browse': 'Fájlok kiválasztása',
  'book.import.refused.format':
    'A „{filename}” nem olyan fájl, amit ez az importálás el tud olvasni. PDF-et, mentett e-mailt, weboldalt, fotót, Word- vagy Excel-dokumentumot, naptárfájlt vagy JSON-exportot olvas.',
  'book.import.refused.tooMany':
    'Egyszerre csak {files} fájl. A többi nem került be.',
  'book.import.refused.tooLarge':
    'A „{filename}” {size}. Az importálás {limit} méretig olvas fájlokat.',
  'book.import.refused.empty':
    'A „{filename}” üres, így nincs mit elolvasni rajta.',
  'book.import.ceiling.title':
    'Ez a munkatér ebben a hónapban minden visszaigazolását elolvasta',
  'book.import.ceiling.body':
    'A csomag {ceiling} fájlolvasást tartalmaz havonta, a keret pedig elsején újraindul. Foglalást kézzel továbbra is hozzáadhatsz.',
  'book.import.ceiling.none':
    'A visszaigazolás elolvasása nem része ennek a munkatérnek a csomagjának',
  'book.import.ceiling.noneBody':
    'Válts nagyobb csomagra, és elolvassuk helyetted a visszaigazolást. Kézzel bármikor hozzáadhatsz foglalást.',
  'book.import.widget.title': 'Visszaigazolásokat olvasunk',
  'book.import.widget.working': '{done} / {total} elolvasva',
  'book.import.widget.file': 'A „{filename}” olvasása',
  'book.import.widget.done': {
    one: 'Egy foglalás áll készen átnézésre',
    other: '{count} foglalás áll készen átnézésre',
  },
  'book.import.widget.review': 'Átnézés',
  'book.import.widget.failed': 'A „{filename}” nem volt olvasható',
  'book.import.widget.stalled': 'Ez a várhatónál hosszabb ideig tart',
  'book.import.widget.check': 'Nézd meg újra',
  'book.import.widget.dismiss': 'Eltüntetés',
  'book.import.review.dismissWarning':
    'Elveted ezt: „{filename}”? A meg nem erősített sorok többé nem érhetők el ebből a nyilvántartásból. Az ellenőrzés bezárása megtartja a feladatot. Ha a sorok már nem jelennek meg, az ideiglenes adatok lejárhattak; elvetheted a feladatot, vagy újra ellenőrizheted.',
  'book.import.review.title': 'Amit elolvastunk',
  'book.import.review.from': 'Innen: „{filename}”',
  'book.import.review.selectAll': 'Mindet kijelöli',
  'book.import.review.selectNone': 'Egyiket sem jelöli ki',
  'book.import.review.confirm': {
    one: '{count} foglalás hozzáadása',
    other: '{count} foglalás hozzáadása',
  },
  'book.import.review.confirmNone': 'Jelölj ki egy foglalást a hozzáadáshoz',
  'book.import.review.cancel': 'Mégse',
  'book.import.review.needsReview': 'Rá kell nézni',
  'book.import.review.needsReviewHint':
    'Néhány mező nem volt benne a dokumentumban. Hozzáadás után nyisd meg a foglalást.',
  'book.import.review.noPrice': 'Ár nem olvasható ki',
  'book.import.review.noPriceHint':
    'A dokumentum egyiket sem írta ki tisztán, így üresen maradt, nem tippeltük meg.',
  'book.import.review.untitled': 'Cím nélküli foglalás',
  'book.import.empty.title': 'Nem találtunk foglalást abban a fájlban',
  'book.import.empty.body':
    'A „{filename}” nem tartalmazott semmit, ami visszaigazolásra hasonlít. Próbálj másik fájlt, vagy add hozzá a foglalást kézzel.',
  'book.import.failed.title': 'A „{filename}” nem volt olvasható',
  'book.import.failed.body':
    'A fájl megnyílt, de semmit nem lehetett kihozni belőle. Próbálj másik fájlt, vagy add hozzá a foglalást kézzel.',
  'book.import.failed.retry': 'Másik fájl kipróbálása',
  'book.import.uploadFailed': 'A „{filename}” nem töltődött fel',
  'book.import.uploadRetry': 'Próbáld újra',
  'book.import.actionFailed': 'Próbáld újra egy pillanat múlva.',
  'book.import.toast.added': {
    one: 'Egy foglalás hozzáadva',
    other: '{count} foglalás hozzáadva',
  },
  'book.import.partial.title': '{written} foglalás került be a {total} közül',
  'book.import.partial.body':
    'A többi továbbra is ki van jelölve. Az újbóli hozzáadás csak azokat írja be.',
  'book.import.partial.retry': 'A többi hozzáadása',
  'book.journeyLink': 'A közlekedés fülön',
  'filter.all': 'Minden',
  'book.remove.body':
    'Végleg lekerül az időszalagról. Ha csak törölték, inkább állítsd az állapotát „Törölve” értékre, hogy a nyoma megmaradjon.',
  'book.remove.confirm': 'Foglalás eltávolítása',
  'book.menu.edit': 'Foglalás szerkesztése…',
  'book.menu.open': 'Foglalás megnyitása',
  'book.noDate': 'Még nincs dátum',
  'book.until': 'Eddig',
  'book.provider': 'Szolgáltató',
  'book.where': 'Hol',
  'book.guests': 'Fő',
  'book.confirmation': 'Visszaigazolás',
  'book.undated': 'Adj nekik dátumot, és felkerülnek az időszalagra',
  statusOf: '{title} állapota',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Még állapot nélkül',
  'book.statusChoice.pending': 'Várakozik — rajtuk a sor',
  'book.dialog.addTitle': 'Foglalás hozzáadása',
  'book.dialog.editTitle': 'Ennek a foglalásnak a szerkesztése',
  'book.dialog.typeLegend': 'Milyen foglalás',
  'book.field.namePlaceholder': 'Andrássy út 15',
  'book.field.priceHint': 'Hagyd üresen, ha még nincs kifizetve.',
  'book.field.confirmation': 'Visszaigazolási szám',
  'book.field.confirmationHint': 'A kód, amit a pultnál kérni fognak.',
  'book.field.day': 'Egy naphoz kötés',
  'book.field.dayHint': 'Az útitervhez rögzíti, így megjelenik a tervben.',
  'book.field.noDay': 'Az útitervön kívül',
  'book.field.link': 'Hivatkozás',
  'book.field.notesPlaceholder':
    'Késői érkezés egyeztetve. Kérj lifttől távoli szobát.',
  'book.action.add': 'Foglalás hozzáadása',
  'book.action.save': 'Foglalás mentése',
  'book.action.saving': 'Foglalás mentése folyamatban',
  'book.toast.added': 'Foglalás hozzáadva',
  'book.toast.addedBody': 'Már az időszalagon van.',
  'book.toast.addFailed': 'A foglalás nem lett hozzáadva',
  'book.toast.updated': 'Foglalás frissítve',
  'book.toast.updateFailed': 'A foglalás nem lett frissítve',
  'book.toast.ledgerRefused': 'Mentve, de a költségekhez nem került be',
  'book.toast.ledgerRefusedBody':
    'Nyisd meg a foglalást, és mentsd el újra, hogy a költségsora felkerüljön.',

  'book.emptyFacts':
    'A nevén kívül még semmi sincs rögzítve. Nyisd meg, és add meg az időt, az árat és a visszaigazolási számot.',
  'book.onItinerary': 'Az útitervben: {day}',
  'book.dayNumber': '{n}. nap',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Egyéb',
  'book.field.host': 'Szálloda vagy vendéglátó',
  'book.field.restaurant': 'Étterem neve',
  'book.field.operator': 'Szervező',
  'book.field.issuer': 'Kiállította',
  'book.field.carrier': 'Szállító',
  'book.field.address': 'Cím',
  'book.field.meetingPoint': 'Találkozási pont',
  'book.field.venue': 'Helyszín',
  'book.field.fromTo': 'Honnan és hová',
  'book.field.checkIn': 'Bejelentkezés',
  'book.field.date': 'Dátum',
  'book.field.validOn': 'Érvényes',
  'book.field.departs': 'Indul',
  'book.field.checkOut': 'Kijelentkezés',
  'book.field.ends': 'Véget ér',
  'book.field.arrives': 'Megérkezik',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Ghibli Múzeum',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Ki tartja ezt neked',
  'book.example.accommodationTitle':
    'Hotel Gracery Shinjuku · 2 kétágyas szoba',
  'book.example.restaurantTitle': 'Vacsora a Denben',
  'book.example.activityTitle': 'teamLab Planets, 4 belépő',
  'book.example.tourTitle': 'Séta az arashiyamai bambuszerdőben',
  'book.example.ticketTitle': 'Ghibli Múzeum, 10:00-as belépés',
  'book.example.transportTitle': 'Nozomi 21 Kiotóba',
  'book.example.otherTitle': 'Mit foglaltál',
  'book.hint.accommodation':
    'Egy hotel, egy ryokan, egy lakás — bárhol, ahol alszol.',
  'book.hint.restaurant':
    'Egy lefoglalt asztal. Az időpont az, amin fogni fognak.',
  'book.hint.activity': 'Egy óra, egy fürdő, egy lefoglalt élmény.',
  'book.hint.tour': 'Egy hely, egy idő, és egy várakozó idegenvezető.',
  'book.hint.ticket':
    'Időpontos belépés, múzeumi bérlet, egy meccs. A kód legyen kéznél.',
  'book.hint.transport':
    'Egy lefoglalt hely. A teljes utak kódokkal a {module} alá tartoznak.',
  'book.hint.other':
    'Bármi, ami a nevedre van fenntartva, és nem illik a többihez.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Csomagolás',
  'lists.kind.todo': 'Tennivalók',
  'lists.kind.shopping': 'Bevásárlás',
  'lists.kind.documents': 'Iratok',
  'lists.kind.fallback': 'Lista',
  'colour.none': 'Nincs szín',
  'colour.pine': 'Fenyő',
  'colour.inkBlue': 'Tintakék',
  'colour.amber': 'Borostyán',
  'colour.green': 'Zöld',
  'colour.red': 'Vörös',
  'colour.slate': 'Pala',
  'lists.toast.created': 'Lista létrehozva',
  'lists.toast.createdBody':
    'Írd be elsőként azt, amit nem szabad elfelejtened.',
  'lists.toast.createFailed': 'A lista nem jött létre',
  'lists.toast.updated': 'Lista frissítve',
  'lists.toast.updateFailed': 'A lista nem lett frissítve',
  'lists.error.weightLimit': 'A súlyhatár egész szám grammban.',
  'lists.dialog.editTitle': 'Ennek a listának a szerkesztése',
  'lists.dialog.editBody':
    'Nevezd át, változtasd meg a fajtáját, vagy add át egyetlen utasnak.',
  'lists.dialog.addBody':
    'Csomagolás, tennivalók, bevásárlás és az iratok, amiket nem szabad elfelejteni — mindegyik saját listát kap.',
  'lists.action.new': 'Új lista',
  'lists.field.namePlaceholder': 'Kézipoggyász',
  'lists.field.kind': 'Fajta',
  'lists.field.kindAria': 'A lista fajtája',
  'lists.field.owner': 'Ehhez tartozik',
  'lists.field.ownerHint': 'A közös listákat bárki kipipálhatja.',
  'lists.field.everyone': 'Mindenki az úton',
  'lists.field.weightLimit': 'Súlyhatár',
  'lists.field.weightLimitHint':
    'Gramm. Hagyd üresen, ha nincs betartandó határ.',
  'colour.legend': 'Szín',
  'lists.action.saving': 'Lista mentése folyamatban',
  'lists.action.save': 'Lista mentése',
  'lists.action.create': 'Lista létrehozása',
  'lists.item.toast.added': 'Elem hozzáadva',
  'lists.item.toast.addFailed': 'Az elem nem lett hozzáadva',
  'lists.item.toast.updated': 'Elem frissítve',
  'lists.item.toast.updateFailed': 'Az elem nem lett frissítve',
  'lists.item.error.quantity': 'A darabszám egész szám 1-től 999-ig.',
  'lists.item.error.weight': 'A súly egész szám grammban.',
  'lists.item.dialog.editTitle': 'Ennek az elemnek a szerkesztése',
  'lists.item.dialog.addTitle': 'Elem hozzáadása',
  'lists.item.field.label': 'Elem',
  'lists.item.field.placeholder': 'Útlevél',
  'field.category': 'Kategória',
  'lists.item.field.priority': 'Fontosság',
  'lists.priorityChoice.high': 'Magas — el ne felejtsd',
  'lists.priorityChoice.low': 'Alacsony — ha van még hely',
  'lists.priorityChoice.normal': 'Átlagos',
  'lists.item.field.quantity': 'Darabszám',
  'lists.item.field.weight': 'Súly',
  'lists.item.field.weightHint': 'Gramm, darabonként.',
  'lists.item.field.owner': 'Kinek a dolga ez',
  'lists.item.owner.nobody': 'Senki különösen',
  'lists.item.action.saving': 'Elem mentése folyamatban',
  'lists.item.action.save': 'Elem mentése',
  'lists.item.action.add': 'Hozzáadás a listához',
  'lists.template.loadError': 'A sablonokat most nem sikerült betölteni.',
  'lists.template.toast.added': 'Lista hozzáadva egy sablonból',
  'lists.template.toast.addFailed': 'A sablon nem lett alkalmazva',
  'lists.template.error.apply': 'Ezt nem sikerült alkalmazni',
  'lists.template.error.load': 'A sablonok nem töltődtek be',
  'lists.template.empty.title': 'Még nincsenek sablonok',
  'lists.template.empty.body':
    'Válaszd a(z) „{menu}” lehetőséget egy listán, és itt lesz minden jövőbeli úthoz.',
  'lists.template.applying': 'Sablon alkalmazása folyamatban',
  'lists.template.dialogTitle': 'Indulás sablonból',
  'lists.template.loading': 'Sablonok betöltése',
  'lists.template.apply': 'Sablon alkalmazása',
  'lists.template.from': 'Sablonból',
  'lists.template.save.menu': 'Mentés sablonként',
  'lists.template.save.title': 'Mentés sablonként',
  'lists.template.save.disclosure':
    'A munkaterületed mindenki láthatja ezt a sablont a tartalmával együtt, és listát indíthat belőle.',
  'lists.template.save.nameLabel': 'A sablon neve',
  'lists.template.save.submit': 'Sablon mentése',
  'lists.template.save.saving': 'Sablon mentése folyamatban',
  'lists.template.save.toast': 'Sablon elmentve',
  'lists.template.save.toastBody':
    'Elmentve „{name}” néven. Indíts belőle listát a(z) „{from}” gombbal bármelyik úton.',
  'lists.template.save.toastFailed': 'A sablon nem lett elmentve',
  'lists.template.save.failed':
    'A sablon nem lett elmentve. Ellenőrizd a kapcsolatot, és próbáld újra.',
  'lists.template.save.forbidden':
    'Az út listáit csak a tulajdonosa és a szerkesztői menthetik sablonként.',
  'lists.template.save.conflict.title':
    'A munkaterületeden már van „{name}” nevű sablon',
  'lists.template.save.conflict.body':
    'Válassz másik nevet, vagy tartsd meg mindkettőt úgy, hogy ezt „{suggested}” néven mented.',
  'lists.template.save.conflict.copy': 'Mentés „{suggested}” néven',
  'lists.template.save.replace.action': 'Cserélje le',
  'lists.template.save.replace.title': 'Lecseréli a(z) „{name}” sablont?',
  'lists.template.save.replace.body':
    'A sablont ez a lista váltja fel a munkaterület mindenki számára. A belőle már létrehozott listák nem változnak. Ez nem vonható vissza.',
  'lists.template.save.replace.confirm': 'Sablon lecserélése',
  'lists.template.save.replace.busy': 'A sablon cseréje folyamatban',
  'lists.template.save.limit.templates':
    'A munkaterületed legfeljebb {max} sablont őriz. Törölj egyet, amelyet már nem használsz, majd mentsd ezt.',
  'lists.template.save.limit.items':
    'Egy sablon legfeljebb {max} elemet tartalmaz, ennek a listának pedig több van.',
  'lists.template.delete.label': 'A(z) „{name}” törlése',
  'lists.template.delete.title': 'Törlöd a(z) „{name}” sablont?',
  'lists.template.delete.body': {
    one: 'A sablon és a benne lévő {value} elem mindenki számára törlődik a munkaterületeden. Az ebből már létrehozott listák érintetlenek maradnak. Ez nem vonható vissza.',
    other:
      'A sablon és a benne lévő {value} elem mindenki számára törlődik a munkaterületeden. Az ebből már létrehozott listák érintetlenek maradnak. Ez nem vonható vissza.',
  },
  'lists.template.delete.confirm': 'Sablon törlése',
  'lists.template.delete.done': 'Törölve: „{name}”.',
  'lists.template.delete.toastFailed': 'A sablon törlése nem sikerült',
  'lists.template.delete.failed':
    'A sablon törlése nem sikerült. Ellenőrizd a kapcsolatot, és próbáld újra.',
  'lists.template.delete.forbidden':
    'Ezt a sablont csak az törölheti, aki mentette, vagy a munkaterület rendszergazdája.',
  'lists.template.rename.label': 'A(z) „{name}” átnevezése',
  'lists.template.rename.title': 'Sablon átnevezése',
  'lists.template.rename.body':
    'A munkaterületen mindenki az új nevet látja. A sablon tartalma nem változik.',
  'lists.template.rename.submit': 'Sablon átnevezése',
  'lists.template.rename.saving': 'Sablon átnevezése folyamatban',
  'lists.template.rename.done': 'Új név: „{name}”.',
  'lists.template.rename.conflict':
    'A munkaterületeden már van „{name}” nevű sablon. Válassz másik nevet.',
  'lists.template.rename.toastFailed': 'A sablon átnevezése nem sikerült',
  'lists.template.rename.failed':
    'A sablon átnevezése nem sikerült. Ellenőrizd a kapcsolatot, és próbáld újra.',
  'lists.template.rename.forbidden':
    'Ezt a sablont csak az nevezheti át, aki mentette, vagy a munkaterület rendszergazdája.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Nincs hozzárendelve',
  'lists.toast.listRemoved': 'Lista eltávolítva',
  'lists.toast.listRemoveFailed': 'A lista nem lett eltávolítva',
  'lists.toast.itemRemoved': 'Elem eltávolítva',
  'lists.toast.itemRemoveFailed': 'Az elem nem lett eltávolítva',
  'lists.toast.reset': 'Lista visszaállítva',
  'lists.toast.resetBody': 'Minden pipa lekerült, készen a következő útra.',
  'lists.toast.resetFailed': 'A lista nem lett visszaállítva',
  'lists.toast.tickFailed': 'A pipa nem lett elmentve',
  'lists.toast.tickFailedBody': 'Az elem visszaállt úgy, ahogy volt.',
  'lists.toast.tickPartlyFailedBody':
    'Csak néhány elem lett elmentve. A többi olyan, amilyen volt.',
  'lists.toast.assignFailed': 'A hozzárendelés nem lett elmentve',
  'lists.toast.orderFailed': 'Az új sorrend nem lett elmentve',
  'lists.toast.orderFailedBody': 'A lista visszaállt úgy, ahogy volt.',
  'lists.filter.todo': 'Még hátravan',
  'lists.filter.done': 'Kész',
  'lists.scope.all': 'Minden lista',
  'lists.scope.shared': 'Közös',
  'lists.scope.mine': 'Sajátom',
  'lists.empty.mine.title': 'Még nincs saját listád',
  'lists.empty.shared.title': 'Még nincs közös lista',
  'lists.empty.mine.body':
    'A saját listádat csak te pipálod ki — jó arra, amit senki másnak nem kell látnia.',
  'lists.empty.shared.body':
    'A közös listát bárki kipipálhatja, így nem tesz be két ember ugyanolyan adaptert.',
  'lists.remove.list': 'Lista eltávolítása',
  'lists.remove.item': 'Elem eltávolítása',
  'lists.remove.itemBody': 'Lekerül erről a listáról. Semmi más nem változik.',
  'lists.menu.editList': 'Lista szerkesztése…',
  'lists.menu.tickAll': 'Mindet kipipálom',
  'lists.menu.untickAll': 'Minden pipa levétele',
  'lists.menu.reset': 'Visszaállítás a következő útra',
  'lists.menu.dragOrderLong': 'Átváltás olyan sorrendre, amit húzhatsz',
  'lists.menu.groupAgain': 'Újra csoportokban',
  'lists.menu.dragOrder': 'Átváltás húzható sorrendre',
  'lists.menu.groupByCategory': 'Megjelenítés csoportokban',
  'lists.weight.packed': '{weight} bepakolva',
  'lists.weight.packedOver': '{weight} bepakolva — a határ felett',
  'lists.weight.packedOf': '{weight} bepakolva a megengedett {limit}-ból',
  'lists.weight.packedOfOver':
    '{weight} bepakolva a megengedett {limit}-ból — a határ felett',
  'lists.progress.ticked': '{total} közül {done} kipipálva',
  'lists.items.empty.title': 'Ez a lista üres',
  'lists.items.empty.body':
    'Írd be elsőként azt, amit nem szabad elfelejtened — a lenti mező a leggyorsabb.',
  'lists.items.doneEmpty.title': 'Még semmi sincs kipipálva',
  'lists.items.doneEmpty.body': 'Pipálj ki valamit, és itt megjelenik.',
  'lists.items.todoEmpty.title': 'Itt minden készen van',
  'lists.items.todoEmpty.body':
    'Ezen a listán minden elem ki van pipálva. Váltsd át erre: „{label}”, és látod őket.',
  'lists.category.other': 'Minden egyéb',
  'lists.group.add': 'Csoport hozzáadása',
  'lists.group.addAria': 'Csoport hozzáadása ehhez: {list}',
  'lists.group.dialog.addTitle': 'Csoport hozzáadása',
  'lists.group.field.name': 'Csoport neve',
  'lists.group.field.namePlaceholder': 'Ruházat',
  'lists.group.error.name': 'A csoportnév 1–60 karakter hosszú.',
  'lists.group.error.duplicate': 'Ezen a listán már van ilyen nevű csoport.',
  'lists.group.error.ceiling': 'Egy listán legfeljebb {max} csoport lehet.',
  'lists.item.error.ceiling': 'Egy listán legfeljebb {max} tétel lehet.',
  'lists.group.toast.added': 'Csoport hozzáadva',
  'lists.group.toast.addFailed': 'A csoportot nem sikerült hozzáadni.',
  'lists.group.toast.addFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.dialog.renameTitle': 'A csoport átnevezése',
  'lists.group.dialog.save': 'Név mentése',
  'lists.group.menu.rename': 'Csoport átnevezése…',
  'lists.group.menu.delete': 'Csoport törlése',
  'lists.group.menu.up': 'Mozgatás fel',
  'lists.group.menu.down': 'Mozgatás le',
  'lists.group.menu.tickAll': 'Mindet kipipálom ebben a csoportban',
  'lists.group.menu.untickAll': 'Minden pipa levétele ebben a csoportban',
  'lists.group.toast.moved':
    'A(z) {name} csoport helye most: {position}/{total}',
  'lists.group.toast.reorderFailed':
    'A sorrendet nem sikerült menteni. A csoportok a korábbi helyükön maradtak.',
  'lists.group.toast.reorderFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.toggle': 'Tételek itt: {name}',
  'lists.starter.action': 'A kezdőcsomag hozzáadása',
  'lists.starter.preview': {
    one: 'Okmányok, ruházat, tisztálkodás, technika és egészség. Indulásként: {count} tétel.',
    other:
      'Okmányok, ruházat, tisztálkodás, technika és egészség. Indulásként: {count} tétel.',
  },
  'lists.starter.toast': 'A kezdőcsomag hozzáadva',
  'lists.starter.failed':
    'A kezdőcsomag nem lett hozzáadva. Semmi sem változott.',
  'lists.starter.group.documents': 'Okmányok',
  'lists.starter.group.clothing': 'Ruházat',
  'lists.starter.group.toiletries': 'Tisztálkodás',
  'lists.starter.group.tech': 'Technika',
  'lists.starter.group.health': 'Egészség',
  'lists.starter.item.passport': 'Útlevél vagy személyi igazolvány',
  'lists.starter.item.insurance': 'Utazási biztosítás',
  'lists.starter.item.tickets': 'Jegyek és foglalások',
  'lists.starter.item.cards': 'Bankkártyák és készpénz',
  'lists.starter.item.tshirts': 'Pólók',
  'lists.starter.item.underwear': 'Fehérnemű és zokni',
  'lists.starter.item.jacket': 'Dzseki',
  'lists.starter.item.shoes': 'Kényelmes cipő',
  'lists.starter.item.toothbrush': 'Fogkefe és fogkrém',
  'lists.starter.item.shampoo': 'Sampon és szappan',
  'lists.starter.item.deodorant': 'Dezodor',
  'lists.starter.item.sunscreen': 'Napozókrém',
  'lists.starter.item.charger': 'Telefontöltő',
  'lists.starter.item.powerbank': 'Powerbank',
  'lists.starter.item.adapter': 'Csatlakozóadapter',
  'lists.starter.item.headphones': 'Fejhallgató',
  'lists.starter.item.medication': 'Vényköteles gyógyszer',
  'lists.starter.item.firstAid': 'Elsősegély-csomag',
  'lists.starter.item.painkillers': 'Fájdalomcsillapító',
  'lists.starter.item.sanitizer': 'Kézfertőtlenítő',
  'lists.group.remove.title': 'Törli ezt: „{name}”?',
  'lists.group.remove.confirm': 'Csoport törlése',
  'lists.group.remove.body': {
    one: 'A benne lévő {count} tétel a listán marad, csoport nélkül.',
    other: 'A benne lévő {count} tétel a listán marad, csoport nélkül.',
  },
  'lists.group.remove.bodyEmpty': 'Nincs benne semmi.',
  'lists.group.toast.renamed': 'Csoport átnevezve',
  'lists.group.toast.removed': 'Csoport törölve',
  'lists.group.toast.renameFailed':
    'Az új nevet nem sikerült menteni. A csoport megtartja a régi nevét.',
  'lists.group.toast.renameFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.toast.removeFailed':
    'A csoportot nem sikerült törölni. A tételei ott vannak, ahol voltak.',
  'lists.group.toast.removeFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.legacy.body':
    'Ezeket a címsorokat még nem lehet átnevezni vagy törölni.',
  'lists.group.legacy.action': 'Legyenek csoportok',
  'lists.group.legacy.actionAria':
    'A(z) {list} címsorainak csoporttá alakítása',
  'lists.group.legacy.done':
    'Mostantól átnevezheti, törölheti és összecsukhatja őket, tételeket mozgathat közöttük, és megadhatja, ki pakolja be őket.',
  'lists.group.people.title': 'Ki pakolja',
  'lists.group.people.done': 'Kész',
  'lists.group.peopleAria':
    'Válassza ki, ki pakolja be a(z) {name} csoportot, most: {people}',
  'lists.group.peopleNone': 'Még senki',
  'lists.group.toast.peopleSaved': 'Elmentve, ki pakolja a(z) {name} csoportot',
  'lists.group.toast.peopleFailed':
    'Nem sikerült menteni, ki pakolja. Semmi nem változott.',
  'lists.group.toast.peopleFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.legacy.ceiling':
    'A már meglévő csoportokkal együtt ezek átlépnék a(z) {max} csoportos korlátot.',
  'lists.group.legacy.failed':
    'A címsorokat nem sikerült átalakítani. Semmi sem változott.',
  'lists.group.legacy.failedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.empty': 'Ebben a csoportban még nincs semmi',
  'lists.group.toast.itemAdded': 'Hozzáadva: {name}',
  'lists.item.menu.moveTo': 'Áthelyezés…',
  'lists.item.moveTo.title': '„{name}” áthelyezése ide',
  'lists.item.toast.moved': '„{item}” átkerült ide: {group}',
  'lists.item.toast.movedOut': '„{item}” átkerült ide: „Minden egyéb”',
  'lists.item.toast.moveFailed':
    'Az áthelyezést nem sikerült menteni. A tétel visszakerült a helyére.',
  'lists.item.toast.moveFailedBody': 'Próbáld újra egy pillanat múlva.',
  'lists.group.addItem': 'Tétel hozzáadása ehhez: {name}',
  'lists.item.field.group': 'Csoport',
  'lists.item.field.groupHint':
    'Nem kötelező. A csoport nélküli tételek a „Minden más” alá kerülnek.',
  'lists.item.field.groupNone': 'Nincs csoport',
  'lists.item.field.groupLegacy':
    'Most a(z) „{heading}” alatt van, amely még nem csoport.',
  'lists.items.empty.viewerBody':
    'Ehhez a listához még nem adtak hozzá semmit.',
  'lists.dnd.fallbackName': 'ezt az elemet',
  'lists.dnd.picked': '{name} felvéve.',
  'lists.dnd.dropped': '{name} letéve. Az új sorrend mentése folyamatban.',
  'lists.dnd.cancelled': 'Megszakítva. A sorrend változatlan.',
  'lists.menu.editItem': 'Elem szerkesztése…',
  'lists.quickAdd.placeholder': 'Írj be egy elemet, és nyomj Entert',
  'lists.quickAdd.aria': 'Elem hozzáadása ehhez a listához',
  'lists.quickAdd.detailsHint': 'Hozzáadás súllyal, csoporttal vagy felelőssel',
  'lists.quickAdd.detailsAria': 'Elem hozzáadása minden részletével',
  'lists.show': 'Megjelenítés',
  'lists.priority.high': 'Magas',
  'lists.action.add': 'Hozzáadás',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} elem',
    other: '{count} elem',
  },
  'lists.template.copiedIn': {
    one: '{count} elem átmásolva, kipipálásra készen.',
    other: '{count} elem átmásolva, kipipálásra készen.',
  },
  'lists.remove.listBody': {
    one: 'A lista és a {count} eleme lekerül erről az útról. Az elmentett sablonok érintetlenek.',
    other:
      'A lista és a {count} eleme lekerül erről az útról. Az elmentett sablonok érintetlenek.',
  },

  'lists.item.dialog.body':
    'A néven kívül minden elhagyható — a súlytól lesz valós a csomag összsúlya, a csoport pedig címsor alá teszi a tételt.',
  'lists.template.dialogBody':
    'A sablon egy lista, amelyet a munkaterületed megőrzött. Alkalmazásakor új listaként másolódik erre az útra — az eredeti érintetlen marad.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Eltávolítod ezt: „{name}”?',
  actionsFor: 'Műveletek ehhez: {name}',
  'lists.dnd.reorder': '{name} átrendezése',
  'lists.action.untickItem': '{name} pipájának levétele',
  'lists.action.tickOffItem': '{name} kipipálása',
  'lists.item.assignAria': '{name} odaadása valakinek',
  'lists.item.reassignAria': '{item} {owner} feladata — add oda másnak',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Adj ennek a foglalásnak nevet, amit egy listában felismersz.',
  'error.titleLong': 'A név maradjon 160 karakter alatt.',
  'book.error.required': 'Ebből a foglalásból hiányzik: {field}.',
  'book.error.timeNeedsDate': 'Egy időponthoz kell a nap is, amire esik.',
  'book.error.endTimeNeedsDate':
    'A befejezés időpontjához kell a nap is, amire esik.',
  'book.error.endsBeforeStart': 'Ez előbb ér véget, mint ahogy elkezdődik.',
  'book.fieldName.checkInDay': 'bejelentkezés napja',
  'book.fieldName.checkOutDay': 'kijelentkezés napja',
  'book.stay.pickDay': 'Válassz napot',
  'book.stay.nights': {
    one: '{count} éjszaka',
    other: '{count} éjszaka',
  },
  'book.stay.range': '{from} – {to}',
  'book.stay.label': 'Szállás',
  'book.remove.keepsNights':
    'Az éjszakák az utazásban maradnak. Csak a foglalás kerül törlésre.',
  'book.menu.removeWithStay': 'Foglalás és szállás eltávolítása',
  'book.removeStay.body':
    'A foglalás és az általa fizetett éjszakák is eltávolításra kerülnek.',
  'book.toast.stayRemoved': 'Foglalás és szállás eltávolítva',
  'book.error.endTimeBeforeStart': 'A befejezés időpontja korábbi a kezdésnél.',
  'book.error.guests': 'A személyek száma egész szám legyen, legfeljebb 1000.',
  'error.price': 'Ezt az összeget nem tudjuk értelmezni.',
  'book.error.url':
    'A hivatkozásnak http:// vagy https:// előtaggal kell kezdődnie.',
  'book.error.confirmationLong':
    'Ez a visszaigazolási szám túl hosszú ahhoz, hogy eltároljuk.',
  'book.error.stopGone': 'Ez a megálló már nem szerepel ezen az úton.',
  'book.ledger.unlinked':
    'A foglalás költségsora az út költségei között marad, de már nem kapcsolódik a foglaláshoz.',
  'book.ledger.updated': 'A foglalás költségsora {money} összegre módosul.',
  'book.ledger.needsDate':
    'Adjon dátumot a foglalásnak, és a költsége bekerül az út költségei közé.',
  'book.ledger.added': 'Az út költségeihez {money} összegű sor kerül.',
  'book.fieldName.provider': 'szolgáltató',
  'book.fieldName.location': 'helyszín',
  'book.fieldName.confirmationNumber': 'visszaigazolási szám',
  'book.fieldName.link': 'hivatkozás',
  'book.fieldName.date': 'dátum',
  'book.fieldName.time': 'időpont',
  'book.fieldName.endDate': 'befejezés dátuma',
  'book.fieldName.endTime': 'befejezés időpontja',
  'book.fieldName.guests': 'személyek száma',
  'book.fieldName.price': 'ár',
  'book.fieldName.stop': 'megálló',
  'book.field.stop': 'Kapcsolt megálló',
  'book.field.stopHint': 'A terv melyik megállójához tartozik ez a foglalás.',
  'book.field.stopHintEmpty':
    'Előbb adj egy helyet valamelyik naphoz, utána köthető hozzá ez a foglalás',
  'book.field.stopPlaceholder': 'Nincs megállóhoz kötve',
  'book.field.stopSearch': 'Keresés megállók és napok között',
  'book.field.stopEmpty': 'Nincs találat a megállók közt',
  'book.ledger.splitStale.title': 'Mentve, de a megosztás már nem jön ki',
  'book.ledger.splitStale.body':
    'A foglalás és az új ára mentve lett, de a költségtétel megosztása nem tudta követni az új végösszeget. Nyisd meg a tételt a Költségeknél, és javítsd a megosztást.',
  'book.action.done': 'Kész',
  'book.copyConfirmation': '{title} visszaigazolási száma',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Repülés',
  'transports.mode.train': 'Vonat',
  'transports.mode.bus': 'Busz',
  'transports.mode.ferry': 'Komp',
  'transports.mode.car': 'Autó',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Közösségi közlekedés',
  'transports.mode.metro': 'Metró',
  'transports.mode.tram': 'Villamos',
  'transports.mode.bike': 'Kerékpár',
  'transports.mode.walk': 'Gyalog',
  'transports.mode.other': 'Egyéb',
  'transports.mode.fallback': 'Út',
  'transports.rank.earliest': 'Legkorábbi érkezés',
  'transports.rank.fewestChanges': 'Legkevesebb átszállás',
  'transports.connection.findStop': 'Keress megállót',
  'transports.connection.findStopSearch': 'BUD, Keleti, Budapest…',
  'transports.connection.findStopEmpty':
    'Ilyen nevű megálló nincs a katalógusban.',
  'transports.connection.hideStops': 'Megállók elrejtése',
  'transports.connection.seeStops': 'Megállók mutatása',
  'transports.connection.saving': 'Mentem a kapcsolatot',
  'transports.connection.use': 'Ezt választom',
  'transports.connection.onFoot': 'Gyalog',
  'transports.connection.service': 'Járat',
  'transports.connection.direct': 'közvetlen',
  'transports.connection.changes': {
    one: '{changes} átszállás',
    other: '{changes} átszállás',
  },
  'transports.connection.tooLong':
    'Ennek a kapcsolatnak több mint {max} szakasza van, több, mint amennyi egy utazásrekordba fér. Keress rövidebb szakaszt, a többit külön írd fel.',
  'transports.connection.refusal.ceiling':
    'Ebben a hónapban nincs több keresés',
  'transports.connection.refusal.unconfigured':
    'A kapcsolatkeresés ki van kapcsolva ezen a telepítésen',
  'transports.connection.refusal.provider':
    'A menetrendszolgáltatás nem válaszolt',
  'transports.connection.refusal.plan':
    'A kapcsolatkeresés nem része ennek a csomagnak',
  'transports.connection.refusal.planBody':
    'Válts csomagot, hogy az utazáson belülről kereshess a menetrendekben. Egy szakasz kézzel is rögzíthető.',
  'transports.connection.refusal.ceilingBody':
    'A havi {ceiling} keret elfogyott, és a következő hónap elsején újul meg. Egy szakasz kézzel is rögzíthető.',
  'transports.connection.refusal.unconfiguredBody':
    'Itt nincs beállítva menetrendszolgáltatás, így semmi nem lett lekérdezve. Rögzítsd a szakaszt kézzel.',
  'transports.connection.refusal.providerBody':
    'Nem jött vissza semmi megjeleníthető. Próbáld újra egy pillanat múlva, vagy rögzítsd a szakaszt kézzel.',
  'transports.connection.invitation':
    'Két megálló és egy dátum, és a menetrend válaszol. Semmi sem mentődik, amíg nem választasz.',
  'transports.connection.empty':
    'Azon a napon nem találtunk kapcsolatot a két megálló között. Próbálj szomszédos állomást, vagy bővítsd a szűrőt.',
  'transports.connection.credit': 'Menetrendi adatok forrása:',
  'transports.connection.searchFailed': 'A keresés nem futott le',
  'transports.connection.searchFailedBody': 'Próbáld újra egy pillanat múlva.',
  'transports.connection.saved': 'Kapcsolat mentve',
  'transports.connection.replaced': 'Útvonal lecserélve',
  'transports.connection.replacedBody':
    'A foglalási kód és az ülés érintetlen marad.',
  'transports.connection.saveFailed': 'A kapcsolat nem mentődött',
  'transports.connection.saveError': 'Ez nem mentődött',
  'transports.connection.fromHint':
    'Válassz megállót — a menetrendet arról kérdezed, hol, nem arról, hogy hívják.',
  'transports.connection.toHint': 'Válassz megállót a katalógusból.',
  'transports.connection.timeHint':
    'A menetrend a következő indulásokkal válaszol, ez dönti el, melyekkel.',
  'transports.connection.onlyModes': 'Csak ezek a módok',
  'transports.connection.searching': 'Keresek a menetrendben',
  'transports.connection.search': 'Kapcsolatok keresése',
  'transports.connection.title': '{from} — {to}',
  'transports.status.idea': 'Ötlet',
  'transports.status.pending': 'Várakozik',
  'transports.status.confirmed': 'Megerősítve',
  'transports.status.completed': 'Kész',
  'transports.status.cancelled': 'Lemondva',
  'transports.end.fromAirport': 'Indulási repülőtér',
  'transports.end.toAirport': 'Érkezési repülőtér',
  'transports.end.fromPort': 'Indulási kikötő',
  'transports.end.toPort': 'Érkezési kikötő',
  'transports.end.fromStation': 'Indulási állomás',
  'transports.end.toStation': 'Érkezési állomás',
  'transports.end.from': 'Honnan',
  'transports.end.to': 'Hová',
  'transports.end.pickUp': 'Átvétel',
  'transports.end.dropOff': 'Leadás',
  'transports.end.departureDay': 'Indulás napja',
  'transports.end.arrivalDay': 'Érkezés napja',
  'transports.end.pickUpDay': 'Átvétel napja',
  'transports.end.returnDay': 'Leadás napja',
  'transports.dayNumber': '{n}. nap',
  'transports.error.titleEmpty':
    'Adj ennek az útnak nevet, amit egy listában felismersz.',
  'transports.error.date': 'A dátumot ÉÉÉÉ-HH-NN alakban írjuk.',
  'transports.error.time': 'Az időt ÓÓ:PP alakban, 24 órás formában írjuk.',
  'transports.error.departureNeedsDate':
    'Az indulás időpontjához kell a nap is, amire esik.',
  'transports.error.arrivalNeedsDate':
    'Az érkezés időpontjához kell a nap is, amire esik.',
  'transports.error.code': 'A kód 2-től 8 betű vagy számjegy.',
  'transports.error.distance':
    'A távolság kilométerben megadott szám, legfeljebb 100 000.',
  'transports.error.arrivesBeforeDeparts':
    'Ez az út előbb érkezik meg, mint ahogy elindul.',
  'transports.error.timingHint':
    'Tolj el az egyik időpontot, hogy az út valóban elérhető legyen.',
  'transports.error.arrivalDayBeforeDeparture':
    'Az érkezés napja megelőzi az indulás napját.',
  'transports.error.returnDayBeforePickUp':
    'A leadás napja megelőzi az átvétel napját.',
  'transports.field.noDay': 'Még nincs nap',
  'transports.fill.legend': 'Hogyan töltse ki',
  'transports.fill.manual': 'Írja be maga',
  'transports.fill.searchAgain': 'Keresés újra',
  'transports.fill.search': 'Csatlakozások keresése',
  'transports.chain.unsplit': 'Legyen újra egyetlen utazás',
  'transports.field.arrivalDayHint':
    'Az az utazás, amelyik másnap reggel érkezik, itt mondja meg.',
  'transports.chain.splitHint':
    'Átszállás útközben? Rögzítse minden részét saját járatszámmal, vágánnyal, hellyel és időpontokkal.',
  'transports.chain.split': 'Szakaszokra bontás',
  'transports.chain.stopNumber': '{n}. megálló',
  'transports.chain.change': '{n}. átszállás',
  'transports.chain.removeStation': '{label} eltávolítása',
  'transports.chain.findStation': 'Keress repteret vagy állomást',
  'transports.chain.findStationFor':
    'Keress repteret vagy állomást ehhez: {label}',
  'transports.chain.findPlaceholder': 'BUD, Liszt Ferenc, Budapest…',
  'transports.chain.findEmpty': 'Nincs találat — írd be lent a megállót magad.',
  'transports.chain.stopLabel': 'Megálló',
  'transports.chain.stopPlaceholder': 'Budapest Keleti',
  'transports.chain.timezoneHint': 'Melyik óra szerint jár ez a megálló',
  'transports.chain.timezoneAt': 'Időzóna itt: {label}',
  'transports.chain.timezonePlaceholder': 'Nincs megadva',
  'transports.chain.timezoneSearch': 'Tokió, Lisszabon, UTC…',
  'transports.chain.acrossClocks': '{gap} két óra között',
  'transports.chain.addStopAfter': 'Megálló hozzáadása {label} után',
  'transports.chain.servicePlaceholder': 'IC 604 Kékes',
  'transports.chain.leaves': 'Indul innen: {label}',
  'transports.chain.reaches': 'Érkezik ide: {label}',
  'transports.chain.dayOfLeg': '{n}. szakasz {label}',
  'transports.chain.formError': 'Ez a lánc nem menthető',
  'transports.chain.atCap':
    'Egy lánc legfeljebb {max} szakaszt fog — ez arra korlát, mennyit bír egy mentés, nem arra, hány átszállása lehet egy útnak.',
  'transports.chain.hint':
    'Adj hozzá megállót bármelyik szakaszhoz, ha vonatot cserélsz; minden szakasz megtartja a saját járatszámát, vágányát és ülését.',
  'transports.field.timezone': 'Időzóna',
  'transports.field.platform': 'Vágány',
  'transports.chain.legNumber': '{n}. szakasz',
  'transports.chain.platform': '{value}. vágány',
  'transports.chain.seat': '{value}. ülés',
  'transports.chain.error.stopName':
    'Minden megállónak kell név — itt száll át.',
  'transports.chain.error.stopNameLong':
    'A megálló neve legyen 200 karakternél rövidebb.',
  'transports.chain.error.timezone': 'Válasszon időzónát a listából.',
  'transports.chain.error.tooManyLegs':
    'Egy lánc legfeljebb {max} szakaszt tartalmaz.',
  'transports.bookingRefFor': '{title} foglalási száma',
  'transports.doorToDoor': 'Ez {gap} háztól házig.',
  'transports.title.fromTo': '{operator} {from}–{to}',
  'transports.title.from': '{operator} {from}-ból',
  'transports.title.to': '{operator} {to}-ba',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Nincs mit összehasonlítani',
  'transports.junction.unknown.detail':
    'Add meg mindkét útnál a dátumot és az időt, és ezt az átszállást ellenőrizzük neked.',
  'transports.junction.impossible.headline':
    '{gap}-cal az előző út megérkezése előtt indul',
  'transports.junction.impossible.detail':
    'A(z) „{to}” elindul, mielőtt a(z) „{from}” megérkezik, így nem érhető el mindkettő. Tolj el az egyiket.',
  'transports.junction.tight.headline': '{gap} az átszállásra',
  'transports.junction.tight.detail':
    'A(z) {mode} általában körülbelül {required} igényel. Ez szoros.',
  'transports.junction.tight.detailAt':
    'A(z) {mode} {place} esetében általában körülbelül {required} igényel. Ez szoros.',
  'transports.junction.ok.headline': '{gap} közte',
  'transports.junction.ok.detail':
    '{landing} a megérkezés, de a következő út {boarding} felől indul — át kell érned.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Jegyzet megosztva',
  'collab.note.toast.sharedBody': 'Az úton mindenki látja már.',
  'collab.note.toast.shareFailed': 'A jegyzet nem lett megosztva',
  'collab.note.toast.updated': 'Jegyzet frissítve',
  'collab.note.toast.updateFailed': 'A jegyzet nem lett frissítve',
  'collab.note.dialog.editTitle': 'Ennek a jegyzetnek a szerkesztése',
  'collab.note.dialog.addTitle': 'Új közös jegyzet',
  'collab.note.dialog.body':
    'Étteremajánlók, vízumszabályok, a bejárati kód — minden, amire az egész útnak emlékeznie kell, egy helyen.',
  'collab.note.field.title': 'Cím',
  'collab.note.field.titlePlaceholder': 'Bejárati kód',
  'collab.note.field.body': 'Jegyzet',
  'collab.note.field.bodyPlaceholder':
    '4821, aztán a kettőskereszt. A kulcsszekrény az ajtótól balra van.',
  'collab.note.field.categoryHint':
    'Egy szűrő alá csoportosítja a táblát. Nem kötelező.',
  'collab.note.field.categoryPlaceholder': 'Szervezés',
  'collab.note.field.pin': 'Kitűzés a tábla tetejére',
  'collab.note.field.pinHint':
    'A kitűzött jegyzetek elöl állnak, bármi kerül még oda.',
  'collab.note.action.saving': 'Jegyzet mentése folyamatban',
  'collab.note.action.save': 'Jegyzet mentése',
  'collab.note.action.share': 'Jegyzet megosztása',
  'collab.poll.toast.opened': 'Szavazás megnyitva',
  'collab.poll.toast.openedBody': 'Az úton mindenki szavazhat már.',
  'collab.poll.toast.openFailed': 'A szavazás nem lett megnyitva',
  'collab.poll.dialog.addTitle': 'Új szavazás',
  'collab.poll.field.question': 'Kérdés',
  'collab.poll.field.questionPlaceholder': 'Hol eszünk az utolsó este?',
  'collab.poll.field.optionsLegend': 'Válaszok',
  'collab.poll.field.option': 'Válasz {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Még egy válasz',
  'collab.poll.action.addOption': 'Válasz hozzáadása',
  'collab.poll.action.removeOption': 'Válasz eltávolítása {n}',
  'collab.poll.field.multi': 'Több is választható legyen',
  'collab.poll.field.multiHint':
    'Kikapcsolva fejenként egy szavazat, és a véleményváltás átviszi.',
  'collab.poll.action.opening': 'Szavazás megnyitása folyamatban',
  'collab.poll.action.open': 'Szavazás megnyitása',
  'collab.poll.error.tooFew':
    'Egy szavazáshoz legalább két dolog kell, amiből választani lehet.',
  'collab.poll.error.duplicate':
    'Két válasz ugyanazt mondja. Adj mindegyiknek külön megfogalmazást.',
  'collab.presence.viewingNow': 'nézi éppen',
  'collab.presence.unnamed': 'Névtelen tag',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} nyitott lap',
    other: '{name} — {count} nyitott lap',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Egyetértek',
  'collab.reaction.love': 'Imádom',
  'collab.reaction.funny': 'Vicces',
  'collab.reaction.celebrate': 'Ünnepeljünk',
  'collab.reaction.thanks': 'Köszönöm',
  'collab.reaction.looking': 'Nézem',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, veled együtt',
  'collab.thread.today': 'Ma',
  'collab.thread.emptyBody':
    'Az utazás minden résztvevője egy közös beszélgetést használ. Az itt hozott döntések az utazásnál maradnak, nem szóródnak szét csoportos csevegésekben.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Kezdd el a beszélgetést',
  'collab.thread.loadOlder': 'Korábbi üzenetek betöltése',
  'collab.thread.loadingOlder': 'Korábbi üzenetek betöltése folyamatban',
  'collab.thread.loadOlderFailed': 'A korábbi üzenetek nem töltődtek be',
  'collab.thread.retry': 'Újrapróbálás',
  'collab.thread.start': 'Itt kezdődik a beszélgetés',
  'collab.thread.loadedEarlier': {
    one: '{earlier} korábbi üzenet betöltve',
    other: '{earlier} korábbi üzenet betöltve',
  },
  'collab.thread.newFrom': '{name} új üzenetet küldött',
  'collab.thread.newMany': {
    one: '{new} új üzenet',
    other: '{new} új üzenet',
  },
  'collab.toast.reactionFailed': 'A reakció nem lett elmentve',
  'collab.toast.messageDeleted': 'Üzenet törölve',
  'collab.toast.deleteFailed': 'Az üzenet nem lett törölve',
  'collab.toast.notSent': 'Nem ment el',
  'collab.toast.notSentBody':
    'Az üzenetet nem sikerült elküldeni. Próbáld újra egy pillanat múlva.',
  'collab.toast.messageUpdated': 'Üzenet frissítve',
  'collab.toast.editFailed': 'A módosítás nem lett elmentve',
  'collab.message.deleteTitle': 'Törlöd ezt az üzenetet?',
  'collab.message.deleteBody':
    'A szöveg eltűnik a beszélgetésből. A rá adott válaszok a helyükön maradnak.',
  'collab.message.delete': 'Üzenet törlése',
  'collab.message.reply': 'Válasz',
  'collab.message.menuEdit': 'Üzenet szerkesztése…',
  'collab.message.react': 'Reagálás erre az üzenetre',
  'collab.message.edited': 'szerkesztve',
  'collab.message.actionsFor': 'Műveletek {name} üzenetéhez',
  'collab.compose.editingYours': 'A saját üzenetedet szerkeszted',
  'collab.compose.replyingTo': 'Válasz neki: {name}',
  'collab.compose.cancelReply': 'Válasz megszakítása',
  'collab.compose.cancelEdit': 'Szerkesztés megszakítása',
  'collab.compose.placeholder': 'Írj az útnak',
  'collab.compose.placeholderText': 'Írj valamit a csoportnak…',
  'collab.compose.editPlaceholder': 'A saját üzeneted szerkesztése',
  'collab.compose.editPlaceholderText': 'Változtasd meg, amit mondtál…',
  'collab.compose.send': 'Üzenet küldése',
  'collab.compose.savingEdit': 'Módosítás mentése folyamatban',
  'collab.compose.save': 'Mentés',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Az Enter elküldi az üzenetet, a Shift és Enter új sort kezd.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Az Escape megnyomásával megszakíthatod.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch': 'Az üzenetet a küldés gombbal küldheted el.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Újrapróbálás',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'A módosításaid még a szövegmezőben vannak. Ellenőrizd a kapcsolatot, majd próbáld újra.',
  'collab.hint.sends': 'küld',
  'collab.hint.addsLine': 'új sort kezd',
  'collab.hint.cancels': 'megszakít',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Jegyzet eltávolítva',
  'collab.toast.noteRemoveFailed': 'A jegyzet nem lett eltávolítva',
  'collab.notes.empty.title': 'Nincsenek közös jegyzetek',
  'collab.notes.empty.body':
    'Étteremajánlók, vízumszabályok, a bejárati kód — minden, amire az egész útnak emlékeznie kell.',
  'collab.notes.empty.action': 'Írd meg az első jegyzetet',
  'collab.note.menu.edit': 'Jegyzet szerkesztése…',
  'collab.note.menu.unpin': 'Kitűzés levétele',
  'collab.note.menu.pin': 'Kitűzés a tetejére',
  'collab.note.remove': 'Jegyzet eltávolítása',
  'collab.note.removeBody': 'A jegyzet mindenki tábláján eltűnik az úton.',
  'collab.note.new': 'Új jegyzet',
  'collab.poll.toast.voteFailed': 'A szavazatod nem lett elmentve',
  'collab.poll.toast.voteFailedBody': 'A számolás nem változott.',
  'collab.poll.toast.closed': 'Szavazás lezárva',
  'collab.poll.toast.closeFailed': 'A szavazás nem lett lezárva',
  'collab.poll.toast.removed': 'Szavazás eltávolítva',
  'collab.poll.toast.removeFailed': 'A szavazás nem lett eltávolítva',
  'collab.polls.heading': 'Szavazások',
  'collab.polls.empty.title': 'Nincs nyitott szavazás',
  'collab.polls.empty.body':
    'Ha a csoport nem tud megegyezni egy étteremben, tegyétek szavazásra, és hagyjátok, hogy a válasz magától eldőljön.',
  'collab.polls.empty.action': 'Kérdezd meg a csoportot',
  'collab.poll.menu.close': 'Szavazás lezárása',
  'collab.poll.remove': 'Szavazás eltávolítása',
  'collab.poll.removeTitle': 'Eltávolítod ezt a szavazást?',
  'collab.poll.actionsFor': 'Műveletek a(z) „{question}” szavazáshoz',
  'collab.badge.pinned': 'Kitűzve',
  'collab.badge.closed': 'Lezárva',
  'collab.badge.open': 'Nyitva',
  'collab.badge.multi': 'Több is választható',
  'collab.badge.leading': 'Vezet',
  'collab.poll.removeBody': {
    one: 'A(z) „{question}” és a {count} szavazata mindenkinél eltűnik.',
    other: 'A(z) „{question}” és a {count} szavazata mindenkinél eltűnik.',
  },
  'collab.poll.result': {
    one: '{label} — {count} szavazatból {votes}',
    other: '{label} — {count} szavazatból {votes}',
  },
  'collab.poll.resultMine': {
    one: '{label} — {count} szavazatból {votes}, a tiéddel együtt',
    other: '{label} — {count} szavazatból {votes}, a tiéddel együtt',
  },
  'collab.poll.voteCount': {
    one: '{count} szavazat',
    other: '{count} szavazat',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'A fájlokat nem sikerült betölteni',
  'files.page.empty': 'Még nincsenek mellékletek',
  'files.page.summary': '{files} · {size} ezen az utazáson',
  'files.page.thisTrip': 'Ez az utazás',
  'files.page.workspaceStorage': 'A munkaterület tárhelye',
  'files.page.photosCaption': 'Az utazáshoz tartozó képek',
  'files.page.documents': 'Jegyek és nyugták',
  'files.page.documentsCaption':
    'Kéznél a határellenőrzéshez és a könyveléshez',
  'files.count.filtered': '{shown} / {total}',
  'files.storage.meter': '{used} / {limit}',
  'files.storage.meterUnlimited': '{used} a korlátlan tárhelyből',
  'files.storage.ofLimit': 'a(z) {limit} keretből',
  'files.storage.percentUsed': '{percent}% felhasználva',
  'files.storage.unlimited': 'korlátlan',
  'files.error.missingTripFile': 'Ez a fájl nem tartozik ehhez az utazáshoz.',
  'files.error.missingCopy': 'A fájl mentett példánya hiányzik.',
  'files.reject.empty': 'A(z) „{name}” üres, ezért nincs mit menteni.',
  'files.reject.tooLarge':
    'A(z) „{name}” mérete {size}. Egy fájl legfeljebb {limit} lehet.',
  'files.reject.unsupportedType':
    'A munkaterület nem támogatja a(z) „{name}” fájltípusát. Próbálkozz PDF-fel, képpel, dokumentummal vagy naptárfájllal.',
  'files.reject.quota':
    'A(z) „{name}” tárolásához {size} kell, de a csomagod {limit} keretéből csak {remaining} maradt. Törölj egy fájlt, vagy válts magasabb csomagra.',
  'files.count.attached': { one: '{count} fájl', other: '{count} fájl' },
  'files.kind.document': 'Dokumentum',
  'files.kind.photo': 'Fénykép',
  'files.kind.ticket': 'Jegy',
  'files.kind.receipt': 'Nyugta',
  'files.kind.map': 'Térkép',
  'files.kind.other': 'Egyéb',
  'files.kindChoice.ticket': 'Jegy vagy belépő',
  'files.kindChoice.map': 'Térkép vagy útvonal',
  'files.toast.removed': 'Fájl eltávolítva',
  'files.toast.removeFailed': 'A fájl nem lett eltávolítva',
  'files.toast.downloadFailed': 'A letöltés nem indult el',
  'files.toast.gone': 'Ez a fájl ezen a lapon már nem érhető el.',
  'files.toast.uploadFailed': 'A feltöltés nem sikerült. Próbáld újra.',
  'files.toast.updated': 'Fájl frissítve',
  'files.toast.updateFailed': 'A fájl nem lett frissítve',
  'files.storage.full': 'Ebben a munkaterületben elfogyott a tárhely',
  'files.storage.used':
    '{limit} helyből {used} foglalt. Törölj lentebb egy fájlt, vagy lépj feljebb egy csomagot, mielőtt bármi mást hozzáadnál.',
  'files.storage.perFile': 'egyenként legfeljebb {size}',
  'files.action.add': 'Fájlok hozzáadása',
  'files.action.choose': 'Fájlok kiválasztása',
  'files.action.upload': 'Fájlok feltöltése',
  'files.places.title': 'Helyek fájlja',
  'files.places.description':
    'Töltsd le az utazás helyeit GeoJSON vagy GPX formátumban. A GPX csak az érvényes koordinátájú helyeket tartalmazza; a GeoJSON minden helyet megőriz.',
  'files.places.action': 'Helyek letöltése (.geojson)',
  'files.places.gpxAction': 'Helyek letöltése (.gpx)',
  'files.places.gpxDone':
    'GPX letöltve. Érvényes koordináták nélkül kihagyott helyek: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX letöltve útpontok nélkül. Érvényes koordináták hiányában minden hely kimaradt: {formattedCount}.',
  'files.places.empty': 'Adj helyeket az utazáshoz a letöltéshez.',
  'files.places.error':
    'Nem sikerült előkészíteni a helyek fájlját. Próbáld újra.',
  'files.places.pending': 'Helyek fájljának előkészítése…',
  'files.places.done': 'Helyek fájlja letöltve.',
  'files.calendar.live.action': 'Frissülő naptárhivatkozás',
  'files.calendar.live.title': 'Frissülő naptárhivatkozás',
  'files.calendar.warning':
    'A hivatkozás birtokában bárki fiók nélkül elolvashatja az utazás helyeit, időpontjait, címeit és jegyzeteit. Óvd úgy, mint egy jelszót.',
  'files.calendar.enable.action': 'Hivatkozás létrehozása',
  'files.calendar.link.once':
    'Másold ki most - csak egyszer mutatjuk meg. Ha elveszíted, hozz létre új hivatkozást; a régi megszűnik működni.',
  'files.calendar.link.address': 'A hivatkozás címe',
  'files.calendar.link.copy': 'Hivatkozás másolása',
  'files.calendar.link.copied': 'Hivatkozás másolva',
  'files.calendar.link.copyFailed':
    'Nem sikerült másolni. Jelöld ki a címet és másold le kézzel.',
  'files.calendar.link.open': 'Megnyitás a naptáralkalmazásban',
  'files.calendar.link.google': 'Hozzáadás a Google Naptárhoz',
  'files.calendar.link.outlook': 'Hozzáadás az Outlookhoz',
  'files.calendar.link.done': 'Kész',
  'files.calendar.link.stays':
    'A visszaigazolási számok, árak és fájlok a planned.travelben maradnak.',
  'files.calendar.freshness':
    'A naptáralkalmazásokban a módosítás több óra, néha hosszabb idő után jelenik meg.',
  'files.calendar.state.on': 'A naptárhivatkozás be van kapcsolva',
  'files.calendar.state.lastFetched':
    'Egy naptár utoljára ekkor ellenőrizte a hivatkozást: {when}',
  'files.calendar.state.neverFetched': 'Még nem töltötték le',
  'files.calendar.rotate.action': 'Új hivatkozás létrehozása',
  'files.calendar.rotate.confirmTitle': 'Létrehozol egy új hivatkozást?',
  'files.calendar.rotate.confirmBody':
    'A régi hivatkozás most megszűnik működni. Az azt használó naptárak nem frissülnek, amíg meg nem adod nekik az új hivatkozást.',
  'files.calendar.rotate.busy': 'Új hivatkozás létrehozása…',
  'files.calendar.error.rotate':
    'Nem sikerült megerősíteni az új hivatkozás létrehozását. Az aktuális állapot alább látható; szükség esetén próbáld újra.',
  'files.calendar.rotate.confirm': 'Új hivatkozás létrehozása',
  'files.calendar.off.action': 'Kikapcsolás',
  'files.calendar.off.confirmTitle': 'Kikapcsolod ezt a naptárhivatkozást?',
  'files.calendar.off.confirmBody':
    'A hivatkozás azonnal leáll. A naptárak megtartják a már letöltött eseményeket, de nem frissítik őket.',
  'files.calendar.off.confirm': 'Kikapcsolás',
  'files.calendar.off.busy': 'Kikapcsolás…',
  'files.calendar.closeGuard.title': 'Bezárod a hivatkozás másolása nélkül?',
  'files.calendar.closeGuard.body':
    'Nem tudjuk újra megmutatni. Újat kell majd létrehoznod.',
  'files.calendar.closeGuard.confirm': 'Bezárás így is',
  'files.calendar.closeGuard.cancel': 'Maradjon nyitva',
  'files.calendar.error.enable':
    'Nem sikerült megerősíteni a hivatkozás létrehozását. Az aktuális állapot alább látható. Ha be van kapcsolva, de nem láttad, kapcsold ki és hozd létre újra.',
  'files.calendar.error.off':
    'Nem sikerült megerősíteni a kikapcsolást. Az aktuális állapot alább látható; szükség esetén próbáld újra.',
  'files.calendar.error.load':
    'Nem sikerült ellenőrizni az utazás naptárhivatkozását. Próbáld újra.',
  'files.calendar.retry': 'Újrapróbálás',
  'files.calendar.off.confirmBodyUnused':
    'Ezt a hivatkozást még nem használták. Most azonnal leáll.',
  'files.calendar.link.fallback':
    'Ha telefonon nem tudod hozzáadni, nyisd meg ezt az oldalt számítógépen.',
  'files.calendar.link.newTab': 'új lapon nyílik meg',
  'files.calendar.title': 'Naptár',
  'files.calendar.description':
    'Vidd át ezt az utazást a már használt naptáralkalmazásodba.',
  'files.calendar.download.action': 'Naptárfájl letöltése (.ics)',
  'files.calendar.download.hint':
    'Az utazás pillanatképe a jelenlegi állapotában. Nem frissül.',
  'files.calendar.undated':
    'Ennek az utazásnak még nincsenek dátumai, ezért csak a dátummal rendelkező foglalások és utak jelennek meg.',
  'files.calendar.download.error':
    'Nem sikerült előkészíteni a fájlt. Próbáld újra.',
  'files.calendar.timesNote':
    'Az időzónával rendelkező utak mindenhol ugyanabban a pillanatban jelennek meg. Minden más a tervezett óraidőben látszik, bárhol is van a naptárad.',
  'files.drop.active': 'Engedd el a feltöltéshez',
  'files.drop.pasteHint': 'beilleszt egy másolt képet vagy képernyőképet',
  'files.reject.blockedType':
    'A(z) „{name}” nem lett hozzáadva: az XML és a tömörített SVG fájlokat biztonsági okból nem tároljuk itt. Mentsd el PDF-ként vagy képként, és azt add hozzá helyette.',
  'files.drop.idle': 'Húzd ide a fájlokat',
  'files.empty.title': 'Nincsenek fájlok ezen az úton',
  'files.empty.body':
    'Minden, amit különben az utaskezelő pultnál kellene előkotornod a postafiókodból, itt van, ahhoz az úthoz csatolva, amiről szól.',
  'files.empty.hint':
    'Beszállókártyák, szállásvisszaigazolások, jegyek, biztosítási papírok és a nyugták, amik alátámasztják a kiadásaidat.',
  'files.heading': 'Csatolmányok',
  'files.tableCaption': 'Ehhez az úthoz csatolt fájlok',
  'files.menu.download': 'Letöltés',
  'files.menu.rename': 'Átnevezés és leírás…',
  'files.menu.remove': 'Fájl eltávolítása',
  'files.remove.body':
    'A fájl a tárhelyről is törlődik, nemcsak az útról, és {size} szabadul fel. Ez nem vonható vissza.',
  'files.queue.clear': 'Kész elemek eltakarítása',
  'files.column.file': 'Fájl',
  'files.column.size': 'Méret',
  'files.column.addedBy': 'Hozzáadta',
  'files.column.when': 'Mikor',
  'files.status.uploaded': 'Feltöltve',
  'files.status.failed': 'Sikertelen',
  'files.status.cancelled': 'Megszakítva',
  'files.status.uploading': 'Feltöltés folyamatban',
  'files.status.waiting': 'Várakozik',
  'files.error.nameEmpty': 'A fájlnak olyan név kell, ami alapján megtalálod.',
  'files.field.kindHint':
    'Eldönti, melyik szűrő alá kerül és milyen jelet kap.',
  'files.field.kindAria': 'A fájl fajtája',
  'files.field.description': 'Leírás',
  'files.field.descriptionPlaceholder':
    'Biztosítási kötvény — az egész társaságra szól, kárbejelentő a 2. oldalon.',
  'files.dialog.title': 'A fájl adatai',
  'files.action.saving': 'Fájl mentése folyamatban',
  'files.action.save': 'Adatok mentése',
  'files.queue.someFailed': {
    one: '{count} fájl nem töltődött fel. Az ok minden sorban ott van — a köteg többi részét ez nem érintette.',
    other:
      '{count} fájl nem töltődött fel. Az ok minden sorban ott van — a köteg többi részét ez nem érintette.',
  },

  'files.action.cancelUploadOf': '{name} feltöltésének megszakítása',
  'files.action.dismissOf': '{name} elrejtése',
  'files.status.downloadingOf': '{name} letöltése',
  'files.status.uploadingOf': '{name} feltöltése',
  'files.status.uploadingCount': {
    one: '{count} fájl feltöltése',
    other: '{count} fájl feltöltése',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - létrehozva: {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Az export elkészült: {title}',
  'files.export.email.body': {
    one: 'A(z) {title} exportja elkészült. {count} napig őrizzük meg.',
    other: 'A(z) {title} exportja elkészült. {count} napig őrizzük meg.',
  },
  'files.export.email.action': 'Ugrás az exporthoz',
  'files.export.email.text': '{body}\n\n{limit}\n\nUgrás az exporthoz: {url}',
  'files.export.limit': {
    one: 'Egy utazás a legújabb {count} exportot őrzi meg.',
    other: 'Egy utazás a legújabb {count} exportot őrzi meg.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Az utazás exportálása',
  'files.export.description':
    'Az utazás nyomtatható másolata: napok, megállók, foglalások, közlekedés és szállások. Add át annak, akinek nincs fiókja.',
  'files.export.kept': {
    one: 'Minden exportot {count} napig őrzünk meg.',
    other: 'Minden exportot {count} napig őrzünk meg.',
  },
  'files.export.empty.title': 'Még nincs export',
  'files.export.empty.body':
    'Készíts nyomtatható másolatot az utazásról, hogy elküldhesd annak, akinek nincs fiókja.',
  'files.export.empty.bodyViewer':
    'Az utazás tulajdonosa vagy szerkesztője készíthet egyet.',
  'files.export.format.pdf': 'PDF-fájl',
  'files.export.format.html': 'Nyomtatható oldal',
  'files.export.artifact': 'Utazás exportja, {date}',
  'files.export.download': 'Letöltés',
  'files.export.downloadLabelPdf': '{date} időpontban készült PDF letöltése',
  'files.export.downloadLabelHtml':
    '{date} időpontban készült nyomtatható oldal letöltése',
  'files.export.error.list': 'Az exportok listája nem töltődött be.',
  'files.export.retry': 'Próbáld újra',
  'files.export.error.missing':
    'Ezt az exportot már nem őrizzük. Exportáld újra az utazást.',
  'files.export.error.missingViewer': 'Ezt az exportot már nem őrizzük.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'A feltöltés megszakítva.',
  'files.error.badAnswer':
    'A kiszolgáló olyan választ küldött, amit ez a böngésző nem tudott elolvasni.',
  'files.error.connection':
    'A kapcsolat megszakadt feltöltés közben. Nézd meg a hálózatot, és próbáld újra.',
  'files.error.timeout': 'A feltöltés túllépte az időt. Próbáld újra.',
  'files.error.refused': 'A kiszolgáló elutasította a feltöltést ({status}).',
  'files.error.downloadShape':
    'A letöltés olyan formában jött vissza, amit nem tudtunk elmenteni.',
  'files.error.downloadFailed': 'A letöltés nem sikerült ({status}).',
  'files.toast.uploadedOne': 'Fájl feltöltve',
  'files.toast.uploadedManyBody': '{size} került hozzá ehhez az úthoz.',
  'files.toast.failedOne': 'Az a fájl nem töltődött fel',
  'files.toast.failedManyBody': 'A lenti sor mindegyiknél megmondja, miért.',
  'files.error.tooMany': {
    one: 'Egyszerre csak {count} fájl adható hozzá, ezért a(z) „{name}” kimaradt. Húzd be újra magában.',
    other:
      'Egyszerre csak {count} fájl adható hozzá, ezért a(z) „{name}” kimaradt. Húzd be újra magában.',
  },
  'files.toast.uploadedMany': {
    one: '{count} fájl feltöltve',
    other: '{count} fájl feltöltve',
  },
  'files.toast.failedMany': {
    one: '{count} fájl nem töltődött fel',
    other: '{count} fájl nem töltődött fel',
  },

  'files.export.request': 'Utazás exportálása',
  'files.export.includeReferences': 'Visszaigazoló kódok belefoglalása',
  'files.export.includeReferencesHint':
    'Ne jelölje be, ha a fájlt a munkaterületen kívüli személynek küldi.',
  'files.export.pending':
    'Az exportálás előkészítése folyamatban van. Elhagyhatja az oldalt; a kész fájl megjelenik a listában.',
  'files.export.slow':
    'Ez a szokásosnál tovább tart. A kész fájl itt jelenik meg. Ha nem, exportálja újra.',
  'files.export.refresh': 'Frissítés',
  'files.export.ready': 'Az exportálás elkészült',
  'files.export.quota': {
    one: 'A munkaterület havi {count} exportálási lehetősége elfogyott. A számláló {date} napján indul újra.',
    other:
      'A munkaterület havi {count} exportálási lehetősége elfogyott. A számláló {date} napján indul újra.',
  },
  'files.export.error.request': 'Az exportálás nem indult el',
  'files.export.error.requestBody':
    'Ez a kísérlet nem számított bele a keretbe. Próbálja újra később.',
  'files.export.doc.overview': 'Áttekintés',
  'files.export.doc.timezone': 'Időzóna',
  'files.export.doc.days': 'Napok',
  'files.export.doc.day': {
    one: '{count}. nap - {date}',
    other: '{count}. nap - {date}',
  },
  'files.export.doc.dayUndated': { one: '{count}. nap', other: '{count}. nap' },
  'files.export.doc.dayEmpty': 'Még nincs program.',
  'files.export.doc.reservations': 'Foglalások',
  'files.export.doc.transport': 'Közlekedés',
  'files.export.doc.reference': 'Visszaigazolás: {code}',
  'files.export.doc.route': '{from} - {to}',
  'files.export.doc.stays': 'Szállásaink',
  'files.export.doc.nights': {
    one: 'Éjszakák száma: {count}',
    other: 'Éjszakák száma: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Nem fér minden nap egy dokumentumba. Az első {count} nap látható.',
    other: 'Nem fér minden nap egy dokumentumba. Az első {count} nap látható.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Az első {count} elem látható az összesen {total} elemből.',
    other: 'Az első {count} elem látható az összesen {total} elemből.',
  },
  'files.export.notify': 'Kérek e-mailt, ha elkészült',
  'files.export.viewer':
    'Csak a tulajdonosok és szerkesztők készíthetnek exportot. A meglévőket letöltheted.',
  'files.export.jump': 'Ugrás az exportokhoz',
  'files.export.fromLink': 'A hivatkozásodból',
  'files.export.linkGone':
    'Ezt az exportot már nem őrizzük. Készíts újat alább.',
  'files.export.allowance': {
    one: 'Ebben a hónapban {used} export felhasználva a(z) {count} keretből',
    other: 'Ebben a hónapban {used} export felhasználva a(z) {count} keretből',
  },
  'files.export.allowanceUnlimited': {
    one: '{count} export ebben a hónapban',
    other: '{count} export ebben a hónapban',
  },
  'files.export.linkGoneViewer': 'Ezt az exportot már nem őrizzük.',
  'files.calendar.tab.trip': 'Ez az utazás',
  'files.calendar.tab.workspace': 'Utazásaim',
  'files.calendar.workspace.warning':
    'A link birtokában bárki fiók nélkül olvashatja a munkaterület azon nem archivált utazásait, amelyeken részt veszel: a {count} legkésőbbi kezdési dátumút. Az új utazások automatikusan megjelennek. Védd úgy, mint egy jelszót.',
  'files.calendar.workspace.nameNote':
    'A link „planned.travel” néven jelenik meg a naptáradban. Nevezd át, ha több is van.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Szabadságkeret {year}',
  'vacay.allowance.daysLeft': {
    one: '{value} nap maradt',
    other: '{value} nap maradt',
  },
  'vacay.allowance.daysOver': {
    one: '{value} nap túllépés',
    other: '{value} nap túllépés',
  },
  'vacay.allowance.progress': 'Felhasznált napok: {used} / {total}',
  'vacay.allowance.tile.days': 'Napok',
  'vacay.allowance.tile.used': 'Felhasznált',
  'vacay.allowance.tile.carried': 'Átvitt',
  'vacay.allowance.tile.edit.days': 'Napok szerkesztése, jelenleg {value}',
  'vacay.allowance.input.days': 'Szabadságkereted {year}-re',
  'vacay.allowance.input.invalid': 'Adj meg egy egész számot 0 és 365 között.',
  'vacay.allowance.save': 'Mentés',
  'vacay.allowance.cancel': 'Mégse',
  'vacay.allowance.saving': 'Mentés folyamatban…',
  'vacay.allowance.default.hint':
    'Alapértelmezett keret. Válaszd ki a saját megadásához.',
  'vacay.allowance.saved': 'Szabadságkeret mentve.',
  'vacay.allowance.error.days': {
    one: 'Nem sikerült menteni a szabadságkeretet. {year} továbbra is {value} nap mutat.',
    other:
      'Nem sikerült menteni a szabadságkeretet. {year} továbbra is {value} nap mutat.',
  },
  'vacay.allowance.retry': 'Újrapróbálás',
  'vacay.allowance.tile.edit.carried':
    'Átvitt napok szerkesztése, jelenleg {value}',
  'vacay.allowance.input.carried': '{year} évre átvitt napok',
  'vacay.allowance.carried.from': 'Átvitt {year}-ből',
  'vacay.allowance.carried.opening':
    'Átvitel {year} előttről. Válaszd ki a szerkesztéshez.',
  'vacay.allowance.carried.off': 'Az átvitel ki van kapcsolva',
  'vacay.allowance.carried.wholeDays':
    'Csak egész napok vihetők át a következő évre; a megmaradt fél nap nem.',
  'vacay.allowance.error.derived':
    'A(z) {year} évre átvitt napok mostantól a(z) {previousYear} évből számolódnak, ezért nem szerkeszthetők.',
  'vacay.allowance.error.carried': {
    one: 'Nem sikerült menteni az átvitt napokat. {year} továbbra is {value} nap mutat.',
    other:
      'Nem sikerült menteni az átvitt napokat. {year} továbbra is {value} nap mutat.',
  },
  'vacay.allowance.superseded': {
    one: 'A(z) {year} évre átvitt napok mostantól a(z) {previousYear} évből számolódnak. A megadott érték {value} nap volt.',
    other:
      'A(z) {year} évre átvitt napok mostantól a(z) {previousYear} évből számolódnak. A megadott érték {value} nap volt.',
  },
  'vacay.pending.loading': 'Betöltés',
  'vacay.error.title': 'A szabadságtervező nem töltődött be',
  'vacay.year.previous': 'Előző év',
  'vacay.year.next': 'Következő év',
  'vacay.settings.open': 'Szabadságterv beállításai',
  'vacay.settings.title': 'Szabadságterv beállításai',
  'vacay.settings.description':
    'Hogyan viszik át a fel nem használt napokat, és alapból hány napod van.',
  'vacay.settings.carryOver':
    'A fel nem használt napok átvitele a következő évre',
  'vacay.settings.carryOver.hint':
    'Ha kikapcsolod, az átvitt napok el lesznek rejtve, de nem törlődnek.',
  'vacay.settings.defaultAllowance': 'Alapértelmezett keret (nap évente)',
  'vacay.settings.defaultAllowance.hint':
    'Azokra az évekre vonatkozik, amelyekhez nem adtál meg saját keretet.',
  'vacay.settings.save': 'Beállítások mentése',
  'vacay.settings.cancel': 'Mégse',
  'vacay.settings.saved': 'A szabadságterv beállításai mentve.',
  'vacay.settings.error':
    'A szabadságterv beállításait nem sikerült menteni. Semmi sem változott.',
  'collections.page.eyebrow': 'Gyűjtemény',
  'collections.page.all': 'Mind',
  'collections.page.back': 'Összes gyűjtemény',
  'collections.page.savedPlaces': {
    one: 'Mentett helyek: {count}',
    other: 'Mentett helyek: {count}',
  },
  'collections.page.loadErrorTitle': 'A gyűjtemény nem tölthető be',
  'collections.index.eyebrow': 'Mentett helyek',
  'collections.index.title': 'Gyűjtemények',
  'collections.index.intro':
    'Őrizd meg a talált helyeket, még mielőtt tudnád, melyik utazáshoz tartoznak',
  'collections.index.collectionCount': {
    one: '{count} gyűjtemény',
    other: '{count} gyűjtemény',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} mentett hely',
    other: '{count} mentett hely',
  },
  'collections.index.placeCount': {
    one: '{count} hely',
    other: '{count} hely',
  },
  'collections.index.emptyTitle': 'Még nincsenek gyűjtemények',
  'collections.index.emptyBody':
    'Egy barát ajánlotta étterem, egy magazinban látott szálloda, egy túra, amire egyszer még sort kerítesz. A gyűjtemények mindezt megőrzik, amíg egy utazásnak szüksége nem lesz rá.',
  'collections.index.countriesTitle': 'Hol vannak',
  'collections.index.noCountriesTitle': 'Még nincsenek országok',
  'collections.index.noCountriesBody':
    'Itt jelennek meg az országgal rendelkező mentett helyek, elöl a leggyakoribb országokkal.',
  'collections.index.loadErrorTitle':
    'A gyűjteményeidet nem sikerült betölteni',
  'collections.status.idea': 'Ötlet',
  'collections.status.shortlisted': 'Kiválasztva',
  'collections.status.planned': 'Tervezett',
  'collections.status.visited': 'Meglátogatva',
  'collections.status.rejected': 'Elvetett',
  'collections.sharing.everyone': 'A munkaterület minden tagja',
  'collections.sharing.onlyYou': 'Csak te',
  'collections.sharing.button': 'A gyűjtemény láthatóságának módosítása',
  'collections.sharing.title': 'Ki láthatja ezt a gyűjteményt',
  'collections.sharing.everyone.body':
    'A tagok megtekinthetik a gyűjteményt, és helyeket adhatnak hozzá, szerkeszthetik és címkézhetik azokat. Eltávolítani a tulajdonos vagy egy adminisztrátor tudja őket.',
  'collections.sharing.onlyYou.body':
    'A munkaterületen senki más nem láthatja ezt a gyűjteményt és a helyeit.',
  'collections.sharing.removers':
    'Helyeket eltávolítani és a gyűjteményt törölni csak a tulajdonos vagy egy adminisztrátor tudja.',
  'collections.sharing.warning': {
    one: '{count}, más által mentett hely nem lesz többé látható a számára. Ha újra megosztod, ismét megjelenik.',
    other:
      '{count}, mások által mentett hely nem lesz többé látható a számukra. Ha újra megosztod, ismét megjelennek.',
  },
  'collections.sharing.save': 'Mentés',
  'collections.sharing.saved': 'A megosztás frissült.',
  'collections.sharing.failed':
    'Nem sikerült módosítani, ki láthatja a gyűjteményt. Semmi sem változott.',
  'collections.sharing.unconfirmed':
    'Nem sikerült megerősíteni a mentést. Ellenőrizd a gyűjteményt, mielőtt újra próbálod.',
  'collections.sharing.loadFailed':
    'Nem sikerült betölteni a megosztási beállításokat.',
  'collections.page.owner': 'Tulajdonos: {name}',
  'collections.page.ownerLeft': 'Tulajdonos: egy korábbi tag',
  'collections.empty.title': 'Még nincsenek mentett helyek',
  'collections.empty.body':
    'Adj hozzá egy helyet magad, vagy adj hozzá helyeket az egyik utazásodból.',
  'collections.fromTrip.button': 'Hozzáadás egy utazásból',
  'collections.fromTrip.title': 'Helyek hozzáadása egy utazásból',
  'collections.fromTrip.loading': 'Betöltés',
  'collections.fromTrip.tripsLoadFailed':
    'Nem sikerült betölteni az utazásaidat.',
  'collections.fromTrip.placesLoadFailed':
    'Nem sikerült betölteni az utazás helyeit.',
  'collections.fromTrip.noTrips':
    'Még nincs olyan utazásod, amelyből helyeket adhatnál hozzá.',
  'collections.fromTrip.tripEmpty':
    'Ebben az utazásban nincs hozzáadható hely.',
  'collections.fromTrip.back': 'Vissza az utazásokhoz',
  'collections.fromTrip.placesTitle': 'Helyek itt: {trip}',
  'collections.fromTrip.alreadyIn': 'Már ebben a gyűjteményben van',
  'collections.fromTrip.addNone': 'Helyek hozzáadása',
  'collections.fromTrip.noneTicked': 'Jelöld be a hozzáadandó helyeket.',
  'collections.fromTrip.privateNote':
    'Ez az utazás nincs megosztva a munkaterületeddel, ezért a jegyzetei és leírásai nem másolódnak át.',
  'collections.fromTrip.addedNone': 'Nem került hozzáadásra hely.',
  'collections.fromTrip.failed':
    'Nem sikerült hozzáadni ezeket a helyeket. Semmi sem került hozzáadásra.',
  'collections.fromTrip.unconfirmed':
    'Nem sikerült megerősíteni, hogy a helyek hozzáadódtak. Ellenőrizd a gyűjteményt, mielőtt újra próbálkozol.',
  'collections.saveTo.button': 'Mentés más gyűjteményekbe',
  'collections.saveTo.title': 'Mentés más gyűjteményekbe',
  'collections.saveTo.loadFailed': 'Nem sikerült betölteni a gyűjteményeidet.',
  'collections.saveTo.empty':
    'Nincs más gyűjteményed, ahová ezt a helyet menthetnéd.',
  'collections.saveTo.alreadySaved': 'Már mentve',
  'collections.saveTo.saveNone': 'Mentés',
  'collections.saveTo.noneChecked':
    'Válaszd ki a gyűjteményeket, amelyekbe menteni szeretnél.',
  'collections.saveTo.failed':
    'Nem sikerült elmenteni ezt a helyet. Semmi sem lett mentve.',
  'collections.saveTo.unconfirmed':
    'Nem sikerült megerősíteni, hogy a hely mentésre került. Ellenőrizd a gyűjteményeidet, mielőtt újra próbálkozol.',
  'collections.fromTrip.tripPlaces': {
    one: '{count} hely',
    other: '{count} hely',
  },
  'collections.fromTrip.capped': {
    one: '{count} kijelölve, ennél többet nem adhatsz hozzá egyszerre',
    other: '{count} kijelölve, ennél többet nem adhatsz hozzá egyszerre',
  },
  'collections.fromTrip.footer': {
    one: '{count} hely lesz hozzáadva',
    other: '{count} hely lesz hozzáadva',
  },
  'collections.fromTrip.add': {
    one: '{count} hely hozzáadása',
    other: '{count} hely hozzáadása',
  },
  'collections.fromTrip.added': {
    one: '{count} hely hozzáadva.',
    other: '{count} hely hozzáadva.',
  },
  'collections.fromTrip.alreadyThere': {
    one: '{count} már benne volt.',
    other: '{count} már benne volt.',
  },
  'collections.saveTo.cap': {
    one: 'Egy hely egyszerre legfeljebb {count} gyűjteménybe menthető.',
    other: 'Egy hely egyszerre legfeljebb {count} gyűjteménybe menthető.',
  },
  'collections.saveTo.save': {
    one: 'Mentés {count} gyűjteménybe',
    other: 'Mentés {count} gyűjteménybe',
  },
  'collections.saveTo.saved': {
    one: 'Mentve {count} gyűjteménybe.',
    other: 'Mentve {count} gyűjteménybe.',
  },
  'collections.bulk.region': 'Kijelölt helyek',
  'collections.bulk.selected': {
    one: '{count} kijelölve',
    other: '{count} kijelölve',
  },
  'collections.bulk.select': '{name} kijelölése',
  'collections.bulk.cap': {
    one: '{count} kijelölve – ennyi a legtöbb, amin egyszerre műveletet végezhetsz.',
    other:
      '{count} kijelölve – ennyi a legtöbb, amin egyszerre műveletet végezhetsz.',
  },
  'collections.bulk.status': 'Állapot beállítása',
  'collections.bulk.label': 'Címke hozzáadása',
  'collections.bulk.noLabels': 'Még nincs címke',
  'collections.bulk.labelFull': {
    one: '{count} hely már a lehető legtöbb címkét viseli. Semmi nem változott.',
    other:
      '{count} hely már a lehető legtöbb címkét viseli. Semmi nem változott.',
  },
  'collections.bulk.copy': 'Másolás más gyűjteményekbe',
  'collections.bulk.remove': 'Eltávolítás',
  'collections.bulk.clear': 'Kijelölés törlése',
  'collections.bulk.removeConfirm': {
    one: '{count} hely eltávolítása ebből a gyűjteményből? Ezt nem lehet visszavonni.',
    other:
      '{count} hely eltávolítása ebből a gyűjteményből? Ezt nem lehet visszavonni.',
  },
  'collections.bulk.removeConfirmButton': 'Eltávolítás',
  'collections.bulk.removed': {
    one: '{count} hely eltávolítva.',
    other: '{count} hely eltávolítva.',
  },
  'collections.bulk.statusSet': {
    one: '{count} hely állapota {status} lett.',
    other: '{count} hely állapota {status} lett.',
  },
  'collections.bulk.labelAdded': {
    one: '{count} helyhez hozzáadva: {label}.',
    other: '{count} helyhez hozzáadva: {label}.',
  },
  'collections.bulk.hiddenNow': {
    one: '{count} hely már nem felel meg ennek a szűrőnek.',
    other: '{count} hely már nem felel meg ennek a szűrőnek.',
  },
  'collections.bulk.removeFailed':
    'Nem sikerült eltávolítani ezeket a helyeket. Semmi nem változott. Próbáld újra.',
  'collections.bulk.statusFailed':
    'Nem sikerült módosítani az állapotot. Semmi nem változott. Próbáld újra.',
  'collections.bulk.labelFailed':
    'Nem sikerült hozzáadni a címkét. Semmi nem változott. Próbáld újra.',
  'collections.bulk.unconfirmed':
    'Nem tudtuk megerősíteni az eredményt. Ellenőrizd a gyűjteményt, mielőtt újra próbálkoznál.',
  'collections.filtered.title': 'Erre a szűrőre semmi nem illik',
  'collections.filtered.body':
    'Válassz másik állapotot, vagy töröld azokat a címkéket, amelyekre szűrsz.',
  'collections.filtered.reset': 'Szűrők törlése',
  'collections.filtered.showing': {
    one: 'Megjelenített mentett helyek: {count}',
    other: 'Megjelenített mentett helyek: {count}',
  },
  'collections.map.label': 'A gyűjtemény helyeinek térképe',
  'collections.map.toggle': 'Térkép',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Pozíció hozzáadása ehhez: {name}',
  'collections.map.openFailed': 'Nem sikerült megnyitni ezt a helyet.',
  'collections.list.showMore': 'Továbbiak megjelenítése',
  'collections.list.loading': 'További helyek betöltése',
  'collections.list.retry': 'Próbálja újra',
  'collections.list.loadFailed': 'Nem sikerült több helyet betölteni.',
  'collections.map.empty': {
    one: 'Még pozíció nélküli helyek: {count}',
    other: 'Még pozíció nélküli helyek: {count}',
  },
  'collections.map.partial': {
    one: 'A térképen nem szereplő helyek: {count}',
    other: 'A térképen nem szereplő helyek: {count}',
  },
  'collections.map.truncated': {
    one: 'Megjelenített első jelölők: {count}',
    other: 'Megjelenített első jelölők: {count}',
  },
  'collections.list.loaded': {
    one: 'Betöltött további helyek: {count}',
    other: 'Betöltött további helyek: {count}',
  },
  'collections.filters.statusGroup': 'Szűrés állapot szerint',
  'collections.labels.filterGroup': 'Szűrés címke szerint',
  'collections.labels.panel': 'A gyűjtemény címkéi',
  'collections.filtered.hidden': {
    one: 'A szűrő által elrejtett mentett helyek: {count}',
    other: 'A szűrő által elrejtett mentett helyek: {count}',
  },
  'collections.labels.manage': 'Címkék kezelése',
  'collections.labels.count': {
    one: '{count} címke',
    other: '{count} címke',
  },
  'collections.manager.title': 'Címkék',
  'collections.manager.description': {
    one: 'Csoportosítsd a gyűjtemény helyeit. Egy helyre legfeljebb {count} címke tehető.',
    other:
      'Csoportosítsd a gyűjtemény helyeit. Egy helyre legfeljebb {count} címke tehető.',
  },
  'collections.manager.empty.title': 'Még nincsenek címkék',
  'collections.manager.empty.body':
    'A címke egy saját szavad, például „brunch” vagy „esős nap”, amelyet bármelyik helyre rátehetsz.',
  'collections.manager.name': 'Címke neve',
  'collections.manager.colour': 'Szín',
  'collections.manager.add': 'Címke hozzáadása',
  'collections.manager.rename': '{name} átnevezése',
  'collections.manager.save': 'Mentés',
  'collections.manager.cancel': 'Mégse',
  'collections.manager.colourOf': '{name} színe',
  'collections.manager.duplicate':
    'Ebben a gyűjteményben már van ilyen nevű címke.',
  'collections.manager.limit': {
    one: 'Ebben a gyűjteményben már {count} címke van, ennél több nem lehet.',
    other: 'Ebben a gyűjteményben már {count} címke van, ennél több nem lehet.',
  },
  'collections.manager.deleteLabel': '{name} törlése',
  'collections.manager.deleteBody': {
    one: '{name}: ennyi mentett helyen szerepel: {count}. Törléskor lekerül róla; a hely megmarad.',
    other:
      '{name}: ennyi mentett helyen szerepel: {count}. Törléskor lekerül róluk; a helyek megmaradnak.',
  },
  'collections.manager.deleteConfirm': 'Címke törlése',
  'collections.manager.deleteCancel': 'Címke megtartása',
  'collections.manager.saved': 'Címke mentve',
  'collections.manager.deleted': 'Címke törölve',
  'collections.manager.error':
    'A címke módosítása nem erősíthető meg. Újrapróbálkozás előtt ellenőrizd a címkéket.',
  'collections.manager.retry': 'Újrapróbálkozás',
  'collections.manager.nameRequired': 'Adj nevet a címkének.',
  'collections.manager.nameTooLong': {
    one: 'A címke nevének maximális hossza karakterben: {count}',
    other: 'A címke nevének maximális hossza karakterben: {count}',
  },
  'collections.placeLabels.button': 'Címkék',
  'collections.placeLabels.trigger': 'Címkék: {place}',
  'collections.placeLabels.hiddenNow':
    '{place} már nem felel meg a címkeszűrőnek, ezért rejtve van',
  'collections.placeLabels.none':
    'Még nincsenek címkék. Hozz létre egyet a „Címkék kezelése” alatt.',
  'collections.placeLabels.full': {
    one: 'Egy helyre legfeljebb {count} címke tehető.',
    other: 'Egy helyre legfeljebb {count} címke tehető.',
  },
  'collections.placeLabels.saved': '{place} címkéi frissítve',
  'collections.placeLabels.error':
    '{place} címkéi nem erősíthetők meg. Újrapróbálkozás előtt ellenőrizd őket.',
  'collections.placeLabels.retry': 'Újrapróbálkozás',
  'collections.card.noLocation': 'Nincs megadott hely',
  'collections.card.noPrice': 'Nincs megadott ár',
  'collections.card.website': 'Weboldal',
  'collections.actions.trigger': 'Műveletek: {name}',
  'collections.actions.edit': 'Részletek szerkesztése',
  'collections.actions.delete': 'Gyűjtemény törlése…',
  'collections.edit.title': 'Gyűjtemény szerkesztése',
  'collections.edit.name': 'Név',
  'collections.edit.description': 'Leírás',
  'collections.edit.colour': 'Szín',
  'collections.edit.submit': 'Módosítások mentése',
  'collections.edit.saving': 'Mentés',
  'collections.edit.cancel': 'Mégse',
  'collections.edit.saved': 'Gyűjtemény frissítve',
  'collections.edit.errorTitle': 'Nem sikerült menteni',
  'collections.edit.error':
    'A mentés nem erősíthető meg. Újrapróbálkozás előtt ellenőrizd a gyűjteményt.',
  'collections.edit.nameRequired': 'Adj nevet a gyűjteménynek.',
  'collections.edit.nameTooLong': {
    one: 'A név maximális hossza karakterben: {count}',
    other: 'A név maximális hossza karakterben: {count}',
  },
  'collections.edit.currentColour': 'Jelenlegi szín',
  'collections.discard.title': 'Elveted a módosításokat?',
  'collections.discard.confirm': 'Elvetés',
  'collections.discard.keep': 'Szerkesztés folytatása',
  'collections.add.button': 'Hely hozzáadása',
  'collections.add.title': 'Hely hozzáadása',
  'collections.add.name': 'Név',
  'collections.add.city': 'Város',
  'collections.add.country': 'Ország',
  'collections.add.address': 'Cím',
  'collections.add.website': 'Weboldal',
  'collections.add.phone': 'Telefon',
  'collections.add.notes': 'Jegyzetek',
  'collections.add.price': 'Ár',
  'collections.add.currency': 'Pénznem',
  'collections.add.position': 'Pozíció (nem kötelező)',
  'collections.add.position.hint':
    'Illessz be egy pozíciót egy térképről: mindkét mező kitöltődik.',
  'collections.add.latitude': 'Szélesség',
  'collections.add.longitude': 'Hosszúság',
  'collections.add.position.pair':
    'Add meg a szélességet és a hosszúságot is, vagy hagyd mindkettőt üresen.',
  'collections.add.name.required': 'Adj meg egy nevet.',
  'collections.add.name.tooLong': {
    one: 'Legfeljebb {count} karaktert használj.',
    other: 'Legfeljebb {count} karaktert használj.',
  },
  'collections.add.price.invalid': 'Adj meg érvényes árat.',
  'collections.add.currency.required': 'Válassz pénznemet ehhez az árhoz.',
  'collections.add.website.invalid':
    'Olyan webcímet adj meg, amely https://-sel kezdődik.',
  'collections.add.latitude.range':
    'A szélességnek -90 és 90 között kell lennie.',
  'collections.add.longitude.range':
    'A hosszúságnak -180 és 180 között kell lennie.',
  'collections.add.save': 'Hely mentése',
  'collections.add.saved': 'A(z) {name} bekerült ebbe a gyűjteménybe.',
  'collections.add.failed':
    'Nem sikerült elmenteni ezt a helyet. A megadott adatok megmaradtak.',
  'collections.add.unconfirmed':
    'Nem tudtuk megerősíteni, hogy a hely elmentődött. Ellenőrizd a gyűjteményt, mielőtt újra hozzáadod.',
  'collections.sheet.close': 'Bezárás',
  'collections.sheet.edit': 'Szerkesztés',
  'collections.sheet.cancelEdit': 'Szerkesztés megszakítása',
  'collections.sheet.remove': 'Hely eltávolítása',
  'collections.sheet.removeHint':
    'Csak {owner} vagy egy adminisztrátor távolíthat el helyeket.',
  'collections.sheet.removeHintAdminOnly':
    'Csak adminisztrátor távolíthat el helyeket.',
  'collections.sheet.save': 'Módosítások mentése',
  'collections.sheet.notes': 'Jegyzetek',
  'collections.sheet.noNotes': 'Még nincs jegyzet',
  'collections.sheet.phone': 'Telefon',
  'collections.sheet.website': 'Weboldal',
  'collections.sheet.savedBy': 'Mentette: {name}',
  'collections.sheet.provenance': 'Mentve innen: {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Mentve innen: {trip}',
  'collections.sheet.provenance.unknown': 'Egy útról mentve',
  'collections.sheet.saved': 'A módosítások mentve.',
  'collections.sheet.failed':
    'Nem sikerült elmenteni a módosításokat. A megadott adatok megmaradtak.',
  'collections.sheet.unconfirmed':
    'Nem tudtuk megerősíteni, hogy a módosítások elmentődtek. Ellenőrizd a helyet, mielőtt újra próbálkozol.',
  'collections.sheet.removeConfirm':
    'Eltávolítod a(z) {name} helyet ebből a gyűjteményből? Ez nem vonható vissza.',
  'collections.sheet.removeConfirmButton': 'Eltávolítás',
  'collections.sheet.removed':
    'A(z) {name} el lett távolítva ebből a gyűjteményből.',
  'collections.sheet.removeFailed':
    'Nem sikerült eltávolítani ezt a helyet. Semmi sem változott.',
  'collections.sheet.removeUnconfirmed':
    'Nem tudtuk megerősíteni, hogy a hely el lett távolítva. Ellenőrizd a gyűjteményt.',
  'collections.delete.title': 'Törlöd ezt: {name}?',
  'collections.delete.loading': 'A gyűjtemény tartalmának betöltése',
  'collections.delete.loadErrorTitle': 'A gyűjtemény nem ellenőrizhető',
  'collections.delete.loadError':
    'A jelenlegi gyűjtemény nem olvasható. Próbáld újra.',
  'collections.delete.retry': 'Újrapróbálkozás',
  'collections.delete.places': {
    one: 'Mentett helyek: {count}',
    other: 'Mentett helyek: {count}',
  },
  'collections.delete.labels': {
    one: 'Címkék: {count}',
    other: 'Címkék: {count}',
  },
  'collections.delete.irreversible':
    'Ez nem vonható vissza. A mentett helyek és címkék a gyűjteménnyel együtt törlődnek. Az utazásaid helyei változatlanok maradnak.',
  'collections.delete.typeName': 'A törléshez írd be a gyűjtemény nevét.',
  'collections.delete.nameLabel': 'Gyűjtemény neve',
  'collections.delete.nameNeeded':
    'A gyűjtemény most már mentett helyeket tartalmaz. A törléshez írd be a nevét.',
  'collections.delete.confirm': 'Gyűjtemény törlése',
  'collections.delete.deleting': 'Törlés folyamatban',
  'collections.delete.cancel': 'Mégse',
  'collections.delete.deleted': 'Gyűjtemény törölve',
  'collections.delete.error':
    'A törlés nem erősíthető meg. Ellenőrizd a gyűjteményt, és próbáld újra.',
  'collections.statusPicker.trigger':
    '{place}: {status} állapot. Állapot módosítása',
  'collections.statusPicker.legend': '{place} állapota',
  'collections.statusPicker.saved': '{place}: az állapot {status} lett',
  'collections.statusPicker.hiddenNow':
    '{place} most {status} állapotú, és a szűrő elrejti',
  'collections.statusPicker.error':
    '{place} állapota nem erősíthető meg. Újrapróbálkozás előtt ellenőrizd.',
  'collections.statusPicker.retry': 'Újrapróbálkozás',

  'collections.edit.retry': 'Újrapróbálkozás',
  'files.readOnly.title': 'Csak olvasható fájlok',
  'files.readOnly.role':
    'Csak az utazás tulajdonosai és szerkesztői tölthetnek fel, nevezhetnek át vagy törölhetnek fájlokat. Továbbra is letöltheted őket.',
  'files.readOnly.archived':
    'Ez az utazás archiválva van, ezért a fájlok csak olvashatók. Letölteni továbbra is tudod őket. Állítsd vissza az utazást a módosításukhoz.',
  'lists.readOnly.role':
    'Ezeket a listákat megtekintheted. Csak az utazás tulajdonosa és a szerkesztők módosíthatják őket.',
  'lists.readOnly.archived':
    'Ez az utazás archiválva van, ezért a listák csak olvashatók. Állítsd vissza az utazást a módosításukhoz.',
  'vacay.kind.vacation': 'Szabadság',
  'vacay.kind.half_day': 'Fél nap szabadság',
  'vacay.kind.sick': 'Betegnap',
  'vacay.kind.remote': 'Távmunka',
  'vacay.kind.holiday': 'Munkaszüneti nap',
  'vacay.kind.other': 'Egyéb',
  'vacay.kind.cost.full': '1 napot használ fel a keretből',
  'vacay.kind.cost.half': 'Fél napot használ fel a keretből',
  'vacay.kind.cost.none': 'Nem használ fel a keretből',
  'vacay.day.clear': 'Nap törlése',
  'vacay.day.choose': 'Válassza ki a távollét típusát',
  'vacay.day.retry': 'Újrapróbálás',
  'vacay.day.title': '{date} megjelölése',
  'vacay.day.cleared': '{date} törölve.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Szabadidőm: a hétvégék le vannak tiltva ebben a tervben.',
  'vacay.day.blocked.company':
    'Szabadidőm: a céges szünnapok le vannak tiltva ebben a tervben.',
  'vacay.day.failed':
    '{date} mentése sikertelen. Az utolsó mentett bejegyzés látható.',
  'vacay.grid.empty': 'Nincs jelölés {year} évben',
  'vacay.grid.gesture': 'Válasszon egy napot a távollét jelöléséhez.',
  'vacay.grid.today': 'Ugrás a mai napra',
  'vacay.grid.start': 'Ugrás az év elejére',
  'vacay.grid.help':
    'A nyilak napot vagy hetet, a Page Up és Page Down hónapot vált, a Home és End a hét határaira lép. Válasszon egy napot.',
  'vacay.grid.others': 'Más távol lévő utazók: {value}',
  'vacay.legend.title': 'Jelmagyarázat',
  'vacay.legend.company': 'Céges szünnap',
  'vacay.legend.other': 'Más is távol van',
  'vacay.legend.weekend': 'Hétvége',
  'collections.leave.title': 'Kilépsz mentés nélkül?',
  'collections.leave.body': 'A gyűjtemény módosításai elvesznek.',
  'collections.leave.stay': 'Maradás',
  'collections.leave.discard': 'Elvetés és kilépés',
  'lists.page.error': 'A listák betöltése nem sikerült',
  'lists.page.noItems': 'Még nincsenek elemek',
  'lists.page.packedOf': '{done} / {total} becsomagolva',
  'lists.stat.packed': 'Becsomagolva',
  'lists.stat.ofTotal': 'összesen {total}',
  'lists.stat.nothingYet': 'Még semmi sincs a listákon',
  'lists.stat.percentOfEverything': '{percent} az összesből',
  'lists.stat.lists': 'Listák',
  'lists.stat.sharedList': {
    one: '{count} megosztott lista',
    other: '{count} megosztott lista',
  },
  'lists.stat.packWeight': 'Csomag súlya',
  'lists.stat.noWeights': 'Nincs rögzített súly',
  'lists.stat.heaviest': 'legnehezebb: {name}',
  'lists.stat.stillOpen': 'Még nyitott',
  'lists.stat.everythingPacked': 'Minden be van csomagolva',
  'lists.stat.waitingToBeTicked': 'Pipálásra váró elemek',
  'lists.progress.everything': 'Minden, az összes listán át',
} satisfies TranslationOf<typeof En>

export default messages
