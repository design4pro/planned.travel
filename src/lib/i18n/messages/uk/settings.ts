/**
 * Everything the settings module says, in Ukrainian.
 *
 * Authored from `../en/settings.ts` (`docs/SPEC.md` §8.9). The English file is
 * the schema; `__tests__/parity.test.ts` checks the placeholders, the plural
 * branches and that nothing English is left sitting here (§8.6).
 *
 * **Plural.** `uk` needs `one` (1, 21 …) · `few` (2–4) · `many` (0, 5–20) ·
 * `other` (fractions).
 *
 * **Currency names are lower case**, as Ukrainian writes them: «євро», «фунт
 * стерлінгів», «японська єна». The ISO code beside them is derived in the
 * route.
 *
 * **Plan names are words, not proper nouns** (see the English file's note on
 * `billing.plan.*`): the stable identifier is the plan *id*, which no reader
 * sees. `Solo` is travelling alone, `Crew` is the group.
 *
 * **«Тариф», not «план»**: Ukrainian keeps «план» for a trip's itinerary, so
 * the subscription is a tariff everywhere it is named on its own.
 *
 * **Два жорсткі піксельні бюджети**, виміряні в Chromium на `/settings` при
 * 1440 (обидва `.truncate`, тож зайве обрізається, а не переноситься):
 * підпис під кожним посиланням бічної навігації — 196 px, а кнопка
 * регіонального `Select` — 206 px. Англійський оригінал сягає 189 px і
 * 212 px відповідно, тож дослівний, довший переклад обрізається. Тому
 * `nav.workspace.hint` — «Учасники та типові значення» (167 px), а
 * `regional.workspaceDefault` починається з «Із простору — » (180 px із
 * найдовшим значенням), а не з «Налаштування простору — » (240 px).
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'Історія випусків',
  'nav.releases.hint': 'Дізнайтеся про покращення',
  'releases.title': 'Історія випусків',
  'releases.description':
    'Покращення та виправлення, випущені в planned.travel.',
  'releases.version': 'Версія {version}',
  'releases.shipped': 'Випущено {date}',
  'releases.updated': 'Опис оновлено {date}',
  'releases.features': 'Покращення',
  'releases.fixes': 'Виправлення',
  'releases.empty.title': 'Описів випусків поки немає',
  'releases.empty.body':
    'Тут з’являться опубліковані покращення та виправлення.',
  'releases.error':
    'Не вдалося завантажити історію випусків. Спробуйте ще раз.',
  'releases.olderError':
    'Не вдалося завантажити старі випуски. Поточний список збережено.',
  'releases.retry': 'Спробувати ще раз',
  'releases.loading': 'Завантаження історії випусків…',
  'releases.older': 'Показати старі випуски',
  'releases.fallback': 'Ці описи доступні англійською мовою.',
  'releases.loaded': {
    one: 'Завантажено {value} старий випуск.',
    few: 'Завантажено {value} старі випуски.',
    many: 'Завантажено {value} старих випусків.',
    other: 'Завантажено {value} старого випуску.',
  },

  'workspace.invite.invite': 'Запросити',
  'workspace.invite.resend': 'Надіслати повторно',
  'workspace.invite.revoke': 'Відкликати',
  'workspace.invite.confirm': 'Відкликати запрошення',
  'workspace.invite.expired': 'Термін минув',
  'workspace.invite.by': 'Запрошує {name}',
  'workspace.invite.sent': 'Запрошення надіслано',
  'workspace.invite.revoked': 'Запрошення відкликано',
  'workspace.invite.delivery':
    'Запрошення збережено, але лист не надіслано. Надішліть повторно.',
  'workspace.invite.duplicate':
    'Запрошення вже очікує відповіді. Надішліть повторно.',
  'workspace.invite.existing': 'Ця людина вже є учасником робочого простору.',
  'workspace.invite.failed':
    'Запрошення недоступне. Оновіть список і спробуйте знову.',
  'workspace.invite.reload': 'Оновити запрошення',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Акаунт',
  'page.title': 'Налаштування',
  'page.description':
    'Усе про вас, про ваш простір і про те, як поводиться planned.travel',
  'page.error': 'Налаштування не завантажилися',

  'nav.label': 'Розділи налаштувань',
  'nav.profile': 'Профіль',
  'nav.profile.hint': 'Ви і ваш формат дат та грошей',
  'nav.language': 'Мова',
  'nav.language.hint': 'Мова, якою говорить кожен екран',
  'nav.appearance': 'Вигляд',
  'nav.appearance.hint': 'Тема, анімація та карта',
  'nav.security': 'Безпека',
  'nav.security.hint': 'Пароль, другий фактор, ключі',
  'nav.notifications': 'Повідомлення',
  'nav.notifications.hint': 'Вхідні, пошта й телефон',
  'nav.workspace': 'Простір',
  'nav.workspace.hint': 'Учасники та типові значення',
  'nav.admin': 'Консоль робочого простору',
  'nav.admin.hint': 'Учасники, запрошення та останні дії',
  'nav.billing': 'Оплата',
  'nav.billing.hint': 'Тариф, учасники та рахунки',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Зберегти зміни',
  'error.retryBody':
    'Нічого не втрачено. Перевірте з’єднання і спробуйте ще раз.',
  'role.owner': 'Власник',
  'role.admin': 'Адміністратор',
  'role.member': 'Учасник',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Із простору — {value}',
  'regional.currency.AUD': 'австралійський долар',
  'regional.currency.CAD': 'канадський долар',
  'regional.currency.CHF': 'швейцарський франк',
  'regional.currency.EUR': 'євро',
  'regional.currency.GBP': 'фунт стерлінгів',
  'regional.currency.JPY': 'японська єна',
  'regional.currency.PLN': 'польський злотий',
  'regional.currency.SEK': 'шведська крона',
  'regional.currency.USD': 'долар США',
  'regional.distance.metric': 'Кілометри',
  'regional.distance.imperial': 'Милі',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Ваш профіль не завантажився',
  'profile.account.title': 'Ваш акаунт',
  'profile.account.description':
    'Ім’я та адреса пошти приходять з того акаунта, через який ви входите.',
  'profile.email.verified': 'Пошту підтверджено',
  'profile.email.unverified': 'Пошту не підтверджено',
  'profile.twoFactor.on': 'Другий фактор увімкнено',
  'profile.figure.workspace': 'Простір',
  'profile.figure.role': 'Роль',
  'profile.figure.joined': 'У команді з',
  'profile.figure.joinedUnknown': 'Не записано',
  'profile.regional.title': 'Дати, гроші та одиниці',
  'profile.regional.description':
    'Це перекриває налаштування простору лише для вас. Залиште вибір за умовчанням — і поле піде за простором.',
  'profile.regional.saving': 'Зберігаємо ваші налаштування',
  'profile.regional.saved': 'Ваші налаштування збережено',
  'profile.regional.saveFailed': 'Ваші налаштування не збереглися',
  'profile.language.label': 'Мова',
  'profile.language.hint':
    'Обирається на окремому екрані, де кожна мова написана своїм письмом.',
  'profile.language.action': 'Змінити',
  'profile.timezone.label': 'Часовий пояс',
  'profile.timezone.hint': 'Час виїздів і прибуттів показуємо відносно нього.',
  'profile.currency.label': 'Валюта',
  'profile.currency.hint':
    'Нові поїздки починаються в цій валюті; у кожної поїздки може бути своя.',
  'profile.dateFormat.label': 'Формат дати',
  'profile.weekStart.label': 'Тиждень починається з',
  'profile.weekStart.hint':
    'Діє в кожному календарі, зокрема в річній сітці відпусток.',
  'profile.distance.label': 'Відстань',

  /* --------------------------------------------------------------- language */
  'language.error': 'Налаштування мови не завантажилися',
  'language.section.title': 'Мова',
  'language.section.description':
    'Кожен екран, кожна кнопка й кожна дата читаються мовою, яку ви виберете тут, — їх двадцять три, і кожна написана своїм письмом.',
  'language.label': 'Виберіть мову',
  'language.followWorkspace': 'Як у просторі',
  'language.state.yours': 'Ваша мова',
  'language.state.workspace': 'З налаштувань простору',
  'language.state.hint.override':
    'Ваш власний вибір. Він діє лише для вас, на кожному пристрої, звідки ви входите.',
  'language.state.hint.workspace':
    'Своєї мови у вас немає, тож ви читаєте ту, на яку налаштований простір. Власник або адміністратор може змінити її в розділі «Простір».',
  'language.saved': 'planned.travel тепер говорить мовою {language}',
  'language.saveFailed': 'Мова не змінилася',
  'language.saveFailedBody':
    'Нічого не втрачено, і ви й далі читаєте мовою {language}. Перевірте з’єднання і виберіть знову.',
  'language.reload.title': 'Вашу мову збережено',
  'language.reload.body':
    'Ця сторінка не встигла перемкнутися на {language}. Оновіть її, щоб читати продукт новою мовою.',
  'language.sample.title': 'Як читатимуться дати та числа',
  'language.sample.description':
    'Три однакові значення, записані так, як їх записує ця мова.',
  'language.sample.date': 'Дата',
  'language.sample.number': 'Число',
  'language.sample.money': 'Сума',
  'language.legal':
    'Умови та політику приватності ми публікуємо лише англійською. Усе інше в продукті перекладено.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Макет',
  'appearance.layout.label': 'Широкий макет',
  'appearance.layout.hint':
    'Використовуйте всю ширину застосунку й вирівнюйте віджети панелі з майбутньою подорожжю. Налаштування зберігається лише в цьому браузері.',
  'appearance.error': 'Вигляд не завантажився',
  'appearance.theme.title': 'Тема',
  'appearance.theme.description':
    'Обидві теми намальовані, а не вивернуті навиворіт. Візьміть ту, яку читати зручніше.',
  'appearance.theme.light': 'Світла',
  'appearance.theme.lightHint': 'Теплий папір, цілий день',
  'appearance.theme.dark': 'Темна',
  'appearance.theme.darkHint': 'Теплий графіт, ніколи не чорний',
  'appearance.theme.system': 'Системна',
  'appearance.theme.systemHint': 'Як на пристрої',
  'appearance.theme.showing': 'Зараз діє палітра: {palette}.',
  'appearance.theme.showingSystem':
    'Зараз діє палітра: {palette}, слідом за налаштуванням пристрою.',
  'appearance.palette.light': 'світла',
  'appearance.palette.dark': 'темна',
  'appearance.motion.title': 'Анімація та карти',
  'appearance.motion.label': 'Менше анімації',
  'appearance.motion.hint':
    'Згортає анімації появи до простого проявлення. Системне налаштування зменшення руху ми шануємо завжди.',
  'appearance.map.label': 'Стиль карти',
  'appearance.map.hint': 'Основа карти в планувальнику та в атласі.',
  'appearance.map.workspace': 'Як у просторі',
  'appearance.map.workspaceHint': 'Те, що вибрав власник простору.',
  'appearance.map.auto': 'Автоматичний',
  'appearance.map.autoHint': 'Слідує вашій світлій або темній темі.',
  'appearance.map.paper': 'Папір',
  'appearance.map.paperHint': 'Тепла та світла за будь-якої теми.',
  'appearance.map.charcoal': 'Графіт',
  'appearance.map.charcoalHint': 'Тепла та темна за будь-якої теми.',
  'appearance.map.quiet': 'Спокійний',
  'appearance.map.quietHint':
    'Без назв вулиць, щоб ваші позначки читалися першими.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'На спільному екрані',
  'appearance.privacy.codesLabel':
    'Приховувати коди підтвердження, доки я не попрошу',
  'appearance.privacy.codesHint':
    'Номери бронювань і коди підтвердження лишаються прихованими в розділі бронювань і в переїздах, доки ви не натиснете на них або не торкнетеся їх, і знову приховуються, коли ви переходите далі. Ціни не приховуються ніколи.',
  'appearance.saveFailed': 'Ця зміна не збереглася',
  'appearance.saveFailedBody':
    'Тут вона видна, але на наступному пристрої, звідки ви увійдете, її не буде.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Безпека не завантажилася',
  'security.unverified.title': 'Вашу адресу пошти поки не підтверджено',
  'security.unverified.body':
    'Скидання пароля та запрошення в поїздки йдуть на {email}. Підтвердження — це те, що доводить, що адреса ваша.',
  'security.unverified.action': 'Надіслати посилання знову',
  'security.signin.title': 'Вхід',
  'security.signin.description':
    'Чим ви доводите, що це ви. Другий фактор і ключі доступу сильніші за один пароль.',
  'security.email.label': 'Електронна пошта',
  'security.email.verified': 'Підтверджена',
  'security.email.unverified': 'Не підтверджена',
  'security.password.label': 'Пароль',
  'security.password.hint':
    'Змінюйте його коли завгодно — ми надішлемо одноразове посилання, а не питатимемо старий.',
  'security.password.action': 'Змінити пароль',
  'security.twoFactor.label': 'Двофакторна аутентифікація',
  'security.twoFactor.onHint':
    'Під час входу за електронною поштою та паролем запитується код із застосунку, якщо браузер не є довіреним.',
  'security.twoFactor.offHint':
    'Додайте до пароля шестизначний код із застосунку-автентифікатора.',
  'security.twoFactor.on': 'Увімк.',
  'security.twoFactor.off': 'Вимк.',
  'security.twoFactor.manage': 'Налаштувати',
  'security.twoFactor.enable': 'Увімкнути',
  'security.passkeys.label': 'Ключі доступу',
  'security.passkeys.hint':
    'Заходьте за відбитком пальця, обличчям або апаратним ключем — друкувати нічого не треба.',
  'security.passkeys.action': 'Керувати ключами',
  'security.session.title': 'Цей сеанс',
  'security.session.description': 'Браузер, у якому ви це читаєте.',
  'security.session.label': 'Виконано вхід як',
  'security.session.expires': 'Діє до {date}',
  'security.session.expiresSoon': 'скоро',
  'security.session.noExpiry': 'Термін не записано',
  'security.signOut.label': 'Вийти',
  'security.signOut.hint':
    'Завершує цей сеанс і повертає на сторінку входу. Інші пристрої залишаться всередині.',
  'security.signOut.pending': 'Виходимо',
  'security.signOut.failed': 'Вийти не вдалося',
  'security.signOut.failedBody': 'Перевірте з’єднання і спробуйте ще раз.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Налаштування повідомлень не завантажилися',
  'notifications.title': 'Повідомлення',
  'notifications.description':
    'Кожен перемикач діє лише для вас. Вимкнувши його, ви не спините подію — лише наше сповіщення про неї.',
  'notifications.caption': 'Які повідомлення доходять до якого канала',
  'notifications.event': 'Подія',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Це налаштування не збереглося',
  'notifications.saveFailedBody':
    'Перемикач повернули на місце. Перевірте з’єднання і спробуйте ще раз.',
  'notifications.channel.in_app': 'У застосунку',
  'notifications.channel.in_app.hint': 'Дзвіночок у верхній панелі',
  'notifications.channel.email': 'Ел. пошта',
  'notifications.channel.email.hint': 'На адресу, з якою ви входите',
  'notifications.channel.push': 'Пуш',
  'notifications.channel.push.hint': 'На пристроях, де ви це дозволили',
  'notifications.event.trip.invited': 'Запрошення в поїздки',
  'notifications.event.trip.invited.hint':
    'Хтось додає вас до поїздки, яку планує.',
  'notifications.event.trip.updated': 'Зміни в плані',
  'notifications.event.trip.updated.hint':
    'У поїздці, де ви є, зсувається день, зупинка або дата.',
  'notifications.event.trip.starting_soon': 'Нагадування про виїзд',
  'notifications.event.trip.starting_soon.hint':
    'Невелике нагадування в дні перед початком поїздки.',
  'notifications.event.reservation.reminder': 'Нагадування про броні',
  'notifications.event.reservation.reminder.hint':
    'Наближається нічліг, столик або білет.',
  'notifications.event.expense.added': 'Нові витрати',
  'notifications.event.expense.added.hint':
    'Хтось записує гроші, витрачені в спільній поїздці.',
  'notifications.event.expense.settled': 'Закриті баланси',
  'notifications.event.expense.settled.hint':
    'Баланс, який вас стосувався, закрито.',
  'notifications.event.list.assigned': 'Призначені завдання',
  'notifications.event.list.assigned.hint':
    'Щось зі списку речей або справ стає вашим.',
  'notifications.event.collab.message': 'Розмова про поїздку',
  'notifications.event.collab.message.hint':
    'Нові повідомлення в поїздці, куди ви їдете.',
  'notifications.event.organization.invited': 'Запрошення в простір',
  'notifications.event.organization.invited.hint':
    'Вас запрошують у робочий простір.',

  'notifications.event.billing.plan_changed': 'Зміни підписки',
  'notifications.event.billing.plan_changed.hint':
    'Ваш простір переходить на інший тариф.',
  'notifications.event.billing.invoice_paid': 'Підтвердження оплати',
  'notifications.event.billing.invoice_paid.hint':
    'Рахунок вашого простору оплачено.',
  'notifications.event.billing.payment_failed': 'Проблеми з оплатою',
  'notifications.event.billing.payment_failed.hint':
    'Списання за ваш простір не пройшло.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Простір не завантажився',
  'workspace.summary.description': 'Тариф {plan} · створено {date}',
  'workspace.summary.createdRecently': 'нещодавно',
  'workspace.summary.billingAction': 'Тариф і оплата',
  'workspace.seats.label': 'Зайняті місця',
  'workspace.seats.value': '{used} з {limit}',
  'workspace.seats.note':
    'Відкриті запрошення займають місця, тож простір ніколи не вийде за тариф, який оплачує.',
  'workspace.seatsFull.title': 'Усі місця на цьому тарифі зайняті',
  'workspace.seatsFull.body':
    '{members} і {invitations} заповнюють ліміт у {limit} місць.',
  'workspace.seatsFull.action': 'Додати місця',
  'workspace.members.count': {
    one: '{value} учасник',
    few: '{value} учасники',
    many: '{value} учасників',
    other: '{value} учасника',
  },
  'workspace.invitations.count': {
    one: '{value} запрошення в очікуванні',
    few: '{value} запрошення в очікуванні',
    many: '{value} запрошень в очікуванні',
    other: '{value} запрошення в очікуванні',
  },
  'workspace.members.title': 'Учасники',
  'workspace.members.description':
    'Усі, хто бачить поїздки, гроші та файли в цьому просторі.',
  'workspace.members.tableLabel': 'Учасники цього простору',
  'workspace.members.person': 'Людина',
  'workspace.members.role': 'Роль',
  'workspace.members.joined': 'У команді з',
  'workspace.invitations.title': 'Запрошення',
  'workspace.invitations.description':
    'Ті, кого запросили, але хто поки не увійшов.',
  'workspace.invitations.emptyTitle': 'Відкритих запрошень немає',
  'workspace.invitations.emptyBody': 'Усі запрошені в цей простір уже увійшли.',
  'workspace.invitations.expires': 'Діє до {date}',
  'workspace.invitations.expiresSoon': 'скоро',
  'workspace.defaults.title': 'Спільні налаштування',
  'workspace.defaults.description':
    'З чого починається нова поїздка й нова людина. Кожен може перекрити це для себе у своєму профілі.',
  'workspace.defaults.readOnly': 'Лише читання',
  'workspace.defaults.saving': 'Зберігаємо налаштування простору',
  'workspace.defaults.saved': 'Налаштування простору збережено',
  'workspace.defaults.saveFailed': 'Налаштування простору не збереглися',
  'workspace.defaults.saveFailedBody':
    'Змінювати їх може лише власник або адміністратор. Перевірте з’єднання і спробуйте ще раз.',
  'workspace.currency.label': 'Валюта за умовчанням',
  'workspace.currency.hint': 'У ній рахуються бюджети нових поїздок.',
  'workspace.language.label': 'Мова',
  'workspace.language.hint': 'Те, що читає учасник, який не вибрав своєї мови.',
  'workspace.timezone.label': 'Часовий пояс',
  'workspace.dateFormat.label': 'Формат дати',
  'workspace.weekStart.label': 'Тиждень починається з',
  'workspace.distance.label': 'Відстань',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Оплата не завантажилася',
  'billing.loading': 'Завантажуємо тариф і квитанції',
  'billing.status.none': 'Без підписки',
  'billing.status.trialing': 'Пробний період',
  'billing.status.active': 'Активна',
  'billing.status.past_due': 'Платіж не пройшов',
  'billing.status.unpaid': 'Не оплачена',
  'billing.status.paused': 'Припинена',
  'billing.status.canceled': 'Скасована',
  'billing.status.incomplete': 'Незавершена',
  'billing.status.incomplete_expired': 'Прострочена',

  'billing.return.pending': 'Перевіряємо зміну тарифу',
  'billing.return.checking': 'Перевіряємо стан оплати',
  'billing.return.confirmed': 'Тариф підтверджено',
  'billing.return.scheduled': 'Зміну тарифу заплановано',
  'billing.return.delayed': 'Підтвердження триває довше',
  'billing.return.body':
    'Оновіть сторінку для повторної перевірки. Якщо зміну не підтверджено, зверніться до підтримки.',
  'billing.return.scheduledBody':
    'Зміна набуде чинності {date}. До того часу діє поточний тариф. Це не підтверджує зміну кількості місць.',

  'billing.checkout.cancelledTitle': 'Оплату перервано',
  'billing.checkout.cancelledBody': 'Нічого не списано, і тариф не змінився.',
  'billing.portal.backTitle': 'Повернення зі Polar',
  'billing.portal.backBody':
    'Усе, що ви там змінили, з’явиться тут, щойно Polar це підтвердить.',
  'billing.refresh': 'Оновити',
  'billing.readOnly.title': 'Ви учасник цього простору',
  'billing.readOnly.body':
    'Підписку змінює лише власник або адміністратор. Усе нижче доступне вам тільки для читання.',

  'billing.hero.label': 'Поточний тариф',
  'billing.hero.endsAtPeriod': 'Завершиться в кінці періоду',
  'billing.hero.perYear': '/ рік',
  'billing.hero.perMonth': '/ міс.',
  'billing.hero.freeAllowance': '{trips} поїздки, один мандрівник',
  'billing.hero.perSeatLine': '{seats} × {price}',
  'billing.hero.singleTraveller': 'Один мандрівник',
  'billing.price.free': 'Безкоштовно',
  'billing.provider.opening': 'Відкриваємо Polar',
  'billing.renewal.trialEndsToday':
    'Пробний період завершується сьогодні. Перше списання відбудеться потім, якщо не скасуєш раніше.',
  'billing.renewal.trialEndsIn': {
    one: 'Пробний період завершиться за {value} день, потім відбудеться перше списання, якщо не скасуєш раніше.',
    few: 'Пробний період завершиться за {value} дні, потім відбудеться перше списання, якщо не скасуєш раніше.',
    many: 'Пробний період завершиться за {value} днів, потім відбудеться перше списання, якщо не скасуєш раніше.',
    other:
      'Пробний період завершиться за {value} дня, потім відбудеться перше списання, якщо не скасуєш раніше.',
  },
  'billing.renewal.trialEnded': 'Пробний період завершився.',
  'billing.renewal.endsNoDate':
    'Цей тариф має завершитися і не буде продовжений.',
  'billing.renewal.endsOn':
    'Цей тариф завершується {date} — нічого не зникне, платні модулі просто закриються.',
  'billing.renewal.pastDue':
    'Останній платіж не пройшов. Оновіть картку, щоб не втратити платні модулі.',
  'billing.renewal.unpaid': 'Ця підписка не оплачена, а платні модулі закриті.',
  'billing.renewal.paused':
    'Ця підписка припинена. Відновіть її, коли знову збиратиметеся в дорогу.',
  'billing.renewal.lapsed':
    'Виберіть тариф нижче, щоб знову відкрити броні і щоденник.',
  'billing.renewal.incomplete':
    'Polar усе ще чекає на підтвердження цього платежу.',
  'billing.renewal.free':
    'Дві поїздки водночас, за наш рахунок. Тариф вище візьмете, коли стане тісно.',
  'billing.renewal.auto': 'Продовжується автоматично.',
  /**
   * No full stop after `{date}`: the frozen table renders a Ukrainian date as
   * «11 вер. 2026 р.», whose abbreviation point already closes the sentence.
   * A second one prints «р..». `renewal.endsOn` keeps the date away from the
   * clause boundary for the same reason.
   */
  'billing.renewal.renewsOn': 'Продовжиться {date}',

  'billing.usage.title': 'Використання',
  'billing.usage.description':
    'Рахується на ходу, тож лічильник ніколи не застаріває. Ліміти йдуть за тарифом, який діє зараз.',
  'billing.quota.seats': 'Учасники',
  'billing.quota.trips': 'Поїздки',
  'billing.quota.storageBytes': 'Сховище',
  'billing.quota.unlimited': 'Без обмежень',
  'billing.quota.places': 'Місця',
  'billing.quota.placesHint': 'У всіх подорожах цього робочого простору',
  'billing.quota.exhausted.places': 'Ліміт місць вичерпано',
  'billing.quota.over.places': 'Ліміт місць перевищено на {value}',
  'billing.quota.noLimit': 'На цьому тарифі без обмежень',
  'billing.quota.used': 'Використано: {quota}',
  'billing.quota.value': '{used} з {limit}',
  'billing.quota.over.seats': {
    one: '{value} місце понад ліміт цього тарифу',
    few: '{value} місця понад ліміт цього тарифу',
    many: '{value} місць понад ліміт цього тарифу',
    other: '{value} місця понад ліміт цього тарифу',
  },
  'billing.quota.over.trips': {
    one: '{value} місце під поїздку понад ліміт цього тарифу',
    few: '{value} місця під поїздки понад ліміт цього тарифу',
    many: '{value} місць під поїздки понад ліміт цього тарифу',
    other: '{value} місця під поїздки понад ліміт цього тарифу',
  },
  'billing.quota.over.storage': '{value} понад ліміт цього тарифу',
  'billing.quota.exhausted.seats': 'Усі місця на цьому тарифі зайняті',
  'billing.quota.exhausted.trips':
    'Усі місця під поїздки на цьому тарифі зайняті',
  'billing.quota.exhausted.storage': 'Сховище на цьому тарифі заповнене',
  'billing.quota.left': 'Залишилося {value}',

  'billing.plans.title': 'Тарифи',
  'billing.plans.description':
    'Тариф змінюйте коли завгодно. Підвищення перераховуємо по днях, а зниження чекає кінця оплаченого періоду.',
  'billing.interval.label': 'Період оплати',
  'billing.interval.monthly': 'Щомісяця',
  'billing.interval.yearly': 'Щороку',
  'billing.plan.free.name': 'Безкоштовний',
  'billing.plan.free.tagline': 'Сплануйте дві найближчі поїздки',
  'billing.plan.free.feature.trips': 'Дві поїздки водночас і до 150 місць',
  'billing.plan.free.feature.itinerary': 'Маршрут по днях і карта',
  'billing.plan.free.feature.lists': 'Списки речей і прості бюджети',
  'billing.plan.free.feature.atlas':
    'Карта світу, яка пам’ятає відвідані країни',
  'billing.plan.solo.name': 'Соло',
  'billing.plan.solo.tagline': 'Для того, хто планує все сам',
  'billing.plan.solo.feature.trips': 'Поїздки та місця без обмежень',
  'billing.plan.solo.feature.modules':
    'Усі модулі планування — броні, щоденник, бюджети, збори',
  'billing.plan.solo.feature.storage': '5 ГБ для фотографій і документів',
  'billing.plan.solo.feature.export': 'Експорт у PDF і в календар',
  'billing.plan.crew.name': 'Команда',
  'billing.plan.crew.tagline': 'Для родин, друзів і невеликих команд',
  'billing.plan.crew.feature.members': 'До десяти людей, оплата за кожного',
  'billing.plan.crew.feature.realtime':
    'Спільна робота в реальному часі з живими курсорами',
  'billing.plan.crew.feature.everything':
    'Поїздки та місця без обмежень і всі модулі',
  'billing.plan.crew.feature.storage':
    'Спільне місце для фотографій і документів усієї групи',

  'billing.plan.current': 'Поточний тариф',
  'billing.plan.currentBadge': 'Нинішній',
  'billing.plan.popular': 'Популярний',
  'billing.plan.switchYearly': 'Платити за рік',
  'billing.plan.switchMonthly': 'Платити за місяць',
  'billing.plan.upgradeTo': 'Підняти до {plan}',
  'billing.plan.changeTo': 'Змінити на {plan}',
  'billing.plan.perMemberMonth': '/ ос. / міс.',
  'billing.plan.perMonth': '/ міс.',
  'billing.plan.alwaysFree': 'Завжди безкоштовно, без картки',
  'billing.plan.billedYearly': '{amount} до оплати за рік',
  'billing.plan.billedMonthly': '{amount} до оплати за місяць',
  'billing.plan.members': 'Учасники',
  'billing.plan.membersHint': 'Змінюйте коли завгодно — оплата йде слідом.',
  'billing.plan.seatOption': {
    one: '{value} учасник',
    few: '{value} учасники',
    many: '{value} учасників',
    other: '{value} учасника',
  },

  'billing.invoices.number': 'Рахунок',
  'billing.invoices.date': 'Дата',
  'billing.invoices.amount': 'Сума',
  'billing.invoices.status': 'Статус',
  'billing.invoice.paid': 'Оплачений',
  'billing.invoice.draft': 'Чернетка',
  'billing.invoice.void': 'Анульований',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Платіжний провайдер відхилив цей запит. Спробуй за хвилину.',
  'billing.failure.reference': 'Номер звернення для підтримки: {reference}',
  'billing.failure.forbidden':
    'Ваша роль не дозволяє цього в білінгу робочого простору. Попросіть власника або адміністратора.',
  'billing.failure.providerRefused':
    'Polar не прийняв цю зміну. Звірте кількість місць із кількістю учасників і повторіть спробу або скористайтеся порталом білінгу.',
  'billing.failure.rateLimited':
    'Polar зараз перевантажений. Нічого не змінилося. Повторіть спробу за хвилину.',
  'billing.failure.notConnected':
    'Білінг у цьому розгортанні ще не підключено, тому нічого не змінилося. Зверніться до підтримки.',
  'billing.failure.orderNotInvoiceable':
    'Polar не може виставити рахунок за це замовлення. Якщо не вказано ім’я чи адресу платника, додайте їх на порталі білінгу й повторіть спробу; інакше зверніться до підтримки.',
  'billing.discount.toggle': 'Маєте промокод?',
  'billing.discount.label': 'Промокод',
  'billing.discount.hint': 'Застосується до тарифу, який ви оберете.',
  'billing.discount.hintCurrent':
    'Застосуйте його до поточного тарифу або оберіть тариф нижче.',
  'billing.discount.applyCurrent': 'Застосувати до поточного тарифу',
  'billing.discount.applying': 'Застосовуємо промокод…',
  'billing.discount.invalidFormat': 'Код складається з 3–64 літер і цифр.',
  'billing.discount.rejected.invalid':
    'Цей код недійсний. Перевірте його й спробуйте ще раз.',
  'billing.discount.rejected.rateLimited':
    'Забагато спроб. Спробуйте ще раз за годину.',
  'billing.discount.rejected.notApplicable':
    'Цей код не підходить для цього тарифу.',
  'billing.discount.rejected.busy':
    'Зараз не вдається перевірити коди. Спробуйте ще раз за хвилину.',
  'billing.discount.nextRenewal': 'Промокод діє з наступного продовження.',
  'billing.discount.appliedTitle': 'Промокод застосовано',
  'billing.hero.manage': 'Керування оплатою',
  'billing.hero.manageHint':
    'Картки, адреса для рахунка, номер ПДВ, квитанції та скасування — у Polar, який виставляє рахунок.',
  'billing.hero.manageHintNone':
    'Платіжного профілю ще немає. Вибір платного тарифу нижче створить його, і портал почне відкриватися.',
  'billing.portal.opening': 'Відкривається платіжний портал',
  'billing.plan.notApplied': 'Цю зміну не застосовано',
  'billing.plan.cancelInPortal': 'Скасувати в порталі',
  'billing.plan.seatsOverMax': {
    one: 'У цьому просторі {members} учасників, а {plan} рахує не більше {max}. Вилучи {value} учасника перед переходом.',
    few: 'У цьому просторі {members} учасників, а {plan} рахує не більше {max}. Вилучи {value} учасників перед переходом.',
    many: 'У цьому просторі {members} учасників, а {plan} рахує не більше {max}. Вилучи {value} учасників перед переходом.',
    other:
      'У цьому просторі {members} учасників, а {plan} рахує не більше {max}. Вилучи {value} учасника перед переходом.',
  },
  'billing.plan.seatsBelowMembers':
    'У тебе {members} учасників. Вибери щонайменше стільько ж місць — Polar відхиляє підписку, де місць менше, ніж призначень.',
  'billing.orders.title': 'Замовлення',
  'billing.orders.description':
    'Кожне замовлення цього простору, від найновішого.',
  'billing.orders.receipts': 'Усі квитанції',
  'billing.orders.unavailableTitle': 'Замовлення не завантажуються',
  'billing.orders.unavailableBody':
    'Polar не відповів вчасно щодо історії. Усе вище актуальне — спробуй за хвилину або перечитай повний запис у платіжному порталі.',
  'billing.orders.emptyTitle': 'Замовлень ще немає',
  'billing.orders.emptyCustomer':
    'Перший рахунок з’явиться тут, щойно закриється розрахунковий період.',
  'billing.orders.emptyNoCustomer':
    'Цьому простору ще нічого не виставляли. Вибери платний тариф, і рахунки почнуть тут збиратися.',
  'billing.orders.tableLabel': 'Історія замовлень',
  'billing.orders.document': 'Документ',
  'billing.orders.dateUnknown': 'Дата невідома',
  'billing.order.pending': 'В обробці',
  'billing.order.refunded': 'Повернено',
  'billing.order.partiallyRefunded': 'Частково повернено',
  'billing.order.noInvoiceDraft': 'Поки замовлення — чернетка, рахунка немає',
  'billing.order.preparing': 'Готується',
  'billing.order.renderingHint':
    'Polar ще формує рахунок {number}. Завантаження повернеться за кілька секунд.',
  'billing.order.fetching': 'Завантаження рахунка',
  'billing.order.generating': 'Polar готує рахунок',
  'billing.order.pdfLabel': 'Рахунок {number} у PDF',
  'billing.order.stillWritingTitle': 'Polar ще виписує цей рахунок',
  'billing.order.stillWritingBody':
    'Рахунок {number} формується. Завантаження повернеться саме за кілька секунд.',
  'billing.order.openFailed': 'Цей рахунок не відкрився',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Акаунт',
  'passkeys.page.title': 'Ключі доступу',
  'passkeys.page.description':
    'Ключ доступу дає змогу заходити за відбитком пальця, обличчям або апаратним ключем — друкувати нічого не треба.',
  'passkeys.page.back': 'Назад до безпеки',
  'passkeys.list.label': 'Ваші ключі доступу',
  'passkeys.add.action': 'Додати ключ доступу',
  'passkeys.add.loading': 'Чекаємо на ваш пристрій',
  'passkeys.add.added': 'Ключ доступу додано',
  'passkeys.add.dismissed': 'Ключ доступу не додано',
  'passkeys.add.exists':
    'На цьому пристрої вже є ключ доступу до вашого акаунта',
  'passkeys.add.failed': 'Ключ доступу не додано. Спробуйте ще раз.',
  'passkeys.add.stale':
    'Для вашої безпеки керування ключами доступу потребує нещодавнього входу. Якщо вибрати «Увійти знову», спочатку завершиться ваш сеанс, а потім відкриється сторінка входу.',
  'passkeys.error.sessionEnded':
    'Ваш сеанс завершено. Увійдіть знову, щоб і далі керувати ключами доступу.',
  'passkeys.signInAgain': 'Увійти знову',
  'passkeys.add.limit':
    'Досягнуто ліміту: {value} ключів доступу. Видаліть один, щоб додати інший.',
  'passkeys.add.unsupported':
    'Цей браузер не вміє створювати ключі доступу. Спробуйте інший браузер або пристрій.',
  'passkeys.empty.title': 'Ключів доступу ще немає',
  'passkeys.empty.body':
    'Додайте один — і заходьте за відбитком пальця, обличчям або апаратним ключем, нічого не друкуючи.',
  'passkeys.row.fallbackName': 'Ключ доступу · додано {date}',
  'passkeys.row.added': 'Додано {date}',
  'passkeys.row.lastUsed': 'Востаннє використано: {date}',
  'passkeys.row.neverUsed': 'Для входу ще не використовувався',
  'passkeys.badge.synced': 'Синхронізується',
  'passkeys.badge.singleDevice': 'Лише на одному пристрої',
  'passkeys.error.title': 'Ключі доступу не завантажилися',
  'passkeys.error.retry': 'Повторити',
  'passkeys.error.rateLimited': 'Забагато спроб. Повторіть за кілька хвилин.',
  'passkeys.error.generic': 'Перевірте з’єднання й повторіть спробу.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Перейменувати: {name}',
  'passkeys.rename.fieldLabel': 'Назвіть цей ключ доступу',
  'passkeys.rename.placeholder': 'Дайте назву, наприклад Робочий телефон',
  'passkeys.rename.saving': 'Зберігаємо назву',
  'passkeys.rename.saved': 'Назву збережено',
  'passkeys.rename.cancel': 'Скасувати',
  'passkeys.rename.save': 'Зберегти',
  'passkeys.rename.failed': 'Не вдалося зберегти назву. Спробуйте ще раз.',
  'passkeys.rename.missing':
    'Не вдалося зберегти назву. Перезавантажте сторінку та перевірте список ключів доступу.',
  'passkeys.rename.unknown':
    'Не вдалося підтвердити збереження. Перезавантажте сторінку й перевірте список ключів доступу.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Видалити: {name}',
  'passkeys.delete.title': 'Видалити цей ключ доступу?',
  'passkeys.delete.body':
    'Ви більше не зможете входити в цей обліковий запис за допомогою {name}.',
  'passkeys.delete.password': 'Пароль',
  'passkeys.delete.passwordHint': 'Введіть пароль для підтвердження.',
  'passkeys.delete.unnamed': 'цього ключа доступу без назви',
  'passkeys.delete.savedEntry':
    'Збережений запис може залишитися на пристрої або в менеджері паролів.',
  'passkeys.delete.confirmOnly':
    'Ви й надалі можете користуватися іншими налаштованими способами входу. Щоб видалити ключ доступу, потрібно ввійти нещодавно. Якщо сеанс розпочався давно, увійдіть знову.',
  'passkeys.delete.impersonated':
    'Ви не можете видалити ключ доступу, діючи від імені іншого облікового запису.',
  'passkeys.delete.refreshed':
    'Цей ключ доступу був недоступний. Список оновлено.',
  'passkeys.delete.unknown':
    'Не вдалося підтвердити видалення. Список ключів доступу оновлено.',
  'passkeys.delete.confirm': 'Видалити ключ доступу',
  'passkeys.delete.cancel': 'Скасувати',
  'passkeys.delete.wrongPassword': 'Цей пароль неправильний.',
  'passkeys.delete.stale':
    'Для вашої безпеки видалення ключа доступу потребує нещодавнього входу. Якщо вибрати «Увійти знову», спочатку завершиться ваш сеанс, а потім відкриється сторінка входу.',
  'passkeys.delete.removed': 'Ключ доступу видалено',
  'passkeys.delete.failed': 'Ключ доступу не видалено. Спробуйте ще раз.',
  'passkeys.delete.removing': 'Видаляємо ключ доступу',
  'passkeys.delete.passwordRequired':
    'Введіть пароль, щоб видалити цей ключ доступу.',
  'workspace.departure.leave': 'Залишити робочий простір',
  'workspace.departure.remove': 'Видалити учасника',
  'workspace.departure.title': 'Припинити участь у {workspace}?',
  'workspace.departure.body':
    '{name} втратить доступ до {workspace}. Обліковий запис, збережені подорожі та записи про витрати залишаться.',
  'workspace.departure.cancel': 'Скасувати',
  'workspace.departure.pending': 'Припинення участі…',
  'workspace.departure.lastOwner':
    'Призначте іншого учасника власником, перш ніж вийти або видалити цього власника.',
  'workspace.departure.notPermitted':
    'Ваша поточна роль не дозволяє видалити цього учасника. Оновіть список учасників перед повторною спробою.',
  'workspace.departure.notFound':
    'Ця людина більше не є учасником цього робочого простору.',
  'workspace.departure.impersonated':
    'Припиніть роботу від імені іншого користувача, перш ніж змінювати склад робочого простору.',
  'workspace.departure.failed':
    'Не вдалося підтвердити результат. Перезавантажте робочий простір перед повторною спробою.',
  'workspace.departure.removed': 'Учасника видалено',
  'workspace.departure.reload': 'Перезавантажити робочий простір',
  'workspace.departure.activationFailed':
    'Ви залишили цей робочий простір. Відкрийте наступний, щоб продовжити.',
  'workspace.departure.recover': 'Відкрити наступний простір',
  'twoFactor.back': 'Назад до безпеки',
  'twoFactor.title': 'Двофакторна автентифікація',
  'twoFactor.description':
    'Додайте другий крок під час входу за електронною поштою та паролем.',
  'twoFactor.error':
    'Не вдалося завантажити налаштування двофакторної автентифікації.',
  'twoFactor.steps.label': 'Налаштувати двофакторну автентифікацію',
  'twoFactor.steps.password': 'Підтвердьте свою особу',
  'twoFactor.steps.key': 'Додайте ключ до застосунку автентифікації',
  'twoFactor.steps.confirm': 'Введіть код',
  'twoFactor.steps.state.done': 'Готово',
  'twoFactor.steps.state.current': 'Поточний крок',
  'twoFactor.steps.state.todo': 'Не розпочато',
  'twoFactor.password.label': 'Ваш пароль',
  'twoFactor.password.hint':
    'Ми запитуємо його повторно перед зміною способу входу.',
  'twoFactor.password.submit': 'Продовжити',
  'twoFactor.password.pending': 'Налаштування',
  'twoFactor.password.invalid': 'Цей пароль неправильний.',
  'twoFactor.key.intro':
    'Додайте цей новий ключ до застосунку автентифікації та підтвердьте код. Поточний спосіб входу не зміниться до підтвердження.',
  'twoFactor.key.matrixLabel':
    'Код налаштування. Той самий ключ доступний як текст',
  'twoFactor.key.matrixFailed':
    'Не вдалося створити код для цього ключа. Введіть ключ налаштування у своєму застосунку.',
  'twoFactor.key.label': 'Ключ налаштування',
  'twoFactor.key.copy': 'Копіювати ключ',
  'twoFactor.key.copied': 'Ключ скопійовано',
  'twoFactor.key.copyFailed':
    'Браузер не зміг скопіювати ключ. Виділіть його й скопіюйте вручну.',
  'twoFactor.key.open': 'Відкрити в застосунку автентифікації',
  'twoFactor.key.startOver': 'Почати спочатку',
  'twoFactor.key.startOverHint':
    'Скасування цього налаштування не змінить поточний спосіб входу.',
  'twoFactor.key.next': 'Ключ додано',
  'twoFactor.code.label': 'Код із застосунку',
  'twoFactor.code.submit': 'Увімкнути двофакторну автентифікацію',
  'twoFactor.code.pending': 'Перевірка',
  'twoFactor.code.invalid':
    'Код не збігся. Перевірте час на телефоні й введіть найновіший код із застосунку.',
  'twoFactor.rateLimited.title': 'Забагато спроб за короткий час',
  'twoFactor.rateLimited.password':
    'Зачекайте, доки ця дія знову стане доступною, і повторіть спробу. Введені дані збережено.',
  'twoFactor.rateLimited.code':
    'Зачекайте, доки ця дія знову стане доступною, і повторіть спробу. Введені дані збережено.',
  'twoFactor.codes.title': 'Ваші резервні коди',
  'twoFactor.codes.body':
    'Кожен код працює один раз, якщо ви втратите телефон. Вони відображаються лише зараз, тому збережіть їх у безпечному місці.',
  'twoFactor.codes.copyAll': 'Копіювати всі',
  'twoFactor.codes.copied': 'Резервні коди скопійовано',
  'twoFactor.codes.download': 'Завантажити текстовим файлом',
  'twoFactor.codes.copyFailed':
    'Браузер не зміг скопіювати коди. Виділіть їх і скопіюйте вручну.',
  'twoFactor.codes.stored': 'Я зберіг ці резервні коди',
  'twoFactor.codes.done': 'Завершити',
  'twoFactor.codes.gate': 'Позначте поле, щоб продовжити.',
  'twoFactor.codes.lost':
    'Якщо спершу залишити цю сторінку, тут можна створити новий набір. Старий перестане працювати.',
  'twoFactor.codes.leave.title': 'Залишити сторінку без збереження кодів?',
  'twoFactor.codes.leave.body':
    'Резервні коди відображаються лише один раз. Якщо піти зараз, тут можна створити новий набір. Старий перестане працювати.',
  'twoFactor.codes.leave.stay': 'Залишитися тут',
  'twoFactor.codes.leave.go': 'Вийти',
  'twoFactor.on.title': 'Двофакторну автентифікацію ввімкнено',
  'twoFactor.codes.remaining': {
    one: 'Залишився {value} резервний код',
    few: 'Залишилося {value} резервні коди',
    many: 'Залишилося {value} резервних кодів',
    other: 'Залишилося {value} резервного коду',
  },
  'twoFactor.codes.none':
    'Резервних кодів не залишилося. Створіть новий набір, поки можете користуватися застосунком-автентифікатором.',
  'twoFactor.codes.failed':
    'Не вдалося перевірити ваші резервні коди. Спробуйте ще раз.',
  'twoFactor.codes.checking': 'Перевіряємо ваші резервні коди',
  'twoFactor.codes.generate': 'Створити нові резервні коди',
  'twoFactor.codes.stale':
    'Увійдіть знову, щоб побачити, скільки резервних кодів у вас залишилося.',
  'twoFactor.on.badge': 'Увімкнено',
  'twoFactor.on.body':
    'Під час входу за електронною поштою та паролем ми запитуємо код із застосунку, якщо браузер не є довіреним. Вхід через Google, Apple або ключ доступу не потребує коду.',
  'twoFactor.replace.action': 'Замінити резервні коди',
  'twoFactor.replace.title': 'Замінити ваші резервні коди?',
  'twoFactor.replace.body':
    'Ви отримаєте новий набір. Поточний перестане працювати, щойно ви продовжите.',
  'twoFactor.replace.confirm': 'Замінити',
  'twoFactor.replace.pending': 'Заміна',
  'twoFactor.nopassword.title': 'Спершу встановіть пароль',
  'twoFactor.nopassword.body':
    'Двофакторна автентифікація потребує пароля для цього облікового запису. Наступна сторінка запитає електронну пошту й надішле посилання для налаштування. Це завершить сеанси всюди. Увійдіть знову й поверніться сюди.',
  'twoFactor.nopassword.action': 'Встановити пароль',
  'twoFactor.setup.pending': 'Перевірка',
  'twoFactor.off.action': 'Вимкнути двофакторну автентифікацію',
  'twoFactor.off.title': 'Вимкнути двофакторну автентифікацію?',
  'twoFactor.off.body': 'Будь-хто з вашим паролем зможе увійти без коду.',
  'twoFactor.off.confirm': 'Вимкнути',
  'twoFactor.off.pending': 'Вимкнення',
  'twoFactor.off.cancel': 'Залишити ввімкненою',
  'security.other.label': 'Вийти на інших пристроях',
  'security.other.description':
    'На інших пристроях потрібно ввійти знову. З’єднання закриваються асинхронно; довірені браузери, Google, Apple та ключі доступу залишаються доступними.',
  'security.other.committed':
    'На інших пристроях виконано вихід. Цей пристрій залишається в системі.',
  'security.other.refused':
    'Ця операція нічого не змінила. Увійдіть знову й підтвердьте протягом п’яти хвилин.',
  'security.other.unknown':
    'Результат невідомий. Перевірте стан перед новою операцією.',
  'security.other.pending':
    'Інші сеанси відкликано. Закриття з’єднань може тривати довше.',
  'security.other.check': 'Перевірити стан',
  'twoFactor.security.effect':
    'Ця зміна завершить сеанси на інших пристроях і скасує попередню довіру до браузерів. Цей пристрій отримає новий сеанс.',
  'twoFactor.security.currentStep':
    'Використайте поточний код застосунку. Якщо ви вже використали його для зміни безпеки, зачекайте на новий.',
  'twoFactor.security.invalidProof':
    'Код неправильний або вже використаний. Введіть новий код застосунку або невикористаний резервний код.',
  'twoFactor.security.replace': 'Замінити застосунок автентифікації',
  'twoFactor.security.codesLost':
    'Зміну завершено, але нові резервні коди неможливо показати повторно. Увійдіть знову, щоб перевірити налаштування.',
  'twoFactor.security.changed': 'Налаштування безпеки змінено.',
  'twoFactor.security.fresh':
    'Увійдіть знову й підтвердьте зміну безпеки протягом п’яти хвилин.',
  'twoFactor.security.expired':
    'Термін налаштування минув. Почніть знову; чинний автентифікатор не змінився.',
  'twoFactor.security.stale':
    'Стан безпеки змінився. Оновіть його перед наступною зміною.',
  'twoFactor.security.upgrade':
    'Оновіть сторінку, щоб скористатися новими перевірками безпеки.',
  'twoFactor.security.unavailable':
    'Зміни безпеки недоступні. Оновіть сторінку, щоб перевірити знову.',
  'workspace.delete.email.deleted': 'Робочий простір видалено',
  'workspace.delete.email.receipt':
    'Простір {name} видалено назавжди. Ваш обліковий запис залишається активним.',
  'workspace.delete.email.refused': 'Видалення простору відхилено',
  'workspace.delete.email.refusal': 'Не вдалося видалити {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Не вдалося перевірити оплату. Спробуйте ще раз.',
  'workspace.delete.email.live-subscription':
    'Чинна підписка перешкоджає видаленню.',
  'workspace.delete.email.has-other-members':
    'У цьому просторі ще є інші учасники.',
  'workspace.delete.email.footer':
    'Ви надіслали запит на видалення цього робочого простору.',

  'taxonomy.title': 'Категорії місць',
  'taxonomy.description': 'Упорядкуйте місця в цьому робочому просторі.',
  'taxonomy.addCategory': 'Додати категорію',
  'taxonomy.readOnly':
    'Категоріями можуть керувати власники та адміністратори простору.',
  'taxonomy.empty':
    'Категорій поки немає. Місця можуть залишатися без категорії.',
  'taxonomy.placeCount': 'Місця: {count}',
  'taxonomy.moveUp': 'Перемістити {name} вище',
  'taxonomy.moveDown': 'Перемістити {name} нижче',
  'taxonomy.rename': 'Перейменувати {name}',
  'taxonomy.delete': 'Видалити {name}',
  'taxonomy.deleteTitle': 'Видалити категорію {name}?',
  'taxonomy.deleteImpact': 'Місця, що залишаться без категорії: {count}.',
  'taxonomy.deletePreserves':
    'Місця буде збережено. Кількість може змінюватися, поки інші редагують. Збережені місця з цією категорією також залишаться без категорії.',
  'taxonomy.loadFailed': 'Не вдалося завантажити категорії. Спробуйте ще раз.',
  'taxonomy.unknownOutcome': 'Перевіряємо, чи збережено зміну.',
  'taxonomy.reconcileFailed':
    'Не вдалося підтвердити збереження. Оновіть дані перед повторною спробою.',
  'taxonomy.stale':
    'Категорії змінилися під час редагування. Перегляньте актуальний список.',
  'taxonomy.permissionChanged':
    'Ваші права в просторі змінилися. Ви досі можете переглядати категорії.',
  'taxonomy.usage': 'Використано {used} із {limit} місць для категорій і тегів',
  'taxonomy.unlimited':
    'Використано місць для категорій і тегів: {used}. Без обмежень.',
  'taxonomy.limitReached':
    'Досягнуто ліміту категорій і тегів. Видаліть невикористаний запис перед додаванням нового.',
  'taxonomy.moved': 'Категорію {name} переміщено.',
  'taxonomy.saved': 'Категорію збережено.',
  'taxonomy.deleted': 'Категорію видалено. Місця збережено.',
  'taxonomy.reload': 'Оновити',
  'taxonomy.review':
    'Перегляньте актуальний список перед повторною спробою. Чернетку збережено.',
  'taxonomy.colourInvalid': 'Введіть шістнадцятковий колір, наприклад #3b82f6.',
  'taxonomy.categoryRemoved':
    'Цю категорію видалено. Виберіть іншу або залиште місце без категорії.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Довідник',
  'help.eyebrow': 'Довідник',
  'help.title': 'Як користуватися planned.travel',
  'help.description': 'Простими словами про те, як екрани пов’язані між собою.',
  'help.search.label': 'Знайти статтю за назвою',
  'help.search.placeholder': 'Пошук за назвою',
  'help.search.count': {
    one: '{count} стаття',
    few: '{count} статті',
    many: '{count} статей',
    other: '{count} статті',
  },
  'help.search.clear': 'Очистити пошук',
  'help.empty.title': 'Нічого не знайдено',
  'help.empty.body':
    'Спробуйте коротше слово або очистіть пошук, щоб побачити всі статті.',
  'help.contents': 'Зміст',
  'help.contents.label': 'Зміст довідника',
  'help.next': 'Далі: {title}',
  'help.anchor.copy': 'Скопіювати посилання на розділ «{section}»',
  'help.anchor.copied': 'Посилання скопійовано',
  'help.anchor.failed':
    'Не вдалося скопіювати посилання. Адресний рядок тепер вказує на цей розділ.',
  'help.notFound.title': 'Такої статті немає',
  'help.notFound.body':
    'Можливо, посилання застаріле або з помилкою. Актуальний список є в довіднику.',
  'help.notFound.back': 'Назад до довідника',
  'help.error': 'Довідник не завантажився',
  'help.article.getting-started.title': 'Перші кроки',
  'help.article.getting-started.summary':
    'Ваш простір, перша поїздка і де що знайти.',
  'help.article.getting-started.intro':
    'planned.travel тримає всю поїздку в одному місці: дні, броні, пакування та гроші.',
  'help.article.getting-started.workspace.heading': 'Ваш простір і поїздки',
  'help.article.getting-started.workspace.body':
    'Усе, що ви плануєте, міститься в просторі, і кожна поїздка належить лише одному. Нову поїздку бачать тільки її учасники, доки не змінено видимість.',
  'help.article.getting-started.workspace.switch':
    'Ви працюєте в одному просторі за раз. У меню акаунта є список ваших просторів: між ними можна перемикатися або створити новий.',
  'help.article.getting-started.trip.heading': 'Як почати поїздку',
  'help.article.getting-started.trip.open.title': 'Відкрийте свої поїздки',
  'help.article.getting-started.trip.open.detail':
    'Виберіть «Мої поїздки» в навігації, а потім «Усі поїздки». Якщо поїздок ще немає, перший екран запропонує почати.',
  'help.article.getting-started.trip.new.title': 'Виберіть «Нова поїздка»',
  'help.article.getting-started.trip.new.detail':
    'Дайте поїздці назву. Цього достатньо: напрямок, дати й валюту бюджету можна додати пізніше.',
  'help.article.getting-started.trip.create.title': 'Створіть поїздку',
  'help.article.getting-started.trip.create.detail':
    'Виберіть «Створити поїздку». Якщо ви вказали дати, за ними буде складено план по днях.',
  'help.article.getting-started.trip.undated.title': 'Ще немає дат?',
  'help.article.getting-started.trip.undated.body':
    'Поїздка без дат усе одно має пронумеровані дні, тож планувати можна ще до будь-яких бронювань.',
  'help.article.getting-started.around.heading': 'Де що знайти',
  'help.article.getting-started.around.body':
    'Чотири розділи завжди є в навігації: на широкому екрані вгорі, на телефоні внизу:',
  'help.article.getting-started.around.trips':
    'Мої поїздки: найближчі плани та всі поїздки, які ви готуєте.',
  'help.article.getting-started.around.vacay':
    'Відпустки: дні вашої відсутності поруч із днями інших.',
  'help.article.getting-started.around.atlas':
    'Атлас: карта країн, де ви побували.',
  'help.article.getting-started.around.journey':
    'Щоденник: подорожні записи, складені з ваших поїздок.',
  'help.article.getting-started.around.tabs':
    'Усередині поїздки є вкладки «План», «Транспорт», «Броні», «Списки», «Витрати», «Файли» та «Обговорення».',
  'help.article.getting-started.around.menu':
    'У меню акаунта, яке відкривається з вашого фото, є «Налаштування», «Тариф і оплата» та цей довідник.',
  'help.article.getting-started.next.heading': 'Куди далі',
  'help.article.getting-started.next.trips.label': 'Ваші поїздки',
  'help.article.getting-started.next.trips.description':
    'Перегляньте всі поїздки або почніть нову.',
  'help.article.getting-started.next.settings.label': 'Налаштування',
  'help.article.getting-started.next.settings.description':
    'Ваш профіль, мова, вигляд і сповіщення.',
  'help.article.planning-a-trip-day-by-day.title': 'Планування поїздки по днях',
  'help.article.planning-a-trip-day-by-day.summary':
    'Додавайте місця, призначайте їм день і тримайте поруч нотатки та переїзди.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Вкладка «План» показує поїздку день за днем, поруч із мапою та панеллю зібраних вами місць.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Дні та зупинки',
  'help.article.planning-a-trip-day-by-day.days.body':
    'У кожному дні є один список у тому порядку, в якому ви його проходитимете: зупинки, нотатки й переїзди. Зупинка — це місце, яке ви поставили на певний день.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Місце без дня чекає на панелі «Місця», доки ви не призначите йому день.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Хто може змінювати план',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Змінювати його можуть власник поїздки та редактори. Усі інші можуть лише читати, а архівована поїздка доступна тільки для читання.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Як додати місце',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Виберіть «Додати місце»',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Відкриється форма нового місця.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Дайте назву',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Для початку достатньо назви. Розташування можна вказати пізніше.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Виберіть день або залиште незапланованим',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Якщо вибрати день, місце стане зупинкою цього дня. Без дня воно залишиться на панелі «Місця».',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Щоб натомість почати з мапи, відкрийте меню поруч із кнопкою «Додати місце», виберіть «Поставити на мапу» та вкажіть точку.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Переміщення між днями',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Перетягніть зупинку або нотатку за маркер, щоб змінити порядок чи перенести на інший день. У меню зупинки також є пункти «Перемістити на інший день» і «Повернути до незапланованих».',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Місце може бути в одному дні лише один раз, а нотатка завжди належить до певного дня.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Коли маркер переміщення у фокусі: візьміть елемент, пересувайте його клавішами зі стрілками, а тоді натисніть ще раз, щоб відпустити. Escape поверне його на місце.',
  'help.article.planning-a-trip-day-by-day.move.timed.title': 'Зупинки з часом',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Якщо нова позиція суперечить часу елемента, спершу з’явиться запит. Переміщення прибирає час.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Нотатки',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Виберіть «Додати нотатку» в потрібному дні для всього, що не є місцем, — наприклад, щоб нагадати собі забрати квитки.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'У дні видно один рядок нотатки. Можна додати докладніший опис, час і значок.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Броні й транспорт у плані дня',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Виберіть день, щоб побачити разом його проживання, нотатки та броні. Звідти ж можна додати проживання.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Переїзди, додані на вкладці «Транспорт», з’являються в ті дні, коли вони відбуваються. День переїзду визначається його датами, тож змінюйте їх на тій вкладці.',
  'help.article.getting-started.next.planning.label':
    'Планування поїздки по днях',
  'help.article.getting-started.next.planning.description':
    'Додавайте місця, впорядковуйте дні та зберігайте нотатки.',
  'help.article.money-and-who-owes-what.title': 'Гроші та хто кому винен',
  'help.article.money-and-who-owes-what.summary':
    'Записуйте, скільки коштує поїздка, діліть витрати й дивіться, хто кому винен.',
  'help.article.money-and-who-owes-what.intro':
    'Відкрийте поїздку й виберіть «Витрати». Там перелічено витрати поїздки та скільки кожен винен і скільки винні йому.',
  'help.article.money-and-who-owes-what.expense.heading': 'Як записати витрату',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Виберіть «Додати витрату»',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Кнопка розташована вгорі вкладки «Витрати».',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Вкажіть, на що це',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Введіть назву та суму. Можна також задати категорію й дату та додати нотатку.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Виберіть, хто платив',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'У полі «Оплатив» спочатку стоїть «Поки ніхто». Виберіть того, хто платив, щоб інші були винні йому, а потім натисніть «Додати витрату».',
  'help.article.money-and-who-owes-what.expense.change':
    'Витрату можна змінити або видалити в її рядку. Видалення не можна скасувати.',
  'help.article.money-and-who-owes-what.split.heading': 'Як поділити',
  'help.article.money-and-who-owes-what.split.body':
    'Нова витрата ділиться порівну між усіма учасниками поїздки. Зніміть позначку з тих, кого вона не стосується, або виберіть інший спосіб поділу.',
  'help.article.money-and-who-owes-what.split.equal':
    'Порівну: усі включені платять однаково.',
  'help.article.money-and-who-owes-what.split.exact':
    'Точно: ви вводите, скільки винен кожен, і суми мають давати загальний підсумок.',
  'help.article.money-and-who-owes-what.split.shares':
    'Частки: ви задаєте вагу, наприклад 2 частки на пару та 1 на кожного з решти.',
  'help.article.money-and-who-owes-what.split.percent':
    'Відсотки: ви призначаєте кожному відсоток, і разом має бути 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Валюти',
  'help.article.money-and-who-owes-what.currency.budget':
    'Кожна поїздка має валюту бюджету, яку вибирають під час створення. Підсумки й баланси показано в ній.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Якщо ви платили в іншій валюті, виберіть її у витраті та введіть, скільки це становило у валюті бюджету за випискою. Зберігаються обидві суми, і курс між ними не змінюється разом із ринковим. Якщо в поїздці вже є курс для цієї валюти, форма запропонує суму, яку можна змінити.',
  'help.article.money-and-who-owes-what.currency.display':
    '«Валюта відображення» додає другу, приблизну суму у вибраній вами валюті, лише для вас. Суму без записаного курсу позначено «Не перераховано».',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Зміна валюти бюджету',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Це може зробити лише власник поїздки на вкладці «Витрати». Він підтверджує один курс, і за ним перераховуються підсумки та баланси.',
  'help.article.money-and-who-owes-what.settle.heading': 'Як розрахуватися',
  'help.article.money-and-who-owes-what.settle.body':
    'Блок «Розрахунки» підказує, хто кому має заплатити, щоб усі були в розрахунку. «Баланси» показують стан кожного.',
  'help.article.money-and-who-owes-what.settle.record':
    'Коли хтось заплатив, натисніть «Розрахуватися» біля підказки, перевірте дані й запишіть платіж. Для будь-якого іншого платежу натисніть «Додати платіж».',
  'help.article.money-and-who-owes-what.settle.fix':
    'Платіж не можна змінити. Якщо він хибний, видаліть його й запишіть знову.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Гроші не переказуються',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Запис платежу лише оновлює баланси. Гроші ви надсилаєте самі, наприклад банківським переказом або готівкою.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Хто може змінювати витрати',
  'help.article.money-and-who-owes-what.roles.write':
    'Власники поїздки та редактори можуть додавати, змінювати й видаляти витрати та записувати платежі.',
  'help.article.money-and-who-owes-what.roles.read':
    'Читачі, а також учасники робочого простору, які бачать поїздку, але не беруть у ній участі, можуть лише читати витрати. В архівованій поїздці ніхто не може їх змінювати, доки її не відновлять.',
  'help.article.getting-started.next.money.label': 'Гроші та хто кому винен',
  'help.article.getting-started.next.money.description':
    'Записуйте витрати, діліть їх і розраховуйтеся.',
  'help.article.packing-lists.title': 'Списки речей',
  'help.article.packing-lists.summary':
    'Складайте списки речей і справ, позначайте пункти та копіюйте поїздки.',
  'help.article.packing-lists.intro':
    'Відкрийте поїздку й виберіть «Списки». Там зібрані списки речей і справ цієї поїздки.',
  'help.article.packing-lists.packs.heading': 'Збори та справи',
  'help.article.packing-lists.packs.add.title': 'Виберіть «Новий список»',
  'help.article.packing-lists.packs.add.detail':
    'Кнопка розташована вгорі вкладки «Списки».',
  'help.article.packing-lists.packs.shape.title': 'Визначте, для чого список',
  'help.article.packing-lists.packs.shape.detail':
    'Назвіть його й виберіть вид: «Збори», «Справи», «Покупки» або «Документи». У полі «Належить» залиште «Усі в поїздці» або виберіть одну людину.',
  'help.article.packing-lists.packs.items.title': 'Додайте пункти',
  'help.article.packing-lists.packs.items.detail':
    'Введіть пункт у поле під списком і натисніть Enter. Кнопка поруч із полем відкриває повну форму, де можна вказати вагу, групу або відповідального.',
  'help.article.packing-lists.packs.groups':
    'Виберіть «Додати групу», щоб розкласти пункти під заголовками, наприклад «Одяг». У порожньому списку речей є також «Додати стартовий набір» зі звичними речами для початку.',
  'help.article.packing-lists.packs.templates':
    'Щоб використати список знову, виберіть у його меню «Зберегти як шаблон». Шаблон бачать усі у вашому робочому просторі, а «З шаблону» додає до поїздки новий список на його основі.',
  'help.article.packing-lists.packs.roles.title': 'Хто може змінювати списки',
  'help.article.packing-lists.packs.roles.body':
    'Списки можуть змінювати власник і редактори поїздки. Інші, хто бачить поїздку, можуть їх читати. В архівній поїздці їх ніхто не може змінювати, доки її не відновлено.',
  'help.article.packing-lists.ticking.heading': 'Позначки',
  'help.article.packing-lists.ticking.body':
    'Позначте пункт, коли річ спаковано або справу зроблено. Усі, хто відкриває список, бачать ту саму позначку, і смуга поступу просувається.',
  'help.article.packing-lists.ticking.filters':
    '«Ще залишилося» та «Готово» відбирають пункти за позначкою. «Спільні» показує списки для всіх у поїздці, а «Мої» — ті, що належать вам.',
  'help.article.packing-lists.ticking.all':
    'У меню списку є «Позначити все», «Зняти всі позначки» та «Скинути до наступної поїздки»: пункти залишаються, а позначки знімаються.',
  'help.article.packing-lists.copy.heading': 'Копіювання поїздки',
  'help.article.packing-lists.copy.body':
    'На сторінці «Мої поїздки» відкрийте меню поїздки й виберіть «Копіювати». Назвіть копію, задайте дати або виберіть «Копіювати без дат», а тоді «Копіювати поїздку». Скопіювати поїздку може кожен, хто її бачить, і копія належить йому.',
  'help.article.packing-lists.copy.carries':
    'Переносяться дні, місця, нотатки та списки, крім списків справ. У скопійованому списку нічого не позначено й нікого не призначено.',
  'help.article.packing-lists.copy.stays.title': 'Що не копіюється',
  'help.article.packing-lists.copy.stays.body':
    'Бронювання, транспорт, проживання, витрати, файли та учасники поїздки не копіюються.',
  'help.article.getting-started.next.packing.label': 'Списки речей',
  'help.article.getting-started.next.packing.description':
    'Зберіть речі, позначайте їх і копіюйте поїздки.',
  'help.article.sharing-a-trip.title': 'Як поділитися подорожжю',
  'help.article.sharing-a-trip.summary':
    'Додавайте людей до подорожі, обирайте, що їм можна, і вирішуйте, хто її бачить.',
  'help.article.sharing-a-trip.intro':
    'Кнопка «Поділитися» вгорі подорожі відкриває екран «Учасники». На ньому видно, хто їде і хто може знайти подорож.',
  'help.article.sharing-a-trip.members.heading':
    'Учасники подорожі та їхні ролі',
  'help.article.sharing-a-trip.members.body':
    'Учасник подорожі — це людина з обліковим записом, додана до подорожі. Кожен учасник має одну роль.',
  'help.article.sharing-a-trip.members.owner':
    'Власник: може все, що може редактор, а також змінює дані подорожі, архівує чи видаляє її та керує людьми.',
  'help.article.sharing-a-trip.members.editor':
    'Редактор: змінює план і витрати, бере участь в обговоренні, нотатках та опитуваннях подорожі.',
  'help.article.sharing-a-trip.members.viewer':
    'Читач: бачить подорож, зокрема витрати й обговорення, але нічого не змінює.',
  'help.article.sharing-a-trip.members.add':
    'Щоб додати людину, власник у розділі «Додати людину» знаходить її у просторі, обирає роль у полі «Приєднується як» і натискає «Додати до подорожі».',
  'help.article.sharing-a-trip.members.change':
    'Власник може змінити роль учасника або прибрати його зі списку. У подорожі може бути кілька власників.',
  'help.article.sharing-a-trip.members.link':
    'Власник також може створити посилання-запрошення. Люди з простору, які його відкриють, можуть приєднатися читачами або редакторами, але не власниками. Якщо замінити чи вимкнути посилання, надіслані раніше копії перестануть працювати.',
  'help.article.sharing-a-trip.members.workspace.title': 'Людина не з простору',
  'help.article.sharing-a-trip.members.workspace.body':
    'Учасниками подорожі можуть бути лише люди з вашого простору. Нову людину спершу запрошує в налаштуваннях власник або адміністратор простору.',
  'help.article.sharing-a-trip.guests.heading': 'Гості',
  'help.article.sharing-a-trip.guests.body':
    'Гість — це той, хто їде з вами й не має облікового запису. Гість — лише ім’я: він не може увійти й не отримує сповіщень.',
  'help.article.sharing-a-trip.guests.add':
    'Щоб додати гостя, власник вводить ім’я в розділі «Подорожують із вами» й натискає «Додати гостя». Двоє гостей однієї подорожі не можуть мати однакове ім’я, а всього гостей може бути до 50.',
  'help.article.sharing-a-trip.guests.manage':
    'Власник може перейменувати або прибрати гостя. Якщо ця людина згодом стане учасником, власник може об’єднати гостя з цим учасником. Скасувати це неможливо.',
  'help.article.sharing-a-trip.visibility.heading': 'Хто бачить подорож',
  'help.article.sharing-a-trip.visibility.private':
    'Нова подорож приватна: її бачать лише учасники.',
  'help.article.sharing-a-trip.visibility.workspace':
    'У розділі «Хто може знайти цю подорож» власник може ввімкнути «Видима всім у просторі». Тоді будь-хто з простору зможе відкрити й читати подорож, але змінювати план зможуть лише власники та редактори.',
  'help.article.sharing-a-trip.leaving.heading': 'Як покинути подорож',
  'help.article.sharing-a-trip.leaving.body':
    'Вийти може будь-який учасник: на екрані «Учасники» натисніть «Покинути цю подорож» біля свого імені та підтвердьте.',
  'help.article.sharing-a-trip.leaving.private':
    'Усе, що ви додали, залишиться в подорожі. Приватну подорож ви не зможете відкрити, доки вас не додадуть знову. Якщо подорож видима всьому простору, читати її можна й далі.',
  'help.article.sharing-a-trip.leaving.costs':
    'Вихід не стирає вашу участь у витратах: ваші частки зберігаються, а нерозраховані суми залишаються в балансах.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Останній власник',
  'help.article.sharing-a-trip.leaving.owner.body':
    'У подорожі завжди є принаймні один власник. Якщо це лише ви, спершу зробіть власником когось іншого.',
  'help.article.getting-started.next.sharing.label': 'Як поділитися подорожжю',
  'help.article.getting-started.next.sharing.description':
    'Додавайте людей, призначайте ролі та обирайте, хто бачить подорож.',
  'help.article.your-account-and-security.title':
    'Ваш обліковий запис і безпека',
  'help.article.your-account-and-security.summary':
    'Профіль, вигляд і сповіщення, вхід і ваш робочий простір.',
  'help.article.your-account-and-security.intro':
    'Розділ «Налаштування» у меню облікового запису містить налаштування запису та робочого простору.',
  'help.article.your-account-and-security.profile.heading': 'Ваш профіль',
  'help.article.your-account-and-security.profile.body':
    'Розділ «Профіль» показує ваше ім’я, адресу електронної пошти та роль у просторі. Ім’я й адреса беруться з облікового запису, з яким ви входите.',
  'help.article.your-account-and-security.profile.regional':
    'У блоці «Дати, гроші та одиниці» можна обрати власний часовий пояс, валюту, формат дати, перший день тижня й одиницю відстані. Усе, що залишено за замовчуванням, відповідає налаштуванням простору. Натисніть «Зберегти зміни», щоб зберегти вибір.',
  'help.article.your-account-and-security.preferences.heading':
    'Мова, вигляд і сповіщення',
  'help.article.your-account-and-security.preferences.language':
    'У розділі «Мова» оберіть мову, якою читаєте продукт. Вибір діє лише для вас, на кожному пристрої, де ви входите. «Як у просторі» повертає мову простору.',
  'help.article.your-account-and-security.preferences.appearance':
    'У розділі «Вигляд» можна:',
  'help.article.your-account-and-security.preferences.theme':
    'Обрати тему «Світла», «Темна» або «Системна». «Системна» повторює налаштування пристрою.',
  'help.article.your-account-and-security.preferences.layout':
    'Увімкнути «Широкий макет», щоб використовувати всю ширину застосунку. Зберігається лише в цьому браузері.',
  'help.article.your-account-and-security.preferences.motion':
    'Увімкнути «Менше анімації», щоб приглушити анімацію.',
  'help.article.your-account-and-security.preferences.map':
    'Обрати в полі «Стиль карти» карту для планувальника й атласу.',
  'help.article.your-account-and-security.preferences.codes':
    'Увімкнути «Приховувати коди підтвердження, доки я не попрошу», щоб коди підтвердження в бронюваннях і переїздах залишалися прихованими, доки ви не натиснете на один із них.',
  'help.article.your-account-and-security.preferences.notifications':
    'У розділі «Повідомлення» кожен вид подій має власні перемикачі, зокрема «У застосунку» і «Ел. пошта». Вони діють лише для вас: вимкнення змінює те, про що вам повідомляють, а не те, що відбувається.',
  'help.article.your-account-and-security.security.heading': 'Вхід і безпека',
  'help.article.your-account-and-security.security.body':
    'Розділ «Безпека» показує, чи підтверджена ваша адреса і як ви входите.',
  'help.article.your-account-and-security.security.password':
    'Щоб задати новий пароль, натисніть «Змінити пароль», потім «Запросити нове посилання». На пошту надійде посилання, яке спрацьовує один раз і діє годину.',
  'help.article.your-account-and-security.security.two-factor':
    '«Двофакторна аутентифікація» вимагає код із застосунку-автентифікатора під час входу з поштою та паролем. Натисніть «Увімкнути», підтвердьте пароль, додайте ключ налаштування в застосунок і введіть показаний код.',
  'help.article.your-account-and-security.security.passkeys':
    'У розділі «Керувати ключами» можна додавати, перейменовувати й видаляти ключі доступу, з якими ви входите за відбитком пальця, обличчям або ключем безпеки.',
  'help.article.your-account-and-security.security.backup.title':
    'Збережіть резервні коди',
  'help.article.your-account-and-security.security.backup.body':
    'Під час увімкнення двофакторного захисту ви отримуєте резервні коди, які показуються лише тоді. Кожен спрацьовує один раз, якщо застосунок-автентифікатор недоступний.',
  'help.article.your-account-and-security.security.sessions':
    '«Вийти» завершує сеанс у цьому браузері, а інші пристрої залишаються в системі. Щоб завершити й їх, натисніть «Вийти на інших пристроях», якщо така можливість є.',
  'help.article.your-account-and-security.workspace.heading':
    'Ваш робочий простір',
  'help.article.your-account-and-security.workspace.body':
    'Робочий простір має власні подорожі, місця та людей. Якщо їх кілька, перемикайтеся між ними в меню облікового запису.',
  'help.article.your-account-and-security.workspace.settings':
    'Розділ «Простір» у «Налаштування» показує учасників і їхні ролі, зайняті місця та запрошення, що очікують. У блоці «Спільні налаштування» власник або адміністратор простору задає валюту, мову, часовий пояс, формат дати, перший день тижня й одиницю відстані, з якими починають учасники.',
  'help.article.your-account-and-security.workspace.invite':
    'Щоб запросити людину, власник або адміністратор відкриває в меню облікового запису «Адміністрування», потім «Учасники».',
  'help.article.your-account-and-security.workspace.leave':
    'Щоб вийти, натисніть «Залишити робочий простір» поруч зі своїм іменем у списку учасників і підтвердьте. Ви втратите доступ до простору. Обліковий запис залишиться, як і подорожі та записи про витрати простору.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Останній власник',
  'help.article.your-account-and-security.workspace.owner.body':
    'У просторі завжди є принаймні один власник. Якщо це лише ви, вийти не можна.',
  'help.article.getting-started.next.account.label':
    'Ваш обліковий запис і безпека',
  'help.article.getting-started.next.account.description':
    'Налаштуйте мову й тему, керуйте входом і перегляньте свій простір.',
  'help.article.keyboard-shortcuts.title': 'Комбінації клавіш',
  'help.article.keyboard-shortcuts.summary':
    'Клавіші, які працюють, коли ви пишете в розмові, переносите елементи в планері та користуєтеся мапою і її списками.',
  'help.article.keyboard-shortcuts.intro':
    'Це всі комбінації клавіш продукту. Жодна не працює всюди: кожна діє лише там, де описана.',
  'help.article.keyboard-shortcuts.conv.heading': 'Письмо в розмові',
  'help.article.keyboard-shortcuts.conv.body':
    'У полі повідомлення розмови, на пристрої з мишею або трекпадом:',
  'help.article.keyboard-shortcuts.conv.send': 'Надсилає повідомлення.',
  'help.article.keyboard-shortcuts.conv.line': 'Додає новий рядок.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Скасовує, поки ви редагуєте повідомлення або відповідаєте на нього.',
  'help.article.keyboard-shortcuts.conv.touch':
    'На сенсорному екрані Enter додає рядок. Щоб надіслати, натисніть кнопку надсилання.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Перенесення елементів у планері',
  'help.article.keyboard-shortcuts.planner.body':
    'Кожна зупинка, нотатка й перевезення в дні має ручку перестановки. Коли ручка у фокусі:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Бере елемент і, поки його утримують, опускає на день, над яким він перебуває. Enter робить те саме.',
  'help.article.keyboard-shortcuts.planner.move':
    'Переміщує утримуваний елемент угору й униз маршрутом і між днями.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Повертає утримуваний елемент на колишнє місце.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Коли нічого не утримується, спершу припиняє встановлення позначки на мапі, потім знімає вибір.',
  'help.article.keyboard-shortcuts.map.heading': 'Мапа та її списки',
  'help.article.keyboard-shortcuts.map.list':
    'В атласі список країн — одна зупинка для клавіші Tab. Коли у фокусі країна зі списку:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Іде вгору й вниз списком, по одній країні.',
  'help.article.keyboard-shortcuts.map.page':
    'Піднімається на п’ять країн. Page Down опускається на п’ять.',
  'help.article.keyboard-shortcuts.map.home':
    'Переходить до першої країни. End — до останньої.',
  'help.article.keyboard-shortcuts.map.type':
    'Уведення початку назви країни переходить до неї.',
  'help.article.keyboard-shortcuts.map.bars':
    'Фільтр категорій над мапою та елементи керування мапою — це панелі інструментів. Коли у фокусі кнопка в одній із них:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Переходить між кнопками: уздовж фільтра або вгору й униз елементами керування.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Переходить до першої кнопки. End — до останньої.',
  'help.article.getting-started.next.shortcuts.label': 'Комбінації клавіш',
  'help.article.getting-started.next.shortcuts.description':
    'Дізнайтеся, які клавіші пишуть, переносять і гортають за вас.',
  'help.article.plans-and-billing.title': 'Тарифи та оплата',
  'help.article.plans-and-billing.summary':
    'Дізнайтеся тариф і ліміти робочого простору, змініть тариф і керуйте оплатою.',
  'help.article.plans-and-billing.intro':
    'Тариф належить робочому простору, а не людині. Усе це на екрані «Оплата» у налаштуваннях.',
  'help.article.plans-and-billing.read.heading': 'Як читати тариф і ліміти',
  'help.article.plans-and-billing.read.body':
    'Угорі екрана вказано поточний тариф і те, продовжується він чи закінчується. Нижче використання показує, скільки кожного ліміту зайнято в просторі: учасників, подорожей, сховища та місць.',
  'help.article.plans-and-billing.read.live':
    'Використання рахується наживо й відповідає тарифу, що діє зараз. Індикатор повідомляє, коли ліміт вичерпано і коли тариф не має ліміту.',
  'help.article.plans-and-billing.read.role.title':
    'Змінювати можуть лише власники й адміністратори',
  'help.article.plans-and-billing.read.role.body':
    'Якщо ви учасник робочого простору, екран «Оплата» можна читати, але не змінювати.',
  'help.article.plans-and-billing.change.heading': 'Зміна тарифу',
  'help.article.plans-and-billing.change.interval.title':
    'Оберіть місяць або рік',
  'help.article.plans-and-billing.change.interval.detail':
    'Скористайтеся перемикачем «Період оплати» над тарифами.',
  'help.article.plans-and-billing.change.members.title': 'Укажіть учасників',
  'help.article.plans-and-billing.change.members.detail':
    'У тарифі з оплатою за учасника спершу оберіть їхню кількість. Вона не може бути меншою за кількість людей, які вже є в просторі.',
  'help.article.plans-and-billing.change.choose.title': 'Оберіть тариф',
  'help.article.plans-and-billing.change.choose.detail':
    'Натисніть кнопку потрібного тарифу. Залежно від зміни ви перейдете до Polar для оплати або зміна застосується, і ви повернетеся сюди.',
  'help.article.plans-and-billing.change.confirm':
    'Далі екран підтвердить новий тариф або повідомить, що зміну заплановано, і вкаже дату набуття чинності. Якщо він ще чекає, натисніть «Оновити».',
  'help.article.plans-and-billing.change.code':
    'Маєте промокод? Відкрийте «Маєте промокод?» над тарифами й введіть його. Він діє з наступного продовження.',
  'help.article.plans-and-billing.pay.heading': 'Керування оплатою',
  'help.article.plans-and-billing.pay.body':
    '«Керування оплатою» відкриває портал оплати Polar, нашого платіжного провайдера. Картку, платіжну адресу й квитанції там і налаштовують, і скасовують.',
  'help.article.plans-and-billing.pay.none':
    'Доки простір не обрав платний тариф, платіжного профілю немає, а «Керування оплатою» вимкнено. Вибір платного тарифу його створює.',
  'help.article.plans-and-billing.pay.orders':
    '«Замовлення» нижче на екрані перелічує замовлення простору, спершу найновіші.',
  'help.article.plans-and-billing.pay.failed':
    'Якщо останній платіж не пройшов, про це говорить блок тарифу вгорі. Оновіть картку на порталі.',
  'help.article.getting-started.next.billing.label': 'Тарифи та оплата',
  'help.article.getting-started.next.billing.description':
    'Дізнайтеся тариф і ліміти, змініть тариф і керуйте оплатою.',
} satisfies TranslationOf<typeof En>

export default messages
