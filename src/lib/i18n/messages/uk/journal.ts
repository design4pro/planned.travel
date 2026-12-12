/**
 * The travel journal's copy, in uk.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Множина.** `one` · `few` · `many` · `other`.
 * **Типографіка.** Українська набирає лапки «…».
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Не задано',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Не вдалося завантажити цю подорож',
  'story.back': 'Усі подорожі',
  'story.loading': 'Завантаження',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Записи',
  'figure.photos': 'Фотографії',
  'figure.dates': 'Дати',
  'figure.visibility': 'Видимість',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'У цій подорожі ще немає записів',
  'entries.empty.body':
    'Кожен запис — це одна мить: дата, кілька рядків, місце і зроблені там фотографії. Напишіть перший, поки ще пам’ятаєте запах того дня.',
  'entry.new': 'Новий запис',
  'entry.edit': 'Редагувати: {name}',
  'entry.delete': 'Видалити: {name}',
  'entry.untitled': 'Запис без назви',
  'entry.move.up': 'Перемістити вище: {name}',
  'entry.move.down': 'Перемістити нижче: {name}',
  'entry.move.done': '{name}: тепер {position}-й із {total} за цей день.',
  'entry.move.failed': '{name}: не вдалося перемістити. Спробуйте ще раз.',
  'entries.empty.readOnly': 'Тут ще нічого не написано.',
  'composer.createTitle': 'Новий запис',
  'composer.editTitle': 'Редагувати запис',
  'composer.description': 'Обов’язкова лише дата.',
  'composer.write': 'Текст',
  'composer.preview': 'Перегляд',
  'composer.previewEmpty': 'Поки нічого показувати.',
  'composer.save': 'Зберегти запис',
  'composer.cancel': 'Скасувати',
  'composer.saveError': 'Запис не збережено',
  'composer.photos': 'Фото',
  'composer.addPhotos': 'Додати фото',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC або GIF. GIF зберігається як нерухоме зображення.',
  'composer.photoUnsupported':
    'Не вдається додати: {names}. Використовуйте JPEG, PNG, WebP, AVIF, HEIC або GIF.',
  'composer.removePhoto': 'Вилучити {name}',
  'composer.photoRemoveError': 'Фото не вилучено',
  'composer.photosFailedTitle': 'Запис збережено, але не всі фото',
  'composer.photosFailed':
    'Не завантажено: {names}. Збережіть ще раз, щоб повторити.',
  'composer.photoCaption': 'Підпис до фото {position}',
  'composer.captionPlaceholder': 'Підпис (необовʼязково)',
  'composer.photoAt': 'Фото {position}',
  'composer.movePhotoEarlier': 'Перемістити «{name}» раніше',
  'composer.movePhotoLater': 'Перемістити «{name}» пізніше',
  'composer.photoMoved': '«{name}»: нова позиція {position} з {total}.',
  'composer.photoCover': 'Обкладинка',
  'composer.photosArrangeError': 'Підписи й порядок фото не збережено',
  'composer.photoQuota': 'У цьому робочому просторі не залишилося місця.',
  'field.date': 'Дата',
  'field.time': 'Час',
  'field.title': 'Заголовок',
  'field.text': 'Текст запису',
  'field.textHint':
    'Підтримується Markdown: **жирний**, _курсив_, списки та посилання.',
  'field.mood': 'Настрій',
  'mood.none': 'Без настрою',
  'mood.radiant': 'Сяючий',
  'mood.calm': 'Спокійний',
  'mood.awed': 'Захоплений',
  'mood.weary': 'Втомлений',
  'mood.hungry': 'Голодний',
  'discard.title': 'Відхилити зміни?',
  'discard.body': 'Те, що ви тут набрали, не збережено.',
  'discard.keep': 'Продовжити редагування',
  'discard.confirm': 'Відхилити зміни',
  'delete.title': 'Видалити цей запис?',
  'delete.body':
    'Він зникне для всіх, хто може читати щоденник. Цю дію не можна скасувати.',
  'delete.placeBody':
    'Усе написане про це місце, разом із фотографіями, зникне для всіх. Саме місце залишиться в щоденнику. Цю дію не можна скасувати.',
  'delete.confirm': 'Видалити запис',
  'delete.error': 'Запис не видалено',
  'entry.photos.count': {
    one: '{photos} фотографія',
    few: '{photos} фотографії',
    many: '{photos} фотографій',
    other: '{photos} фотографії',
  },
  'photo.untitled': 'Фотографія без підпису',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Ця подорож',
  'side.status': 'Статус',
  'side.started': 'Початок',
  'side.ended': 'Завершення',
  'moods.label': 'Настрої',
  'authors.label': 'Автори',
  'authors.count': {
    one: '{authors} автор',
    few: '{authors} автори',
    many: '{authors} авторів',
    other: '{authors} автора',
  },
  'actions.trigger': 'Дії: {title}',
  'actions.archive': 'Архівувати',
  'actions.archiveHint':
    'Відкладає вбік. Вона й надалі враховується в ліміті подорожей вашого тарифу.',
  'actions.restore': 'Відновити',
  'status.archived': 'Архівовано',
  'status.archivedBody':
    'Вона й надалі враховується в ліміті подорожей вашого тарифу.',
  'status.restored': 'Відновлено як чернетку',
  'status.error': 'Змінити не вдалося. Спробуйте ще раз.',
  'index.archived': {
    one: 'В архіві ({count})',
    few: 'В архіві ({count})',
    many: 'В архіві ({count})',
    other: 'В архіві ({count})',
  },
  'actions.edit': 'Редагувати дані',
  'actions.delete': 'Видалити...',
  'edit.title': 'Редагувати щоденник',
  'edit.submit': 'Зберегти зміни',
  'edit.saving': 'Збереження',
  'edit.saved': 'Щоденник оновлено',
  'edit.errorTitle': 'Не вдалося зберегти',
  'edit.error': 'Зберегти не вдалося. Нічого не змінено.',
  'edit.retry': 'Спробувати ще раз',
  'edit.cancel': 'Скасувати',
  'journalDelete.title': 'Видалити {title}?',
  'journalDelete.entries': {
    one: '{count} запис',
    few: '{count} записи',
    many: '{count} записів',
    other: '{count} запису',
  },
  'journalDelete.places': {
    one: '{count} місце',
    few: '{count} місця',
    many: '{count} місць',
    other: '{count} місця',
  },
  'journalDelete.photos': {
    one: '{count} фотографія',
    few: '{count} фотографії',
    many: '{count} фотографій',
    other: '{count} фотографії',
  },
  'journalDelete.irreversible':
    'Цю дію не можна скасувати. Якщо щоденник ще може знадобитися, заархівуйте його.',
  'journalDelete.typeTitle': 'Щоб видалити, введіть {title}.',
  'journalDelete.confirm': 'Видалити щоденник',
  'journalDelete.deleting': 'Видалення',
  'journalDelete.deleted': 'Щоденник видалено',
  'journalDelete.error': 'Щоденник не видалено. Нічого не було прибрано.',
  'journalDelete.cancel': 'Скасувати',
  'journalDelete.loading': 'Завантаження вмісту щоденника',
  'journalDelete.loadErrorTitle': 'Не вдалося перевірити щоденник',
  'journalDelete.loadError': 'Нічого не видалено. Спробуйте ще раз.',
  'journalDelete.retry': 'Спробувати ще раз',
  'journalDelete.titleLabel': 'Назва щоденника',
  'journalDelete.summary': 'Вміст щоденника: {entries}, {places} і {photos}.',
  'figure.places': 'Місця',
  'card.places': {
    one: '{count} місце',
    few: '{count} місця',
    many: '{count} місць',
    other: '{count} місця',
  },
  'trips.label': 'Подорожі',
  'trips.empty.title': 'Цей щоденник ще не пов’язаний із подорожжю',
  'trips.empty.body': 'Якір — це місце з подорожі, про яке можна написати.',
  'trips.import': 'Імпортувати місця з подорожі',
  'trips.dialog.title': 'Імпортувати місця з подорожі',
  'trips.dialog.description':
    'Кожне місце стане якорем у цьому щоденнику. Уже додані буде пропущено.',
  'trips.pick': 'Подорож',
  'trips.pickPlaceholder': 'Виберіть подорож',
  'trips.willAdd': {
    one: 'Додасть {count} місце як якір; уже додані буде пропущено.',
    few: 'Додасть {count} місця як якорі; уже додані буде пропущено.',
    many: 'Додасть {count} місць як якорі; уже додані буде пропущено.',
    other: 'Додасть {count} місця як якорі; уже додані буде пропущено.',
  },
  'trips.audience.workspace':
    'Ці місця побачать усі в цьому робочому просторі.',
  'trips.audience.trip': 'Ці місця побачать усі, хто може відкрити {trip}.',
  'trips.audience.owner': 'Ці місця бачитимете лише ви.',
  'trips.audience.stays':
    'Копії залишаться, навіть якщо подорож згодом змінять або видалять.',
  'trips.submit': 'Імпортувати місця',
  'trips.importing': 'Імпорт',
  'trips.progress': {
    one: 'Поки додано {count} місце',
    few: 'Поки додано {count} місця',
    many: 'Поки додано {count} місць',
    other: 'Поки додано {count} місця',
  },
  'trips.added': {
    one: 'Додано {count} місце',
    few: 'Додано {count} місця',
    many: 'Додано {count} місць',
    other: 'Додано {count} місця',
  },
  'trips.partial':
    'Додано {added} з {total}. Імпортуйте ще раз, щоб додати решту.',
  'trips.none': 'Усі місця з цієї подорожі вже тут',
  'trips.error': 'Місця не імпортовано. Нічого не додано двічі.',
  'trips.cancel': 'Скасувати',
  'trips.loading': 'Завантаження ваших подорожей',
  'trips.loadErrorTitle': 'Не вдалося завантажити подорожі',
  'trips.loadError': 'Нічого не імпортовано. Спробуйте ще раз.',
  'trips.retry': 'Спробувати ще раз',
  'trips.noneToImport.title': 'Немає подорожей для імпорту',
  'trips.noneToImport.body':
    'Приватні подорожі не можна додати до щоденника, який можуть читати інші.',
} satisfies TranslationOf<typeof En>

export default messages
