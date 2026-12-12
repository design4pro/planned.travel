/**
 * Everything the settings module says, in Russian.
 *
 * Authored from `../en/settings.ts` (`docs/SPEC.md` §8.9). The English file is
 * the schema; `__tests__/parity.test.ts` checks the placeholders, the plural
 * branches and that nothing English is left sitting here (§8.6).
 *
 * **Plural.** `ru` needs `one` (1, 21 …) · `few` (2–4) · `many` (0, 5–20) ·
 * `other` (fractions).
 *
 * **Currency names are lower case**, as Russian writes them: «евро», «фунт
 * стерлингов», «японская иена». The ISO code beside them is derived in the
 * route.
 *
 * **Plan names are words, not proper nouns** (see the English file's note on
 * `billing.plan.*`): the stable identifier is the plan *id*, which no reader
 * sees. `Solo` is travelling alone, `Crew` is the group.
 *
 * **«Тариф», not «план»**: Russian keeps «план» for a trip's itinerary, so the
 * subscription is a tariff everywhere it is named on its own.
 *
 * **Два жёстких пиксельных бюджета**, измеренных в Chromium на `/settings`
 * при 1440 (оба `.truncate`, поэтому лишнее обрезается, а не переносится):
 * подпись под каждой ссылкой боковой навигации — 196 px, а кнопка
 * регионального `Select` — 206 px. Английский оригинал доходит до 189 px и
 * 212 px соответственно, так что дословный, более длинный перевод обрезается.
 * Поэтому `nav.language.hint` — «Язык, которым говорят экраны» (179 px), а
 * `regional.workspaceDefault` начинается с «Пространство — » (197 px с самым
 * длинным значением), а не с «Настройка пространства — » (261 px).
 */

import type { TranslationOf } from '../../types'
import type En from '../en/settings'

const messages = {
  'nav.releases': 'История выпусков',
  'nav.releases.hint': 'Посмотрите, что улучшилось',
  'releases.title': 'История выпусков',
  'releases.description':
    'Улучшения и исправления, выпущенные в planned.travel.',
  'releases.version': 'Версия {version}',
  'releases.shipped': 'Выпущено {date}',
  'releases.updated': 'Описание обновлено {date}',
  'releases.features': 'Улучшения',
  'releases.fixes': 'Исправления',
  'releases.empty.title': 'Описаний выпусков пока нет',
  'releases.empty.body':
    'Здесь появятся опубликованные улучшения и исправления.',
  'releases.error': 'Не удалось загрузить историю выпусков. Повторите попытку.',
  'releases.olderError':
    'Не удалось загрузить старые выпуски. Текущий список сохранён.',
  'releases.retry': 'Повторить',
  'releases.loading': 'Загрузка истории выпусков…',
  'releases.older': 'Показать старые выпуски',
  'releases.fallback': 'Эти описания доступны на английском языке.',
  'releases.loaded': {
    one: 'Загружен {value} старый выпуск.',
    few: 'Загружено {value} старых выпуска.',
    many: 'Загружено {value} старых выпусков.',
    other: 'Загружено {value} старого выпуска.',
  },

  'workspace.invite.invite': 'Пригласить',
  'workspace.invite.resend': 'Отправить повторно',
  'workspace.invite.revoke': 'Отозвать',
  'workspace.invite.confirm': 'Отозвать приглашение',
  'workspace.invite.expired': 'Истекло',
  'workspace.invite.by': 'Приглашает {name}',
  'workspace.invite.sent': 'Приглашение отправлено',
  'workspace.invite.revoked': 'Приглашение отозвано',
  'workspace.invite.delivery':
    'Приглашение сохранено, но отправка письма не удалась. Отправьте повторно.',
  'workspace.invite.duplicate':
    'Приглашение уже ожидает ответа. Отправьте повторно.',
  'workspace.invite.existing':
    'Этот человек уже участник рабочего пространства.',
  'workspace.invite.failed':
    'Приглашение недоступно. Обновите список и попробуйте снова.',
  'workspace.invite.reload': 'Обновить приглашения',

  /* ------------------------------------------------------------------ shell */
  'page.eyebrow': 'Аккаунт',
  'page.title': 'Настройки',
  'page.description':
    'Всё о вас, о вашем пространстве и о том, как ведёт себя planned.travel',
  'page.error': 'Настройки не загрузились',

  'nav.label': 'Разделы настроек',
  'nav.profile': 'Профиль',
  'nav.profile.hint': 'Вы и ваш формат дат и денег',
  'nav.language': 'Язык',
  'nav.language.hint': 'Язык, которым говорят экраны',
  'nav.appearance': 'Оформление',
  'nav.appearance.hint': 'Тема, анимация и карта',
  'nav.security': 'Безопасность',
  'nav.security.hint': 'Пароль, второй фактор и ключи',
  'nav.notifications': 'Уведомления',
  'nav.notifications.hint': 'Входящие, почта и телефон',
  'nav.workspace': 'Пространство',
  'nav.workspace.hint': 'Участники и общие настройки',
  'nav.admin': 'Консоль рабочего пространства',
  'nav.admin.hint': 'Участники, приглашения и последние действия',
  'nav.billing': 'Оплата',
  'nav.billing.hint': 'Тариф, участники и счета',

  /* ----------------------------------------------------------------- shared */
  'action.save': 'Сохранить изменения',
  'error.retryBody':
    'Ничего не потеряно. Проверьте соединение и попробуйте снова.',
  'role.owner': 'Владелец',
  'role.admin': 'Администратор',
  'role.member': 'Участник',

  /* -------------------------------------------------- regional option labels */
  'regional.workspaceDefault': 'Пространство — {value}',
  'regional.currency.AUD': 'австралийский доллар',
  'regional.currency.CAD': 'канадский доллар',
  'regional.currency.CHF': 'швейцарский франк',
  'regional.currency.EUR': 'евро',
  'regional.currency.GBP': 'фунт стерлингов',
  'regional.currency.JPY': 'японская иена',
  'regional.currency.PLN': 'польский злотый',
  'regional.currency.SEK': 'шведская крона',
  'regional.currency.USD': 'доллар США',
  'regional.distance.metric': 'Километры',
  'regional.distance.imperial': 'Мили',

  /* ---------------------------------------------------------------- profile */
  'profile.error': 'Ваш профиль не загрузился',
  'profile.account.title': 'Ваш аккаунт',
  'profile.account.description':
    'Имя и адрес почты приходят из того аккаунта, через который вы входите.',
  'profile.email.verified': 'Почта подтверждена',
  'profile.email.unverified': 'Почта не подтверждена',
  'profile.twoFactor.on': 'Второй фактор включён',
  'profile.figure.workspace': 'Пространство',
  'profile.figure.role': 'Роль',
  'profile.figure.joined': 'В команде с',
  'profile.figure.joinedUnknown': 'Не записано',
  'profile.regional.title': 'Даты, деньги и единицы',
  'profile.regional.description':
    'Это перекрывает настройки пространства только для вас. Оставьте выбор по умолчанию — и поле пойдёт за пространством.',
  'profile.regional.saving': 'Сохраняем ваши настройки',
  'profile.regional.saved': 'Ваши настройки сохранены',
  'profile.regional.saveFailed': 'Ваши настройки не сохранились',
  'profile.language.label': 'Язык',
  'profile.language.hint':
    'Выбирается на отдельном экране, где каждый язык написан своим письмом.',
  'profile.language.action': 'Сменить',
  'profile.timezone.label': 'Часовой пояс',
  'profile.timezone.hint':
    'Время выездов и прибытий показываем относительно него.',
  'profile.currency.label': 'Валюта',
  'profile.currency.hint':
    'Новые поездки начинаются в этой валюте; у каждой поездки может быть своя.',
  'profile.dateFormat.label': 'Формат даты',
  'profile.weekStart.label': 'Неделя начинается с',
  'profile.weekStart.hint':
    'Действует в каждом календаре, включая годовую сетку отпусков.',
  'profile.distance.label': 'Расстояние',

  /* --------------------------------------------------------------- language */
  'language.error': 'Настройки языка не загрузились',
  'language.section.title': 'Язык',
  'language.section.description':
    'Каждый экран, каждая кнопка и каждая дата читаются на языке, который вы выберете здесь, — их двадцать три, и каждый написан своим письмом.',
  'language.label': 'Выберите язык',
  'language.followWorkspace': 'Как в пространстве',
  'language.state.yours': 'Ваш язык',
  'language.state.workspace': 'Из настроек пространства',
  'language.state.hint.override':
    'Ваш собственный выбор. Он действует только для вас, на каждом устройстве, откуда вы входите.',
  'language.state.hint.workspace':
    'Своего языка у вас нет, поэтому вы читаете тот, на который настроено пространство. Владелец или администратор может сменить его в разделе «Пространство».',
  'language.saved': 'planned.travel теперь говорит на языке {language}',
  'language.saveFailed': 'Язык не сменился',
  'language.saveFailedBody':
    'Ничего не потеряно, и вы по-прежнему читаете на языке {language}. Проверьте соединение и выберите снова.',
  'language.reload.title': 'Ваш язык сохранён',
  'language.reload.body':
    'Эта страница не успела переключиться на {language}. Обновите её, чтобы читать продукт на новом языке.',
  'language.sample.title': 'Как будут читаться даты и числа',
  'language.sample.description':
    'Три одинаковых значения, записанные так, как их записывает этот язык.',
  'language.sample.date': 'Дата',
  'language.sample.number': 'Число',
  'language.sample.money': 'Сумма',
  'language.legal':
    'Условия и политику конфиденциальности мы публикуем только на английском. Всё остальное в продукте переведено.',

  /* ------------------------------------------------------------- appearance */
  'appearance.layout.title': 'Макет',
  'appearance.layout.label': 'Широкий макет',
  'appearance.layout.hint':
    'Используйте всю ширину приложения и выровняйте виджеты панели по предстоящей поездке. Настройка сохраняется только в этом браузере.',
  'appearance.error': 'Оформление не загрузилось',
  'appearance.theme.title': 'Тема',
  'appearance.theme.description':
    'Обе темы нарисованы, а не вывернуты наизнанку. Возьмите ту, которую читать удобнее.',
  'appearance.theme.light': 'Светлая',
  'appearance.theme.lightHint': 'Тёплая бумага, весь день',
  'appearance.theme.dark': 'Тёмная',
  'appearance.theme.darkHint': 'Тёплый графит, никогда не чёрный',
  'appearance.theme.system': 'Системная',
  'appearance.theme.systemHint': 'Как на устройстве',
  'appearance.theme.showing': 'Сейчас действует палитра: {palette}.',
  'appearance.theme.showingSystem':
    'Сейчас действует палитра: {palette}, следом за настройкой устройства.',
  'appearance.palette.light': 'светлая',
  'appearance.palette.dark': 'тёмная',
  'appearance.motion.title': 'Анимация и карты',
  'appearance.motion.label': 'Меньше анимации',
  'appearance.motion.hint':
    'Сворачивает анимации появления до простого проявления. Системную настройку уменьшения движения мы уважаем всегда.',
  'appearance.map.label': 'Стиль карты',
  'appearance.map.hint': 'Основа карты в планировщике и атласе.',
  'appearance.map.workspace': 'Как в пространстве',
  'appearance.map.workspaceHint': 'То, что выбрал владелец пространства.',
  'appearance.map.auto': 'Автоматический',
  'appearance.map.autoHint': 'Следует вашей светлой или тёмной теме.',
  'appearance.map.paper': 'Бумага',
  'appearance.map.paperHint': 'Тёплая и светлая при любой теме.',
  'appearance.map.charcoal': 'Графит',
  'appearance.map.charcoalHint': 'Тёплая и тёмная при любой теме.',
  'appearance.map.quiet': 'Спокойный',
  'appearance.map.quietHint':
    'Без названий улиц, чтобы ваши метки читались первыми.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'На общем экране',
  'appearance.privacy.codesLabel':
    'Скрывать коды подтверждения, пока я не попрошу',
  'appearance.privacy.codesHint':
    'Номера бронирований и коды подтверждения остаются скрытыми в разделе бронирований и в поездках, пока вы не нажмёте на них или не коснётесь их, и снова скрываются, когда вы переходите к другому. Цены не скрываются никогда.',
  'appearance.saveFailed': 'Это изменение не сохранилось',
  'appearance.saveFailedBody':
    'Здесь оно видно, но на следующем устройстве, откуда вы войдёте, его не будет.',

  /* --------------------------------------------------------------- security */
  'security.error': 'Безопасность не загрузилась',
  'security.unverified.title': 'Ваш адрес почты пока не подтверждён',
  'security.unverified.body':
    'Сбросы пароля и приглашения в поездки уходят на {email}. Подтверждение — это то, что доказывает, что адрес ваш.',
  'security.unverified.action': 'Отправить ссылку снова',
  'security.signin.title': 'Вход',
  'security.signin.description':
    'Чем вы доказываете, что это вы. Второй фактор и ключи доступа сильнее одного пароля.',
  'security.email.label': 'Электронная почта',
  'security.email.verified': 'Подтверждён',
  'security.email.unverified': 'Не подтверждён',
  'security.password.label': 'Пароль',
  'security.password.hint':
    'Меняйте его когда угодно — мы пришлём одноразовую ссылку, а не спросим старый.',
  'security.password.action': 'Сменить пароль',
  'security.twoFactor.label': 'Двухфакторная аутентификация',
  'security.twoFactor.onHint':
    'При входе по электронной почте и паролю запрашивается код из приложения, если браузер не отмечен как доверенный.',
  'security.twoFactor.offHint':
    'Добавьте к паролю шестизначный код из приложения-аутентификатора.',
  'security.twoFactor.on': 'Вкл.',
  'security.twoFactor.off': 'Выкл.',
  'security.twoFactor.manage': 'Настроить',
  'security.twoFactor.enable': 'Включить',
  'security.passkeys.label': 'Ключи доступа',
  'security.passkeys.hint':
    'Входите по отпечатку пальца, лицу или аппаратному ключу — ничего печатать не нужно.',
  'security.passkeys.action': 'Управлять ключами',
  'security.session.title': 'Этот сеанс',
  'security.session.description': 'Браузер, в котором вы это читаете.',
  'security.session.label': 'Выполнен вход как',
  'security.session.expires': 'Действует до {date}',
  'security.session.expiresSoon': 'скоро',
  'security.session.noExpiry': 'Срок не записан',
  'security.signOut.label': 'Выйти',
  'security.signOut.hint':
    'Завершает этот сеанс и возвращает на страницу входа. Другие устройства останутся внутри.',
  'security.signOut.pending': 'Выходим',
  'security.signOut.failed': 'Выйти не удалось',
  'security.signOut.failedBody': 'Проверьте соединение и попробуйте снова.',

  /* ---------------------------------------------------------- notifications */
  'notifications.error': 'Настройки уведомлений не загрузились',
  'notifications.title': 'Уведомления',
  'notifications.description':
    'Каждый переключатель действует только для вас. Выключив его, вы не остановите событие — только наше сообщение о нём.',
  'notifications.caption': 'Какие уведомления доходят до какого канала',
  'notifications.event': 'Событие',
  'notifications.switch': '{event}: {channel}',
  'notifications.saveFailed': 'Эта настройка не сохранилась',
  'notifications.saveFailedBody':
    'Переключатель вернули на место. Проверьте соединение и попробуйте снова.',
  'notifications.channel.in_app': 'В приложении',
  'notifications.channel.in_app.hint': 'Колокольчик в верхней панели',
  'notifications.channel.email': 'Эл. почта',
  'notifications.channel.email.hint': 'На адрес, с которым вы входите',
  'notifications.channel.push': 'Пуш',
  'notifications.channel.push.hint': 'На устройствах, где вы это разрешили',
  'notifications.event.trip.invited': 'Приглашения в поездки',
  'notifications.event.trip.invited.hint':
    'Кто-то добавляет вас в поездку, которую планирует.',
  'notifications.event.trip.updated': 'Изменения в плане',
  'notifications.event.trip.updated.hint':
    'В поездке, где вы участвуете, сдвигается день, остановка или дата.',
  'notifications.event.trip.starting_soon': 'Напоминания о выезде',
  'notifications.event.trip.starting_soon.hint':
    'Небольшое напоминание в дни перед началом поездки.',
  'notifications.event.reservation.reminder': 'Напоминания о бронях',
  'notifications.event.reservation.reminder.hint':
    'Приближается ночёвка, столик или билет.',
  'notifications.event.expense.added': 'Новые расходы',
  'notifications.event.expense.added.hint':
    'Кто-то записывает деньги, потраченные в общей поездке.',
  'notifications.event.expense.settled': 'Закрытые балансы',
  'notifications.event.expense.settled.hint':
    'Баланс, который вас касался, закрыт.',
  'notifications.event.list.assigned': 'Назначенные задачи',
  'notifications.event.list.assigned.hint':
    'Что-то из списка вещей или дел становится вашим.',
  'notifications.event.collab.message': 'Разговор о поездке',
  'notifications.event.collab.message.hint':
    'Новые сообщения в поездке, куда вы едете.',
  'notifications.event.organization.invited': 'Приглашения в пространство',
  'notifications.event.organization.invited.hint':
    'Вас приглашают в рабочее пространство.',

  'notifications.event.billing.plan_changed': 'Изменения подписки',
  'notifications.event.billing.plan_changed.hint':
    'Пространство переходит на другой тариф.',
  'notifications.event.billing.invoice_paid': 'Подтверждения оплаты',
  'notifications.event.billing.invoice_paid.hint':
    'Счёт вашего пространства оплачен.',
  'notifications.event.billing.payment_failed': 'Проблемы с оплатой',
  'notifications.event.billing.payment_failed.hint':
    'Списание за ваше пространство не прошло.',

  /* -------------------------------------------------------------- workspace */
  'workspace.error': 'Пространство не загрузилось',
  'workspace.summary.description': 'Тариф {plan} · создано {date}',
  'workspace.summary.createdRecently': 'недавно',
  'workspace.summary.billingAction': 'Тариф и оплата',
  'workspace.seats.label': 'Занятые места',
  'workspace.seats.value': '{used} из {limit}',
  'workspace.seats.note':
    'Открытые приглашения занимают места, так что пространство никогда не выйдет за тариф, который оплачивает.',
  'workspace.seatsFull.title': 'Все места на этом тарифе заняты',
  'workspace.seatsFull.body':
    '{members} и {invitations} заполняют лимит в {limit} мест.',
  'workspace.seatsFull.action': 'Добавить места',
  'workspace.members.count': {
    one: '{value} участник',
    few: '{value} участника',
    many: '{value} участников',
    other: '{value} участника',
  },
  'workspace.invitations.count': {
    one: '{value} приглашение в ожидании',
    few: '{value} приглашения в ожидании',
    many: '{value} приглашений в ожидании',
    other: '{value} приглашения в ожидании',
  },
  'workspace.members.title': 'Участники',
  'workspace.members.description':
    'Все, кто видит поездки, деньги и файлы в этом пространстве.',
  'workspace.members.tableLabel': 'Участники этого пространства',
  'workspace.members.person': 'Человек',
  'workspace.members.role': 'Роль',
  'workspace.members.joined': 'В команде с',
  'workspace.invitations.title': 'Приглашения',
  'workspace.invitations.description':
    'Те, кого пригласили, но кто пока не вошёл.',
  'workspace.invitations.emptyTitle': 'Открытых приглашений нет',
  'workspace.invitations.emptyBody':
    'Все приглашённые в это пространство уже вошли.',
  'workspace.invitations.expires': 'Действует до {date}',
  'workspace.invitations.expiresSoon': 'скоро',
  'workspace.defaults.title': 'Общие настройки',
  'workspace.defaults.description':
    'С чего начинается новая поездка и новый человек. Каждый может перекрыть это для себя в своём профиле.',
  'workspace.defaults.readOnly': 'Только чтение',
  'workspace.defaults.saving': 'Сохраняем настройки пространства',
  'workspace.defaults.saved': 'Настройки пространства сохранены',
  'workspace.defaults.saveFailed': 'Настройки пространства не сохранились',
  'workspace.defaults.saveFailedBody':
    'Менять их может только владелец или администратор. Проверьте соединение и попробуйте снова.',
  'workspace.currency.label': 'Валюта по умолчанию',
  'workspace.currency.hint': 'В ней считаются бюджеты новых поездок.',
  'workspace.language.label': 'Язык',
  'workspace.language.hint': 'То, что читает участник, не выбравший свой язык.',
  'workspace.timezone.label': 'Часовой пояс',
  'workspace.dateFormat.label': 'Формат даты',
  'workspace.weekStart.label': 'Неделя начинается с',
  'workspace.distance.label': 'Расстояние',

  /* ---------------------------------------------------------------- billing */
  'billing.error': 'Оплата не загрузилась',
  'billing.loading': 'Загружаем тариф и квитанции',
  'billing.status.none': 'Без подписки',
  'billing.status.trialing': 'Пробный период',
  'billing.status.active': 'Активна',
  'billing.status.past_due': 'Платёж не прошёл',
  'billing.status.unpaid': 'Не оплачена',
  'billing.status.paused': 'Приостановлена',
  'billing.status.canceled': 'Отменена',
  'billing.status.incomplete': 'Не завершена',
  'billing.status.incomplete_expired': 'Истекла',

  'billing.return.pending': 'Проверяем смену тарифа',
  'billing.return.checking': 'Проверяем состояние оплаты',
  'billing.return.confirmed': 'Тариф подтверждён',
  'billing.return.scheduled': 'Смена тарифа запланирована',
  'billing.return.delayed': 'Подтверждение занимает больше времени',
  'billing.return.body':
    'Обновите страницу для повторной проверки. Если изменение не подтверждено, обратитесь в поддержку.',
  'billing.return.scheduledBody':
    'Изменение вступит в силу {date}. До этого действует текущий тариф. Это не подтверждает изменение числа мест.',

  'billing.checkout.cancelledTitle': 'Оплата прервана',
  'billing.checkout.cancelledBody': 'Ничего не списано, и тариф не изменился.',
  'billing.portal.backTitle': 'Возвращение из Polar',
  'billing.portal.backBody':
    'Всё, что вы там изменили, появится здесь, как только Polar это подтвердит.',
  'billing.refresh': 'Обновить',
  'billing.readOnly.title': 'Вы участник этого пространства',
  'billing.readOnly.body':
    'Подписку меняет только владелец или администратор. Всё ниже доступно вам только для чтения.',

  'billing.hero.label': 'Текущий тариф',
  'billing.hero.endsAtPeriod': 'Закончится в конце периода',
  'billing.hero.perYear': '/ год',
  'billing.hero.perMonth': '/ мес.',
  'billing.hero.freeAllowance': '{trips} поездки, один путешественник',
  'billing.hero.perSeatLine': '{seats} × {price}',
  'billing.hero.singleTraveller': 'Один путешественник',
  'billing.price.free': 'Бесплатно',
  'billing.provider.opening': 'Открываем Polar',
  'billing.renewal.trialEndsToday':
    'Пробный период заканчивается сегодня. Первое списание произойдёт после, если не отменить раньше.',
  'billing.renewal.trialEndsIn': {
    one: 'Пробный период закончится через {value} день, затем произойдёт первое списание, если не отменить раньше.',
    few: 'Пробный период закончится через {value} дня, затем произойдёт первое списание, если не отменить раньше.',
    many: 'Пробный период закончится через {value} дней, затем произойдёт первое списание, если не отменить раньше.',
    other:
      'Пробный период закончится через {value} дня, затем произойдёт первое списание, если не отменить раньше.',
  },
  'billing.renewal.trialEnded': 'Пробный период закончился.',
  'billing.renewal.endsNoDate':
    'Этот тариф должен закончиться и не будет продлён.',
  'billing.renewal.endsOn':
    'Этот тариф заканчивается {date} — ничего не удалится, платные модули просто закроются.',
  'billing.renewal.pastDue':
    'Последний платёж не прошёл. Обновите карту, чтобы не потерять платные модули.',
  'billing.renewal.unpaid':
    'Эта подписка не оплачена, а платные модули закрыты.',
  'billing.renewal.paused':
    'Эта подписка приостановлена. Возобновите её, когда снова соберётесь в дорогу.',
  'billing.renewal.lapsed':
    'Выберите тариф ниже, чтобы снова открыть брони и дневник.',
  'billing.renewal.incomplete':
    'Polar всё ещё ждёт подтверждения этого платежа.',
  'billing.renewal.free':
    'Две поездки одновременно, за наш счёт. Тариф повыше возьмёте, когда станет тесно.',
  'billing.renewal.auto': 'Продлевается автоматически.',
  /**
   * No full stop after `{date}`: the frozen table renders a Russian date as
   * «11 сент. 2026 г.», whose abbreviation point already closes the sentence.
   * A second one prints «г..». `renewal.endsOn` keeps the date away from the
   * clause boundary for the same reason.
   */
  'billing.renewal.renewsOn': 'Продлится {date}',

  'billing.usage.title': 'Использование',
  'billing.usage.description':
    'Считается на ходу, поэтому счётчик никогда не устаревает. Лимиты идут за тарифом, который действует сейчас.',
  'billing.quota.seats': 'Участники',
  'billing.quota.trips': 'Поездки',
  'billing.quota.storageBytes': 'Хранилище',
  'billing.quota.unlimited': 'Без ограничений',
  'billing.quota.places': 'Места',
  'billing.quota.placesHint': 'Во всех поездках этого рабочего пространства',
  'billing.quota.exhausted.places': 'Лимит мест исчерпан',
  'billing.quota.over.places': 'Лимит мест превышен на {value}',
  'billing.quota.noLimit': 'На этом тарифе без ограничений',
  'billing.quota.used': 'Использовано: {quota}',
  'billing.quota.value': '{used} из {limit}',
  'billing.quota.over.seats': {
    one: '{value} место сверх лимита этого тарифа',
    few: '{value} места сверх лимита этого тарифа',
    many: '{value} мест сверх лимита этого тарифа',
    other: '{value} места сверх лимита этого тарифа',
  },
  'billing.quota.over.trips': {
    one: '{value} место под поездку сверх лимита этого тарифа',
    few: '{value} места под поездки сверх лимита этого тарифа',
    many: '{value} мест под поездки сверх лимита этого тарифа',
    other: '{value} места под поездки сверх лимита этого тарифа',
  },
  'billing.quota.over.storage': '{value} сверх лимита этого тарифа',
  'billing.quota.exhausted.seats': 'Все места на этом тарифе заняты',
  'billing.quota.exhausted.trips':
    'Все места под поездки на этом тарифе заняты',
  'billing.quota.exhausted.storage': 'Хранилище на этом тарифе заполнено',
  'billing.quota.left': 'Осталось {value}',

  'billing.plans.title': 'Тарифы',
  'billing.plans.description':
    'Тариф меняйте когда угодно. Повышение пересчитываем по дням, а понижение ждёт конца оплаченного периода.',
  'billing.interval.label': 'Период оплаты',
  /**
   * The two cadences ride inside one pill above the plan cards, and that pill
   * has 326px at 360px wide. `Ежемесячно` / `Ежегодно` pushed it 26px past the
   * card edge. `В месяц` / `В год` is what a Russian price list says anyway,
   * and it answers the group's own label — «Период оплаты: в месяц».
   */
  'billing.interval.monthly': 'В месяц',
  'billing.interval.yearly': 'В год',
  'billing.plan.free.name': 'Бесплатный',
  'billing.plan.free.tagline': 'Спланируйте две ближайшие поездки',
  'billing.plan.free.feature.trips': 'Две поездки одновременно и до 150 мест',
  'billing.plan.free.feature.itinerary': 'Маршрут по дням и карта',
  'billing.plan.free.feature.lists': 'Списки вещей и простые бюджеты',
  'billing.plan.free.feature.atlas':
    'Карта мира, которая помнит посещённые страны',
  'billing.plan.solo.name': 'Соло',
  'billing.plan.solo.tagline': 'Для того, кто планирует всё сам',
  'billing.plan.solo.feature.trips': 'Поездки и места без ограничений',
  'billing.plan.solo.feature.modules':
    'Все модули планирования — брони, дневник, бюджеты, сборы',
  'billing.plan.solo.feature.storage': '5 ГБ для фотографий и документов',
  'billing.plan.solo.feature.export': 'Экспорт в PDF и в календарь',
  'billing.plan.crew.name': 'Команда',
  'billing.plan.crew.tagline': 'Для семей, друзей и небольших команд',
  'billing.plan.crew.feature.members': 'До десяти человек, оплата за каждого',
  'billing.plan.crew.feature.realtime':
    'Работа вместе в реальном времени с живыми курсорами',
  'billing.plan.crew.feature.everything':
    'Поездки и места без ограничений и все модули',
  'billing.plan.crew.feature.storage':
    'Общее место для фотографий и документов всей группы',

  'billing.plan.current': 'Текущий тариф',
  'billing.plan.currentBadge': 'Нынешний',
  'billing.plan.popular': 'Популярный',
  'billing.plan.switchYearly': 'Платить за год',
  'billing.plan.switchMonthly': 'Платить за месяц',
  'billing.plan.upgradeTo': 'Поднять до {plan}',
  'billing.plan.changeTo': 'Сменить на {plan}',
  'billing.plan.perMemberMonth': '/ чел. / мес.',
  'billing.plan.perMonth': '/ мес.',
  'billing.plan.alwaysFree': 'Всегда бесплатно, без карты',
  'billing.plan.billedYearly': '{amount} к оплате за год',
  'billing.plan.billedMonthly': '{amount} к оплате за месяц',
  'billing.plan.members': 'Участники',
  'billing.plan.membersHint': 'Меняйте когда угодно — оплата идёт следом.',
  'billing.plan.seatOption': {
    one: '{value} участник',
    few: '{value} участника',
    many: '{value} участников',
    other: '{value} участника',
  },

  'billing.invoices.number': 'Счёт',
  'billing.invoices.date': 'Дата',
  'billing.invoices.amount': 'Сумма',
  'billing.invoices.status': 'Статус',
  'billing.invoice.paid': 'Оплачен',
  'billing.invoice.draft': 'Черновик',
  'billing.invoice.void': 'Аннулирован',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Платёжный провайдер отклонил этот запрос. Попробуйте через минуту.',
  'billing.failure.reference': 'Номер обращения для поддержки: {reference}',
  'billing.failure.forbidden':
    'Ваша роль не позволяет этого в биллинге рабочего пространства. Попросите владельца или администратора.',
  'billing.failure.providerRefused':
    'Polar не принял это изменение. Сверьте число мест с числом участников и повторите попытку или воспользуйтесь порталом биллинга.',
  'billing.failure.rateLimited':
    'Polar сейчас перегружен. Ничего не изменилось. Повторите попытку через минуту.',
  'billing.failure.notConnected':
    'Биллинг в этой установке ещё не подключён, поэтому ничего не изменилось. Обратитесь в поддержку.',
  'billing.failure.orderNotInvoiceable':
    'Polar не может выставить счёт по этому заказу. Если не указаны имя или адрес плательщика, добавьте их на портале биллинга и повторите попытку; иначе обратитесь в поддержку.',
  'billing.discount.toggle': 'Есть промокод?',
  'billing.discount.label': 'Промокод',
  'billing.discount.hint': 'Применится к тарифу, который вы выберете.',
  'billing.discount.hintCurrent':
    'Примените его к текущему тарифу или выберите тариф ниже.',
  'billing.discount.applyCurrent': 'Применить к текущему тарифу',
  'billing.discount.applying': 'Применяем промокод…',
  'billing.discount.invalidFormat': 'Код состоит из 3–64 букв и цифр.',
  'billing.discount.rejected.invalid':
    'Этот код недействителен. Проверьте его и попробуйте снова.',
  'billing.discount.rejected.rateLimited':
    'Слишком много попыток. Попробуйте снова через час.',
  'billing.discount.rejected.notApplicable':
    'Этот код не подходит для этого тарифа.',
  'billing.discount.rejected.busy':
    'Сейчас не удаётся проверить коды. Попробуйте снова через минуту.',
  'billing.discount.nextRenewal': 'Промокод действует со следующего продления.',
  'billing.discount.appliedTitle': 'Промокод применён',
  'billing.hero.manage': 'Управление оплатой',
  'billing.hero.manageHint':
    'Карты, адрес для счёта, номер НДС, квитанции и отмена — в Polar, который выставляет счёт.',
  'billing.hero.manageHintNone':
    'Платёжного профиля пока нет. Выбор платного тарифа ниже создаст его, и портал начнёт открываться.',
  'billing.portal.opening': 'Открывается платёжный портал',
  'billing.plan.notApplied': 'Это изменение не применено',
  'billing.plan.cancelInPortal': 'Отменить в портале',
  'billing.plan.seatsOverMax': {
    one: 'В этом пространстве {members} участников, а {plan} рассчитывает не более {max}. Удалите {value} участника перед переходом.',
    few: 'В этом пространстве {members} участников, а {plan} рассчитывает не более {max}. Удалите {value} участников перед переходом.',
    many: 'В этом пространстве {members} участников, а {plan} рассчитывает не более {max}. Удалите {value} участников перед переходом.',
    other:
      'В этом пространстве {members} участников, а {plan} рассчитывает не более {max}. Удалите {value} участника перед переходом.',
  },
  'billing.plan.seatsBelowMembers':
    'У вас {members} участников. Выберите не меньше мест — Polar отклоняет подписку, где мест меньше, чем назначений.',
  'billing.orders.title': 'Заказы',
  'billing.orders.description':
    'Каждый заказ этого пространства, начиная с последнего.',
  'billing.orders.receipts': 'Все квитанции',
  'billing.orders.unavailableTitle': 'Заказы не загружаются',
  'billing.orders.unavailableBody':
    'Polar не ответил вовремя по истории. Всё выше актуально — попробуйте через минуту или посмотрите полную запись в платёжном портале.',
  'billing.orders.emptyTitle': 'Заказов пока нет',
  'billing.orders.emptyCustomer':
    'Первый счёт появится здесь, как только закроется расчётный период.',
  'billing.orders.emptyNoCustomer':
    'Этому пространству ещё ничего не выставляли. Выберите платный тариф, и счёта начнут собираться здесь.',
  'billing.orders.tableLabel': 'История заказов',
  'billing.orders.document': 'Документ',
  'billing.orders.dateUnknown': 'Дата неизвестна',
  'billing.order.pending': 'В обработке',
  'billing.order.refunded': 'Возвращено',
  'billing.order.partiallyRefunded': 'Частично возвращено',
  'billing.order.noInvoiceDraft': 'Пока заказ — черновик, счёта нет',
  'billing.order.preparing': 'Готовится',
  'billing.order.renderingHint':
    'Polar ещё формирует счёт {number}. Загрузка вернётся через несколько секунд.',
  'billing.order.fetching': 'Загрузка счёта',
  'billing.order.generating': 'Polar готовит счёт',
  'billing.order.pdfLabel': 'Счёт {number} в PDF',
  'billing.order.stillWritingTitle': 'Polar ещё выписывает этот счёт',
  'billing.order.stillWritingBody':
    'Счёт {number} формируется. Загрузка вернётся сама через несколько секунд.',
  'billing.order.openFailed': 'Этот счёт не открылся',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Аккаунт',
  'passkeys.page.title': 'Ключи доступа',
  'passkeys.page.description':
    'Ключ доступа позволяет входить по отпечатку пальца, лицу или аппаратному ключу — ничего печатать не нужно.',
  'passkeys.page.back': 'Назад к безопасности',
  'passkeys.list.label': 'Ваши ключи доступа',
  'passkeys.add.action': 'Добавить ключ доступа',
  'passkeys.add.loading': 'Ждём ваше устройство',
  'passkeys.add.added': 'Ключ доступа добавлен',
  'passkeys.add.dismissed': 'Ключ доступа не добавлен',
  'passkeys.add.exists':
    'На этом устройстве уже есть ключ доступа к вашему аккаунту',
  'passkeys.add.failed': 'Ключ доступа не добавлен. Попробуйте ещё раз.',
  'passkeys.add.stale':
    'Для вашей безопасности управление ключами доступа требует недавнего входа. Если выбрать «Войти снова», сначала завершится ваш сеанс, а затем откроется страница входа.',
  'passkeys.error.sessionEnded':
    'Ваш сеанс завершён. Войдите снова, чтобы продолжить управлять ключами доступа.',
  'passkeys.signInAgain': 'Войти снова',
  'passkeys.add.limit':
    'Достигнут предел: {value} ключей доступа. Удалите один, чтобы добавить другой.',
  'passkeys.add.unsupported':
    'Этот браузер не умеет создавать ключи доступа. Попробуйте другой браузер или устройство.',
  'passkeys.empty.title': 'Ключей доступа пока нет',
  'passkeys.empty.body':
    'Добавьте один — и входите по отпечатку пальца, лицу или аппаратному ключу, ничего не печатая.',
  'passkeys.row.fallbackName': 'Ключ доступа · добавлен {date}',
  'passkeys.row.added': 'Добавлен {date}',
  'passkeys.row.lastUsed': 'Последнее использование: {date}',
  'passkeys.row.neverUsed': 'Для входа ещё не использовался',
  'passkeys.badge.synced': 'Синхронизируется',
  'passkeys.badge.singleDevice': 'Только на одном устройстве',
  'passkeys.error.title': 'Ключи доступа не загрузились',
  'passkeys.error.retry': 'Повторить',
  'passkeys.error.rateLimited':
    'Слишком много попыток. Повторите через несколько минут.',
  'passkeys.error.generic': 'Проверьте соединение и повторите попытку.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Переименовать: {name}',
  'passkeys.rename.fieldLabel': 'Назовите этот ключ доступа',
  'passkeys.rename.placeholder': 'Дайте имя, например Рабочий телефон',
  'passkeys.rename.saving': 'Сохраняем название',
  'passkeys.rename.saved': 'Название сохранено',
  'passkeys.rename.cancel': 'Отмена',
  'passkeys.rename.save': 'Сохранить',
  'passkeys.rename.failed': 'Не удалось сохранить имя. Попробуйте ещё раз.',
  'passkeys.rename.missing':
    'Не удалось сохранить имя. Перезагрузите страницу и проверьте список ключей доступа.',
  'passkeys.rename.unknown':
    'Не удалось подтвердить сохранение. Обновите страницу и проверьте список ключей доступа.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Удалить: {name}',
  'passkeys.delete.title': 'Удалить этот ключ доступа?',
  'passkeys.delete.body':
    'Вы больше не сможете входить в этот аккаунт с помощью {name}.',
  'passkeys.delete.password': 'Пароль',
  'passkeys.delete.passwordHint': 'Введите пароль для подтверждения.',
  'passkeys.delete.unnamed': 'этого ключа доступа без названия',
  'passkeys.delete.savedEntry':
    'Сохранённая запись может остаться на устройстве или в менеджере паролей.',
  'passkeys.delete.confirmOnly':
    'Вы по-прежнему можете пользоваться другими настроенными способами входа. Для удаления ключа доступа нужно недавно войти в аккаунт. Если сеанс начался давно, войдите снова.',
  'passkeys.delete.impersonated':
    'Нельзя удалить ключ доступа, пока вы действуете от имени другого аккаунта.',
  'passkeys.delete.refreshed':
    'Этот ключ доступа был недоступен. Список обновлён.',
  'passkeys.delete.unknown':
    'Не удалось подтвердить удаление. Список ключей доступа обновлён.',
  'passkeys.delete.confirm': 'Удалить ключ доступа',
  'passkeys.delete.cancel': 'Отмена',
  'passkeys.delete.wrongPassword': 'Этот пароль неверный.',
  'passkeys.delete.stale':
    'Для вашей безопасности удаление ключа доступа требует недавнего входа. Если выбрать «Войти снова», сначала завершится ваш сеанс, а затем откроется страница входа.',
  'passkeys.delete.removed': 'Ключ доступа удалён',
  'passkeys.delete.failed': 'Ключ доступа не удалён. Попробуйте ещё раз.',
  'passkeys.delete.removing': 'Удаляем ключ доступа',
  'passkeys.delete.passwordRequired':
    'Введите пароль, чтобы удалить этот ключ доступа.',
  'workspace.departure.leave': 'Покинуть рабочее пространство',
  'workspace.departure.remove': 'Удалить участника',
  'workspace.departure.title': 'Прекратить участие в {workspace}?',
  'workspace.departure.body':
    '{name} потеряет доступ к {workspace}. Аккаунт, сохранённые поездки и записи о расходах останутся.',
  'workspace.departure.cancel': 'Отмена',
  'workspace.departure.pending': 'Прекращение участия…',
  'workspace.departure.lastOwner':
    'Назначьте другого участника владельцем, прежде чем выйти или удалить этого владельца.',
  'workspace.departure.notPermitted':
    'Ваша текущая роль не позволяет удалить этого участника. Обновите список участников перед повторной попыткой.',
  'workspace.departure.notFound':
    'Этот человек больше не является участником этого рабочего пространства.',
  'workspace.departure.impersonated':
    'Прекратите работу от имени другого пользователя, прежде чем менять состав рабочего пространства.',
  'workspace.departure.failed':
    'Не удалось подтвердить результат. Перезагрузите рабочее пространство перед повторной попыткой.',
  'workspace.departure.removed': 'Участник удалён',
  'workspace.departure.reload': 'Перезагрузить рабочее пространство',
  'workspace.departure.activationFailed':
    'Вы покинули это рабочее пространство. Откройте следующее, чтобы продолжить.',
  'workspace.departure.recover': 'Открыть следующее пространство',
  'twoFactor.back': 'Назад к безопасности',
  'twoFactor.title': 'Двухфакторная аутентификация',
  'twoFactor.description':
    'Добавьте второй шаг при входе по электронной почте и паролю.',
  'twoFactor.error':
    'Не удалось загрузить настройки двухфакторной аутентификации.',
  'twoFactor.steps.label': 'Настроить двухфакторную аутентификацию',
  'twoFactor.steps.password': 'Подтвердите свою личность',
  'twoFactor.steps.key': 'Добавьте ключ в приложение-аутентификатор',
  'twoFactor.steps.confirm': 'Введите код',
  'twoFactor.steps.state.done': 'Готово',
  'twoFactor.steps.state.current': 'Текущий шаг',
  'twoFactor.steps.state.todo': 'Не начато',
  'twoFactor.password.label': 'Ваш пароль',
  'twoFactor.password.hint':
    'Мы запрашиваем его повторно перед изменением способа входа.',
  'twoFactor.password.submit': 'Продолжить',
  'twoFactor.password.pending': 'Настройка',
  'twoFactor.password.invalid': 'Неверный пароль.',
  'twoFactor.key.intro':
    'Добавьте этот новый ключ в приложение-аутентификатор и подтвердите код. Текущий способ входа не изменится до подтверждения.',
  'twoFactor.key.matrixLabel':
    'Код настройки. Тот же ключ доступен в текстовом виде',
  'twoFactor.key.matrixFailed':
    'Не удалось создать код для этого ключа. Введите ключ настройки в своём приложении.',
  'twoFactor.key.label': 'Ключ настройки',
  'twoFactor.key.copy': 'Скопировать ключ',
  'twoFactor.key.copied': 'Ключ скопирован',
  'twoFactor.key.copyFailed':
    'Браузер не смог скопировать ключ. Выделите его и скопируйте вручную.',
  'twoFactor.key.open': 'Открыть в приложении-аутентификаторе',
  'twoFactor.key.startOver': 'Начать заново',
  'twoFactor.key.startOverHint':
    'Отмена этой настройки не изменит текущий способ входа.',
  'twoFactor.key.next': 'Ключ добавлен',
  'twoFactor.code.label': 'Код из приложения',
  'twoFactor.code.submit': 'Включить двухфакторную аутентификацию',
  'twoFactor.code.pending': 'Проверка',
  'twoFactor.code.invalid':
    'Код не совпал. Проверьте время на телефоне и введите самый свежий код из приложения.',
  'twoFactor.rateLimited.title': 'Слишком много попыток за короткое время',
  'twoFactor.rateLimited.password':
    'Дождитесь, когда это действие снова станет доступно, и повторите попытку. Введённые данные сохранены.',
  'twoFactor.rateLimited.code':
    'Дождитесь, когда это действие снова станет доступно, и повторите попытку. Введённые данные сохранены.',
  'twoFactor.codes.title': 'Ваши резервные коды',
  'twoFactor.codes.body':
    'Каждый код работает один раз, если вы потеряете телефон. Они показываются только сейчас, поэтому сохраните их в безопасном месте.',
  'twoFactor.codes.copyAll': 'Скопировать все',
  'twoFactor.codes.copied': 'Резервные коды скопированы',
  'twoFactor.codes.download': 'Скачать текстовым файлом',
  'twoFactor.codes.copyFailed':
    'Браузер не смог скопировать коды. Выделите их и скопируйте вручную.',
  'twoFactor.codes.stored': 'Я сохранил эти резервные коды',
  'twoFactor.codes.done': 'Завершить',
  'twoFactor.codes.gate': 'Отметьте поле, чтобы продолжить.',
  'twoFactor.codes.lost':
    'Если вы уйдёте с этой страницы раньше, здесь можно создать новый набор. Старый перестанет работать.',
  'twoFactor.codes.leave.title': 'Уйти, не сохранив коды?',
  'twoFactor.codes.leave.body':
    'Резервные коды показываются только один раз. Если вы уйдёте сейчас, здесь можно создать новый набор. Старый перестанет работать.',
  'twoFactor.codes.leave.stay': 'Остаться здесь',
  'twoFactor.codes.leave.go': 'Уйти',
  'twoFactor.on.title': 'Двухфакторная аутентификация включена',
  'twoFactor.codes.remaining': {
    one: 'Остался {value} резервный код',
    few: 'Осталось {value} резервных кода',
    many: 'Осталось {value} резервных кодов',
    other: 'Осталось {value} резервного кода',
  },
  'twoFactor.codes.none':
    'Резервных кодов не осталось. Создайте новый набор, пока вы можете пользоваться приложением-аутентификатором.',
  'twoFactor.codes.failed':
    'Не удалось проверить ваши резервные коды. Попробуйте ещё раз.',
  'twoFactor.codes.checking': 'Проверяем ваши резервные коды',
  'twoFactor.codes.generate': 'Создать новые резервные коды',
  'twoFactor.codes.stale':
    'Войдите снова, чтобы увидеть, сколько резервных кодов у вас осталось.',
  'twoFactor.on.badge': 'Включена',
  'twoFactor.on.body':
    'При входе по электронной почте и паролю мы запрашиваем код из приложения, если браузер не отмечен как доверенный. При входе через Google, Apple или ключ доступа код не нужен.',
  'twoFactor.replace.action': 'Заменить резервные коды',
  'twoFactor.replace.title': 'Заменить ваши резервные коды?',
  'twoFactor.replace.body':
    'Вы получите новый набор. Текущий перестанет работать сразу после продолжения.',
  'twoFactor.replace.confirm': 'Заменить',
  'twoFactor.replace.pending': 'Замена',
  'twoFactor.nopassword.title': 'Сначала задайте пароль',
  'twoFactor.nopassword.body':
    'Для двухфакторной аутентификации у этого аккаунта должен быть пароль. Следующая страница запросит электронную почту и отправит ссылку для его настройки. Это завершит сеансы на всех устройствах. Войдите снова и вернитесь сюда.',
  'twoFactor.nopassword.action': 'Задать пароль',
  'twoFactor.setup.pending': 'Проверка',
  'twoFactor.off.action': 'Отключить двухфакторную аутентификацию',
  'twoFactor.off.title': 'Отключить двухфакторную аутентификацию?',
  'twoFactor.off.body': 'Любой, кто знает ваш пароль, сможет войти без кода.',
  'twoFactor.off.confirm': 'Отключить',
  'twoFactor.off.pending': 'Отключение',
  'twoFactor.off.cancel': 'Оставить включённой',
  'security.other.label': 'Выйти на других устройствах',
  'security.other.description':
    'На других устройствах потребуется войти заново. Соединения закрываются асинхронно; доверенные браузеры, Google, Apple и ключи доступа остаются доступны.',
  'security.other.committed':
    'На других устройствах выполнен выход. Это устройство остаётся в системе.',
  'security.other.refused':
    'Эта операция ничего не изменила. Войдите заново и подтвердите в течение пяти минут.',
  'security.other.unknown':
    'Результат неизвестен. Проверьте состояние перед новой операцией.',
  'security.other.pending':
    'Другие сеансы отозваны. Закрытие соединений может занять больше времени.',
  'security.other.check': 'Проверить состояние',
  'twoFactor.security.effect':
    'Это изменение завершит сеансы на других устройствах и отменит прежнее доверие к браузерам. На этом устройстве будет создан новый сеанс.',
  'twoFactor.security.currentStep':
    'Используйте текущий код приложения. Если вы уже использовали его для изменения настроек безопасности, дождитесь нового.',
  'twoFactor.security.invalidProof':
    'Код неверен или уже использован. Введите новый код приложения или неиспользованный резервный код.',
  'twoFactor.security.replace': 'Заменить приложение-аутентификатор',
  'twoFactor.security.codesLost':
    'Изменение выполнено, но новые резервные коды нельзя показать повторно. Войдите снова, чтобы проверить настройки.',
  'twoFactor.security.changed': 'Настройки безопасности изменены.',
  'twoFactor.security.fresh':
    'Войдите снова и подтвердите изменение безопасности в течение пяти минут.',
  'twoFactor.security.expired':
    'Срок настройки истёк. Начните заново; действующий аутентификатор не изменён.',
  'twoFactor.security.stale':
    'Состояние безопасности изменилось. Обновите его перед следующим изменением.',
  'twoFactor.security.upgrade':
    'Обновите страницу, чтобы использовать новые проверки безопасности.',
  'twoFactor.security.unavailable':
    'Изменения безопасности недоступны. Обновите страницу для повторной проверки.',
  'workspace.delete.email.deleted': 'Рабочее пространство удалено',
  'workspace.delete.email.receipt':
    'Пространство {name} удалено навсегда. Ваша учётная запись остаётся активной.',
  'workspace.delete.email.refused': 'Удаление пространства отклонено',
  'workspace.delete.email.refusal': 'Не удалось удалить {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Не удалось проверить оплату. Попробуйте ещё раз.',
  'workspace.delete.email.live-subscription':
    'Действующая подписка препятствует удалению.',
  'workspace.delete.email.has-other-members':
    'В этом пространстве ещё есть другие участники.',
  'workspace.delete.email.footer':
    'Вы запросили удаление этого рабочего пространства.',

  'taxonomy.title': 'Категории мест',
  'taxonomy.description': 'Упорядочьте места в этом рабочем пространстве.',
  'taxonomy.addCategory': 'Добавить категорию',
  'taxonomy.readOnly':
    'Категориями могут управлять владельцы и администраторы пространства.',
  'taxonomy.empty': 'Категорий пока нет. Места могут оставаться без категории.',
  'taxonomy.placeCount': 'Места: {count}',
  'taxonomy.moveUp': 'Переместить {name} выше',
  'taxonomy.moveDown': 'Переместить {name} ниже',
  'taxonomy.rename': 'Переименовать {name}',
  'taxonomy.delete': 'Удалить {name}',
  'taxonomy.deleteTitle': 'Удалить категорию {name}?',
  'taxonomy.deleteImpact': 'Места, которые останутся без категории: {count}.',
  'taxonomy.deletePreserves':
    'Места сохранятся. Количество может меняться, пока другие вносят правки. Сохранённые места с этой категорией также останутся без категории.',
  'taxonomy.loadFailed': 'Не удалось загрузить категории. Попробуйте снова.',
  'taxonomy.unknownOutcome': 'Проверяем, сохранилось ли изменение.',
  'taxonomy.reconcileFailed':
    'Не удалось подтвердить сохранение. Обновите данные перед повторной попыткой.',
  'taxonomy.stale':
    'Категории изменились во время редактирования. Проверьте актуальный список.',
  'taxonomy.permissionChanged':
    'Ваши права в пространстве изменились. Вы по-прежнему можете просматривать категории.',
  'taxonomy.usage': 'Занято {used} из {limit} мест для категорий и тегов',
  'taxonomy.unlimited':
    'Занято мест для категорий и тегов: {used}. Без ограничений.',
  'taxonomy.limitReached':
    'Достигнут лимит категорий и тегов. Удалите неиспользуемую запись перед добавлением новой.',
  'taxonomy.moved': 'Категория {name} перемещена.',
  'taxonomy.saved': 'Категория сохранена.',
  'taxonomy.deleted': 'Категория удалена. Места сохранены.',
  'taxonomy.reload': 'Обновить',
  'taxonomy.review':
    'Проверьте актуальный список перед повторной попыткой. Черновик сохранён.',
  'taxonomy.colourInvalid': 'Введите шестнадцатеричный цвет, например #3b82f6.',
  'taxonomy.categoryRemoved':
    'Эта категория удалена. Выберите другую или оставьте место без категории.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Справочник',
  'help.eyebrow': 'Справочник',
  'help.title': 'Как пользоваться planned.travel',
  'help.description': 'Простыми словами о том, как экраны связаны между собой.',
  'help.search.label': 'Найти статью по названию',
  'help.search.placeholder': 'Поиск по названию',
  'help.search.count': {
    one: '{count} статья',
    few: '{count} статьи',
    many: '{count} статей',
    other: '{count} статьи',
  },
  'help.search.clear': 'Очистить поиск',
  'help.empty.title': 'Ничего не нашлось',
  'help.empty.body':
    'Попробуйте слово покороче или очистите поиск, чтобы увидеть все статьи.',
  'help.contents': 'Содержание',
  'help.contents.label': 'Содержание справочника',
  'help.next': 'Далее: {title}',
  'help.anchor.copy': 'Скопировать ссылку на раздел «{section}»',
  'help.anchor.copied': 'Ссылка скопирована',
  'help.anchor.failed':
    'Не удалось скопировать ссылку. Адресная строка теперь указывает на этот раздел.',
  'help.notFound.title': 'Такой статьи нет',
  'help.notFound.body':
    'Возможно, ссылка устарела или в ней опечатка. Актуальный список есть в справочнике.',
  'help.notFound.back': 'Назад в справочник',
  'help.error': 'Справочник не загрузился',
  'help.article.getting-started.title': 'Первые шаги',
  'help.article.getting-started.summary':
    'Ваше пространство, первая поездка и где что находится.',
  'help.article.getting-started.intro':
    'planned.travel хранит всю поездку в одном месте: дни, брони, сборы и деньги.',
  'help.article.getting-started.workspace.heading':
    'Ваше пространство и поездки',
  'help.article.getting-started.workspace.body':
    'Всё, что вы планируете, находится в пространстве, и каждая поездка принадлежит только одному. Новую поездку видят только её участники, пока вы не измените видимость.',
  'help.article.getting-started.workspace.switch':
    'Вы работаете в одном пространстве за раз. В меню аккаунта перечислены все ваши пространства: между ними можно переключаться или создать новое.',
  'help.article.getting-started.trip.heading': 'Как начать поездку',
  'help.article.getting-started.trip.open.title': 'Откройте свои поездки',
  'help.article.getting-started.trip.open.detail':
    'Выберите «Мои поездки» в навигации, затем «Все поездки». Если поездок ещё нет, первый экран предложит начать первую.',
  'help.article.getting-started.trip.new.title': 'Нажмите «Новая поездка»',
  'help.article.getting-started.trip.new.detail':
    'Дайте поездке название. Больше ничего не требуется: направление, даты и валюту бюджета можно указать позже.',
  'help.article.getting-started.trip.create.title': 'Создайте поездку',
  'help.article.getting-started.trip.create.detail':
    'Нажмите «Создать поездку». Если вы указали даты, по ним составится план по дням.',
  'help.article.getting-started.trip.undated.title': 'Дат пока нет?',
  'help.article.getting-started.trip.undated.body':
    'В поездке без дат всё равно есть пронумерованные дни, так что планировать можно ещё до того, как вы что-то забронируете.',
  'help.article.getting-started.around.heading': 'Где что находится',
  'help.article.getting-started.around.body':
    'Четыре раздела всегда есть в навигации: на широком экране сверху, на телефоне снизу:',
  'help.article.getting-started.around.trips':
    'Мои поездки: ближайшие планы и все поездки, которые вы готовите.',
  'help.article.getting-started.around.vacay':
    'Отпуска: дни вашего отсутствия рядом с днями остальных.',
  'help.article.getting-started.around.atlas':
    'Атлас: карта стран, где вы побывали.',
  'help.article.getting-started.around.journey':
    'Дневник: путевые записи, составленные из ваших поездок.',
  'help.article.getting-started.around.tabs':
    'Внутри поездки есть вкладки «План», «Транспорт», «Брони», «Списки», «Расходы», «Файлы» и «Общение».',
  'help.article.getting-started.around.menu':
    'В меню аккаунта, которое открывается по вашему фото, находятся «Настройки», «Тариф и оплата» и этот справочник.',
  'help.article.getting-started.next.heading': 'Куда дальше',
  'help.article.getting-started.next.trips.label': 'Ваши поездки',
  'help.article.getting-started.next.trips.description':
    'Посмотрите все поездки или начните новую.',
  'help.article.getting-started.next.settings.label': 'Настройки',
  'help.article.getting-started.next.settings.description':
    'Ваш профиль, язык, оформление и уведомления.',
  'help.article.planning-a-trip-day-by-day.title':
    'Планирование поездки по дням',
  'help.article.planning-a-trip-day-by-day.summary':
    'Добавляйте места, назначайте им день и держите рядом заметки и переезды.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Вкладка «План» показывает поездку по дням, рядом с картой и панелью собранных вами мест.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Дни и остановки',
  'help.article.planning-a-trip-day-by-day.days.body':
    'В каждом дне один список в том порядке, в котором вы будете ему следовать: остановки, заметки и переезды. Остановка — это место, назначенное на какой-либо день.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Место без дня ждёт на панели «Места», пока вы не назначите ему день.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Кто может менять план',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Менять его могут владелец поездки и редакторы. Остальные могут только читать, а архивная поездка доступна только для чтения.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Как добавить место',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Нажмите «Добавить место»',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Откроется форма нового места.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Дайте название',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Для начала достаточно названия. Положение на карте можно указать позже.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Выберите день или оставьте без плана',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Если выбрать день, место станет остановкой в этот день. Без дня оно останется на панели «Места».',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Чтобы начать с карты, откройте меню рядом с кнопкой «Добавить место», выберите «Поставить на карту» и укажите точку.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Перемещение между днями',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Перетащите остановку или заметку за маркер, чтобы изменить порядок или перенести на другой день. В меню остановки также есть пункты «Переместить на другой день» и «Вернуть в места без плана».',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Место может встречаться в одном дне только один раз, а заметка всегда относится к какому-то дню.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Когда маркер перемещения в фокусе: возьмите элемент, двигайте его клавишами со стрелками, затем нажмите ещё раз, чтобы отпустить. Escape вернёт его на место.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Остановки со временем',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Если новое положение противоречит времени элемента, сначала появится запрос подтверждения. При перемещении время удаляется.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Заметки',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Нажмите «Добавить заметку» в нужном дне для всего, что не является местом, — например, чтобы напомнить себе забрать билеты.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'В дне отображается одна строка заметки. Можно добавить подробное описание, время и значок.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Брони и транспорт в плане дня',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Выберите день, чтобы увидеть вместе его проживание, заметки и брони. Оттуда же можно добавить проживание.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Переезды, добавленные на вкладке «Транспорт», появляются в те дни, когда они происходят. День переезда определяется его датами, поэтому меняйте их на той вкладке.',
  'help.article.getting-started.next.planning.label':
    'Планирование поездки по дням',
  'help.article.getting-started.next.planning.description':
    'Добавляйте места, выстраивайте дни и храните заметки.',
  'help.article.money-and-who-owes-what.title': 'Деньги и кто кому должен',
  'help.article.money-and-who-owes-what.summary':
    'Записывайте, сколько стоит поездка, делите расходы и смотрите, кто кому должен.',
  'help.article.money-and-who-owes-what.intro':
    'Откройте поездку и выберите «Расходы». Там перечислены траты поездки и то, сколько каждый должен и сколько должны ему.',
  'help.article.money-and-who-owes-what.expense.heading': 'Как записать трату',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Выберите «Добавить трату»',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Кнопка находится вверху вкладки «Расходы».',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Укажите, на что это',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Введите название и сумму. Можно также задать категорию и дату и добавить заметку.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Выберите, кто платил',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'В поле «Оплатил» сначала стоит «Пока никто». Выберите того, кто платил, чтобы остальные были должны ему, затем нажмите «Добавить трату».',
  'help.article.money-and-who-owes-what.expense.change':
    'Трату можно изменить или удалить в её строке. Удаление нельзя отменить.',
  'help.article.money-and-who-owes-what.split.heading': 'Как разделить',
  'help.article.money-and-who-owes-what.split.body':
    'Новая трата делится поровну между всеми участниками поездки. Снимите отметку с тех, кого она не касается, или выберите другой способ деления.',
  'help.article.money-and-who-owes-what.split.equal':
    'Поровну: все включённые платят одинаково.',
  'help.article.money-and-who-owes-what.split.exact':
    'Точно: вы вводите, сколько должен каждый, и суммы должны давать общий итог.',
  'help.article.money-and-who-owes-what.split.shares':
    'Доли: вы задаёте вес, например 2 доли на пару и 1 на каждого из остальных.',
  'help.article.money-and-who-owes-what.split.percent':
    'Проценты: вы назначаете каждому процент, и в сумме должно быть 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Валюты',
  'help.article.money-and-who-owes-what.currency.budget':
    'У каждой поездки есть валюта бюджета, её выбирают при создании. Итоги и балансы показаны в ней.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Если вы платили в другой валюте, выберите её в трате и введите, сколько это составило в валюте бюджета по выписке. Сохраняются обе суммы, и курс между ними не меняется вслед за рыночным. Если в поездке уже есть курс для этой валюты, форма предложит сумму, которую можно изменить.',
  'help.article.money-and-who-owes-what.currency.display':
    '«Валюта отображения» добавляет вторую, приблизительную сумму в выбранной вами валюте, только для вас. Сумма без записанного курса помечена «Не пересчитано».',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Смена валюты бюджета',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Это может сделать только владелец поездки на вкладке «Расходы». Он подтверждает один курс, и по нему пересчитываются итоги и балансы.',
  'help.article.money-and-who-owes-what.settle.heading': 'Как рассчитаться',
  'help.article.money-and-who-owes-what.settle.body':
    'Блок «Расчёты» подсказывает, кто кому должен заплатить, чтобы все были в расчёте. «Балансы» показывают положение каждого.',
  'help.article.money-and-who-owes-what.settle.record':
    'Когда кто-то заплатил, нажмите «Рассчитаться» рядом с подсказкой, проверьте данные и запишите платёж. Для любого другого платежа нажмите «Добавить платёж».',
  'help.article.money-and-who-owes-what.settle.fix':
    'Платёж нельзя изменить. Если он неверен, удалите его и запишите заново.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Деньги не переводятся',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Запись платежа только обновляет балансы. Деньги вы переводите сами, например банковским переводом или наличными.',
  'help.article.money-and-who-owes-what.roles.heading':
    'Кто может менять расходы',
  'help.article.money-and-who-owes-what.roles.write':
    'Владельцы поездки и редакторы могут добавлять, изменять и удалять траты и записывать платежи.',
  'help.article.money-and-who-owes-what.roles.read':
    'Читатели, а также участники рабочего пространства, которые видят поездку, но не участвуют в ней, могут только читать расходы. В архивной поездке никто не может их менять, пока она не восстановлена.',
  'help.article.getting-started.next.money.label': 'Деньги и кто кому должен',
  'help.article.getting-started.next.money.description':
    'Записывайте расходы, делите их и рассчитывайтесь.',
  'help.article.packing-lists.title': 'Списки вещей',
  'help.article.packing-lists.summary':
    'Составляйте списки вещей и дел, отмечайте пункты и копируйте поездки.',
  'help.article.packing-lists.intro':
    'Откройте поездку и выберите «Списки». Там находятся списки вещей и дел этой поездки.',
  'help.article.packing-lists.packs.heading': 'Сборы и дела',
  'help.article.packing-lists.packs.add.title': 'Выберите «Новый список»',
  'help.article.packing-lists.packs.add.detail':
    'Кнопка находится вверху вкладки «Списки».',
  'help.article.packing-lists.packs.shape.title':
    'Укажите, для чего нужен список',
  'help.article.packing-lists.packs.shape.detail':
    'Назовите его и выберите вид: «Сборы», «Дела», «Покупки» или «Документы». В поле «Принадлежит» оставьте «Все в поездке» или выберите одного человека.',
  'help.article.packing-lists.packs.items.title': 'Добавьте пункты',
  'help.article.packing-lists.packs.items.detail':
    'Введите пункт в поле под списком и нажмите Enter. Кнопка рядом с полем открывает полную форму, где можно указать вес, группу или ответственного.',
  'help.article.packing-lists.packs.groups':
    'Выберите «Добавить группу», чтобы разложить пункты под заголовками, например «Одежда». В пустом списке вещей есть также «Добавить стартовый набор» с обычными вещами для начала.',
  'help.article.packing-lists.packs.templates':
    'Чтобы использовать список снова, выберите в его меню «Сохранить как шаблон». Шаблон видят все в вашем рабочем пространстве, а «Из шаблона» добавляет в поездку новый список на его основе.',
  'help.article.packing-lists.packs.roles.title': 'Кто может менять списки',
  'help.article.packing-lists.packs.roles.body':
    'Списки могут менять владелец и редакторы поездки. Остальные, кто видит поездку, могут их читать. В архивной поездке их никто не может менять, пока она не восстановлена.',
  'help.article.packing-lists.ticking.heading': 'Отметки',
  'help.article.packing-lists.ticking.body':
    'Отметьте пункт, когда вещь уложена или дело сделано. Все, кто открывает список, видят одну и ту же отметку, и полоса прогресса продвигается.',
  'help.article.packing-lists.ticking.filters':
    '«Ещё осталось» и «Готово» отбирают пункты по отметке. «Общие» показывает списки для всех в поездке, а «Мои» — те, что принадлежат вам.',
  'help.article.packing-lists.ticking.all':
    'В меню списка есть «Отметить всё», «Снять все отметки» и «Сбросить к следующей поездке»: пункты остаются, а отметки снимаются.',
  'help.article.packing-lists.copy.heading': 'Копирование поездки',
  'help.article.packing-lists.copy.body':
    'На странице «Мои поездки» откройте меню поездки и выберите «Копировать». Назовите копию, задайте даты или выберите «Копировать без дат», затем «Копировать поездку». Скопировать поездку может любой, кто её видит, и копия принадлежит ему.',
  'help.article.packing-lists.copy.carries':
    'Переносятся дни, места, заметки и списки, кроме списков дел. В скопированном списке нет отметок и никто не назначен.',
  'help.article.packing-lists.copy.stays.title': 'Что не копируется',
  'help.article.packing-lists.copy.stays.body':
    'Бронирования, транспорт, проживание, расходы, файлы и участники поездки не копируются.',
  'help.article.getting-started.next.packing.label': 'Списки вещей',
  'help.article.getting-started.next.packing.description':
    'Соберите вещи, отмечайте их и копируйте поездки.',
  'help.article.sharing-a-trip.title': 'Как поделиться поездкой',
  'help.article.sharing-a-trip.summary':
    'Добавляйте людей в поездку, выбирайте, что им можно, и решайте, кто её видит.',
  'help.article.sharing-a-trip.intro':
    'Кнопка «Поделиться» вверху поездки открывает экран «Участники». На нём видно, кто едет и кто может найти поездку.',
  'help.article.sharing-a-trip.members.heading': 'Участники поездки и их роли',
  'help.article.sharing-a-trip.members.body':
    'Участник поездки — это человек с учётной записью, добавленный в поездку. У каждого участника одна роль.',
  'help.article.sharing-a-trip.members.owner':
    'Владелец: может всё, что может редактор, а также меняет данные поездки, архивирует или удаляет её и управляет людьми.',
  'help.article.sharing-a-trip.members.editor':
    'Редактор: меняет план и расходы, участвует в обсуждении, заметках и опросах поездки.',
  'help.article.sharing-a-trip.members.viewer':
    'Читатель: видит поездку, включая расходы и обсуждение, но ничего не меняет.',
  'help.article.sharing-a-trip.members.add':
    'Чтобы добавить человека, владелец в разделе «Добавить человека» находит его в пространстве, выбирает роль в поле «Присоединяется как» и нажимает «Добавить в поездку».',
  'help.article.sharing-a-trip.members.change':
    'Владелец может изменить роль участника или убрать его из списка. У поездки может быть несколько владельцев.',
  'help.article.sharing-a-trip.members.link':
    'Владелец также может создать ссылку-приглашение. Люди из пространства, открывшие её, могут присоединиться читателями или редакторами, но не владельцами. Если заменить или отключить ссылку, отправленные ранее копии перестанут работать.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Человек не из пространства',
  'help.article.sharing-a-trip.members.workspace.body':
    'Участниками поездки могут быть только люди из вашего пространства. Нового человека сначала приглашает в настройках владелец или администратор пространства.',
  'help.article.sharing-a-trip.guests.heading': 'Гости',
  'help.article.sharing-a-trip.guests.body':
    'Гость — это тот, кто едет с вами и не имеет учётной записи. Гость — только имя: он не может войти и не получает уведомлений.',
  'help.article.sharing-a-trip.guests.add':
    'Чтобы добавить гостя, владелец вводит имя в разделе «Путешествуют с вами» и нажимает «Добавить гостя». У двух гостей поездки не может быть одинаковых имён, а всего гостей может быть до 50.',
  'help.article.sharing-a-trip.guests.manage':
    'Владелец может переименовать или убрать гостя. Если этот человек позже станет участником, владелец может объединить гостя с этим участником. Отменить это нельзя.',
  'help.article.sharing-a-trip.visibility.heading': 'Кто видит поездку',
  'help.article.sharing-a-trip.visibility.private':
    'Новая поездка приватна: её видят только участники.',
  'help.article.sharing-a-trip.visibility.workspace':
    'В разделе «Кто может найти эту поездку» владелец может включить «Видна всем в пространстве». Тогда любой из пространства сможет открыть и читать поездку, но менять план смогут только владельцы и редакторы.',
  'help.article.sharing-a-trip.leaving.heading': 'Как покинуть поездку',
  'help.article.sharing-a-trip.leaving.body':
    'Выйти может любой участник: на экране «Участники» нажмите «Покинуть поездку» рядом со своим именем и подтвердите.',
  'help.article.sharing-a-trip.leaving.private':
    'Всё, что вы добавили, останется в поездке. Приватную поездку вы не сможете открыть, пока вас не добавят снова. Если поездка видна всему пространству, читать её по-прежнему можно.',
  'help.article.sharing-a-trip.leaving.costs':
    'Выход не стирает ваше участие в расходах: ваши доли сохраняются, а нерассчитанные суммы остаются в балансах.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Последний владелец',
  'help.article.sharing-a-trip.leaving.owner.body':
    'У поездки всегда есть хотя бы один владелец. Если это только вы, сначала назначьте владельцем кого-то ещё.',
  'help.article.getting-started.next.sharing.label': 'Как поделиться поездкой',
  'help.article.getting-started.next.sharing.description':
    'Добавляйте людей, назначайте роли и выбирайте, кто видит поездку.',
  'help.article.your-account-and-security.title': 'Ваш аккаунт и безопасность',
  'help.article.your-account-and-security.summary':
    'Профиль, оформление и уведомления, вход и ваше рабочее пространство.',
  'help.article.your-account-and-security.intro':
    'Раздел «Настройки» в меню аккаунта содержит настройки аккаунта и рабочего пространства.',
  'help.article.your-account-and-security.profile.heading': 'Ваш профиль',
  'help.article.your-account-and-security.profile.body':
    'Раздел «Профиль» показывает ваше имя, адрес электронной почты и роль в пространстве. Имя и адрес берутся из аккаунта, с которым вы входите.',
  'help.article.your-account-and-security.profile.regional':
    'В блоке «Даты, деньги и единицы» можно выбрать свой часовой пояс, валюту, формат даты, первый день недели и единицу расстояния. Всё, что оставлено по умолчанию, следует настройкам пространства. Нажмите «Сохранить изменения», чтобы сохранить выбор.',
  'help.article.your-account-and-security.preferences.heading':
    'Язык, оформление и уведомления',
  'help.article.your-account-and-security.preferences.language':
    'В разделе «Язык» выберите язык, на котором вы читаете продукт. Выбор действует только для вас, на каждом устройстве, где вы входите. «Как в пространстве» возвращает язык пространства.',
  'help.article.your-account-and-security.preferences.appearance':
    'В разделе «Оформление» можно:',
  'help.article.your-account-and-security.preferences.theme':
    'Выбрать тему «Светлая», «Тёмная» или «Системная». «Системная» следует настройкам устройства.',
  'help.article.your-account-and-security.preferences.layout':
    'Включить «Широкий макет», чтобы использовать всю ширину приложения. Сохраняется только в этом браузере.',
  'help.article.your-account-and-security.preferences.motion':
    'Включить «Меньше анимации», чтобы приглушить анимацию.',
  'help.article.your-account-and-security.preferences.map':
    'Выбрать в поле «Стиль карты» карту для планировщика и атласа.',
  'help.article.your-account-and-security.preferences.codes':
    'Включить «Скрывать коды подтверждения, пока я не попрошу», чтобы коды подтверждения в бронированиях и переездах оставались скрытыми, пока вы не нажмёте на один из них.',
  'help.article.your-account-and-security.preferences.notifications':
    'В разделе «Уведомления» у каждого вида событий свои переключатели, в том числе «В приложении» и «Эл. почта». Они действуют только для вас: выключение меняет то, о чём вам сообщают, а не то, что происходит.',
  'help.article.your-account-and-security.security.heading':
    'Вход и безопасность',
  'help.article.your-account-and-security.security.body':
    'Раздел «Безопасность» показывает, подтверждён ли ваш адрес и как вы входите.',
  'help.article.your-account-and-security.security.password':
    'Чтобы задать новый пароль, нажмите «Сменить пароль», затем «Запросить новую ссылку». На почту придёт ссылка, которая срабатывает один раз и действует час.',
  'help.article.your-account-and-security.security.two-factor':
    '«Двухфакторная аутентификация» требует код из приложения-аутентификатора при входе по почте и паролю. Нажмите «Включить», подтвердите пароль, добавьте ключ настройки в приложение и введите показанный код.',
  'help.article.your-account-and-security.security.passkeys':
    'В разделе «Управлять ключами» можно добавлять, переименовывать и удалять ключи доступа, с которыми вход выполняется по отпечатку, лицу или ключу безопасности.',
  'help.article.your-account-and-security.security.backup.title':
    'Сохраните резервные коды',
  'help.article.your-account-and-security.security.backup.body':
    'При включении двухфакторной защиты вы получаете резервные коды, которые показываются только в этот момент. Каждый срабатывает один раз, если приложение-аутентификатор недоступно.',
  'help.article.your-account-and-security.security.sessions':
    '«Выйти» завершает сеанс в этом браузере, а на других устройствах вход сохраняется. Чтобы завершить и их, нажмите «Выйти на других устройствах», если эта возможность доступна.',
  'help.article.your-account-and-security.workspace.heading':
    'Ваше рабочее пространство',
  'help.article.your-account-and-security.workspace.body':
    'У рабочего пространства свои поездки, места и люди. Если их несколько, переключайтесь между ними в меню аккаунта.',
  'help.article.your-account-and-security.workspace.settings':
    'Раздел «Пространство» в «Настройки» показывает участников и их роли, занятые места и ожидающие приглашения. В блоке «Общие настройки» владелец или администратор пространства задаёт валюту, язык, часовой пояс, формат даты, первый день недели и единицу расстояния, с которыми начинают участники.',
  'help.article.your-account-and-security.workspace.invite':
    'Чтобы пригласить человека, владелец или администратор открывает в меню аккаунта «Администрирование», затем «Участники».',
  'help.article.your-account-and-security.workspace.leave':
    'Чтобы выйти, нажмите «Покинуть рабочее пространство» рядом со своим именем в списке участников и подтвердите. Вы потеряете доступ к пространству. Аккаунт останется, как и поездки и записи о расходах пространства.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Последний владелец',
  'help.article.your-account-and-security.workspace.owner.body':
    'В пространстве всегда есть хотя бы один владелец. Если это только вы, выйти нельзя.',
  'help.article.getting-started.next.account.label':
    'Ваш аккаунт и безопасность',
  'help.article.getting-started.next.account.description':
    'Настройте язык и тему, управляйте входом и посмотрите своё пространство.',
  'help.article.keyboard-shortcuts.title': 'Сочетания клавиш',
  'help.article.keyboard-shortcuts.summary':
    'Клавиши, которые работают, когда вы пишете в беседе, переносите элементы в планировщике и пользуетесь картой и её списками.',
  'help.article.keyboard-shortcuts.intro':
    'Это все сочетания клавиш продукта. Ни одно не работает везде: каждое действует только там, где описано.',
  'help.article.keyboard-shortcuts.conv.heading': 'Письмо в беседе',
  'help.article.keyboard-shortcuts.conv.body':
    'В поле сообщения беседы, на устройстве с мышью или трекпадом:',
  'help.article.keyboard-shortcuts.conv.send': 'Отправляет сообщение.',
  'help.article.keyboard-shortcuts.conv.line': 'Добавляет новую строку.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Отменяет, пока вы редактируете сообщение или отвечаете на него.',
  'help.article.keyboard-shortcuts.conv.touch':
    'На сенсорном экране Enter добавляет строку. Чтобы отправить, нажмите кнопку отправки.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Перенос элементов в планировщике',
  'help.article.keyboard-shortcuts.planner.body':
    'У каждой остановки, заметки и перевозки в дне есть ручка перестановки. Когда ручка в фокусе:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Берёт элемент и, пока он удерживается, опускает его на день, над которым он находится. Enter делает то же самое.',
  'help.article.keyboard-shortcuts.planner.move':
    'Перемещает удерживаемый элемент вверх и вниз по маршруту и между днями.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Возвращает удерживаемый элемент на прежнее место.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Когда ничего не удерживается, сначала прекращает установку метки на карте, затем снимает выделение.',
  'help.article.keyboard-shortcuts.map.heading': 'Карта и её списки',
  'help.article.keyboard-shortcuts.map.list':
    'В атласе список стран — одна остановка для клавиши Tab. Когда в фокусе страна из списка:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Идёт вверх и вниз по списку, по одной стране.',
  'help.article.keyboard-shortcuts.map.page':
    'Поднимается на пять стран. Page Down опускается на пять.',
  'help.article.keyboard-shortcuts.map.home':
    'Переходит к первой стране. End — к последней.',
  'help.article.keyboard-shortcuts.map.type':
    'Ввод начала названия страны переходит к ней.',
  'help.article.keyboard-shortcuts.map.bars':
    'Фильтр категорий над картой и элементы управления картой — это панели инструментов. Когда в фокусе кнопка в одной из них:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Переходит между кнопками: вдоль фильтра или вверх и вниз по элементам управления.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Переходит к первой кнопке. End — к последней.',
  'help.article.getting-started.next.shortcuts.label': 'Сочетания клавиш',
  'help.article.getting-started.next.shortcuts.description':
    'Узнайте, какие клавиши пишут, переносят и листают за вас.',
  'help.article.plans-and-billing.title': 'Тарифы и оплата',
  'help.article.plans-and-billing.summary':
    'Узнайте тариф и лимиты рабочего пространства, смените тариф и управляйте оплатой.',
  'help.article.plans-and-billing.intro':
    'Тариф принадлежит рабочему пространству, а не человеку. Всё это находится на экране «Оплата» в настройках.',
  'help.article.plans-and-billing.read.heading': 'Как читать тариф и лимиты',
  'help.article.plans-and-billing.read.body':
    'Вверху экрана указан текущий тариф и то, продлевается он или заканчивается. Ниже показано использование: сколько каждого лимита занято в пространстве — участников, поездок, хранилища и мест.',
  'help.article.plans-and-billing.read.live':
    'Использование считается в реальном времени и следует тарифу, действующему сейчас. Индикатор сообщает, когда лимит исчерпан и когда у тарифа лимита нет.',
  'help.article.plans-and-billing.read.role.title':
    'Менять могут только владельцы и администраторы',
  'help.article.plans-and-billing.read.role.body':
    'Если вы участник рабочего пространства, экран «Оплата» можно читать, но нельзя менять.',
  'help.article.plans-and-billing.change.heading': 'Смена тарифа',
  'help.article.plans-and-billing.change.interval.title':
    'Выберите месяц или год',
  'help.article.plans-and-billing.change.interval.detail':
    'Используйте переключатель «Период оплаты» над тарифами.',
  'help.article.plans-and-billing.change.members.title': 'Укажите участников',
  'help.article.plans-and-billing.change.members.detail':
    'В тарифе с оплатой за участника сначала выберите их число. Оно не может быть меньше числа людей, уже состоящих в пространстве.',
  'help.article.plans-and-billing.change.choose.title': 'Выберите тариф',
  'help.article.plans-and-billing.change.choose.detail':
    'Нажмите кнопку нужного тарифа. В зависимости от изменения вы перейдёте в Polar для оплаты или изменение применится, и вы вернётесь сюда.',
  'help.article.plans-and-billing.change.confirm':
    'Затем экран подтвердит новый тариф или сообщит, что изменение запланировано, и укажет дату вступления в силу. Если он всё ещё ждёт, нажмите «Обновить».',
  'help.article.plans-and-billing.change.code':
    'Есть промокод? Откройте «Есть промокод?» над тарифами и введите его. Он действует со следующего продления.',
  'help.article.plans-and-billing.pay.heading': 'Управление оплатой',
  'help.article.plans-and-billing.pay.body':
    '«Управление оплатой» открывает портал оплаты Polar, нашего платёжного провайдера. Карта, платёжный адрес и квитанции управляются там, как и отмена.',
  'help.article.plans-and-billing.pay.none':
    'Пока пространство не выбрало платный тариф, платёжного профиля нет, а «Управление оплатой» отключено. Выбор платного тарифа создаёт его.',
  'help.article.plans-and-billing.pay.orders':
    '«Заказы» ниже на экране перечисляет заказы пространства, сначала новые.',
  'help.article.plans-and-billing.pay.failed':
    'Если последний платёж не прошёл, об этом сообщает блок тарифа вверху. Обновите карту на портале.',
  'help.article.getting-started.next.billing.label': 'Тарифы и оплата',
  'help.article.getting-started.next.billing.description':
    'Узнайте тариф и лимиты, смените тариф и управляйте оплатой.',
} satisfies TranslationOf<typeof En>

export default messages
