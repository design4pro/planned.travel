/**
 * The trip modules' own copy, in uk.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Множина.** `one` · `few` · `many` · `other`. Лапки «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} з {total}',
  'files.preview.download': 'Завантажити {name}',
  'files.preview.loading': 'Завантаження попереднього перегляду',
  'files.preview.missing': 'Збережена копія відсутня.',
  'files.preview.failed':
    'Не вдалося завантажити попередній перегляд. Спробуйте ще раз або завантажте файл.',
  'files.preview.previous': 'Попереднє зображення',
  'files.preview.next': 'Наступне зображення',
  'vacay.page.eyebrow': 'Вільний час',
  'vacay.page.title': 'Відпустки',
  'vacay.page.description':
    'Плануйте дні відсутності та порівнюйте їх із планами інших',
  'vacay.people.title': 'Мандрівники',
  'vacay.people.you': '{name} (ви)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Не задано',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Підключення',
  'presence.connecting.body': 'Заходимо до живої кімнати цієї подорожі.',
  'presence.live.title': 'У прямому ефірі',
  'presence.live.body':
    'Повідомлення, нотатки й голоси зʼявляються тут одразу.',
  'presence.reconnecting.title': 'Перепідключення',
  'presence.reconnecting.body':
    'Зʼєднання обірвалося. Пробуємо знову — усе, що ви надсилаєте, все одно збережеться.',
  'presence.offline.title': 'Без ефіру',
  'presence.offline.body':
    'Живі оновлення вимкнені. Збереження працює; оновіть сторінку або повторіть, щоб наздогнати.',
  'presence.reconnect': 'Перепідключитися',
  'presence.workspaceChanged.title': 'Оновлення наживо зупинено',
  'presence.workspaceChanged.body':
    'Ця вкладка належить до простору, який змінили в іншій вкладці або вікні. Зміни, зроблені тут, не збережуться.',
  'presence.workspaceChanged.discard':
    'Текст, який ви не надіслали в цій вкладці, буде втрачено.',
  'presence.workspaceChanged.confirm': 'Усе одно відкрити',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Усі переїзди',
  'transports.empty.title': 'Поки немає переїздів',
  'transports.empty.body':
    'Рейси, поїзди, пороми й дорога з аеропорту живуть тут — із кодами бронювання й номерами місць під рукою в потрібний день, і кожна пересадка перевірена щодо попередньої.',
  'transports.empty.action': 'Додати перший переїзд',
  'transports.filtered.title': 'Переїздів такого виду немає',
  'transports.filtered.body':
    'Кожен переїзд цієї подорожі йде по-своєму. Поверніться до «{label}», щоб побачити всі.',
  'transports.filtered.action': 'Показати всі переїзди',
  'transports.alert.impossible.title': {
    one: 'Одна пересадка неможлива',
    few: '{value} пересадки неможливі',
    many: '{value} пересадок неможливі',
    other: '{value} пересадки неможливі',
  },
  'transports.alert.impossible.body':
    'Переїзд вирушає раніше, ніж приїздить попередній. Вузли нижче кажуть які й наскільки.',
  'transports.alert.tight.title': {
    one: 'Одна пересадка впритул',
    few: '{value} пересадки впритул',
    many: '{value} пересадок впритул',
    other: '{value} пересадки впритул',
  },
  'transports.alert.tight.body':
    'Час є, але його небагато для транспорту, який ви ловите. Вузли нижче показують, скільки залишається на кожен.',
  'transports.badge.impossible': {
    one: '{value} зламана пересадка',
    few: '{value} зламані пересадки',
    many: '{value} зламаних пересадок',
    other: '{value} зламаної пересадки',
  },
  'transports.badge.tight': {
    one: '{value} тісна пересадка',
    few: '{value} тісні пересадки',
    many: '{value} тісних пересадок',
    other: '{value} тісної пересадки',
  },
  'transports.badge.ok': 'Усі пересадки складаються',
  'transports.remove.body':
    'Переїзд іде з цієї подорожі назавжди, разом із номером бронювання й місцем. Якщо він лише скасований, поставте йому статус «Скасовано».',
  'transports.remove.confirm': 'Вилучити переїзд',
  'transports.menu.edit': 'Змінити переїзд…',
  'transports.field.service': 'Рейс',
  'transports.field.bookingRef': 'Номер бронювання',
  'transports.field.seat': 'Місце',
  'transports.field.distance': 'Відстань',
  'transports.noTime': 'Поки без часу',
  'transports.toast.statusFailed.title': 'Статус не змінився',
  'transports.toast.statusFailed.body':
    'Переїзд залишився в попередньому стані.',
  'transports.refusal.gone':
    'Цей переїзд видалили, поки вікно було відкрито. Збережіть чернетку як новий переїзд або закрийте вікно, щоб побачити актуальний список.',
  'transports.action.saveAsNew': 'Зберегти як новий переїзд',
  'transports.refusal.goneTitle': 'Цього переїзду більше немає',
  'transports.error.saveFallback': 'Спробуйте ще раз за мить.',
  'transports.toast.removed': 'Переїзд вилучено',
  'transports.toast.removeFailed': 'Переїзд не вилучено',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Додати переїзд',
  'transports.dialog.editTitle': 'Змінити цей переїзд',
  'transports.dialog.description':
    'Рейси, поїзди, пороми й дорога з аеропорту. Час місцевий, той, що надрукований на квитку.',
  'transports.form.modeLegend': 'Чим ви їдете',
  'transports.form.timingError': 'Перевірте час',
  'transports.field.namePlaceholder': 'МАУ з KBP до NRT',
  'transports.field.place': 'Місце',
  'transports.field.code': 'Код',
  'transports.field.date': 'Дата',
  'transports.field.time': 'Відправлення після',
  'transports.field.departurePlaceholder': 'Київ Бориспіль',
  'transports.field.arrivalPlaceholder': 'Токіо Наріта',
  'transports.field.carrier': 'Перевізник',
  'transports.field.serviceNumber': 'Номер рейсу',
  'transports.field.bookingRefHint': 'Код, який ви назвете на стійці.',
  'transports.field.notesPlaceholder':
    'Просили місце біля проходу. Багаж оформлено до Кіото.',
  'transports.action.add': 'Додати переїзд',
  'transports.action.save': 'Зберегти переїзд',
  'transports.action.saving': 'Збереження переїзду',
  'transports.toast.added': 'Переїзд додано',
  'transports.toast.addedBody': 'Вона вже в порядку подорожі.',
  'transports.toast.addFailed': 'Переїзд не додано',
  'transports.toast.updated': 'Переїзд змінено',
  'transports.toast.updateFailed': 'Переїзд не змінено',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Назва',
  'field.time': 'Час',
  'field.price': 'Ціна',
  'field.notes': 'Нотатки',
  'field.status': 'Статус',
  'form.saveError': 'Це не збереглося',
  'action.cancel': 'Скасувати',
  'action.showCode': 'Показати {label}',
  'book.status.none': 'Без статусу',
  'book.status.pending': 'Очікує',
  'book.status.confirmed': 'Підтверджене',
  'book.status.completed': 'Завершене',
  'book.status.cancelled': 'Скасоване',
  'book.toast.statusFailed': 'Статус не змінився',
  'book.toast.statusFailedBody': 'Бронювання залишилося в попередньому стані.',
  'book.toast.removed': 'Бронювання вилучено',
  'book.toast.removeFailed': 'Бронювання не вилучено',
  'book.empty.title': 'Ще нічого не заброньовано',
  'book.empty.body':
    'Житло, столики, екскурсії та квитки — тут, разом із номером підтвердження там, де ви знайдете його при вході, і датою, яка ставить їх на шкалу.',
  'book.empty.action': 'Додати перше бронювання',
  'book.filtered.title': 'Поки нічого такого',
  'book.filtered.body':
    'З обраних видів тут нічого не заброньовано. Зніміть фільтр, щоб побачити решту.',
  'book.filtered.action': 'Зняти фільтр',
  'book.panel.outstanding': 'Ще залагодити',
  'book.panel.outstandingEmpty': 'Нічого не лишилося — тут усе залагоджено.',
  'book.panel.settled': 'Залагоджено',
  'book.panel.settledEmpty':
    'Поки нічого не залагоджено — усе ще треба доводити до кінця.',
  'book.import.badge': 'Неперевірений імпорт',
  'book.import.hint':
    'Узято з підтвердження. Відкрийте та збережіть, щоб позначити перевіреним.',
  'book.import.action': 'Імпорт',
  'book.import.title': 'Імпорт бронювань із файлу',
  'book.import.description':
    'Поклади тут підтвердження, і ми його прочитаємо. До поїздки нічого не потрапить, поки ти сам не побачиш.',
  'book.import.drop.idle': 'Поклади файли тут або вибери їх',
  'book.import.drop.active': 'Відпусти, щоб додати',
  'book.import.drop.formats':
    'PDF, збережений лист, вебсторінка, фото, Word, Excel, файл календаря або вигрузка JSON.',
  'book.import.drop.limits': 'До {files} файлів за раз, кожен до {size}.',
  'book.import.drop.browse': 'Вибрати файли',
  'book.import.refused.format':
    '«{filename}» — не той файл, який цей імпорт умiє читати. Він читає PDF, збережений лист, вебсторінку, фото, документ Word або Excel, файл календаря чи вигрузку JSON.',
  'book.import.refused.tooMany': 'Лише {files} файлів за раз. Решту не додано.',
  'book.import.refused.tooLarge':
    '«{filename}» важить {size}. Імпорт читає файли до {limit}.',
  'book.import.refused.empty': '«{filename}» порожній, тож читати нічого.',
  'book.import.ceiling.title':
    'Цей робочий простір прочитав усі свої підтвердження за цей місяць',
  'book.import.ceiling.body':
    'План містить {ceiling} прочитань файлів на місяць, а запас оновлюється першого числа. Бронювання й далі можна додати вручну.',
  'book.import.ceiling.none':
    'Читання файлу з підтвердженням не входить до плану цього робочого простору',
  'book.import.ceiling.noneBody':
    'Перейди на вищий план, щоб підтвердження прочитали за тебе. Додати бронювання вручну можна завжди.',
  'book.import.widget.title': 'Читаємо підтвердження',
  'book.import.widget.working': 'Прочитано {done} з {total}',
  'book.import.widget.file': 'Читаємо «{filename}»',
  'book.import.widget.done': {
    one: 'Одне бронювання готове до перегляду',
    few: '{count} бронювання готові до перегляду',
    many: '{count} бронювань готові до перегляду',
    other: '{count} бронювань готові до перегляду',
  },
  'book.import.widget.review': 'Переглянути',
  'book.import.widget.failed': '«{filename}» прочитати не вдалося',
  'book.import.widget.stalled': 'Це триває довше, ніж ми очікували',
  'book.import.widget.check': 'Перевірити ще раз',
  'book.import.widget.dismiss': 'Прибрати',
  'book.import.review.dismissWarning':
    'Прибрати «{filename}»? Непідтверджені рядки стануть недоступні через цей список. Закриття перевірки зберігає завдання. Якщо рядки більше не з’являються, строк зберігання тимчасових даних міг минути; можна прибрати завдання або перевірити знову.',
  'book.import.review.title': 'Що ми прочитали',
  'book.import.review.from': 'Із «{filename}»',
  'book.import.review.selectAll': 'Вибрати всі',
  'book.import.review.selectNone': 'Зняти вибір',
  'book.import.review.confirm': {
    one: 'Додати {count} бронювання',
    few: 'Додати {count} бронювання',
    many: 'Додати {count} бронювань',
    other: 'Додати {count} бронювань',
  },
  'book.import.review.confirmNone': 'Вибери бронювання, яке додати',
  'book.import.review.cancel': 'Скасувати',
  'book.import.review.needsReview': 'Варто глянути',
  'book.import.review.needsReviewHint':
    'Частини полів у документі не було. Відкрий бронювання після додавання.',
  'book.import.review.noPrice': 'Ціну не прочитано',
  'book.import.review.noPriceHint':
    'Документ не називав її виразно, тож поле лишилося порожнім, а не вгаданим.',
  'book.import.review.untitled': 'Бронювання без назви',
  'book.import.empty.title': 'У цьому файлі ми не знайшли бронювання',
  'book.import.empty.body':
    'У «{filename}» не було нічого схожого на підтвердження. Спробуй інший файл або додай бронювання вручну.',
  'book.import.failed.title': '«{filename}» прочитати не вдалося',
  'book.import.failed.body':
    'Файл відкрився, але зібрати з нього нічого не вийшло. Спробуй інший файл або додай бронювання вручну.',
  'book.import.failed.retry': 'Спробувати інший файл',
  'book.import.uploadFailed': '«{filename}» не завантажився',
  'book.import.uploadRetry': 'Спробувати ще раз',
  'book.import.actionFailed': 'Спробуйте ще раз за мить.',
  'book.import.toast.added': {
    one: 'Додано одне бронювання',
    few: 'Додано {count} бронювання',
    many: 'Додано {count} бронювань',
    other: 'Додано {count} бронювань',
  },
  'book.import.partial.title': 'Додано {written} бронювань із {total}',
  'book.import.partial.body':
    'Решта так і вибрана. Повторне додавання запише тільки її.',
  'book.import.partial.retry': 'Додати решту',
  'book.journeyLink': 'На вкладці транспорту',
  'filter.all': 'Усе',
  'book.remove.body':
    'Воно зникне зі шкали назавжди. Якщо лише скасоване, поставте статус «Скасоване», щоб запис залишився.',
  'book.remove.confirm': 'Вилучити бронювання',
  'book.menu.edit': 'Змінити бронювання…',
  'book.menu.open': 'Відкрити бронювання',
  'book.noDate': 'Поки без дати',
  'book.until': 'До',
  'book.provider': 'Постачальник',
  'book.where': 'Де',
  'book.guests': 'Гості',
  'book.confirmation': 'Підтвердження',
  'book.undated': 'Дайте їм дату — і вони стануть на шкалу',
  statusOf: 'Статус: {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Поки без статусу',
  'book.statusChoice.pending': 'Очікує — хід за ними',
  'book.dialog.addTitle': 'Додати бронювання',
  'book.dialog.editTitle': 'Змінити це бронювання',
  'book.dialog.typeLegend': 'Що це за бронювання',
  'book.field.namePlaceholder': 'вул. Хрещатик, 15',
  'book.field.priceHint': 'Залиште порожнім, якщо ще не розраховано.',
  'book.field.confirmation': 'Номер підтвердження',
  'book.field.confirmationHint': 'Код, який запитають на стійці.',
  'book.field.day': 'Привʼязати до дня',
  'book.field.dayHint':
    'Закріплює його за маршрутом, і воно зʼявиться в плані.',
  'book.field.noDay': 'Поза маршрутом',
  'book.field.link': 'Посилання',
  'book.field.notesPlaceholder':
    'Домовилися про пізній заїзд. Попросити номер далі від ліфта.',
  'book.action.add': 'Додати бронювання',
  'book.action.save': 'Зберегти бронювання',
  'book.action.saving': 'Збереження бронювання',
  'book.toast.added': 'Бронювання додано',
  'book.toast.addedBody': 'Воно вже на шкалі.',
  'book.toast.addFailed': 'Бронювання не додано',
  'book.toast.updated': 'Бронювання змінено',
  'book.toast.updateFailed': 'Бронювання не змінено',
  'book.toast.ledgerRefused': 'Збережено, але не додано до витрат',
  'book.toast.ledgerRefusedBody':
    'Відкрийте бронювання й збережіть його ще раз, щоб додати рядок витрат.',

  'book.emptyFacts':
    'Крім назви поки нічого немає. Відкрийте, щоб додати час, ціну та номер підтвердження.',
  'book.onItinerary': 'У маршруті: {day}',
  'book.dayNumber': 'День {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Інше',
  'book.field.host': 'Готель або господар',
  'book.field.restaurant': 'Назва ресторану',
  'book.field.operator': 'Організатор',
  'book.field.issuer': 'Ким виданий',
  'book.field.carrier': 'Перевізник',
  'book.field.address': 'Адреса',
  'book.field.meetingPoint': 'Місце збору',
  'book.field.venue': 'Місце проведення',
  'book.field.fromTo': 'Звідки й куди',
  'book.field.checkIn': 'Заїзд',
  'book.field.date': 'Дата',
  'book.field.validOn': 'Діє',
  'book.field.departs': 'Відправлення',
  'book.field.checkOut': 'Виїзд',
  'book.field.ends': 'Завершення',
  'book.field.arrives': 'Прибуття',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Музей Ґіблі',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Хто тримає це для вас',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 twin-номери',
  'book.example.restaurantTitle': 'Вечеря в Den',
  'book.example.activityTitle': 'teamLab Planets, 4 квитки',
  'book.example.tourTitle': 'Прогулянка бамбуковим гаєм Арасіяма',
  'book.example.ticketTitle': 'Музей Ґіблі, вхід о 10:00',
  'book.example.transportTitle': 'Nozomi 21 до Кіото',
  'book.example.otherTitle': 'Що ви забронювали',
  'book.hint.accommodation': 'Готель, рьокан, квартира — будь-де, де ви спите.',
  'book.hint.restaurant': 'Заброньований столик. Тримати будуть саме за час.',
  'book.hint.activity': 'Заняття, лазня, оплачене враження.',
  'book.hint.tour': 'Місце, час і гід, який чекає.',
  'book.hint.ticket':
    'Вхід за часом, музейний квиток, матч. Тримайте код під рукою.',
  'book.hint.transport':
    'Заброньоване місце. Повні переїзди з кодами живуть у {module}.',
  'book.hint.other': 'Усе, що записано на ваше імʼя і не пасує до решти.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Збори',
  'lists.kind.todo': 'Справи',
  'lists.kind.shopping': 'Покупки',
  'lists.kind.documents': 'Документи',
  'lists.kind.fallback': 'Список',
  'colour.none': 'Без кольору',
  'colour.pine': 'Сосновий',
  'colour.inkBlue': 'Чорнильний',
  'colour.amber': 'Бурштиновий',
  'colour.green': 'Зелений',
  'colour.red': 'Червоний',
  'colour.slate': 'Графіт',
  'lists.toast.created': 'Список створено',
  'lists.toast.createdBody': 'Додайте перше, про що не можна забути.',
  'lists.toast.createFailed': 'Список не створено',
  'lists.toast.updated': 'Список оновлено',
  'lists.toast.updateFailed': 'Список не оновлено',
  'lists.error.weightLimit': 'Межа ваги — ціле число грамів.',
  'lists.dialog.editTitle': 'Змінити цей список',
  'lists.dialog.editBody':
    'Перейменуйте його, змініть вид списку або передайте одній людині.',
  'lists.dialog.addBody':
    'Збори, справи, покупки й документи, про які не можна забути, — у кожного свій список.',
  'lists.action.new': 'Новий список',
  'lists.field.namePlaceholder': 'Ручна поклажа',
  'lists.field.kind': 'Вид',
  'lists.field.kindAria': 'Вид списку',
  'lists.field.owner': 'Належить',
  'lists.field.ownerHint': 'Спільні списки відмічає будь-хто.',
  'lists.field.everyone': 'Усі в поїздці',
  'lists.field.weightLimit': 'Межа ваги',
  'lists.field.weightLimitHint':
    'Грами. Залиште порожнім, якщо межі тримати не потрібно.',
  'colour.legend': 'Колір',
  'lists.action.saving': 'Збереження списку',
  'lists.action.save': 'Зберегти список',
  'lists.action.create': 'Створити список',
  'lists.item.toast.added': 'Пункт додано',
  'lists.item.toast.addFailed': 'Пункт не додано',
  'lists.item.toast.updated': 'Пункт оновлено',
  'lists.item.toast.updateFailed': 'Пункт не оновлено',
  'lists.item.error.quantity': 'Кількість — ціле число від 1 до 999.',
  'lists.item.error.weight': 'Вага — ціле число грамів.',
  'lists.item.dialog.editTitle': 'Змінити цей пункт',
  'lists.item.dialog.addTitle': 'Додати пункт',
  'lists.item.field.label': 'Пункт',
  'lists.item.field.placeholder': 'Паспорт',
  'field.category': 'Категорія',
  'lists.item.field.priority': 'Пріоритет',
  'lists.priorityChoice.high': 'Високий — не забути',
  'lists.priorityChoice.low': 'Низький — якщо залишиться місце',
  'lists.priorityChoice.normal': 'Звичайний',
  'lists.item.field.quantity': 'Кількість',
  'lists.item.field.weight': 'Вага',
  'lists.item.field.weightHint': 'Грами, за штуку.',
  'lists.item.field.owner': 'Чиє це завдання',
  'lists.item.owner.nobody': 'Ніхто конкретно',
  'lists.item.action.saving': 'Збереження пункту',
  'lists.item.action.save': 'Зберегти пункт',
  'lists.item.action.add': 'Додати до списку',
  'lists.template.loadError': 'Шаблони зараз не вдалося завантажити.',
  'lists.template.toast.added': 'Список додано з шаблону',
  'lists.template.toast.addFailed': 'Шаблон не застосовано',
  'lists.template.error.apply': 'Це не вдалося застосувати',
  'lists.template.error.load': 'Шаблони не завантажилися',
  'lists.template.empty.title': 'Поки немає шаблонів',
  'lists.template.empty.body':
    'Збережіть список як шаблон, коли вийде такий, який ви склали б знову, — він зʼявиться тут для кожної майбутньої поїздки.',
  'lists.template.applying': 'Застосування шаблону',
  'lists.template.dialogTitle': 'Почати з шаблону',
  'lists.template.loading': 'Завантаження шаблонів',
  'lists.template.apply': 'Застосувати шаблон',
  'lists.template.from': 'З шаблону',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Без призначення',
  'lists.toast.listRemoved': 'Список видалено',
  'lists.toast.listRemoveFailed': 'Список не видалено',
  'lists.toast.itemRemoved': 'Пункт видалено',
  'lists.toast.itemRemoveFailed': 'Пункт не видалено',
  'lists.toast.reset': 'Список скинуто',
  'lists.toast.resetBody':
    'Усі позначки знято, список готовий до наступної поїздки.',
  'lists.toast.resetFailed': 'Список не скинуто',
  'lists.toast.tickFailed': 'Позначка не збереглася',
  'lists.toast.tickFailedBody': 'Пункт повернувся до попереднього вигляду.',
  'lists.toast.tickPartlyFailedBody':
    'Збереглася лише частина пунктів. Решта лишилася як була.',
  'lists.toast.assignFailed': 'Призначення не збереглося',
  'lists.toast.orderFailed': 'Новий порядок не зберігся',
  'lists.toast.orderFailedBody': 'Список повернувся до попереднього вигляду.',
  'lists.filter.todo': 'Ще залишилося',
  'lists.filter.done': 'Готово',
  'lists.scope.all': 'Усі списки',
  'lists.scope.shared': 'Спільні',
  'lists.scope.mine': 'Мої',
  'lists.empty.mine.title': 'Своїх списків поки немає',
  'lists.empty.shared.title': 'Спільних списків поки немає',
  'lists.empty.mine.body':
    'Свій список позначаєте лише ви — зручно для того, що більше нікому бачити не потрібно.',
  'lists.empty.shared.body':
    'Спільний список позначає будь-хто, і двоє не покладуть той самий перехідник.',
  'lists.remove.list': 'Видалити список',
  'lists.remove.item': 'Видалити пункт',
  'lists.remove.itemBody':
    'Він піде з цього списку. Більше нічого не зміниться.',
  'lists.menu.editList': 'Змінити список…',
  'lists.menu.tickAll': 'Позначити все',
  'lists.menu.untickAll': 'Зняти всі позначки',
  'lists.menu.reset': 'Скинути до наступної поїздки',
  'lists.menu.dragOrderLong': 'Перейти до порядку, який можна перетягувати',
  'lists.menu.groupAgain': 'Знову показати за групами',
  'lists.menu.dragOrder': 'Перейти до перетягуваного порядку',
  'lists.menu.groupByCategory': 'Показати за групами',
  'lists.weight.packed': 'Складено {weight}',
  'lists.weight.packedOver': 'Складено {weight} — понад межу',
  'lists.weight.packedOf': 'Складено {weight} з {limit} дозволених',
  'lists.weight.packedOfOver':
    'Складено {weight} з {limit} дозволених — понад межу',
  'lists.progress.ticked': 'Позначено {done} з {total}',
  'lists.items.empty.title': 'Цей список порожній',
  'lists.items.empty.body':
    'Додайте перше, про що не можна забути, — найшвидше через поле нижче.',
  'lists.items.doneEmpty.title': 'Поки нічого не позначено',
  'lists.items.doneEmpty.body': 'Позначте щось, і воно зʼявиться тут.',
  'lists.items.todoEmpty.title': 'Тут усе зроблено',
  'lists.items.todoEmpty.body':
    'Кожен пункт цього списку позначено. Перейдіть на «{label}», щоб їх побачити.',
  'lists.category.other': 'Усе інше',
  'lists.group.add': 'Додати групу',
  'lists.group.addAria': 'Додати групу до списку {list}',
  'lists.group.dialog.addTitle': 'Додати групу',
  'lists.group.field.name': 'Назва групи',
  'lists.group.field.namePlaceholder': 'Одяг',
  'lists.group.error.name': 'Назва групи — від 1 до 60 символів.',
  'lists.group.error.duplicate': 'У цьому списку вже є група з такою назвою.',
  'lists.group.error.ceiling': 'У списку вміщується до {max} груп.',
  'lists.item.error.ceiling': 'У списку вміщується до {max} позицій.',
  'lists.group.toast.added': 'Групу додано',
  'lists.group.toast.addFailed': 'Не вдалося додати групу.',
  'lists.group.toast.addFailedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.dialog.renameTitle': 'Перейменувати цю групу',
  'lists.group.dialog.save': 'Зберегти назву',
  'lists.group.menu.rename': 'Перейменувати групу…',
  'lists.group.menu.delete': 'Видалити групу',
  'lists.group.menu.up': 'Перемістити вгору',
  'lists.group.menu.down': 'Перемістити вниз',
  'lists.group.menu.tickAll': 'Позначити все в цій групі',
  'lists.group.menu.untickAll': 'Зняти всі позначки в цій групі',
  'lists.group.toast.moved':
    'Група {name} тепер на позиції {position} з {total}',
  'lists.group.toast.reorderFailed':
    'Порядок не зберігся. Групи залишилися як були.',
  'lists.group.toast.reorderFailedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.toggle': 'Позиції в групі {name}',
  'lists.group.remove.title': 'Видалити «{name}»?',
  'lists.group.remove.confirm': 'Видалити групу',
  'lists.group.remove.body': {
    one: '{count} позиція з неї залишиться у списку без групи.',
    few: '{count} позиції з неї залишаться у списку без групи.',
    many: '{count} позицій з неї залишаться у списку без групи.',
    other: '{count} позиції з неї залишаться у списку без групи.',
  },
  'lists.group.remove.bodyEmpty': 'У ній нічого немає.',
  'lists.group.toast.renamed': 'Групу перейменовано',
  'lists.group.toast.removed': 'Групу видалено',
  'lists.group.toast.renameFailed':
    'Нова назва не збереглася. Група зберігає стару.',
  'lists.group.toast.renameFailedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.toast.removeFailed':
    'Не вдалося видалити групу. Її позиції там, де були.',
  'lists.group.toast.removeFailedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.legacy.body':
    'Ці заголовки поки не можна перейменувати чи видалити.',
  'lists.group.legacy.action': 'Зробити їх групами',
  'lists.group.legacy.actionAria': 'Зробити групами заголовки списку {list}',
  'lists.group.legacy.done':
    'Тепер їх можна перейменовувати, видаляти, згортати й переміщати між ними позиції.',
  'lists.group.legacy.ceiling':
    'Разом із наявними групами вони перевищили б ліміт у {max} груп.',
  'lists.group.legacy.failed':
    'Не вдалося перетворити заголовки. Нічого не змінилося.',
  'lists.group.legacy.failedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.empty': 'У цій групі поки нічого немає',
  'lists.group.toast.itemAdded': 'Додано: {name}',
  'lists.item.menu.moveTo': 'Перемістити до…',
  'lists.item.moveTo.title': 'Перемістити «{name}» до',
  'lists.item.toast.moved': '«{item}» переміщено до групи {group}',
  'lists.item.toast.movedOut': '«{item}» переміщено до «Усе інше»',
  'lists.item.toast.moveFailed':
    'Переміщення не збереглося. Позиція повернулася на місце.',
  'lists.item.toast.moveFailedBody': 'Спробуйте ще раз трохи згодом.',
  'lists.group.addItem': 'Додати позицію до групи {name}',
  'lists.item.field.group': 'Група',
  'lists.item.field.groupHint':
    'Необов’язково. Позиції без групи потрапляють до «Усе інше».',
  'lists.item.field.groupNone': 'Без групи',
  'lists.item.field.groupLegacy':
    'Зараз під заголовком «{heading}», який ще не є групою.',
  'lists.items.empty.viewerBody': 'До цього списку ще нічого не додали.',
  'lists.dnd.fallbackName': 'цей пункт',
  'lists.dnd.picked': 'Взято: {name}.',
  'lists.dnd.dropped': 'Відпущено: {name}. Новий порядок зберігається.',
  'lists.dnd.cancelled': 'Скасовано. Порядок не змінився.',
  'lists.menu.editItem': 'Змінити пункт…',
  'lists.quickAdd.placeholder': 'Впишіть пункт і натисніть Enter',
  'lists.quickAdd.aria': 'Додати пункт до цього списку',
  'lists.quickAdd.detailsHint': 'Додати з вагою, групою або відповідальним',
  'lists.quickAdd.detailsAria': 'Додати пункт з усіма подробицями',
  'lists.show': 'Показати',
  'lists.priority.high': 'Високий',
  'lists.action.add': 'Додати',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    one: '{count} пункт',
    few: '{count} пункти',
    many: '{count} пунктів',
    other: '{count} пункту',
  },
  'lists.template.copiedIn': {
    one: 'Скопійовано {count} пункт, готовий до позначення.',
    few: 'Скопійовано {count} пункти, готові до позначення.',
    many: 'Скопійовано {count} пунктів, готових до позначення.',
    other: 'Скопійовано {count} пункту, готових до позначення.',
  },
  'lists.remove.listBody': {
    one: 'Список і його {count} пункт підуть із цієї поїздки. Збережені шаблони не зачеплені.',
    few: 'Список і його {count} пункти підуть із цієї поїздки. Збережені шаблони не зачеплені.',
    many: 'Список і його {count} пунктів підуть із цієї поїздки. Збережені шаблони не зачеплені.',
    other:
      'Список і його {count} пункту підуть із цієї поїздки. Збережені шаблони не зачеплені.',
  },

  'lists.item.dialog.body':
    'Усе, крім назви, необов’язкове: вага робить загальну вагу багажу справжньою, а група ставить позицію під заголовок.',
  'lists.template.dialogBody':
    'Шаблон — це список, який ви вже зберегли. Застосування копіює його як новий список у цій поїздці; вихідний залишається недоторканим.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Видалити «{name}»?',
  actionsFor: 'Дії для: {name}',
  'lists.dnd.reorder': 'Змінити порядок: {name}',
  'lists.action.untickItem': 'Зняти позначку: {name}',
  'lists.action.tickOffItem': 'Позначити: {name}',
  'lists.item.assignAria': 'Призначити {name} комусь',
  'lists.item.reassignAria': '{item} — це на {owner}; перепризначити',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Дайте цьому бронюванню назву, яку впізнаєте у списку.',
  'error.titleLong': 'Назва має бути коротшою за 160 символів.',
  'book.error.required': 'Цьому бронюванню не вистачає: {field}.',
  'book.error.timeNeedsDate': 'Часу потрібен день, на який він припадає.',
  'book.error.endTimeNeedsDate':
    'Часу завершення потрібен день, на який він припадає.',
  'book.error.endsBeforeStart': 'Це завершується раніше, ніж починається.',
  'book.fieldName.checkInDay': 'день заїзду',
  'book.fieldName.checkOutDay': 'день виїзду',
  'book.stay.pickDay': 'Виберіть день',
  'book.stay.nights': {
    one: '{count} ніч',
    few: '{count} ночі',
    many: '{count} ночей',
    other: '{count} ночі',
  },
  'book.stay.range': 'з {from} по {to}',
  'book.stay.label': 'Проживання',
  'book.remove.keepsNights':
    'Ночі залишаються в подорожі. Вилучається лише бронювання.',
  'book.menu.removeWithStay': 'Вилучити бронювання і проживання',
  'book.removeStay.body':
    'Вилучаються і бронювання, і ночі, за які воно платить.',
  'book.toast.stayRemoved': 'Бронювання і проживання вилучено',
  'book.error.endTimeBeforeStart': 'Час завершення раніше за час початку.',
  'book.error.guests': 'Кількість людей має бути цілим числом, не більше 1000.',
  'error.price': 'Цю суму ми прочитати не можемо.',
  'book.error.url': 'Посилання має починатися з http:// або https://.',
  'book.error.confirmationLong':
    'Цей номер підтвердження задовгий, щоб його зберегти.',
  'book.error.stopGone': 'Цієї зупинки більше немає в подорожі.',
  'book.ledger.unlinked':
    'Рядок витрат цього бронювання залишиться у витратах подорожі, але вже не буде з ним пов’язаний.',
  'book.ledger.updated': 'Рядок витрат цього бронювання зміниться на {money}.',
  'book.ledger.needsDate':
    'Вкажіть дату бронювання, і його вартість потрапить до витрат подорожі.',
  'book.ledger.added': 'До витрат подорожі буде додано рядок на {money}.',
  'book.fieldName.provider': 'перевізник',
  'book.fieldName.location': 'місце',
  'book.fieldName.confirmationNumber': 'номер підтвердження',
  'book.fieldName.link': 'посилання',
  'book.fieldName.date': 'дата',
  'book.fieldName.time': 'час',
  'book.fieldName.endDate': 'дата завершення',
  'book.fieldName.endTime': 'час завершення',
  'book.fieldName.guests': 'кількість людей',
  'book.fieldName.price': 'ціна',
  'book.fieldName.stop': 'зупинка',
  'book.field.stop': 'Пов’язана зупинка',
  'book.field.stopHint': 'До якої зупинки плану належить це бронювання.',
  'book.field.stopHintEmpty':
    'Спершу додайте місце до котрогось дня, тоді бронювання можна буде до нього прив’язати',
  'book.field.stopPlaceholder': 'Без зупинки',
  'book.field.stopSearch': 'Пошук серед зупинок і днів',
  'book.field.stopEmpty': 'Жодна зупинка не підходить',
  'book.ledger.splitStale.title': 'Збережено, але розподіл більше не сходиться',
  'book.ledger.splitStale.body':
    'Бронювання та його нова ціна збережені, але розподіл цієї витрати не зміг підлаштуватися під нову суму. Відкрийте витрату в розділі «Витрати» й виправте розподіл.',
  'book.action.done': 'Готово',
  'book.copyConfirmation': 'номер підтвердження для {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Переліт',
  'transports.mode.train': 'Потяг',
  'transports.mode.bus': 'Автобус',
  'transports.mode.ferry': 'Пором',
  'transports.mode.car': 'Машина',
  'transports.mode.taxi': 'Таксі',
  'transports.mode.transit': 'Транспорт',
  'transports.mode.metro': 'Метро',
  'transports.mode.tram': 'Трамвай',
  'transports.mode.bike': 'Велосипед',
  'transports.mode.walk': 'Пішки',
  'transports.mode.other': 'Інше',
  'transports.mode.fallback': 'Переїзд',
  'transports.rank.earliest': 'Найраніше прибуття',
  'transports.rank.fewestChanges': 'Найменше пересадок',
  'transports.connection.findStop': 'Знайдіть зупинку',
  'transports.connection.findStopSearch': 'KBP, Центральний, Київ…',
  'transports.connection.findStopEmpty':
    'Зупинки з такою назвою в каталозі немає.',
  'transports.connection.hideStops': 'Сховати зупинки',
  'transports.connection.seeStops': 'Показати зупинки',
  'transports.connection.saving': 'Зберігаємо сполучення',
  'transports.connection.use': 'Узяти це',
  'transports.connection.onFoot': 'Пішки',
  'transports.connection.service': 'Рейс',
  'transports.connection.direct': 'без пересадок',
  'transports.connection.changes': {
    one: '{changes} пересадка',
    few: '{changes} пересадки',
    many: '{changes} пересадок',
    other: '{changes} пересадки',
  },
  'transports.connection.tooLong':
    'У цьому сполученні понад {max} ділянок — більше, ніж умістить один запис подорожі. Знайдіть коротшу ділянку, решту запишіть окремо.',
  'transports.connection.refusal.ceiling': 'Цього місяця пошуків не лишилося',
  'transports.connection.refusal.unconfigured':
    'Пошук сполучень вимкнено на цьому розгортанні',
  'transports.connection.refusal.provider': 'Служба розкладів не відповіла',
  'transports.connection.refusal.plan': 'Пошук сполучень не входить у цей план',
  'transports.connection.refusal.planBody':
    'Перейдіть на інший план, щоб шукати розклади просто з подорожі. Поїздку завжди можна записати вручну.',
  'transports.connection.refusal.ceilingBody':
    'Місячний ліміт {ceiling} вичерпано, він оновиться першого числа наступного місяця. Поїздку завжди можна записати вручну.',
  'transports.connection.refusal.unconfiguredBody':
    'Тут не налаштовано службу розкладів, тож нічого не шукали. Запишіть поїздку вручну.',
  'transports.connection.refusal.providerBody':
    'Не повернулося нічого, що можна показати. Спробуйте за мить або запишіть поїздку вручну.',
  'transports.connection.invitation':
    'Дві зупинки й дата — розклад відповість. Нічого не зберігається, доки ви не оберете.',
  'transports.connection.empty':
    'Між цими двома зупинками на цю дату сполучення не знайдено. Спробуйте сусідню станцію або розширте фільтр.',
  'transports.connection.credit': 'Дані розкладу від',
  'transports.connection.searchFailed': 'Пошук не відбувся',
  'transports.connection.searchFailedBody': 'Спробуйте ще раз за мить.',
  'transports.connection.saved': 'Сполучення збережено',
  'transports.connection.replaced': 'Маршрут замінено',
  'transports.connection.replacedBody': 'Код броні та місце лишилися без змін.',
  'transports.connection.saveFailed': 'Сполучення не збережено',
  'transports.connection.saveError': 'Це не збереглося',
  'transports.connection.fromHint':
    'Оберіть зупинку — розклад питають де, а не як це зветься.',
  'transports.connection.toHint': 'Оберіть зупинку з каталогу.',
  'transports.connection.timeHint':
    'Розклад відповідає найближчими рейсами, тож саме це вирішує, якими.',
  'transports.connection.onlyModes': 'Лише ці види',
  'transports.connection.searching': 'Шукаємо в розкладі',
  'transports.connection.search': 'Шукати сполучення',
  'transports.connection.title': 'Із {from} до {to}',
  'transports.status.idea': 'Задум',
  'transports.status.pending': 'Очікує',
  'transports.status.confirmed': 'Підтверджений',
  'transports.status.completed': 'Завершений',
  'transports.status.cancelled': 'Скасований',
  'transports.end.fromAirport': 'З аеропорту',
  'transports.end.toAirport': 'До аеропорту',
  'transports.end.fromPort': 'З порту',
  'transports.end.toPort': 'До порту',
  'transports.end.fromStation': 'Зі станції',
  'transports.end.toStation': 'До станції',
  'transports.end.from': 'Звідки',
  'transports.end.to': 'Куди',
  'transports.end.pickUp': 'Отримання',
  'transports.end.dropOff': 'Повернення',
  'transports.end.departureDay': 'День відправлення',
  'transports.end.arrivalDay': 'День прибуття',
  'transports.end.pickUpDay': 'День отримання',
  'transports.end.returnDay': 'День повернення',
  'transports.dayNumber': 'День {n}',
  'transports.error.titleEmpty':
    'Дайте цьому переїзду назву, яку впізнаєте у списку.',
  'transports.error.date': 'Дата пишеться РРРР-ММ-ДД.',
  'transports.error.time': 'Час пишеться ГГ:ХХ у 24-годинному форматі.',
  'transports.error.departureNeedsDate':
    'Часу відправлення потрібен день, на який він припадає.',
  'transports.error.arrivalNeedsDate':
    'Часу прибуття потрібен день, на який він припадає.',
  'transports.error.code': 'Код — від 2 до 8 літер або цифр.',
  'transports.error.distance': 'Відстань — число кілометрів, до 100 000.',
  'transports.error.arrivesBeforeDeparts':
    'Цей переїзд прибуває раніше, ніж відправляється.',
  'transports.error.timingHint':
    'Зсуньте один із часів, щоб на цей переїзд справді можна було встигнути.',
  'transports.error.arrivalDayBeforeDeparture':
    'День прибуття настає раніше за день відправлення.',
  'transports.error.returnDayBeforePickUp':
    'День повернення настає раніше за день отримання.',
  'transports.field.noDay': 'Поки без дня',
  'transports.fill.legend': 'Як це заповнити',
  'transports.fill.manual': 'Ввести самому',
  'transports.fill.searchAgain': 'Шукати знову',
  'transports.fill.search': 'Шукати рейси',
  'transports.chain.unsplit': 'Знову зробити однією подорожжю',
  'transports.field.arrivalDayHint':
    'Подорож, яка прибуває наступного ранку, каже про це тут.',
  'transports.chain.splitHint':
    'Пересадка дорогою? Запишіть кожну частину з власним номером рейсу, платформою, місцем і часом.',
  'transports.chain.split': 'Розбити на ділянки',
  'transports.chain.stopNumber': 'зупинка {n}',
  'transports.chain.change': 'Пересадка {n}',
  'transports.chain.removeStation': 'Вилучити {label}',
  'transports.chain.findStation': 'Знайдіть аеропорт або станцію',
  'transports.chain.findStationFor':
    'Знайдіть аеропорт або станцію для {label}',
  'transports.chain.findPlaceholder': 'KBP, Бориспіль, Київ…',
  'transports.chain.findEmpty': 'Збігів немає — впишіть зупинку нижче самі.',
  'transports.chain.stopLabel': 'Зупинка',
  'transports.chain.stopPlaceholder': 'Київ-Пасажирський',
  'transports.chain.timezoneHint': 'За яким годинником іде ця зупинка',
  'transports.chain.timezoneAt': 'Часовий пояс у {label}',
  'transports.chain.timezonePlaceholder': 'Не вказано',
  'transports.chain.timezoneSearch': 'Токіо, Лісабон, UTC…',
  'transports.chain.acrossClocks': '{gap} між двома годинниками',
  'transports.chain.addStopAfter': 'Додати зупинку після {label}',
  'transports.chain.servicePlaceholder': 'IC 743',
  'transports.chain.leaves': 'Відправлення з {label}',
  'transports.chain.reaches': 'Прибуття до {label}',
  'transports.chain.dayOfLeg': '{label} ділянки {n}',
  'transports.chain.formError': 'Цей ланцюг зберегти не можна',
  'transports.chain.atCap':
    'Ланцюг умістить щонайбільше {max} ділянок — це межа того, що несе одне збереження, а не того, скільки пересадок має подорож.',
  'transports.chain.hint':
    'Додайте зупинку на будь-якій ділянці, щоб записати пересадку; кожна ділянка тримає свій номер потяга, платформу й місце.',
  'transports.field.timezone': 'Часовий пояс',
  'transports.field.platform': 'Платформа',
  'transports.chain.legNumber': 'Ділянка {n}',
  'transports.chain.platform': 'Платформа {value}',
  'transports.chain.seat': 'Місце {value}',
  'transports.chain.error.stopName':
    'Кожна зупинка потребує назви — саме тут ви пересідаєте.',
  'transports.chain.error.stopNameLong':
    'Назва зупинки має бути коротшою за 200 символів.',
  'transports.chain.error.timezone': 'Виберіть часовий пояс зі списку.',
  'transports.chain.error.tooManyLegs':
    'Ланцюжок вміщає щонайбільше {max} ділянок.',
  'transports.bookingRefFor': 'номер бронювання для {title}',
  'transports.doorToDoor': 'Це {gap} від дверей до дверей.',
  'transports.title.fromTo': '{operator}: {from} — {to}',
  'transports.title.from': '{operator} із {from}',
  'transports.title.to': '{operator} до {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Нічого порівнювати',
  'transports.junction.unknown.detail':
    'Вкажіть дату й час в обох переїздах, і цю пересадку буде перевірено.',
  'transports.junction.impossible.headline':
    'Відправляється на {gap} раніше, ніж прибуває попередній переїзд',
  'transports.junction.impossible.detail':
    '«{to}» відправляється раніше, ніж прибуває «{from}», тож на обидва не встигнути. Зсуньте один.',
  'transports.junction.tight.headline': '{gap} на пересадку',
  'transports.junction.tight.detail':
    'На {mode} звично потрібно близько {required}. Тут упритул.',
  'transports.junction.tight.detailAt':
    'На {mode} у {place} звично потрібно близько {required}. Тут упритул.',
  'transports.junction.ok.headline': '{gap} між ними',
  'transports.junction.ok.detail':
    'Прибуття до {landing}, але наступний переїзд відправляється з {boarding} — доведеться перебратися.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Нотатку опубліковано',
  'collab.note.toast.sharedBody': 'Усі в поїздці її бачать.',
  'collab.note.toast.shareFailed': 'Нотатку не опубліковано',
  'collab.note.toast.updated': 'Нотатку оновлено',
  'collab.note.toast.updateFailed': 'Нотатку не оновлено',
  'collab.note.dialog.editTitle': 'Змінити цю нотатку',
  'collab.note.dialog.addTitle': 'Нова спільна нотатка',
  'collab.note.dialog.body':
    'Поради щодо ресторанів, візові правила, код від дверей — усе, що має пам’ятати вся поїздка, в одному місці.',
  'collab.note.field.title': 'Заголовок',
  'collab.note.field.titlePlaceholder': 'Код від дверей',
  'collab.note.field.body': 'Нотатка',
  'collab.note.field.bodyPlaceholder':
    '4821, потім решітка. Ключниця ліворуч від дверей.',
  'collab.note.field.categoryHint': 'Групує дошку під фільтром. Необовʼязково.',
  'collab.note.field.categoryPlaceholder': 'Логістика',
  'collab.note.field.pin': 'Закріпити вгорі дошки',
  'collab.note.field.pinHint':
    'Закріплені нотатки йдуть першими, що б не додали.',
  'collab.note.action.saving': 'Збереження нотатки',
  'collab.note.action.save': 'Зберегти нотатку',
  'collab.note.action.share': 'Опублікувати нотатку',
  'collab.poll.toast.opened': 'Голосування відкрито',
  'collab.poll.toast.openedBody': 'Усі в поїздці можуть голосувати.',
  'collab.poll.toast.openFailed': 'Голосування не відкрито',
  'collab.poll.dialog.addTitle': 'Нове голосування',
  'collab.poll.field.question': 'Питання',
  'collab.poll.field.questionPlaceholder': 'Де вечеряємо останнього вечора?',
  'collab.poll.field.optionsLegend': 'Варіанти',
  'collab.poll.field.option': 'Варіант {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Ще один варіант',
  'collab.poll.action.addOption': 'Додати варіант',
  'collab.poll.action.removeOption': 'Видалити варіант {n}',
  'collab.poll.field.multi': 'Дозволити обирати кілька',
  'collab.poll.field.multiHint':
    'Вимкнено — один голос на людину, а змінивши думку, ви його переносите.',
  'collab.poll.action.opening': 'Відкриття голосування',
  'collab.poll.action.open': 'Відкрити голосування',
  'collab.poll.error.tooFew':
    'Голосуванню потрібно щонайменше два варіанти на вибір.',
  'collab.poll.error.duplicate':
    'Два варіанти кажуть те саме. Дайте кожному власне звучання.',
  'collab.presence.viewingNow': 'дивляться зараз',
  'collab.presence.unnamed': 'Учасник без імені',
  'collab.presence.tabsOpen': {
    one: '{name} — {count} відкрита вкладка',
    few: '{name} — {count} відкриті вкладки',
    many: '{name} — {count} відкритих вкладок',
    other: '{name} — {count} відкритої вкладки',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Погоджуюсь',
  'collab.reaction.love': 'Подобається',
  'collab.reaction.funny': 'Смішно',
  'collab.reaction.celebrate': 'Святкуємо',
  'collab.reaction.thanks': 'Дякую',
  'collab.reaction.looking': 'Дивлюсь',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, разом із вами',
  'collab.thread.today': 'Сьогодні',
  'collab.thread.emptyBody':
    'Усі учасники цієї подорожі спілкуються в одній гілці. Ухвалені тут рішення залишаються з подорожжю, а не губляться в групових чатах.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Розпочни розмову',
  'collab.thread.loadOlder': 'Завантажити раніші повідомлення',
  'collab.thread.loadingOlder': 'Завантаження раніших повідомлень',
  'collab.thread.loadOlderFailed': 'Не вдалося завантажити раніші повідомлення',
  'collab.thread.retry': 'Спробувати знову',
  'collab.thread.start': 'Тут починається розмова',
  'collab.thread.loadedEarlier': {
    one: 'Завантажено {earlier} попереднє повідомлення',
    few: 'Завантажено {earlier} попередні повідомлення',
    many: 'Завантажено {earlier} попередніх повідомлень',
    other: 'Завантажено {earlier} попереднього повідомлення',
  },
  'collab.thread.newFrom': 'Нове повідомлення від {name}',
  'collab.thread.newMany': {
    one: '{new} нове повідомлення',
    few: '{new} нові повідомлення',
    many: '{new} нових повідомлень',
    other: '{new} нового повідомлення',
  },
  'collab.toast.reactionFailed': 'Реакція не збереглася',
  'collab.toast.messageDeleted': 'Повідомлення видалено',
  'collab.toast.deleteFailed': 'Повідомлення не видалено',
  'collab.toast.notSent': 'Не надіслано',
  'collab.toast.notSentBody':
    'Повідомлення не вдалося надіслати. Спробуйте за хвилину.',
  'collab.toast.messageUpdated': 'Повідомлення змінено',
  'collab.toast.editFailed': 'Правка не збереглася',
  'collab.message.deleteTitle': 'Видалити це повідомлення?',
  'collab.message.deleteBody':
    'Текст зникає з гілки. Відповіді на нього лишаються на місці.',
  'collab.message.delete': 'Видалити повідомлення',
  'collab.message.reply': 'Відповісти',
  'collab.message.menuEdit': 'Змінити повідомлення…',
  'collab.message.react': 'Відреагувати на це повідомлення',
  'collab.message.edited': 'змінено',
  'collab.message.actionsFor': 'Дії для повідомлення від: {name}',
  'collab.compose.editingYours': 'Ви редагуєте своє повідомлення',
  'collab.compose.replyingTo': 'Відповідь: {name}',
  'collab.compose.cancelReply': 'Скасувати відповідь',
  'collab.compose.cancelEdit': 'Скасувати редагування',
  'collab.compose.placeholder': 'Написати поїздці',
  'collab.compose.placeholderText': 'Напишіть щось групі…',
  'collab.compose.editPlaceholder': 'Змінити своє повідомлення',
  'collab.compose.editPlaceholderText': 'Змініть те, що написали…',
  'collab.compose.send': 'Надіслати повідомлення',
  'collab.compose.savingEdit': 'Збереження правки',
  'collab.compose.save': 'Зберегти',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint':
    'Натисни Enter для надсилання, Shift і Enter для нового рядка.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Натисни Escape для скасування.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch':
    'Скористайся кнопкою надсилання, щоб надіслати повідомлення.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Спробувати знову',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Твої зміни залишилися в полі введення. Перевір з’єднання та спробуй знову.',
  'collab.hint.sends': 'надсилає',
  'collab.hint.addsLine': 'додає рядок',
  'collab.hint.cancels': 'скасовує',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Нотатку видалено',
  'collab.toast.noteRemoveFailed': 'Нотатку не видалено',
  'collab.notes.empty.title': 'Спільних нотаток немає',
  'collab.notes.empty.body':
    'Поради щодо ресторанів, візові правила, код від дверей — усе, що має пам’ятати вся поїздка.',
  'collab.notes.empty.action': 'Напишіть першу нотатку',
  'collab.note.menu.edit': 'Змінити нотатку…',
  'collab.note.menu.unpin': 'Відкріпити',
  'collab.note.menu.pin': 'Закріпити вгорі',
  'collab.note.remove': 'Видалити нотатку',
  'collab.note.removeBody': 'Нотатка піде з дошки в усіх у поїздці.',
  'collab.note.new': 'Нова нотатка',
  'collab.poll.toast.voteFailed': 'Ваш голос не зберігся',
  'collab.poll.toast.voteFailedBody': 'Підрахунок не змінився.',
  'collab.poll.toast.closed': 'Голосування закрито',
  'collab.poll.toast.closeFailed': 'Голосування не закрито',
  'collab.poll.toast.removed': 'Голосування видалено',
  'collab.poll.toast.removeFailed': 'Голосування не видалено',
  'collab.polls.heading': 'Голосування разом',
  'collab.polls.empty.title': 'Відкритих голосувань немає',
  'collab.polls.empty.body':
    'Коли гурт не може дійти згоди щодо ресторану, поставте питання на голосування і дайте відповіді вирішитися самій.',
  'collab.polls.empty.action': 'Запитати в усіх',
  'collab.poll.menu.close': 'Закрити голосування',
  'collab.poll.remove': 'Видалити голосування',
  'collab.poll.removeTitle': 'Видалити це голосування?',
  'collab.poll.actionsFor': 'Дії для голосування «{question}»',
  'collab.badge.pinned': 'Закріплена',
  'collab.badge.closed': 'Закрите',
  'collab.badge.open': 'Відкрите',
  'collab.badge.multi': 'Вибір кількох',
  'collab.badge.leading': 'Попереду',
  'collab.poll.removeBody': {
    one: '«{question}» і його {count} голос зникнуть в усіх.',
    few: '«{question}» і його {count} голоси зникнуть в усіх.',
    many: '«{question}» і його {count} голосів зникнуть в усіх.',
    other: '«{question}» і його {count} голосу зникнуть в усіх.',
  },
  'collab.poll.result': {
    one: '{label} — {votes} з {count} голосу',
    few: '{label} — {votes} з {count} голосів',
    many: '{label} — {votes} з {count} голосів',
    other: '{label} — {votes} з {count} голосу',
  },
  'collab.poll.resultMine': {
    one: '{label} — {votes} з {count} голосу, разом із вашим',
    few: '{label} — {votes} з {count} голосів, разом із вашим',
    many: '{label} — {votes} з {count} голосів, разом із вашим',
    other: '{label} — {votes} з {count} голосу, разом із вашим',
  },
  'collab.poll.voteCount': {
    one: '{count} голос',
    few: '{count} голоси',
    many: '{count} голосів',
    other: '{count} голосу',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Не вдалося завантажити файли',
  'files.page.empty': 'Вкладень поки немає',
  'files.page.summary': '{files} · {size} у цій подорожі',
  'files.page.thisTrip': 'Ця подорож',
  'files.page.workspaceStorage': 'Сховище робочого простору',
  'files.page.photosCaption': 'Зображення з цієї подорожі',
  'files.page.documents': 'Квитки й чеки',
  'files.page.documentsCaption':
    'Готові для прикордонного контролю та бухгалтерії',
  'files.count.filtered': '{shown} з {total}',
  'files.storage.meter': '{used} з {limit}',
  'files.storage.meterUnlimited': '{used} у сховищі без обмежень',
  'files.storage.ofLimit': 'з {limit}',
  'files.storage.percentUsed': 'Використано {percent}%',
  'files.storage.unlimited': 'без обмежень',
  'files.error.missingTripFile': 'Цей файл не належить до цієї подорожі.',
  'files.error.missingCopy': 'Збережена копія цього файлу відсутня.',
  'files.reject.empty': 'Файл «{name}» порожній, тож зберігати нічого.',
  'files.reject.tooLarge':
    'Розмір файлу «{name}» становить {size}. Ліміт на один файл — {limit}.',
  'files.reject.unsupportedType':
    'У цьому робочому просторі не підтримується тип файлу «{name}». Спробуйте PDF, зображення, документ або файл календаря.',
  'files.reject.quota':
    'Для збереження файлу «{name}» потрібно {size}, але з {limit} за вашим тарифом залишилося лише {remaining}. Видаліть файл або перейдіть на вищий тариф.',
  'files.count.attached': {
    one: '{count} файл',
    few: '{count} файли',
    many: '{count} файлів',
    other: '{count} файлу',
  },
  'files.kind.document': 'Документ',
  'files.kind.photo': 'Фото',
  'files.kind.ticket': 'Квиток',
  'files.kind.receipt': 'Чек',
  'files.kind.map': 'Мапа',
  'files.kind.other': 'Інше',
  'files.kindChoice.ticket': 'Квиток або перепустка',
  'files.kindChoice.map': 'Мапа або маршрут',
  'files.toast.removed': 'Файл видалено',
  'files.toast.removeFailed': 'Файл не видалено',
  'files.toast.downloadFailed': 'Завантаження не почалося',
  'files.toast.gone': 'Цей файл більше недоступний у цій вкладці.',
  'files.toast.uploadFailed': 'Надсилання не вдалося. Спробуйте ще раз.',
  'files.toast.updated': 'Файл оновлено',
  'files.toast.updateFailed': 'Файл не оновлено',
  'files.storage.full': 'У цьому робочому просторі скінчилося місце',
  'files.storage.used':
    'Зайнято {used} з {limit}. Видаліть файл нижче або перейдіть на вищий тариф, перш ніж додавати ще щось.',
  'files.storage.perFile': 'до {size} кожен',
  'files.action.add': 'Додати файли',
  'files.action.choose': 'Вибрати файли',
  'files.action.upload': 'Надіслати файли',
  'files.places.title': 'Файл місць',
  'files.places.description':
    'Завантажте місця цієї подорожі у форматі GeoJSON або GPX. GPX містить лише місця з дійсними координатами; GeoJSON зберігає всі місця.',
  'files.places.action': 'Завантажити місця (.geojson)',
  'files.places.gpxAction': 'Завантажити місця (.gpx)',
  'files.places.gpxDone':
    'GPX завантажено. Пропущено місць без дійсних координат: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'GPX завантажено без точок. Усі місця пропущено через відсутність дійсних координат: {formattedCount}.',
  'files.places.empty': 'Додайте місця до цієї подорожі, щоб завантажити їх.',
  'files.places.error': 'Не вдалося підготувати файл місць. Спробуйте ще раз.',
  'files.places.pending': 'Підготовка файлу місць…',
  'files.places.done': 'Файл місць завантажено.',
  'files.calendar.live.action': 'Оновлюване посилання на календар',
  'files.calendar.live.title': 'Оновлюване посилання на календар',
  'files.calendar.warning':
    'Кожен із цим посиланням може без облікового запису читати місця, час, адреси й нотатки цієї подорожі. Бережіть його як пароль.',
  'files.calendar.enable.action': 'Створити посилання',
  'files.calendar.link.once':
    'Скопіюйте його зараз - ми показуємо його лише один раз. Якщо загубите, створіть нове посилання; старе перестане працювати.',
  'files.calendar.link.address': 'Адреса посилання',
  'files.calendar.link.copy': 'Копіювати посилання',
  'files.calendar.link.copied': 'Посилання скопійовано',
  'files.calendar.link.copyFailed':
    'Не вдалося скопіювати. Виділіть адресу й скопіюйте її вручну.',
  'files.calendar.link.open': 'Відкрити в застосунку календаря',
  'files.calendar.link.google': 'Додати до Google Календаря',
  'files.calendar.link.outlook': 'Додати до Outlook',
  'files.calendar.link.done': 'Готово',
  'files.calendar.link.stays':
    'Номери підтверджень, ціни й файли залишаються в planned.travel.',
  'files.calendar.freshness':
    'Застосункам календаря може знадобитися кілька годин, іноді більше, щоб показати зміну.',
  'files.calendar.state.on': 'Посилання на календар увімкнено',
  'files.calendar.state.lastFetched':
    'Календар востаннє перевірив це посилання {when}',
  'files.calendar.state.neverFetched': 'Ще не завантажувалось',
  'files.calendar.rotate.action': 'Створити нове посилання',
  'files.calendar.rotate.confirmTitle': 'Створити нове посилання?',
  'files.calendar.rotate.confirmBody':
    'Старе посилання одразу перестане працювати. Календарі, які його використовують, перестануть оновлюватися, доки ви не надасте їм нове посилання.',
  'files.calendar.rotate.busy': 'Створення нового посилання…',
  'files.calendar.error.rotate':
    'Не вдалося підтвердити створення нового посилання. Поточний стан показано нижче; за потреби спробуйте ще раз.',
  'files.calendar.rotate.confirm': 'Створити нове посилання',
  'files.calendar.off.action': 'Вимкнути',
  'files.calendar.off.confirmTitle': 'Вимкнути це посилання на календар?',
  'files.calendar.off.confirmBody':
    'Посилання відразу перестане працювати. Календарі збережуть отримані події, але більше не оновлюватимуть їх.',
  'files.calendar.off.confirm': 'Вимкнути',
  'files.calendar.off.busy': 'Вимкнення…',
  'files.calendar.closeGuard.title': 'Закрити без копіювання посилання?',
  'files.calendar.closeGuard.body':
    'Ми не зможемо показати його знову. Доведеться створити нове.',
  'files.calendar.closeGuard.confirm': 'Усе одно закрити',
  'files.calendar.closeGuard.cancel': 'Залишити відкритим',
  'files.calendar.error.enable':
    'Не вдалося підтвердити створення посилання. Поточний стан показано нижче. Якщо воно ввімкнене, але ви його не бачили, вимкніть і створіть заново.',
  'files.calendar.error.off':
    'Не вдалося підтвердити вимкнення посилання. Поточний стан показано нижче; за потреби спробуйте знову.',
  'files.calendar.error.load':
    'Не вдалося перевірити посилання на календар цієї подорожі. Спробуйте знову.',
  'files.calendar.retry': 'Спробувати знову',
  'files.calendar.off.confirmBodyUnused':
    'Цим посиланням ще не користувалися. Воно відразу перестане працювати.',
  'files.calendar.link.fallback':
    'Якщо телефон не дозволяє додати його, відкрийте цю сторінку на комп’ютері.',
  'files.calendar.link.newTab': 'відкриється в новій вкладці',
  'files.calendar.title': 'Календар',
  'files.calendar.description':
    'Додайте цю подорож до застосунку календаря, яким ви вже користуєтеся.',
  'files.calendar.download.action': 'Завантажити файл календаря (.ics)',
  'files.calendar.download.hint':
    'Знімок подорожі в її поточному вигляді. Він не оновлюється.',
  'files.calendar.undated':
    'У цієї подорожі ще немає дат, тому з’являться лише бронювання й переїзди з датою.',
  'files.calendar.download.error':
    'Не вдалося підготувати файл. Спробуйте ще раз.',
  'files.calendar.timesNote':
    'Переїзди з часовим поясом показуються в той самий момент усюди. Усе інше показується в запланований час за годинником, де б не був ваш календар.',
  'files.drop.active': 'Відпустіть, щоб надіслати',
  'files.drop.pasteHint': 'вставляє скопійоване зображення або знімок екрана',
  'files.reject.blockedType':
    '«{name}» не додано: файли XML і стиснуті SVG тут не зберігаються, з міркувань безпеки. Збережіть його як PDF або зображення й додайте натомість це.',
  'files.drop.idle': 'Перетягніть файли сюди',
  'files.empty.title': 'У цій поїздці немає файлів',
  'files.empty.body':
    'Усе, що інакше довелося б відкопувати в пошті біля стійки реєстрації, лежить тут, при поїздці, якої стосується.',
  'files.empty.hint':
    'Посадкові талони, підтвердження готелів, квитки, страхові документи та чеки, які підтверджують витрати.',
  'files.heading': 'Вкладення',
  'files.tableCaption': 'Файли, долучені до цієї поїздки',
  'files.menu.download': 'Завантажити',
  'files.menu.rename': 'Перейменувати й описати…',
  'files.menu.remove': 'Видалити файл',
  'files.remove.body':
    'Файл видаляється і зі сховища, і з поїздки, звільняючи {size}. Це не скасувати.',
  'files.queue.clear': 'Прибрати завершені',
  'files.column.file': 'Файл',
  'files.column.size': 'Розмір',
  'files.column.addedBy': 'Хто додав',
  'files.column.when': 'Коли',
  'files.status.uploaded': 'Надісланий',
  'files.status.failed': 'Невдалий',
  'files.status.cancelled': 'Скасований',
  'files.status.uploading': 'Надсилається',
  'files.status.waiting': 'Очікує',
  'files.error.nameEmpty': 'Файлу потрібна назва, за якою ви його знайдете.',
  'files.field.kindHint':
    'Визначає, під яким фільтром він стоїть і який значок отримує.',
  'files.field.kindAria': 'Вид файлу',
  'files.field.description': 'Опис',
  'files.field.descriptionPlaceholder':
    'Страховий поліс — покриває всю групу, телефон для звернень на сторінці 2.',
  'files.dialog.title': 'Дані файлу',
  'files.action.saving': 'Збереження файлу',
  'files.action.save': 'Зберегти дані',
  'files.queue.someFailed': {
    one: '{count} файл не надіслався. Причина вказана в кожному рядку — решти партії це не зачепило.',
    few: '{count} файли не надіслалися. Причина вказана в кожному рядку — решти партії це не зачепило.',
    many: '{count} файлів не надіслалося. Причина вказана в кожному рядку — решти партії це не зачепило.',
    other:
      '{count} файлу не надіслалося. Причина вказана в кожному рядку — решти партії це не зачепило.',
  },

  'files.action.cancelUploadOf': 'Скасувати надсилання: {name}',
  'files.action.dismissOf': 'Прибрати: {name}',
  'files.status.downloadingOf': 'Завантаження: {name}',
  'files.status.uploadingOf': 'Надсилання: {name}',
  'files.status.uploadingCount': {
    one: 'Надсилання {count} файлу',
    few: 'Надсилання {count} файлів',
    many: 'Надсилання {count} файлів',
    other: 'Надсилання {count} файлу',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - створено {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Експорт готовий: {title}',
  'files.export.email.body': {
    one: 'Експорт подорожі {title} готовий. Він зберігається {count} день.',
    few: 'Експорт подорожі {title} готовий. Він зберігається {count} дні.',
    many: 'Експорт подорожі {title} готовий. Він зберігається {count} днів.',
    other: 'Експорт подорожі {title} готовий. Він зберігається {count} дня.',
  },
  'files.export.email.action': 'Перейти до експорту',
  'files.export.email.text': '{body}\n\n{limit}\n\nПерейти до експорту: {url}',
  'files.export.limit': {
    one: 'Подорож зберігає {count} найновіший експорт.',
    few: 'Подорож зберігає {count} найновіші експорти.',
    many: 'Подорож зберігає {count} найновіших експортів.',
    other: 'Подорож зберігає {count} найновішого експорту.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Експорт подорожі',
  'files.export.description':
    'Друкована копія подорожі: дні, зупинки, бронювання, транспорт і проживання. Передайте її тому, хто не має облікового запису.',
  'files.export.kept': {
    one: 'Кожен експорт зберігається {count} день.',
    few: 'Кожен експорт зберігається {count} дні.',
    many: 'Кожен експорт зберігається {count} днів.',
    other: 'Кожен експорт зберігається {count} дня.',
  },
  'files.export.empty.title': 'Експортів ще немає',
  'files.export.empty.body':
    'Зробіть друковану копію подорожі, щоб надіслати тому, хто не має облікового запису.',
  'files.export.empty.bodyViewer':
    'Створити експорт може власник або редактор подорожі.',
  'files.export.format.pdf': 'Файл PDF',
  'files.export.format.html': 'Сторінка для друку',
  'files.export.artifact': 'Експорт подорожі, {date}',
  'files.export.download': 'Завантажити',
  'files.export.downloadLabelPdf': 'Завантажити PDF, створений {date}',
  'files.export.downloadLabelHtml':
    'Завантажити сторінку для друку, створену {date}',
  'files.export.error.list': 'Список експортів не завантажився.',
  'files.export.retry': 'Спробувати знову',
  'files.export.error.missing':
    'Цей експорт більше не зберігається. Експортуйте подорож ще раз.',
  'files.export.error.missingViewer': 'Цей експорт більше не зберігається.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Надсилання скасовано.',
  'files.error.badAnswer':
    'Сервер надіслав відповідь, яку цей браузер не зміг прочитати.',
  'files.error.connection':
    'Зʼєднання обірвалося під час надсилання. Перевірте мережу і спробуйте ще раз.',
  'files.error.timeout': 'Надсилання не вклалося в час. Спробуйте ще раз.',
  'files.error.refused': 'Сервер відхилив надсилання ({status}).',
  'files.error.downloadShape':
    'Завантаження повернулося у вигляді, який ми не змогли зберегти.',
  'files.error.downloadFailed': 'Завантаження не вдалося ({status}).',
  'files.toast.uploadedOne': 'Файл надіслано',
  'files.toast.uploadedManyBody': 'До поїздки додалося {size}.',
  'files.toast.failedOne': 'Цей файл не надіслався',
  'files.toast.failedManyBody': 'Черга нижче каже причину для кожного.',
  'files.error.tooMany': {
    one: 'За раз можна додати лише {count} файл, тож «{name}» лишився осторонь. Перетягніть його окремо.',
    few: 'За раз можна додати лише {count} файли, тож «{name}» лишився осторонь. Перетягніть його окремо.',
    many: 'За раз можна додати лише {count} файлів, тож «{name}» лишився осторонь. Перетягніть його окремо.',
    other:
      'За раз можна додати лише {count} файлу, тож «{name}» лишився осторонь. Перетягніть його окремо.',
  },
  'files.toast.uploadedMany': {
    one: 'Надіслано {count} файл',
    few: 'Надіслано {count} файли',
    many: 'Надіслано {count} файлів',
    other: 'Надіслано {count} файлу',
  },
  'files.toast.failedMany': {
    one: '{count} файл не надіслався',
    few: '{count} файли не надіслалися',
    many: '{count} файлів не надіслалося',
    other: '{count} файлу не надіслалося',
  },

  'files.export.request': 'Експортувати подорож',
  'files.export.includeReferences': 'Додати коди підтвердження',
  'files.export.includeReferencesHint':
    'Не позначайте, якщо надішлете файл людині поза вашим простором.',
  'files.export.pending':
    'Готуємо експорт. Можна залишити сторінку; готовий файл з’явиться у списку.',
  'files.export.slow':
    'Це триває довше, ніж зазвичай. Готовий файл з’явиться тут. Якщо ні, повторіть експорт.',
  'files.export.refresh': 'Оновити',
  'files.export.ready': 'Експорт готовий',
  'files.export.quota': {
    one: 'Місячний ліміт експортів простору становить {count} і вичерпаний. Лічильник оновиться {date}.',
    few: 'Місячний ліміт експортів простору становить {count} і вичерпаний. Лічильник оновиться {date}.',
    many: 'Місячний ліміт експортів простору становить {count} і вичерпаний. Лічильник оновиться {date}.',
    other:
      'Місячний ліміт експортів простору становить {count} і вичерпаний. Лічильник оновиться {date}.',
  },
  'files.export.error.request': 'Експорт не розпочато',
  'files.export.error.requestBody':
    'Цю спробу не враховано. Спробуйте знову за мить.',
  'files.export.doc.overview': 'Огляд',
  'files.export.doc.timezone': 'Часовий пояс',
  'files.export.doc.days': 'Дні',
  'files.export.doc.day': {
    one: 'День {count} - {date}',
    few: 'День {count} - {date}',
    many: 'День {count} - {date}',
    other: 'День {count} - {date}',
  },
  'files.export.doc.dayUndated': {
    one: 'День {count}',
    few: 'День {count}',
    many: 'День {count}',
    other: 'День {count}',
  },
  'files.export.doc.dayEmpty': 'Поки нічого не заплановано.',
  'files.export.doc.reservations': 'Бронювання',
  'files.export.doc.transport': 'Транспорт',
  'files.export.doc.reference': 'Код підтв. {code}',
  'files.export.doc.route': '{from} до {to}',
  'files.export.doc.stays': 'Де ми зупинимося',
  'files.export.doc.nights': {
    one: 'Кількість ночей: {count}',
    few: 'Кількість ночей: {count}',
    many: 'Кількість ночей: {count}',
    other: 'Кількість ночей: {count}',
  },
  'files.export.doc.truncatedDays': {
    one: 'Усі дні не вміщуються в документі. Показано днів від початку: {count}.',
    few: 'Усі дні не вміщуються в документі. Показано днів від початку: {count}.',
    many: 'Усі дні не вміщуються в документі. Показано днів від початку: {count}.',
    other:
      'Усі дні не вміщуються в документі. Показано днів від початку: {count}.',
  },
  'files.export.doc.truncatedRows': {
    one: 'Показано від початку: {count} із {total}.',
    few: 'Показано від початку: {count} із {total}.',
    many: 'Показано від початку: {count} із {total}.',
    other: 'Показано від початку: {count} із {total}.',
  },
  'files.export.notify': 'Повідомити електронною поштою, коли буде готово',
  'files.export.viewer':
    'Створювати експорт можуть лише власники й редактори. Ви можете завантажити наявні файли.',
  'files.export.jump': 'До експортів',
  'files.export.fromLink': 'За вашим посиланням',
  'files.export.linkGone':
    'Цей експорт більше не зберігається. Створіть новий нижче.',
  'files.export.allowance': {
    one: 'Цього місяця використано {used} із {count} експортів',
    few: 'Цього місяця використано {used} із {count} експортів',
    many: 'Цього місяця використано {used} із {count} експортів',
    other: 'Цього місяця використано {used} із {count} експортів',
  },
  'files.export.allowanceUnlimited': {
    one: 'Експортів цього місяця: {count}',
    few: 'Експортів цього місяця: {count}',
    many: 'Експортів цього місяця: {count}',
    other: 'Експортів цього місяця: {count}',
  },
  'files.export.linkGoneViewer': 'Цей експорт більше не зберігається.',
  'files.calendar.tab.trip': 'Ця подорож',
  'files.calendar.tab.workspace': 'Мої подорожі',
  'files.calendar.workspace.warning':
    'Кожен із цим посиланням може без облікового запису читати неархівні подорожі цього простору, у яких ви берете участь: {count} із найпізнішими датами початку. Нові подорожі з’являються автоматично. Захищайте посилання як пароль.',
  'files.calendar.workspace.nameNote':
    'У календарі це посилання має назву «planned.travel». Перейменуйте його, якщо маєте кілька.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Ліміт відпустки {year}',
  'vacay.allowance.daysLeft': {
    one: 'Залишилося {value} день',
    few: 'Залишилося {value} дні',
    many: 'Залишилося {value} днів',
    other: 'Залишилося {value} дня',
  },
  'vacay.allowance.daysOver': {
    one: 'Перевищення на {value} день',
    few: 'Перевищення на {value} дні',
    many: 'Перевищення на {value} днів',
    other: 'Перевищення на {value} дня',
  },
  'vacay.allowance.progress': 'Використано днів: {used} з {total}',
  'vacay.allowance.tile.days': 'Дні',
  'vacay.allowance.tile.used': 'Використано',
  'vacay.allowance.tile.carried': 'Перенесено',
  'vacay.allowance.tile.edit.days': 'Змінити дні, зараз {value}',
  'vacay.allowance.input.days': 'Ваш ліміт на {year} рік',
  'vacay.allowance.input.invalid': 'Введіть ціле число від 0 до 365.',
  'vacay.allowance.save': 'Зберегти',
  'vacay.allowance.cancel': 'Скасувати',
  'vacay.allowance.saving': 'Збереження…',
  'vacay.allowance.default.hint':
    'Ліміт за замовчуванням. Виберіть, щоб задати свій.',
  'vacay.allowance.saved': 'Ліміт збережено.',
  'vacay.allowance.error.days': {
    one: 'Не вдалося зберегти ваш ліміт. За {year} рік досі вказано: {value} день.',
    few: 'Не вдалося зберегти ваш ліміт. За {year} рік досі вказано: {value} дні.',
    many: 'Не вдалося зберегти ваш ліміт. За {year} рік досі вказано: {value} днів.',
    other:
      'Не вдалося зберегти ваш ліміт. За {year} рік досі вказано: {value} дня.',
  },
  'vacay.allowance.retry': 'Спробувати знову',
  'vacay.allowance.tile.edit.carried': 'Змінити перенесені дні, зараз {value}',
  'vacay.allowance.input.carried': 'Дні, перенесені на {year} рік',
  'vacay.allowance.carried.from': 'Перенесено з {year} року',
  'vacay.allowance.carried.opening':
    'Перенесено з періоду до {year} року. Виберіть, щоб змінити.',
  'vacay.allowance.carried.off': 'Перенесення вимкнено',
  'vacay.allowance.carried.wholeDays':
    'На наступний рік переносяться лише цілі дні; залишок у півдня не переноситься.',
  'vacay.allowance.error.derived':
    'Перенесені дні за {year} рік тепер розраховуються за {previousYear} роком, тому їх не можна змінити.',
  'vacay.allowance.error.carried': {
    one: 'Не вдалося зберегти перенесені дні. За {year} рік досі вказано: {value} день.',
    few: 'Не вдалося зберегти перенесені дні. За {year} рік досі вказано: {value} дні.',
    many: 'Не вдалося зберегти перенесені дні. За {year} рік досі вказано: {value} днів.',
    other:
      'Не вдалося зберегти перенесені дні. За {year} рік досі вказано: {value} дня.',
  },
  'vacay.allowance.superseded': {
    one: 'Перенесені дні за {year} рік тепер розраховуються за {previousYear} роком. Ви вводили: {value} день.',
    few: 'Перенесені дні за {year} рік тепер розраховуються за {previousYear} роком. Ви вводили: {value} дні.',
    many: 'Перенесені дні за {year} рік тепер розраховуються за {previousYear} роком. Ви вводили: {value} днів.',
    other:
      'Перенесені дні за {year} рік тепер розраховуються за {previousYear} роком. Ви вводили: {value} дня.',
  },
  'vacay.pending.loading': 'Завантаження',
  'vacay.error.title': 'Не вдалося завантажити планувальник відпусток',
  'vacay.year.previous': 'Попередній рік',
  'vacay.year.next': 'Наступний рік',
  'vacay.settings.open': 'Налаштування плану відпусток',
  'vacay.settings.title': 'Налаштування плану відпусток',
  'vacay.settings.description':
    'Як переносяться невикористані дні та скільки днів у вас за замовчуванням.',
  'vacay.settings.carryOver': 'Переносити невикористані дні на наступний рік',
  'vacay.settings.carryOver.hint':
    'Якщо вимкнути, перенесені дні буде приховано, але не видалено.',
  'vacay.settings.defaultAllowance': 'Ліміт за замовчуванням (днів на рік)',
  'vacay.settings.defaultAllowance.hint':
    'Діє для років, у яких ви не задали власний ліміт.',
  'vacay.settings.save': 'Зберегти налаштування',
  'vacay.settings.cancel': 'Скасувати',
  'vacay.settings.saved': 'Налаштування плану відпусток збережено.',
  'vacay.settings.error':
    'Не вдалося зберегти налаштування плану відпусток. Нічого не змінилося.',
  'collections.page.eyebrow': 'Колекція',
  'collections.page.all': 'Усі',
  'collections.page.back': 'Усі колекції',
  'collections.page.savedPlaces': {
    one: 'Збережені місця: {count}',
    few: 'Збережені місця: {count}',
    many: 'Збережені місця: {count}',
    other: 'Збережені місця: {count}',
  },
  'collections.page.loadErrorTitle': 'Не вдалося завантажити колекцію',
  'collections.index.eyebrow': 'Збережені місця',
  'collections.index.title': 'Колекції',
  'collections.index.intro':
    'Зберігайте знайдені місця, ще не знаючи, до якої поїздки вони належать',
  'collections.index.collectionCount': {
    one: '{count} колекція',
    few: '{count} колекції',
    many: '{count} колекцій',
    other: '{count} колекції',
  },
  'collections.index.savedPlaceCount': {
    one: '{count} збережене місце',
    few: '{count} збережені місця',
    many: '{count} збережених місць',
    other: '{count} збереженого місця',
  },
  'collections.index.placeCount': {
    one: '{count} місце',
    few: '{count} місця',
    many: '{count} місць',
    other: '{count} місця',
  },
  'collections.index.emptyTitle': 'Колекцій ще немає',
  'collections.index.emptyBody':
    'Ресторан, який порадив друг, готель із журналу, похід, на який колись таки виберетеся. Колекції зберігають усе це, доки воно не знадобиться в поїздці.',
  'collections.index.countriesTitle': 'Де вони розташовані',
  'collections.index.noCountriesTitle': 'Країн ще немає',
  'collections.index.noCountriesBody':
    'Тут з’являться збережені місця з указаною країною, спочатку країни, де місць найбільше.',
  'collections.index.loadErrorTitle': 'Не вдалося завантажити ваші колекції',
  'collections.status.idea': 'Задум',
  'collections.status.shortlisted': 'У короткому списку',
  'collections.status.planned': 'Заплановано',
  'collections.status.visited': 'Відвідано',
  'collections.status.rejected': 'Відхилено',
  'collections.sharing.everyone': 'Усі в цьому робочому просторі',
  'collections.sharing.onlyYou': 'Лише ви',
  'collections.sharing.button': 'Змінити, хто бачить цю колекцію',
  'collections.sharing.title': 'Хто бачить цю колекцію',
  'collections.sharing.everyone.body':
    'Учасники можуть переглядати колекцію, додавати, редагувати й позначати місця. Вилучити їх може власник або адміністратор.',
  'collections.sharing.onlyYou.body':
    'Ніхто інший у цьому робочому просторі не бачить цю колекцію та її місця.',
  'collections.sharing.removers':
    'Лише власник або адміністратор може вилучати місця чи видалити колекцію.',
  'collections.sharing.warning': {
    one: '{count} місце, збережене іншими, перестане бути їм видиме. Якщо знову відкрити доступ, воно з’явиться.',
    few: '{count} місця, збережені іншими, перестануть бути їм видимі. Якщо знову відкрити доступ, вони з’являться.',
    many: '{count} місць, збережених іншими, перестануть бути їм видимі. Якщо знову відкрити доступ, вони з’являться.',
    other:
      '{count} місця, збереженого іншими, перестане бути їм видиме. Якщо знову відкрити доступ, воно з’явиться.',
  },
  'collections.sharing.save': 'Зберегти',
  'collections.sharing.saved': 'Доступ оновлено.',
  'collections.sharing.failed':
    'Не вдалося змінити, хто бачить цю колекцію. Нічого не змінено.',
  'collections.sharing.unconfirmed':
    'Не вдалося підтвердити збереження. Перевірте колекцію, перш ніж повторити.',
  'collections.sharing.loadFailed':
    'Не вдалося завантажити налаштування доступу.',
  'collections.page.owner': 'Власник: {name}',
  'collections.page.ownerLeft': 'Власник: колишній учасник',
  'collections.empty.title': 'Тут ще немає збережених місць',
  'collections.empty.body':
    'Збережіть місце з мапи, іншої подорожі або рекомендації, щоб додати його до колекції.',
  'collections.filtered.title': 'Під цей фільтр нічого не підходить',
  'collections.filtered.body':
    'Виберіть інший статус або приберіть мітки, за якими фільтруєте.',
  'collections.filtered.reset': 'Скинути фільтри',
  'collections.filtered.showing': {
    one: 'Показано збережених місць: {count}',
    few: 'Показано збережених місць: {count}',
    many: 'Показано збережених місць: {count}',
    other: 'Показано збережених місць: {count}',
  },
  'collections.filters.statusGroup': 'Фільтр за статусом',
  'collections.labels.filterGroup': 'Фільтр за міткою',
  'collections.labels.panel': 'Мітки в цій колекції',
  'collections.filtered.hidden': {
    one: 'Збережені місця, приховані фільтром: {count}',
    few: 'Збережені місця, приховані фільтром: {count}',
    many: 'Збережені місця, приховані фільтром: {count}',
    other: 'Збережені місця, приховані фільтром: {count}',
  },
  'collections.labels.manage': 'Керувати мітками',
  'collections.labels.count': {
    one: '{count} мітка',
    few: '{count} мітки',
    many: '{count} міток',
    other: '{count} мітки',
  },
  'collections.manager.title': 'Мітки',
  'collections.manager.description': {
    one: 'Групуйте місця в цій колекції. Максимум міток на одне місце: {count}.',
    few: 'Групуйте місця в цій колекції. Максимум міток на одне місце: {count}.',
    many: 'Групуйте місця в цій колекції. Максимум міток на одне місце: {count}.',
    other:
      'Групуйте місця в цій колекції. Максимум міток на одне місце: {count}.',
  },
  'collections.manager.empty.title': 'Міток ще немає',
  'collections.manager.empty.body':
    'Мітка — це ваше власне слово, наприклад «бранч» чи «дощовий день», яке можна додати до будь-якого місця.',
  'collections.manager.name': 'Назва мітки',
  'collections.manager.colour': 'Колір',
  'collections.manager.add': 'Додати мітку',
  'collections.manager.rename': 'Перейменувати {name}',
  'collections.manager.save': 'Зберегти',
  'collections.manager.cancel': 'Скасувати',
  'collections.manager.colourOf': 'Колір мітки {name}',
  'collections.manager.duplicate': 'Мітка з такою назвою вже є в цій колекції.',
  'collections.manager.limit': {
    one: 'У цій колекції вже максимальна кількість міток: {count}.',
    few: 'У цій колекції вже максимальна кількість міток: {count}.',
    many: 'У цій колекції вже максимальна кількість міток: {count}.',
    other: 'У цій колекції вже максимальна кількість міток: {count}.',
  },
  'collections.manager.deleteLabel': 'Видалити {name}',
  'collections.manager.deleteBody': {
    one: '{name}: збережених місць із цією міткою: {count}. Видалення зніме мітку з них; самі місця залишаться.',
    few: '{name}: збережених місць із цією міткою: {count}. Видалення зніме мітку з них; самі місця залишаться.',
    many: '{name}: збережених місць із цією міткою: {count}. Видалення зніме мітку з них; самі місця залишаться.',
    other:
      '{name}: збережених місць із цією міткою: {count}. Видалення зніме мітку з них; самі місця залишаться.',
  },
  'collections.manager.deleteConfirm': 'Видалити мітку',
  'collections.manager.deleteCancel': 'Залишити мітку',
  'collections.manager.saved': 'Мітку збережено',
  'collections.manager.deleted': 'Мітку видалено',
  'collections.manager.error':
    'Не вдалося підтвердити зміну мітки. Перевірте мітки перед повторною спробою.',
  'collections.manager.retry': 'Спробувати ще раз',
  'collections.manager.nameRequired': 'Дайте мітці назву.',
  'collections.manager.nameTooLong': {
    one: 'Максимальна довжина назви мітки в символах: {count}',
    few: 'Максимальна довжина назви мітки в символах: {count}',
    many: 'Максимальна довжина назви мітки в символах: {count}',
    other: 'Максимальна довжина назви мітки в символах: {count}',
  },
  'collections.placeLabels.button': 'Мітки',
  'collections.placeLabels.trigger': 'Мітки місця {place}',
  'collections.placeLabels.hiddenNow':
    '{place} більше не відповідає фільтру міток і приховане',
  'collections.placeLabels.none':
    'Міток ще немає. Створіть мітку в розділі «Керувати мітками».',
  'collections.placeLabels.full': {
    one: 'Максимум міток на одне місце: {count}.',
    few: 'Максимум міток на одне місце: {count}.',
    many: 'Максимум міток на одне місце: {count}.',
    other: 'Максимум міток на одне місце: {count}.',
  },
  'collections.placeLabels.saved': 'Мітки місця {place} оновлено',
  'collections.placeLabels.error':
    'Не вдалося підтвердити мітки місця {place}. Перевірте їх перед повторною спробою.',
  'collections.placeLabels.retry': 'Спробувати ще раз',
  'collections.card.noLocation': 'Розташування не вказано',
  'collections.card.noPrice': 'Ціну не вказано',
  'collections.card.website': 'Вебсайт',
  'collections.actions.trigger': 'Дії для {name}',
  'collections.actions.edit': 'Редагувати відомості',
  'collections.actions.delete': 'Видалити колекцію…',
  'collections.edit.title': 'Редагувати колекцію',
  'collections.edit.name': 'Ім’я',
  'collections.edit.description': 'Опис',
  'collections.edit.colour': 'Колір',
  'collections.edit.submit': 'Зберегти зміни',
  'collections.edit.saving': 'Збереження',
  'collections.edit.cancel': 'Скасувати',
  'collections.edit.saved': 'Колекцію оновлено',
  'collections.edit.errorTitle': 'Не вдалося зберегти',
  'collections.edit.error':
    'Не вдалося підтвердити збереження. Перевірте колекцію перед повторною спробою.',
  'collections.edit.nameRequired': 'Дайте колекції назву.',
  'collections.edit.nameTooLong': {
    one: 'Максимальна довжина назви в символах: {count}',
    few: 'Максимальна довжина назви в символах: {count}',
    many: 'Максимальна довжина назви в символах: {count}',
    other: 'Максимальна довжина назви в символах: {count}',
  },
  'collections.edit.currentColour': 'Поточний колір',
  'collections.delete.title': 'Видалити {name}?',
  'collections.delete.loading': 'Завантаження вмісту колекції',
  'collections.delete.loadErrorTitle': 'Не вдалося перевірити колекцію',
  'collections.delete.loadError':
    'Не вдалося прочитати поточну колекцію. Спробуйте ще раз.',
  'collections.delete.retry': 'Спробувати ще раз',
  'collections.delete.places': {
    one: 'Збережені місця: {count}',
    few: 'Збережені місця: {count}',
    many: 'Збережені місця: {count}',
    other: 'Збережені місця: {count}',
  },
  'collections.delete.labels': {
    one: 'Мітки: {count}',
    few: 'Мітки: {count}',
    many: 'Мітки: {count}',
    other: 'Мітки: {count}',
  },
  'collections.delete.irreversible':
    'Цю дію не можна скасувати. Збережені місця та мітки буде видалено разом із колекцією. Місця у ваших подорожах залишаться без змін.',
  'collections.delete.typeName': 'Введіть назву колекції, щоб видалити її.',
  'collections.delete.nameLabel': 'Назва колекції',
  'collections.delete.nameNeeded':
    'У цій колекції тепер є збережені місця. Введіть її назву для видалення.',
  'collections.delete.confirm': 'Видалити колекцію',
  'collections.delete.deleting': 'Видалення',
  'collections.delete.cancel': 'Скасувати',
  'collections.delete.deleted': 'Колекцію видалено',
  'collections.delete.error':
    'Не вдалося підтвердити видалення. Перевірте колекцію та спробуйте ще раз.',
  'collections.statusPicker.trigger':
    '{place}: статус {status}. Змінити статус',
  'collections.statusPicker.legend': 'Статус місця {place}',
  'collections.statusPicker.saved': '{place}: установлено статус {status}',
  'collections.statusPicker.hiddenNow':
    '{place} тепер має статус {status} і приховане фільтром',
  'collections.statusPicker.error':
    'Не вдалося підтвердити статус місця {place}. Перевірте його перед повторною спробою.',
  'collections.statusPicker.retry': 'Спробувати ще раз',

  'collections.edit.retry': 'Спробувати ще раз',
  'files.readOnly.title': 'Файли лише для читання',
  'files.readOnly.role':
    'Лише власники та редактори подорожі можуть завантажувати, перейменовувати або видаляти файли. Ви й надалі можете їх скачувати.',
  'files.readOnly.archived':
    'Ця подорож в архіві, тому файли доступні лише для читання. Завантажувати їх можна й надалі. Відновіть подорож, щоб їх змінити.',
  'lists.readOnly.role':
    'Ви можете переглядати ці списки. Змінювати їх можуть лише власник подорожі та редактори.',
  'lists.readOnly.archived':
    'Ця подорож в архіві, тому списки доступні лише для читання. Відновіть подорож, щоб їх змінити.',
  'vacay.kind.vacation': 'Відпустка',
  'vacay.kind.half_day': 'Пів дня відпустки',
  'vacay.kind.sick': 'Лікарняний',
  'vacay.kind.remote': 'Віддалена робота',
  'vacay.kind.holiday': 'Державне свято',
  'vacay.kind.other': 'Інше',
  'vacay.kind.cost.full': 'Використовує 1 день вашого ліміту',
  'vacay.kind.cost.half': 'Використовує пів дня вашого ліміту',
  'vacay.kind.cost.none': 'Не використовує ваш ліміт',
  'vacay.day.clear': 'Очистити цей день',
  'vacay.day.choose': 'Виберіть вид відсутності',
  'vacay.day.retry': 'Спробувати знову',
  'vacay.day.title': 'Позначити {date}',
  'vacay.day.cleared': '{date} очищено.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Мій відпочинок: вихідні заблоковані в цьому плані.',
  'vacay.day.blocked.company':
    'Мій відпочинок: неробочі дні компанії заблоковані в цьому плані.',
  'vacay.day.failed':
    'Не вдалося зберегти {date}. Показано останній збережений запис.',
  'vacay.grid.empty': 'У {year} році немає позначок',
  'vacay.grid.gesture': 'Виберіть день, щоб позначити відсутність.',
  'vacay.grid.today': 'Перейти до сьогодні',
  'vacay.grid.start': 'Перейти до початку року',
  'vacay.grid.help':
    'Стрілки змінюють день або тиждень, Page Up і Page Down місяць, Home і End переходять до меж тижня. Виберіть день для позначки.',
  'vacay.grid.others': 'Інші відсутні мандрівники: {value}',
  'vacay.legend.title': 'Умовні позначення',
  'vacay.legend.company': 'Неробочий день компанії',
  'vacay.legend.other': 'Хтось інший відсутній',
  'vacay.legend.weekend': 'Вихідні',
  'collections.leave.title': 'Вийти без збереження?',
  'collections.leave.body': 'Зміни в колекції буде втрачено.',
  'collections.leave.stay': 'Залишитися',
  'collections.leave.discard': 'Відхилити зміни й вийти',
  'lists.page.error': 'Не вдалося завантажити списки',
  'lists.page.noItems': 'Поки що немає елементів',
  'lists.page.packedOf': 'Упаковано {done} з {total}',
  'lists.stat.packed': 'Упаковано',
  'lists.stat.ofTotal': 'з {total}',
  'lists.stat.nothingYet': 'У списках поки що порожньо',
  'lists.stat.percentOfEverything': '{percent} від усього',
  'lists.stat.lists': 'Списки',
  'lists.stat.sharedList': {
    one: '{count} спільний список',
    few: '{count} спільні списки',
    many: '{count} спільних списків',
    other: '{count} спільних списків',
  },
  'lists.stat.packWeight': 'Вага спорядження',
  'lists.stat.noWeights': 'Вагу не записано',
  'lists.stat.heaviest': 'найважчий: {name}',
  'lists.stat.stillOpen': 'Ще відкрито',
  'lists.stat.everythingPacked': 'Усе упаковано',
  'lists.stat.waitingToBeTicked': 'Пункти, що чекають позначки',
  'lists.progress.everything': 'Усе, по всіх списках',
} satisfies TranslationOf<typeof En>

export default messages
