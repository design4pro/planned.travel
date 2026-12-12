/**
 * The trip tabs' own copy, in cs.
 *
 * Authored from `../en/trips.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Plurál.** `one` · `few` · `many` · `other`; `many` je desetinné číslo.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/trips'

const messages = {
  'plan.placeDetail.unscheduled': 'Zatím nenaplánováno',
  'gallery.publish.submit': 'Odeslat ke kontrole',
  'gallery.publish.loadFailed': 'Publikaci se nepodařilo načíst.',
  'gallery.publish.dialogTitle': 'Sdílet tuto cestu s komunitou',
  'gallery.publish.neverShared': 'Dosud nesdíleno',
  'gallery.publish.inReview': 'Probíhá kontrola',
  'gallery.publish.preparing': 'Příprava ke kontrole',
  'gallery.publish.preparationFailed': 'Příprava selhala',
  'gallery.publish.preparingUpdate':
    'Verze {live} je veřejná; verze {pending} se připravuje ke kontrole.',
  'gallery.publish.failedUpdate':
    'Verze {live} je veřejná; příprava verze {pending} selhala.',
  'gallery.publish.changesRequested': 'Požadovány změny',
  'gallery.publish.published': 'Zveřejněno',
  'gallery.publish.withdrawn': 'Staženo',
  'gallery.publish.liveAndPending':
    'Verze {live} je veřejná; verze {pending} se kontroluje.',
  'gallery.publish.stalePreview':
    'Cesta se změnila nebo náhled vypršel. Před odesláním zkontrolujte nový náhled.',
  'gallery.publish.quotaExceeded':
    'Dosažen limit publikací. Stažením jiné publikace uvolníte místo.',
  'gallery.publish.storageFull':
    'V pracovním prostoru není dost úložiště pro přípravu publikace.',
  'gallery.publish.submitFailed':
    'Cestu se nepodařilo odeslat. Zkuste to znovu.',
  'gallery.publish.saved': 'Publikace aktualizována.',
  'gallery.publish.retry': 'Zkusit znovu',
  'gallery.publish.submitted': 'Odesláno',
  'gallery.publish.curatorNote': 'Poznámka redakce',
  'gallery.publish.copyLink': 'Kopírovat odkaz',
  'gallery.publish.linkCopied': 'Odkaz zkopírován',
  'gallery.publish.copyFailed':
    'Odkaz se nepodařilo zkopírovat. Zkuste to znovu.',
  'gallery.publish.adminOnly':
    'Cestu může odeslat správce pracovního prostoru.',
  'gallery.publish.update': 'Zveřejnit aktualizaci',
  'gallery.publish.withdraw': 'Stáhnout',
  'gallery.publish.withdrawConfirm':
    'Stažení zablokuje nové čtenáře. Uložené, stažené nebo mezipaměťové kopie nelze odvolat.',
  'gallery.publish.confirmWithdrawal': 'Potvrdit stažení',
  'gallery.publish.cancel': 'Zrušit',
  'gallery.publish.saving': 'Ukládání…',

  'gallery.publish.expired':
    'Tento náhled vypršel. Před potvrzením vytvořte nový náhled.',
  'gallery.publish.title': 'Náhled galerie',
  'gallery.publish.publicTitle': 'Veřejný název',
  'gallery.publish.attribution': 'Zobrazované jméno',
  /** `{value}` is the inclusive maximum; `count` picks the branch. */
  'gallery.publish.maxLength': {
    one: 'Nejvýše {value} znak.',
    few: 'Nejvýše {value} znaky.',
    many: 'Nejvýše {value} znaku.',
    other: 'Nejvýše {value} znaků.',
  },
  'gallery.publish.showDates': 'Zahrnout data cesty',
  'gallery.publish.preview': 'Zobrazit sdílený obsah',
  'gallery.publish.confirm': 'Potvrdit tento náhled',
  'gallery.publish.captureFailed':
    'Náhled se nepodařilo připravit. Zkontrolujte pole a zkuste to znovu.',
  'gallery.publish.tooLarge': 'Tato cesta je pro náhled příliš velká.',
  'gallery.publish.empty': 'Prázdné',
  'gallery.publish.version': 'Verze',
  'gallery.publish.countries': 'Kódy zemí',
  'gallery.publish.days': 'Dny',
  'gallery.publish.places': 'Místa',
  'gallery.publish.order': 'Pořadí',
  'gallery.publish.yes': 'Ano',
  'gallery.publish.no': 'Ne',
  'gallery.publish.publicFields':
    'Název, shrnutí, zobrazované jméno, kódy zemí, názvy dnů, názvy a kategorie míst a jejich souřadnice mohou být veřejné. Data budou zahrnuta jen podle vaší volby.',
  'gallery.publish.privateFields':
    'Cestující, poznámky, soubory, náklady a rezervace nejsou zahrnuty.',
  'gallery.publish.freeTextWarning':
    'Před potvrzením zkontrolujte osobní údaje v názvu, shrnutí, zobrazovaném jménu, názvech dnů a míst.',

  'plan.photo.edit': 'Upravit obrázek',
  'plan.photo.unavailable':
    'Nahrávání a úpravy obrázků nejsou dostupné. Aktuální obrázek zůstane zachován.',
  'collab.readOnly.archived':
    'Tato cesta je archivována. Spolupráce je pouze pro čtení.',
  'collab.readOnly.role':
    'Pouze vlastníci a editoři cesty mohou měnit konverzaci, poznámky a ankety.',
  'notFound.title': 'Tuto cestu nemůžeme najít',
  'notFound.body':
    'Není mezi cestami, které můžete otevřít v aktuálním pracovním prostoru. Možná byla smazána nebo k ní nemáte přístup.',
  // Coordinate examples keep decimal points because the inputs accept that notation.
  'plan.editor.latitudeExample': '34.9671',
  'plan.editor.longitudeExample': '135.7727',
  /* Place and timing editors; option labels are resolved at render time. */
  'plan.editor.createTitle': 'Přidat místo do této cesty',
  'plan.editor.editTitle': 'Upravit toto místo',
  'plan.editor.createDescription':
    'Zadejte název nyní a polohu později - nenaplánované místo čeká v panelu míst, než ho přiřadíte ke dni.',
  'plan.editor.editDescription':
    'Změny platí všude: na mapě, ve všech přiřazených dnech a v seznamu míst cesty.',
  'plan.editor.nameRequired': 'Místo musí mít název',
  'plan.editor.nameExample': 'např. Fušimi Inari Taiša',
  'plan.editor.city': 'Město',
  'plan.editor.cityExample': 'např. Kjóto',
  'plan.editor.addressExample': 'např. 68 Fukakusa Yabunouchicho',
  'plan.editor.duration': 'Doba na místě',
  'plan.editor.rating': 'Stojí za to?',
  'plan.editor.latitude': 'Zeměpisná šířka',
  'plan.editor.longitude': 'Zeměpisná délka',
  'plan.editor.positionHint': 'Nebo zavřete okno a vyberte bod na mapě.',
  'plan.editor.latitudeError': 'Mezi -90 a 90',
  'plan.editor.longitudeError': 'Mezi -180 a 180',
  'plan.editor.positionError': 'Poloha vyžaduje obě čísla',
  'plan.editor.day': 'Přiřadit ke dni',
  'plan.editor.dayHint': 'Ponechte prázdné, aby místo zůstalo v panelu míst.',
  'plan.editor.unplanned': 'Ponechat nenaplánované',
  'plan.editor.dayNamed': 'Den {day} · {title}',
  'plan.editor.stopFallback': 'Tato zastávka',
  'plan.editor.dayNumber': 'Den {day}',
  'plan.editor.visited': 'Již navštíveno',
  'plan.editor.visitedHint': 'Označí špendlík zaškrtnutím.',
  'plan.editor.saving': 'Ukládání místa',
  'plan.editor.save': 'Uložit změny',
  'plan.editor.noCategory': 'Bez kategorie',
  'plan.editor.arrive': 'Příjezd',
  'plan.editor.leave': 'Odjezd',
  'plan.editor.timeError': 'Odjezd musí být po příjezdu',
  'plan.editor.booking': 'Rezervace',
  'plan.editor.note': 'Poznámka k této zastávce',
  'plan.editor.noteExample': 'Přijďte brzy - po 9. hodině trvá fronta hodinu.',
  'plan.editor.savingTimes': 'Ukládání časů',
  'plan.editor.saveTimes': 'Uložit',
  'plan.editor.duration0': 'Bez pevné délky',
  'plan.editor.duration30': '30 minut',
  'plan.editor.duration45': '45 minut',
  'plan.editor.duration60': '1 hodina',
  'plan.editor.duration90': '1½ hodiny',
  'plan.editor.duration120': '2 hodiny',
  'plan.editor.duration180': '3 hodiny',
  'plan.editor.duration240': 'Půl dne',
  'plan.editor.duration480': 'Celý den',
  'plan.editor.rating0': 'Nehodnoceno',
  'plan.editor.rating1': '★ 1 - vynechat',
  'plan.editor.rating2': '★ 2 - pokud zbude čas',
  'plan.editor.rating3': '★ 3 - stojí za to',
  'plan.editor.rating4': '★ 4 - velmi dobré',
  'plan.editor.rating5': '★ 5 - nevynechat',
  'plan.editor.bookingNone': 'Rezervace není nutná',
  'plan.editor.bookingPending': 'Zbývá rezervovat',
  'plan.editor.bookingConfirmed': 'Rezervováno a potvrzeno',
  'plan.editor.bookingCompleted': 'Návštěva dokončena',
  'plan.editor.bookingCancelled': 'Zrušeno',
  /* ------------------------------------------ when a tab fails to load */
  'error.trip': 'Tuto cestu se nepodařilo načíst',
  'error.plan': 'Program se nepodařilo načíst',
  'error.costs': 'Náklady se nepodařilo načíst',
  'error.collab': 'Konverzaci se nepodařilo načíst',
  'error.book': 'Rezervace se nepodařilo načíst',
  'error.transports': 'Přesuny se nenačetly',
  'error.people': 'Lidi se nepodařilo načíst',
  'header.length': {
    one: '{days} den',
    few: '{days} dny',
    many: '{days} dne',
    other: '{days} dní',
  },
  'header.planned': {
    one: '{days} den naplánován',
    few: '{days} dny naplánovány',
    many: '{days} dne naplánováno',
    other: '{days} dní naplánováno',
  },
  /* ------------------------------------------------- the itinerary tab */
  'plan.title': 'Program',
  'plan.places': 'Místa',
  'plan.readOnly.archived':
    'Tato cesta je archivovaná, takže plán je jen pro čtení.',
  'plan.readOnly.role':
    'Tento plán si můžete prohlížet. Měnit ho může jen vlastník cesty a ti, kdo mohou upravovat.',
  'plan.day.empty': 'Nic naplánováno – přetáhni sem místo nebo poznámku',
  'plan.move.refused.duplicate': '{name} v tom dni už je',
  'plan.move.refused.duplicateBody':
    'Místo se může v jednom dni objevit jen jednou. Přesuňte ho na jiný den.',
  'plan.move.refused.notInIdeas': 'Poznámka zůstává ve dni',
  'plan.move.refused.notInIdeasBody':
    'Nápady jsou místa, která čekají na svůj den. Poznámka vždy patří ke dni.',
  'plan.move.refused.journeyNotInIdeas': 'Přesun zůstává ve dni',
  'plan.move.refused.journeyNotInIdeasBody':
    'Nápady jsou místa, která čekají na svůj den. Přesun patří ke dni, kdy se odehrává.',
  'plan.move.refused.journeyNotInAnotherDay': 'Přesun zůstává u svého dne',
  'plan.move.refused.journeyNotInAnotherDayBody':
    'Den přesunu vychází z jeho dat. Změňte je na kartě Přesuny.',
  'plan.move.refused.journeyTimed': '{name} odjíždí v {time}',
  'plan.move.refused.journeyTimedBody':
    'Čas odjezdu patří jízdnímu řádu, ne plánu. Umístěte přesun tam, kam ukazují jeho hodiny.',
  'plan.move.spoken.duplicate': '{name} se nepřesunul. Ten den ho už má.',
  'plan.move.spoken.notInIdeas':
    '{name} se nepřesunul. Poznámka zůstává ve dni.',
  'plan.move.spoken.timed':
    '{name} má čas {time}. Ptáme se, jestli ho zahodit.',
  'plan.move.spoken.journeyNotInIdeas':
    '{name} se nepřesunul. Přesun zůstává ve dni.',
  'plan.move.spoken.journeyNotInAnotherDay':
    '{name} se nepřesunul. Přesun zůstává u svého dne.',
  'plan.move.spoken.journeyTimed': '{name} se nepřesunul. Odjíždí v {time}.',
  'plan.move.spoken.accepted': '{name}: přesun na {destination}. Ukládání.',
  'plan.move.error.save': 'Přesunutí se nepodařilo uložit',
  'plan.move.error.retry': 'Zkuste to za chvíli znovu.',
  'plan.move.dropTime.title': 'Přesunout {name} a zahodit čas {time}?',
  'plan.move.dropTime.body':
    'Tato pozice je v rozporu s časem, který má. Přesunutí sem čas smaže — nové pořadí i smazaný čas se uloží společně.',
  'plan.move.dropTime.confirm': 'Přesunout a smazat čas',
  'plan.move.dropTime.cancel': 'Nechat na místě',
  /* ------------------------------------------- a stop's menu and its delete */
  'plan.stop.menu.editPlace': 'Upravit místo',
  'plan.stop.menu.setTime': 'Nastavit čas',
  'plan.stop.menu.placeOnMap': 'Umístit na mapu',
  'plan.stop.menu.movePin': 'Přesunout špendlík',
  'plan.stop.menu.moveToDay': 'Přesunout na jiný den',
  'plan.stop.menu.backToUnplanned': 'Zpět mezi nenaplánovaná',
  'plan.stop.menu.delete': 'Smazat z výletu',
  'plan.stop.visited': 'Navštíveno',
  'plan.delete.title': 'Smazat „{name}“?',
  'plan.delete.titleUnnamed': 'Smazat toto místo?',
  'plan.delete.bodyUnplanned':
    'Z míst výletu zmizí úplně. Tuto akci nelze vrátit zpět.',
  'plan.delete.bodyOnDays': {
    one: 'Je v {count} dni tohoto výletu a zmizí z něj. Tuto akci nelze vrátit zpět.',
    few: 'Je zařazeno do {count} dnů tohoto výletu a zmizí ze všech. Tuto akci nelze vrátit zpět.',
    many: 'Je v {count} dne tohoto výletu a zmizí ze všech. Tuto akci nelze vrátit zpět.',
    other:
      'Je zařazeno do {count} dnů tohoto výletu a zmizí ze všech. Tuto akci nelze vrátit zpět.',
  },
  'plan.delete.error': 'Smazání se nepodařilo',
  'plan.delete.confirm': 'Smazat místo',
  'plan.delete.deleting': 'Místo se maže',
  /* --------------------------------------------------- a day's own notes */
  'plan.note.add': 'Přidat poznámku',
  'plan.note.addForDay': 'Přidat poznámku: {day}',
  'plan.addPlace.label': 'Přidat místo',
  'plan.addPlace.more': 'Další způsoby, jak přidat místo',
  'plan.addPlace.option.map': 'Umístit na mapu',
  'plan.addPlace.forDayNamed': 'Přidat místo: {day}',
  'plan.addPlace.quota':
    'Dosáhli jste limitu míst ve svém tarifu. Přejděte na vyšší tarif a přidejte další.',
  'plan.addPlace.quotaAction': 'Zobrazit tarify (otevře se na nové kartě)',
  'plan.stay.checkIn': 'Příjezd',
  'plan.stay.checkOut': 'Odjezd',
  'plan.day.addStay': 'Přidat ubytování: {day}',
  'plan.day.addStayShort': 'Přidat ubytování',
  'plan.handoff.stop': 'Otevřít {place} v {service} (otevře se na nové kartě)',
  'plan.handoff.day.directions': 'Trasa v {service}',
  'plan.handoff.day.directionsName':
    'Trasa v {service}: {day} (otevře se na nové kartě)',
  'plan.handoff.day.directionsPartial': 'Zastávky: prvních {carried} z {total}',
  'plan.handoff.day.directionsPartialName':
    'Trasa v {service}: {day}, zastávky: prvních {carried} z {total} (otevře se na nové kartě)',
  'plan.handoff.day.point': 'Zobrazit v {service}',
  'plan.handoff.day.pointName':
    'Zobrazit v {service}: jediná zastávka na mapě, {day} (otevře se na nové kartě)',
  'plan.handoff.day.part': 'Část {n} z {count}',
  'plan.handoff.day.directionsPartName':
    'Trasa v {service}, část {n} z {count}, {day} (otevře se na nové kartě)',
  'plan.handoff.day.directionsPartialPartName':
    'Trasa v {service}, část {n} z {count}, zastávky: prvních {carried} z {total}, {day} (otevře se na nové kartě)',
  'plan.handoff.day.pointPartName':
    'Zobrazit v {service}, část {n} z {count}, {day} (otevře se na nové kartě)',
  'plan.drop.hint':
    'Klikněte na mapu pravým tlačítkem nebo na ni dlouze podržte prst a místo se přidá přesně tam.',
  'plan.drop.armed':
    'Klikněte do mapy tam, kam místo patří, nebo mapu posuňte a stiskněte Enter, aby se umístilo doprostřed.',
  'plan.drop.stop': 'Přestat umisťovat nový špendlík',
  'plan.drop.pin': 'Nové místo',
  'plan.drop.lookingUp': 'Hledá se adresa…',
  'plan.drop.error':
    'Špendlík se nepodařilo umístit. Zkuste to za chvíli znovu.',
  'plan.place.pastedPosition':
    'Načteno jako zeměpisná šířka {lat}, délka {lng}',
  'plan.note.showMore': 'Zobrazit více',
  'plan.note.showLess': 'Zobrazit méně',
  'plan.note.moveUp': 'Posunout nahoru',
  'plan.note.moveDown': 'Posunout dolů',
  'plan.note.moveToDay': 'Přesunout na jiný den',
  'plan.note.drag': 'Změnit pořadí poznámky',
  'plan.note.edit': 'Upravit poznámku',
  'plan.note.delete': 'Smazat poznámku',
  /* ----------------------------------------------------- the note editor */
  'plan.note.dialog.createTitle': 'Přidat poznámku',
  'plan.note.dialog.editTitle': 'Upravit poznámku',
  'plan.note.field.body': 'Poznámka',
  'plan.note.field.bodyHint': 'Jeden řádek. To se u dne zobrazí.',
  'plan.note.field.detail': 'Podrobnosti',
  'plan.note.field.detailHint':
    'Nadpisy, seznamy, odkazy, citace, kód a tabulky.',
  'plan.note.field.time': 'Čas',
  'plan.note.field.timeHint': 'Nepovinné, ve 24hodinovém formátu.',
  'plan.note.field.icon': 'Ikona',
  'plan.note.tab.write': 'Psaní',
  'plan.note.tab.preview': 'Náhled',
  'plan.note.previewEmpty': 'Zatím není co zobrazit v náhledu',
  'plan.note.save': 'Uložit poznámku',
  'plan.note.cancel': 'Zrušit',
  'plan.note.confirmDelete': 'Smazat tuto poznámku?',
  'plan.note.confirmDeleteBody':
    'Poznámka i její podrobnosti z tohoto dne zmizí.',
  /* --------------------------------------------- what happened to a note */
  'plan.note.toast.created': 'Poznámka přidána',
  'plan.note.toast.updated': 'Poznámka uložena',
  'plan.note.toast.deleted': 'Poznámka smazána',
  'plan.note.error.save': 'Poznámku se nepodařilo uložit',
  'plan.note.error.delete': 'Poznámku se nepodařilo smazat',
  'plan.note.error.retry': 'Zkuste to za chvíli znovu.',
  /* ------------------------------------------------- the icon vocabulary */
  'plan.note.icon.alarmClock': 'Připomínka',
  'plan.note.icon.clock': 'Čas',
  'plan.note.icon.flashlight': 'Baterka',
  'plan.note.icon.footprints': 'Procházka',
  'plan.note.icon.info': 'Informace',
  'plan.note.icon.luggage': 'Zavazadla',
  'plan.note.icon.package': 'Balíček',
  'plan.note.icon.ticket': 'Vstupenky',
  'plan.note.icon.trainFront': 'Vlak',
  'plan.note.icon.wifi': 'Internet',
  'plan.note.icon.stickyNote': 'Poznámka',
  'plan.note.icon.utensils': 'Jídlo',
  'plan.note.icon.bus': 'Doprava',
  'plan.note.icon.bedDouble': 'Ubytování',
  'plan.note.icon.camera': 'Fotka',
  'plan.note.icon.mapPin': 'Místo',
  'plan.note.icon.wallet': 'Peníze',
  'plan.note.icon.umbrella': 'Déšť',
  'plan.note.icon.triangleAlert': 'Upozornění',
  'plan.transport.phase.flight.departing': 'Odlet',
  'plan.transport.phase.flight.travelling': 'Ve vzduchu',
  'plan.transport.phase.flight.arriving': 'Přistání',
  'plan.transport.phase.hire.departing': 'Převzetí',
  'plan.transport.phase.hire.travelling': 'V pronájmu',
  'plan.transport.phase.hire.arriving': 'Vrácení',
  'plan.transport.phase.journey.departing': 'Začátek',
  'plan.transport.phase.journey.travelling': 'Na cestě',
  'plan.transport.phase.journey.arriving': 'Konec',
  'plan.transport.label': 'Z {from} do {to}',
  'plan.transport.drag': 'Změnit pořadí: {journey}',
  /* ---------------------------------------------------- the collab tab */
  'collab.title': 'Společně',
  'collab.empty': 'Zatím nic nesdíleno',
  'collab.conversation': 'Konverzace',
  'collab.count.messages': {
    one: '{messages} zpráva',
    few: '{messages} zprávy',
    many: '{messages} zprávy',
    other: '{messages} zpráv',
  },
  'collab.count.notes': {
    one: '{notes} poznámka',
    few: '{notes} poznámky',
    many: '{notes} poznámky',
    other: '{notes} poznámek',
  },
  'collab.count.polls': {
    one: '{polls} anketa',
    few: '{polls} ankety',
    many: '{polls} ankety',
    other: '{polls} anket',
  },
  /* -------------------------------------------------- the bookings tab */
  'book.title': 'Rezervace',
  'book.empty': 'Zatím nic rezervováno',
  'book.count.bookings': {
    one: '{bookings} rezervace',
    few: '{bookings} rezervace',
    many: '{bookings} rezervace',
    other: '{bookings} rezervací',
  },
  'book.count.confirmed': {
    one: '{confirmed} potvrzená',
    few: '{confirmed} potvrzené',
    many: '{confirmed} potvrzené',
    other: '{confirmed} potvrzených',
  },
  'book.progressLabel': {
    one: '{confirmed} z {total} rezervace potvrzena',
    few: '{confirmed} z {total} rezervací potvrzeny',
    many: '{confirmed} z {total} rezervací potvrzeny',
    other: '{confirmed} z {total} rezervací potvrzeno',
  },
  'book.ofTotal': 'z {total}',
  'book.confirmed': 'Potvrzené',
  'book.awaiting': 'Čeká na potvrzení',
  'book.nothingHanging': 'Nic nevisí',
  'book.chase': 'Vyřeš to před odletem',
  'book.committed': 'Závazky',
  'book.committedCaption': 'Ze všech rezervací této cesty',
  'book.onItinerary': 'V programu',
  'book.pinnedCaption': 'Připnuto ke dni programu',
  'book.readOnly.archived':
    'Tato cesta je archivovaná, takže rezervace a pobyty jsou jen pro čtení. Chcete-li je změnit, cestu obnovte.',
  'book.readOnly.role':
    'Tyto rezervace a pobyty si můžete prohlížet. Měnit je může jen vlastník cesty a ti, kdo mohou upravovat.',
  /* ---------------------------------------------- the transports tab */
  'transports.recovery.refused':
    'Tato změna byla odmítnuta. Před dalšími změnami zkontrolujte aktuální stav cesty.',
  'transports.recovery.failed':
    'Cestu se nepodařilo aktualizovat. Před provedením změn to zkuste znovu.',
  'transports.readOnly.archived':
    'Tato cesta je archivovaná. Obnovte ji, abyste mohli změnit dopravu.',
  'transports.readOnly.role':
    'Tuto dopravu si můžete prohlížet. Měnit ji může jen vlastník cesty a ti, kdo mohou upravovat.',
  'transports.title': 'Přesuny',
  'transports.empty': 'Zatím nic zaznamenáno',
  'transports.count.transports': {
    one: '{transports} přesun',
    few: '{transports} přesuny',
    many: '{transports} přesunu',
    other: '{transports} přesunů',
  },
  'transports.distance': 'Ujetá vzdálenost',
  'transports.equator': '≈ {times}× kolem rovníku',
  'transports.noGrouping': 'Zatím nic seskupeno',
  'transports.mostly': 'převážně {mode}',
  'transports.confirmed': 'Potvrzeno',
  'transports.stillPending': {
    one: '{pending} stále čeká',
    few: '{pending} stále čekají',
    many: '{pending} stále čeká',
    other: '{pending} stále čeká',
  },
  'transports.spent': 'Utraceno za cestování',
  'transports.noPrices': 'Žádné ceny nezaznamenány',
  'transports.priced': {
    one: 'napříč {priced} oceněným přesunem',
    few: 'napříč {priced} oceněnými přesuny',
    many: 'napříč {priced} oceněnými přesuny',
    other: 'napříč {priced} oceněnými přesuny',
  },
  'people.title': 'Lidé',
  'people.description': 'Kdo je na této cestě a kdo ji může najít',
  'people.members.title': 'Na této cestě',
  'people.members.empty': 'Nikdo z této cesty už není v tomto prostoru',
  'people.role.label': 'Oprávnění',
  'people.role.owner': 'Vlastník',
  'people.role.editor': 'Může upravovat',
  'people.role.viewer': 'Může prohlížet',
  'people.you': 'Vy',
  'people.owner.hint': 'Cesta si vždy ponechá aspoň jednoho vlastníka',
  'people.remove.action': 'Odebrat {name} z této cesty',
  'people.remove.title': 'Odebrat {name} z této cesty?',
  'people.remove.body':
    'Okamžitě ztratí přístup k programu. To, co přidal, na cestě zůstane.',
  'people.remove.confirm': 'Odebrat',
  'people.leave.action': 'Opustit tuto cestu',
  'people.leave.title': 'Opustit tuto cestu?',
  'people.leave.body':
    'Ztratíte přístup k programu, dokud vás někdo z cesty nepřidá zpět.',
  'people.leave.confirm': 'Opustit',
  'people.cancel': 'Zrušit',
  'people.invite.title': 'Přidat někoho',
  'people.invite.placeholder': 'Hledejte lidi v tomto prostoru',
  'people.invite.action': 'Přidat na cestu',
  'people.invite.role': 'Připojí se jako',
  'people.invite.empty': 'Všichni v tomto prostoru už na této cestě jsou',
  'people.invite.emptyHint':
    'Nejdřív se do prostoru připojí někdo nový, v Nastavení',
  'people.visibility.title': 'Kdo může tuto cestu najít',
  'people.visibility.switch': 'Viditelné pro všechny v prostoru',
  'people.visibility.private': 'Tuto cestu vidí jen lidé uvedení zde',
  'people.visibility.organization':
    'Tuto cestu může otevřít kdokoli v tomto prostoru',
  'people.visibility.public': 'Tato cesta je sdílená veřejným odkazem',
  'people.error.lastOwner':
    'Cesta si ponechá aspoň jednoho vlastníka. Nejdřív udělejte vlastníkem někoho jiného.',
  'people.error.notInWorkspace': 'Tento člověk není v tomto prostoru',
  'people.error.alreadyOnTrip': 'Tento člověk už na této cestě je',
  'people.guests.title': 'Cestují s tebou',
  'people.guests.description': 'Lidé na tomto výletě, kteří nemají účet',
  'people.guests.empty': 'Zatím nikdo',
  'people.guests.emptyHint':
    'Host je někdo, kdo s tebou cestuje a nepotřebuje účet. Přidej ho podle jména.',
  'people.guest.badge': 'Host',
  'people.guest.add.label': 'Jméno',
  'people.guest.add.placeholder': 'Tereza',
  'people.guest.add.action': 'Přidat hosta',
  'people.guest.rename.action': 'Přejmenovat: {name}',
  'people.guest.rename.title': 'Přejmenovat: {name}',
  'people.guest.rename.confirm': 'Přejmenovat',
  'people.guest.remove.action': 'Odebrat {name} z tohoto výletu',
  'people.guest.remove.title': 'Odebrat {name} z tohoto výletu?',
  'people.guest.remove.body': 'Host zmizí. Nic jiného se na výletě nezmění.',
  'people.guest.remove.confirm': 'Odebrat',
  'people.guest.merge.action': '{name} je teď…',
  'people.guest.merge.title': '{name} je teď jedním z lidí na tomto výletě',
  'people.guest.merge.body':
    'Vše, co je přiřazeno k {name}, přejde na vybranou osobu a host zmizí. Tuto akci nelze vrátit.',
  'people.guest.merge.inherits':
    '{member} převezme vše, co je přiřazeno k {name}.',
  'people.guest.merge.placeholder': 'Vyber někoho z tohoto výletu',
  'people.guest.merge.confirm': 'Sloučit',
  'people.guest.merge.done': '{name} je teď {member}',
  'people.guest.merge.nothingMoved': 'Zatím k němu nebylo nic přiřazeno',
  'people.error.guestNameTaken': 'Host se jménem {name} už na tomto výletě je',
  'people.error.guestLimit':
    'Výlet pojme nejvýše {limit} hostů, protože delší seznam znepřehledňuje výběr účastníků i rozdělení nákladů',
  'people.error.guestMergeTarget': 'Vyber někoho, kdo už je na tomto výletě',
  'plan.weather.badge.forecast':
    'Předpověď: {figures}, {condition} (maximum {max}, minimum {min})',
  'plan.weather.badge.forecastNoCondition':
    'Předpověď: {figures} (maximum {max}, minimum {min})',
  'plan.weather.badge.unavailable': 'Počasí pro tento den není k dispozici',
  'plan.weather.badge.loading': 'Načítání počasí',
  'plan.weather.badge.recordedLabel': 'Naměřeno',
  'plan.weather.badge.recorded': 'Naměřeno: maximum {max}, minimum {min}',
  'plan.weather.badge.recordedHigh': 'Naměřeno: maximum {max}',
  'plan.weather.badge.recordedLow': 'Naměřeno: minimum {min}',
  'plan.weather.badge.estimate':
    'Odhad: typické maximum {max}, typické minimum {min}',
  'plan.weather.badge.estimateHigh': 'Odhad: typické maximum {max}',
  'plan.weather.badge.estimateLow': 'Odhad: typické minimum {min}',
  'plan.weather.badge.notYetRecorded': 'Zatím nezaznamenáno',
  'plan.weather.condition.clear': 'Jasno',
  'plan.weather.condition.fair': 'Hezky',
  'plan.weather.condition.partlyCloudy': 'Polojasno',
  'plan.weather.condition.cloudy': 'Oblačno',
  'plan.weather.condition.fog': 'Mlha',
  'plan.weather.condition.rain': 'Déšť',
  'plan.weather.condition.heavyRain': 'Silný déšť',
  'plan.weather.condition.sleet': 'Déšť se sněhem',
  'plan.weather.condition.snow': 'Sníh',
  'plan.weather.condition.thunder': 'Bouřka',
  'plan.weather.panel.title': 'Počasí na {date}',
  'plan.weather.panel.temperature': 'Max. / min.',
  'plan.weather.panel.precipitation': 'Srážky',
  'plan.weather.panel.precipitationTypical': 'Typické srážky za den',
  'plan.weather.panel.probability': 'pravděpodobnost {percent}',
  'plan.weather.panel.maximumWind': 'Maximální rychlost větru',
  'plan.weather.panel.meanWind': 'Průměrná rychlost větru',
  'plan.weather.panel.sunrise': 'Východ slunce',
  'plan.weather.panel.sunset': 'Západ slunce',
  'plan.weather.panel.noSunrise': 'Žádný východ slunce',
  'plan.weather.panel.noSunset': 'Žádný západ slunce',
  'plan.weather.panel.sunsetNextDay': '(následující den)',
  'plan.weather.panel.slots': 'Během dne',
  'plan.weather.panel.slot.night': 'Noc',
  'plan.weather.panel.slot.morning': 'Dopoledne',
  'plan.weather.panel.slot.afternoon': 'Odpoledne',
  'plan.weather.panel.slot.evening': 'Večer',
  'plan.weather.panel.high': 'Maximum',
  'plan.weather.panel.low': 'Minimum',
  'plan.weather.panel.recordedNote': 'Naměřené hodnoty pro tento den.',
  'plan.weather.panel.temperatureTypical': 'Typické max. / min.',
  'plan.weather.panel.typicalHigh': 'Typické maximum',
  'plan.weather.panel.typicalLow': 'Typické minimum',
  'plan.weather.panel.estimateNote':
    'Dlouhodobý průměr pro tento měsíc, nikoli předpověď.',
  'plan.weather.attribution.metNorway':
    'Data předpovědi: MET Norway, CC BY 4.0',
  'plan.weather.attribution.nasaPower':
    'Zdroj dat: NASA Langley Research Center POWER Project',
  'plan.emptyDays.title': 'Zatím žádné dny',
  'plan.emptyDays.body':
    'Zadejte pro {trip} datum odjezdu a návratu a tady se objeví jeden sloupec na každý den, připravený pro místa, která jste si uložili.',
  'plan.picking.lead': 'Klepnutím na mapu umístěte',
  'plan.picking.stop': 'Zastavit umísťování tohoto špendlíku',
  'plan.pinsHint':
    'Špendlíky patří ke dni, ke kterému náleží. Přetažením řádku ho přesunete.',
  'plan.route.direct': '{distance} vzdušnou čarou',
  'plan.route.road': '{time}, {distance} po silnici',
  'plan.mapLabel': 'Mapa: {trip}',
  'plan.workspace.resizeItinerary': 'Změnit šířku itineráře',
  'plan.workspace.resizePlaces': 'Změnit šířku míst',
  'plan.workspace.toggleDay': 'Rozbalit nebo sbalit {day}',
  'plan.workspace.days': 'Dny',
  'plan.workspace.showPanel': 'Zobrazit panel {label}',
  'plan.workspace.hidePanel': 'Skrýt panel {label}',
  'plan.workspace.narrowPanel': 'Zúžit {label}',
  'plan.workspace.widenPanel': 'Rozšířit {label}',
  'collab.sections.tabsLabel': 'Sekce spolupráce',
  'collab.sections.trigger': 'Vybrat sekce',
  'collab.sections.menuLabel': 'Zobrazit všem na této cestě',
  'collab.sections.keepOne': 'Alespoň jedna sekce musí zůstat zapnutá.',
  'collab.sections.failed': 'Změnu se nepodařilo uložit',
  'collab.sections.failedBody': 'Nabídka ukazuje aktuálně uložený stav.',
  'collab.sections.someHidden': 'Některé sekce jsou na této cestě skryté.',
  'collab.sections.turnedOff':
    'Tato sekce byla pro cestu vypnuta. Zavře se, až odešlete nebo vymažete rozepsaný text.',
  'collab.sections.changed': 'Sekce této cesty se změnily.',
  'collab.sections.savedHidden':
    'Uloženo. Tato sekce je pro cestu skrytá, proto se nyní zavře.',
  'plan.place.error.save':
    'Místo se nepodařilo uložit. Zkuste to za chvíli znovu.',
  'plan.stop.error.saveTimes':
    'Časy zastávky se nepodařilo uložit. Zkuste to za chvíli znovu.',
  'plan.place.error.delete':
    'Místo se nepodařilo smazat. Zkuste to za chvíli znovu.',
  'plan.pin.error.move':
    'Špendlík se nepodařilo přesunout. Zkuste to za chvíli znovu.',
  'plan.place.toast.created': 'Místo přidáno',
  'plan.place.toast.updated': 'Místo aktualizováno',
  'plan.stop.toast.timesSaved': 'Časy zastávky uloženy',
  'plan.place.toast.deleted': 'Místo smazáno',
  'plan.pin.toast.moved': '{name} připnuto',
  'join.page.title': 'Odkaz s pozvánkou na cestu',
  'join.page.description':
    'Otevřete tento odkaz a připojte se ke sdílené cestě v planned.travel.',
  'join.title.invited': '{inviter} vás zve na cestu',
  'join.requirement':
    'Tento odkaz funguje pro lidi, kteří už jsou v prostoru uživatele {inviter}.',
  'join.newHere':
    'Jste tu poprvé? Nejdřív požádejte {inviter}, ať vás přidá do prostoru.',
  'join.trip.label': 'Cesta',
  'join.role.label': 'Připojíte se jako',
  'join.dates.label': 'Termín',
  'join.destination.label': 'Cíl cesty',
  'join.action.signIn': 'Přihlásit se',
  'join.action.join': 'Připojit se k cestě',
  'join.action.joining': 'Připojuji se k cestě',
  'join.action.open': 'Otevřít cestu',
  'join.action.openIn': 'Otevřít cestu a přepnout prostor',
  'join.action.openIn.pending': 'Přepínám prostor',
  'join.loading': 'Načítám pozvánku',
  'join.joined.title': 'Jste na cestě',
  'join.joined.body': 'Otevřete ji a podívejte se na plán.',
  'join.member.title': 'Na této cestě už jste',
  'join.needsWorkspace.title': 'Tato cesta je v prostoru, ve kterém nejste',
  'join.needsWorkspace.body':
    'Nejdřív požádejte {inviter}, ať vás přidá do prostoru, a pak tento odkaz otevřete znovu.',
  'join.needsWorkspace.signedInAs':
    'Jste přihlášeni jako {email}. Řekněte {inviter}, ať použije tuto adresu.',
  'join.needsWorkspace.acceptFirst':
    'Pokud už máte e-mail s pozvánkou do prostoru, nejdřív ji přijměte a pak tento odkaz otevřete znovu.',
  'join.needsWorkspace.otherAccount': 'Přihlásit se jiným účtem',
  'join.unavailable.title': 'Tento odkaz s pozvánkou není dostupný',
  'join.unavailable.body':
    'Odkaz mohl být nahrazen nebo vypnut. Požádejte toho, kdo vám ho poslal, o nový.',
  'join.unavailable.signIn': 'Přihlásit se',
  'join.unavailable.trips': 'Přejít na vaše cesty',
  'join.error.title': 'Tento odkaz s pozvánkou se nepodařilo načíst',
  'join.error.retry': 'Zkusit znovu',
  'join.error.busy': 'Stránka je teď vytížená. Zkuste to znovu za minutu.',
  'join.error.join':
    'Připojení se nepodařilo. Odkaz stále funguje, zkuste to znovu.',
  'join.error.switch': 'Prostor se nepodařilo přepnout. Zkuste to znovu.',

  'invite.title': 'Odkaz na pozvání',
  'invite.description':
    'Kdokoli v tomto pracovním prostoru otevře odkaz, připojí se k cestě.',
  'invite.empty.title': 'Zatím žádný odkaz',
  'invite.empty.body':
    'Vytvořte odkaz a sdílejte ho ve skupinovém chatu, aby se lidé z tohoto prostoru mohli připojit.',
  'invite.action.create': 'Vytvořit odkaz',
  'invite.link.label': 'Odkaz na pozvání',
  'invite.copy': 'Kopírovat odkaz',
  'invite.copied': 'Odkaz zkopírován',
  'invite.copyFailed':
    'Kopírování se nezdařilo. Označte odkaz a zkopírujte ho ručně.',
  'invite.switch.label': 'Kdokoli z tohoto prostoru s odkazem se může připojit',
  'invite.switch.onHint':
    'Vypnutí zneplatní odkaz pro všechny, včetně již odeslaných kopií.',
  'invite.switch.offHint':
    'Zapnutí vytvoří nový odkaz. Dřívější odkazy zůstanou neplatné.',
  'invite.off.body': 'Odkaz je vypnutý. Nikdo se přes něj nemůže připojit.',
  'invite.uses': {
    one: 'Počet připojených přes odkaz: {count}',
    few: 'Počet připojených přes odkaz: {count}',
    many: 'Počet připojených přes odkaz: {count}',
    other: 'Počet připojených přes odkaz: {count}',
  },
  'invite.uses.never': 'Přes tento odkaz se zatím nikdo nepřipojil.',
  'invite.lastUsed': 'Poslední připojení: {when}',
  'invite.role.upgrade.title': 'Udělit práva editora?',
  'invite.role.upgrade.body':
    'Platí to pro všechny odeslané kopie a každého, kdo se připojí od této chvíle.',
  'invite.role.upgrade.confirm': 'Udělit práva editora',
  'invite.replace.action': 'Nahradit odkaz',
  'invite.replace.title': 'Nahradit tento odkaz?',
  'invite.replace.body':
    'Starý odkaz okamžitě přestane fungovat všem. Již připojení lidé zůstanou na cestě; podle potřeby je odeberte ze seznamu níže.',
  'invite.replace.deadBody':
    'Starý odkaz už nefunguje. Již připojení lidé zůstávají na cestě.',
  'invite.replace.confirm': 'Nahradit odkaz',
  'invite.replace.pending': 'Nahrazování odkazu',
  'invite.stale': 'Tento odkaz už nefunguje. Nahraďte ho.',
  'invite.creatorGone':
    'Odkaz nefunguje, protože jeho tvůrce už není vlastníkem. Nahraďte ho.',
  'invite.archived':
    'Cesta je archivovaná. Odkaz začne znovu fungovat po obnovení cesty.',
  'invite.announce.created': 'Odkaz na pozvání vytvořen',
  'invite.announce.roleEditor': 'Nově připojení budou moci upravovat',
  'invite.announce.off': 'Odkaz na pozvání vypnut',
  'invite.announce.newLink':
    'Nový odkaz je připraven. Zkopírujte ho a znovu odešlete.',
  'invite.announce.roleViewer': 'Nově připojení budou moci prohlížet',
  'invite.error.title': 'Odkaz se nepodařilo načíst',
  'invite.error.retry': 'Zkusit znovu',
  'invite.refusal.archived': 'Tato cesta je archivovaná.',
  'invite.refusal.notOwner': 'Odkaz může změnit pouze vlastník cesty.',
  'invite.refusal.changed': 'Někdo odkaz změnil. Zobrazuje se aktuální.',
  'invite.announce.recovered':
    'Zobrazují se aktuální nastavení odkazu. Před další změnou je zkontrolujte.',
  'plan.dayDetail.label': 'Podrobnosti: {day}',
  'plan.dayDetail.minimise': 'Sbalit podrobnosti dne',
  'plan.dayDetail.expand': 'Rozbalit podrobnosti dne',
  'plan.dayDetail.close': 'Zavřít podrobnosti dne',
  'plan.dayDetail.undated': 'Data nejsou nastavena',
  'plan.dayDetail.stays': 'Pobyty',
  'plan.dayDetail.addStay': 'Přidat pobyt',
  'plan.dayDetail.noStay': 'Pro tento den není pobyt',
  'plan.dayDetail.noConfirmation': 'Bez čísla potvrzení',
  'plan.dayDetail.notes': 'Poznámky',
  'plan.dayDetail.noNotes': 'Pro tento den nejsou poznámky',
  'plan.dayDetail.reservations': 'Rezervace',
  'plan.dayDetail.noReservations': 'Pro tento den nejsou rezervace',
  'plan.dayDetail.readError': 'Podrobnosti rezervací se nepodařilo načíst.',
  'plan.dayDetail.retry': 'Zkusit znovu',
  'plan.dayDetail.gone': 'Tento den již není dostupný.',
} satisfies TranslationOf<typeof En>

export default messages
