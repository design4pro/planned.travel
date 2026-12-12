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
  'side.loosePhotos': 'Окремі фотографії',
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
} satisfies TranslationOf<typeof En>

export default messages
