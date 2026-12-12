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
  'entry.move.up': 'Chuyển {name} lên',
  'entry.move.down': 'Chuyển {name} xuống',
  'entry.move.done':
    '{name} hiện ở vị trí {position} trên {total} trong ngày này.',
  'entry.move.failed': 'Chưa chuyển được {name}. Hãy thử lại.',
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
  'composer.photos': 'Ảnh',
  'composer.addPhotos': 'Thêm ảnh',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC hoặc GIF. Ảnh GIF được lưu dưới dạng ảnh tĩnh.',
  'composer.photoUnsupported':
    'Không thể thêm {names}. Hãy dùng JPEG, PNG, WebP, AVIF, HEIC hoặc GIF.',
  'composer.removePhoto': 'Xóa {name}',
  'composer.photoRemoveError': 'Chưa xóa được ảnh',
  'composer.photosFailedTitle': 'Đã lưu mục, nhưng chưa phải mọi ảnh',
  'composer.photosFailed': 'Chưa tải lên: {names}. Lưu lại để thử lần nữa.',
  'composer.photoCaption': 'Chú thích cho ảnh {position}',
  'composer.captionPlaceholder': 'Chú thích (không bắt buộc)',
  'composer.photoAt': 'Ảnh {position}',
  'composer.movePhotoEarlier': 'Chuyển {name} lên trước',
  'composer.movePhotoLater': 'Chuyển {name} ra sau',
  'composer.photoMoved': 'Đã chuyển {name} đến vị trí {position}/{total}.',
  'composer.photoCover': 'Ảnh bìa',
  'composer.photosArrangeError': 'Chưa lưu được chú thích và thứ tự ảnh',
  'composer.photoQuota': 'Không gian làm việc này đã hết dung lượng lưu trữ.',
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
  'delete.placeBody':
    'Những gì đã viết về địa điểm này, kể cả ảnh, sẽ bị xoá với tất cả mọi người. Địa điểm vẫn nằm trong nhật ký. Không thể hoàn tác.',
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
  'actions.edit': 'Sửa thông tin',
  'actions.delete': 'Xoá...',
  'edit.title': 'Sửa nhật ký',
  'edit.submit': 'Lưu thay đổi',
  'edit.saving': 'Đang lưu',
  'edit.saved': 'Đã cập nhật nhật ký',
  'edit.errorTitle': 'Không lưu được',
  'edit.error': 'Chưa lưu được. Không có gì thay đổi.',
  'edit.retry': 'Thử lại',
  'edit.cancel': 'Huỷ',
  'journalDelete.title': 'Xoá {title}?',
  'journalDelete.entries': {
    other: '{count} mục',
  },
  'journalDelete.places': {
    other: '{count} địa điểm',
  },
  'journalDelete.photos': {
    other: '{count} ảnh',
  },
  'journalDelete.irreversible':
    'Không thể hoàn tác. Nếu có thể bạn muốn lấy lại, hãy lưu trữ.',
  'journalDelete.typeTitle': 'Nhập {title} để xoá.',
  'journalDelete.confirm': 'Xoá nhật ký',
  'journalDelete.deleting': 'Đang xoá',
  'journalDelete.deleted': 'Đã xoá nhật ký',
  'journalDelete.error': 'Chưa xoá được nhật ký. Không có gì bị gỡ.',
  'journalDelete.cancel': 'Huỷ',
  'journalDelete.loading': 'Đang tải nội dung nhật ký',
  'journalDelete.loadErrorTitle': 'Không kiểm tra được nhật ký',
  'journalDelete.loadError': 'Chưa xoá gì. Hãy thử lại.',
  'journalDelete.retry': 'Thử lại',
  'journalDelete.titleLabel': 'Tiêu đề nhật ký',
  'journalDelete.summary': 'Nhật ký này có {entries}, {places} và {photos}.',
  'figure.places': 'Địa điểm',
  'card.places': {
    other: '{count} địa điểm',
  },
  'trips.label': 'Chuyến đi',
  'trips.empty.title': 'Nhật ký này chưa gắn với chuyến đi nào',
  'trips.empty.body':
    'Điểm neo là một địa điểm trong chuyến đi để bạn viết về.',
  'trips.import': 'Nhập địa điểm của một chuyến đi',
  'trips.dialog.title': 'Nhập địa điểm của một chuyến đi',
  'trips.dialog.description':
    'Mỗi địa điểm trở thành một điểm neo trong nhật ký này. Địa điểm đã có sẽ được bỏ qua.',
  'trips.pick': 'Chuyến đi',
  'trips.pickPlaceholder': 'Chọn chuyến đi',
  'trips.willAdd': {
    other: 'Thêm {count} địa điểm làm điểm neo; địa điểm đã có sẽ được bỏ qua.',
  },
  'trips.audience.workspace':
    'Mọi người trong không gian làm việc này sẽ thấy các địa điểm này.',
  'trips.audience.trip': 'Mọi người mở được {trip} sẽ thấy các địa điểm này.',
  'trips.audience.owner': 'Chỉ bạn thấy các địa điểm này.',
  'trips.audience.stays':
    'Bản sao vẫn được giữ nếu sau này chuyến đi bị thay đổi hoặc xoá.',
  'trips.submit': 'Nhập địa điểm',
  'trips.importing': 'Đang nhập',
  'trips.progress': {
    other: 'Đã thêm {count} địa điểm đến giờ',
  },
  'trips.added': {
    other: 'Đã thêm {count} địa điểm',
  },
  'trips.partial':
    'Đã thêm {added} trong số {total}. Hãy nhập lại để thêm phần còn lại.',
  'trips.none': 'Mọi địa điểm của chuyến đi đó đã có ở đây',
  'trips.error': 'Chưa nhập được địa điểm. Không có gì bị thêm hai lần.',
  'trips.cancel': 'Huỷ',
  'trips.loading': 'Đang tải các chuyến đi của bạn',
  'trips.loadErrorTitle': 'Không tải được chuyến đi của bạn',
  'trips.loadError': 'Chưa nhập gì. Hãy thử lại.',
  'trips.retry': 'Thử lại',
  'trips.noneToImport.title': 'Không có chuyến đi để nhập',
  'trips.noneToImport.body':
    'Không thể thêm chuyến đi riêng tư vào nhật ký mà người khác đọc được.',
} satisfies TranslationOf<typeof En>

export default messages
