/**
 * The travel journal's copy, in zh-Hans.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **复数.** 简体中文只有 `other` 一个分支；照片用“张”，人用“位”。
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': '未设置',
  /* -------------------------------------------------- the journey page */
  'story.error': '无法加载这段旅程',
  'story.back': '所有旅程',
  'story.loading': '加载中',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': '记录',
  'figure.photos': '照片',
  'figure.dates': '日期',
  'figure.visibility': '可见范围',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': '这段旅程还没有记录',
  'entries.empty.body':
    '每条记录都是一个瞬间：一个日期、几行字、一个地点，以及你在那里拍下的照片。趁还记得那股气味，写下第一条。',
  'entry.new': '新建记录',
  'entry.edit': '编辑{name}',
  'entry.delete': '删除{name}',
  'entry.untitled': '无标题记录',
  'entries.empty.readOnly': '这里还没有任何内容。',
  'composer.createTitle': '新建记录',
  'composer.editTitle': '编辑记录',
  'composer.description': '只有日期是必填项。',
  'composer.write': '撰写',
  'composer.preview': '预览',
  'composer.previewEmpty': '还没有可预览的内容。',
  'composer.save': '保存记录',
  'composer.cancel': '取消',
  'composer.saveError': '记录未能保存',
  'field.date': '日期',
  'field.time': '时间',
  'field.title': '标题',
  'field.text': '正文',
  'field.textHint': '支持 Markdown：**粗体**、_斜体_、列表和链接。',
  'field.mood': '心情',
  'mood.none': '不选心情',
  'mood.radiant': '神采奕奕',
  'mood.calm': '平静',
  'mood.awed': '惊叹',
  'mood.weary': '疲惫',
  'mood.hungry': '饥饿',
  'discard.title': '要放弃更改吗？',
  'discard.body': '你在这里输入的内容尚未保存。',
  'discard.keep': '继续编辑',
  'discard.confirm': '放弃更改',
  'delete.title': '要删除这条记录吗？',
  'delete.body': '所有能阅读这本日记的人都将看不到它。此操作无法撤销。',
  'delete.confirm': '删除记录',
  'delete.error': '记录未能删除',
  'entry.photos.count': {
    other: '{photos} 张照片',
  },
  'photo.untitled': '没有说明的照片',
  /* ---------------------------------------------------- the side panel */
  'side.label': '这段旅程',
  'side.status': '状态',
  'side.started': '开始',
  'side.ended': '结束',
  'side.loosePhotos': '未附加的照片',
  'moods.label': '心情',
  'authors.label': '记录者',
  'authors.count': {
    other: '{authors} 位',
  },
  'actions.trigger': '“{title}”的操作',
  'actions.archive': '归档',
  'actions.archiveHint': '将其收起。它仍计入你套餐的旅程上限。',
  'actions.restore': '恢复',
  'status.archived': '已归档',
  'status.archivedBody': '它仍计入你套餐的旅程上限。',
  'status.restored': '已恢复为草稿',
  'status.error': '未能更改。请重试。',
  'index.archived': {
    other: '已归档（{count}）',
  },
} satisfies TranslationOf<typeof En>

export default messages
