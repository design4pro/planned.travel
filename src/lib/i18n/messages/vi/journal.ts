/**
 * The travel journal's copy, in vi.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Số nhiều.** Tiếng Việt chỉ có nhánh `other`; ảnh đi với “ảnh”, người với “người”.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Chưa đặt',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Không tải được hành trình này',
  'story.back': 'Tất cả hành trình',
  'story.loading': 'Đang tải',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Bài viết',
  'figure.photos': 'Ảnh',
  'figure.dates': 'Ngày',
  'figure.visibility': 'Phạm vi hiển thị',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Hành trình này chưa có bài viết nào',
  'entries.empty.body':
    'Mỗi bài viết là một khoảnh khắc: một ngày, vài dòng, một nơi và những bức ảnh bạn chụp ở đó. Hãy viết bài đầu tiên khi bạn còn nhớ mùi của nó.',
  'entry.new': 'Mục mới',
  'entry.edit': 'Sửa {name}',
  'entry.delete': 'Xoá {name}',
  'entry.untitled': 'Mục chưa đặt tiêu đề',
  'entries.empty.readOnly': 'Chưa có gì được viết ở đây.',
  'composer.createTitle': 'Mục mới',
  'composer.editTitle': 'Sửa mục',
  'composer.description': 'Chỉ cần nhập ngày.',
  'composer.write': 'Viết',
  'composer.preview': 'Xem trước',
  'composer.previewEmpty': 'Chưa có gì để xem trước.',
  'composer.save': 'Lưu mục',
  'composer.cancel': 'Huỷ',
  'composer.saveError': 'Chưa lưu được mục',
  'field.date': 'Ngày',
  'field.time': 'Giờ',
  'field.title': 'Tiêu đề',
  'field.text': 'Nội dung',
  'field.textHint':
    'Dùng được Markdown: **đậm**, _nghiêng_, danh sách và liên kết.',
  'field.mood': 'Tâm trạng',
  'mood.none': 'Không chọn tâm trạng',
  'mood.radiant': 'Rạng rỡ',
  'mood.calm': 'Bình yên',
  'mood.awed': 'Choáng ngợp',
  'mood.weary': 'Mệt mỏi',
  'mood.hungry': 'Đói bụng',
  'discard.title': 'Bỏ các thay đổi?',
  'discard.body': 'Nội dung bạn vừa nhập chưa được lưu.',
  'discard.keep': 'Tiếp tục sửa',
  'discard.confirm': 'Bỏ thay đổi',
  'delete.title': 'Xoá mục này?',
  'delete.body':
    'Mục sẽ bị xoá với tất cả những ai đọc được nhật ký. Không thể hoàn tác.',
  'delete.confirm': 'Xoá mục',
  'delete.error': 'Chưa xoá được mục',
  'entry.photos.count': {
    other: '{photos} ảnh',
  },
  'photo.untitled': 'Ảnh không có chú thích',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Hành trình này',
  'side.status': 'Trạng thái',
  'side.started': 'Bắt đầu',
  'side.ended': 'Kết thúc',
  'side.loosePhotos': 'Ảnh rời',
  'moods.label': 'Tâm trạng',
  'authors.label': 'Người viết',
  'authors.count': {
    other: '{authors} người',
  },
  'actions.trigger': 'Thao tác cho {title}',
  'actions.archive': 'Lưu trữ',
  'actions.archiveHint':
    'Cất sang một bên. Hành trình vẫn được tính vào giới hạn hành trình của gói.',
  'actions.restore': 'Khôi phục',
  'status.archived': 'Đã lưu trữ',
  'status.archivedBody':
    'Hành trình vẫn được tính vào giới hạn hành trình của gói.',
  'status.restored': 'Đã khôi phục thành bản nháp',
  'status.error': 'Chưa thay đổi được. Hãy thử lại.',
  'index.archived': {
    other: 'Đã lưu trữ ({count})',
  },
} satisfies TranslationOf<typeof En>

export default messages
