/**
 * The trip modules' own copy, in vi.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Số nhiều.** Tiếng Việt chỉ có nhánh `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{current} trên {total}',
  'files.preview.download': 'Tải xuống {name}',
  'files.preview.loading': 'Đang tải bản xem trước',
  'files.preview.missing': 'Không tìm thấy bản sao đã lưu.',
  'files.preview.failed':
    'Không thể tải bản xem trước. Hãy thử lại hoặc tải tệp xuống.',
  'files.preview.previous': 'Ảnh trước',
  'files.preview.next': 'Ảnh tiếp theo',
  'vacay.page.eyebrow': 'Thời gian nghỉ',
  'vacay.page.title': 'Ngày nghỉ',
  'vacay.page.description':
    'Lên kế hoạch cho những ngày bạn vắng mặt và so sánh với mọi người',
  'vacay.people.title': 'Người du lịch',
  'vacay.people.you': '{name} (bạn)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': 'Chưa đặt',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': 'Đang kết nối',
  'presence.connecting.body': 'Đang vào phòng trực tiếp của chuyến đi này.',
  'presence.live.title': 'Trực tiếp',
  'presence.live.body':
    'Tin nhắn, ghi chú và bình chọn xuất hiện ở đây ngay khi được tạo.',
  'presence.reconnecting.title': 'Đang kết nối lại',
  'presence.reconnecting.body':
    'Kết nối bị ngắt. Đang thử lại — mọi thứ bạn gửi vẫn được lưu.',
  'presence.offline.title': 'Không trực tiếp',
  'presence.offline.body':
    'Cập nhật trực tiếp đang tắt. Việc lưu vẫn hoạt động; tải lại hoặc thử lại để bắt kịp.',
  'presence.reconnect': 'Kết nối lại',
  'presence.workspaceChanged.title': 'Cập nhật trực tiếp đã dừng',
  'presence.workspaceChanged.body':
    'Tab này thuộc về một không gian làm việc đã được đổi ở tab hoặc cửa sổ khác. Các thay đổi bạn thực hiện ở đây sẽ không được lưu.',
  'presence.workspaceChanged.discard':
    'Văn bản bạn chưa gửi trong tab này sẽ bị mất.',
  'presence.workspaceChanged.confirm': 'Vẫn mở',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': 'Mọi lượt di chuyển',
  'transports.empty.title': 'Chưa có lượt di chuyển nào',
  'transports.empty.body':
    'Chuyến bay, tàu, phà và đoạn đường từ sân bay đều ở đây, kèm mã đặt chỗ và số ghế sẵn trong tay đúng ngày — và mỗi lần nối chuyến đều được đối chiếu với lượt trước.',
  'transports.empty.action': 'Thêm lượt di chuyển đầu tiên',
  'transports.filtered.title': 'Không có lượt di chuyển loại đó',
  'transports.filtered.body':
    'Mỗi lượt di chuyển của chuyến này đi một cách khác nhau. Quay lại “{label}” để xem tất cả.',
  'transports.filtered.action': 'Hiện mọi lượt di chuyển',
  'transports.alert.impossible.title': {
    other: '{value} lần nối chuyến không thể thực hiện',
  },
  'transports.alert.impossible.body':
    'Một lượt di chuyển khởi hành trước khi lượt trước đó đến. Các điểm nối bên dưới cho biết lượt nào và lệch bao nhiêu.',
  'transports.alert.tight.title': {
    other: '{value} lần nối chuyến quá sát',
  },
  'transports.alert.tight.body':
    'Vẫn còn thời gian, nhưng không nhiều cho phương tiện bạn phải bắt. Các điểm nối bên dưới cho thấy mỗi lần còn lại bao lâu.',
  'transports.badge.impossible': {
    other: '{value} lần nối chuyến bị vỡ',
  },
  'transports.badge.tight': {
    other: '{value} lần nối chuyến quá sát',
  },
  'transports.badge.ok': 'Mọi lần nối chuyến đều ổn',
  'transports.remove.body':
    'Lượt di chuyển này rời chuyến đi vĩnh viễn, cùng với mã đặt chỗ và số ghế. Nếu chỉ bị huỷ, hãy đặt trạng thái là “Đã huỷ” thay vì xoá.',
  'transports.remove.confirm': 'Xoá lượt di chuyển',
  'transports.menu.edit': 'Sửa lượt di chuyển…',
  'transports.field.service': 'Chuyến',
  'transports.field.bookingRef': 'Mã đặt chỗ',
  'transports.field.seat': 'Ghế',
  'transports.field.distance': 'Khoảng cách',
  'transports.noTime': 'Chưa có giờ',
  'transports.toast.statusFailed.title': 'Trạng thái không thay đổi',
  'transports.toast.statusFailed.body':
    'Lượt di chuyển vẫn ở trạng thái trước đó.',
  'transports.refusal.gone':
    'Chặng di chuyển này đã bị xóa khi cửa sổ đang mở. Lưu bản nháp thành chặng di chuyển mới hoặc đóng cửa sổ để xem danh sách cập nhật.',
  'transports.action.saveAsNew': 'Lưu thành chặng di chuyển mới',
  'transports.refusal.goneTitle': 'Lượt di chuyển này không còn tồn tại',
  'transports.error.saveFallback': 'Hãy thử lại sau giây lát.',
  'transports.toast.removed': 'Đã xoá lượt di chuyển',
  'transports.toast.removeFailed': 'Không xoá được lượt di chuyển',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': 'Thêm một lượt di chuyển',
  'transports.dialog.editTitle': 'Sửa lượt di chuyển này',
  'transports.dialog.description':
    'Chuyến bay, tàu, phà và đoạn đường từ sân bay. Giờ là giờ địa phương in trên vé.',
  'transports.form.modeLegend': 'Bạn đi bằng gì',
  'transports.form.timingError': 'Kiểm tra lại giờ',
  'transports.field.namePlaceholder': 'Vietnam Airlines từ SGN đến HND',
  'transports.field.place': 'Nơi',
  'transports.field.code': 'Mã',
  'transports.field.date': 'Ngày',
  'transports.field.time': 'Khởi hành sau',
  'transports.field.departurePlaceholder': 'TP.HCM Tân Sơn Nhất',
  'transports.field.arrivalPlaceholder': 'Sân bay Tokyo Haneda',
  'transports.field.carrier': 'Hãng',
  'transports.field.serviceNumber': 'Số hiệu chuyến',
  'transports.field.bookingRefHint': 'Mã bạn sẽ đọc ở quầy.',
  'transports.field.notesPlaceholder':
    'Đã xin ghế cạnh lối đi. Hành lý gửi thẳng tới Kyoto.',
  'transports.action.add': 'Thêm lượt di chuyển',
  'transports.action.save': 'Lưu lượt di chuyển',
  'transports.action.saving': 'Đang lưu lượt di chuyển',
  'transports.toast.added': 'Đã thêm lượt di chuyển',
  'transports.toast.addedBody': 'Nó đã vào thứ tự hành trình.',
  'transports.toast.addFailed': 'Chưa thêm được lượt di chuyển',
  'transports.toast.updated': 'Đã cập nhật lượt di chuyển',
  'transports.toast.updateFailed': 'Chưa cập nhật được lượt di chuyển',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': 'Tên',
  'field.time': 'Giờ',
  'field.price': 'Giá',
  'field.notes': 'Ghi chú',
  'field.status': 'Trạng thái',
  'form.saveError': 'Chưa lưu được',
  'action.cancel': 'Huỷ',
  'action.showCode': 'Hiện {label}',
  'book.status.none': 'Chưa có trạng thái',
  'book.status.pending': 'Chờ xác nhận',
  'book.status.confirmed': 'Đã xác nhận',
  'book.status.completed': 'Đã xong',
  'book.status.cancelled': 'Đã huỷ',
  'book.toast.statusFailed': 'Trạng thái không thay đổi',
  'book.toast.statusFailedBody': 'Chỗ đặt vẫn ở trạng thái trước đó.',
  'book.toast.removed': 'Đã xoá chỗ đặt',
  'book.toast.removeFailed': 'Không xoá được chỗ đặt',
  'book.empty.title': 'Chưa đặt gì',
  'book.empty.body':
    'Chỗ ở, bàn ăn, tour và vé đều thuộc về đây — kèm mã xác nhận ở nơi bạn cần dùng tại cửa, và ngày để chúng lên trục thời gian.',
  'book.empty.action': 'Thêm chỗ đặt đầu tiên',
  'book.filtered.title': 'Chưa có loại nào như vậy',
  'book.filtered.body':
    'Không có đặt chỗ nào thuộc các loại bạn chọn ở đây. Xoá bộ lọc để xem phần còn lại.',
  'book.filtered.action': 'Xoá bộ lọc',
  'book.panel.outstanding': 'Còn phải lo',
  'book.panel.outstandingEmpty':
    'Không còn gì tồn đọng — mọi thứ ở đây đã xong.',
  'book.panel.settled': 'Đã xong',
  'book.panel.settledEmpty': 'Chưa có gì xong — tất cả vẫn còn phải theo.',
  'book.import.badge': 'Bản nhập chưa kiểm',
  'book.import.hint':
    'Nhập từ một email xác nhận. Mở và lưu lại để đánh dấu đã kiểm.',
  'book.import.action': 'Nhập',
  'book.import.title': 'Nhập chỗ đặt từ một tệp',
  'book.import.description':
    'Thả một xác nhận vào đây và chúng tôi sẽ đọc. Chưa có gì vào chuyến cho tới khi bạn xem xong.',
  'book.import.drop.idle': 'Thả tệp vào đây, hoặc tự chọn',
  'book.import.drop.active': 'Nhả ra để thêm',
  'book.import.drop.formats':
    'PDF, thư đã lưu, trang web, ảnh, Word, Excel, tệp lịch hoặc bản xuất JSON.',
  'book.import.drop.limits': 'Tối đa {files} tệp mỗi lần, mỗi tệp tới {size}.',
  'book.import.drop.browse': 'Chọn tệp',
  'book.import.refused.format':
    '“{filename}” không phải tệp mà bản nhập này đọc được. Nó đọc PDF, thư đã lưu, trang web, ảnh, tài liệu Word hoặc Excel, tệp lịch hoặc bản xuất JSON.',
  'book.import.refused.tooMany':
    'Chỉ {files} tệp mỗi lần. Phần còn lại không được thêm.',
  'book.import.refused.tooLarge':
    '“{filename}” nặng {size}. Bản nhập đọc tệp tới {limit}.',
  'book.import.refused.empty': '“{filename}” rỗng, nên không có gì để đọc.',
  'book.import.ceiling.title':
    'Không gian này đã đọc hết xác nhận của tháng nay',
  'book.import.ceiling.body':
    'Gói bao gồm {ceiling} lần đọc tệp mỗi tháng, và hạn mức làm mới vào ngày một. Bạn vẫn có thể thêm chỗ đặt bằng tay.',
  'book.import.ceiling.none':
    'Đọc tệp xác nhận không nằm trong gói của không gian này',
  'book.import.ceiling.noneBody':
    'Nâng gói để được đọc xác nhận thay bạn. Thêm chỗ đặt bằng tay thì luôn có.',
  'book.import.widget.title': 'Đang đọc xác nhận',
  'book.import.widget.working': 'Đã đọc {done} trên {total}',
  'book.import.widget.file': 'Đang đọc “{filename}”',
  'book.import.widget.done': {
    other: '{count} chỗ đặt chờ bạn xem',
  },
  'book.import.widget.review': 'Xem lại',
  'book.import.widget.failed': 'Không đọc được “{filename}”',
  'book.import.widget.stalled': 'Việc này lâu hơn dự tính',
  'book.import.widget.check': 'Xem lại lần nữa',
  'book.import.widget.dismiss': 'Bỏ qua',
  'book.import.review.dismissWarning':
    'Bỏ tác vụ “{filename}”? Các hàng chưa xác nhận sẽ không còn truy cập được qua danh sách này. Đóng phần xem lại vẫn giữ tác vụ. Nếu các hàng không còn xuất hiện, dữ liệu tạm có thể đã hết hạn; bạn có thể bỏ tác vụ hoặc kiểm tra lại.',
  'book.import.review.title': 'Những gì chúng tôi đọc được',
  'book.import.review.from': 'Từ “{filename}”',
  'book.import.review.selectAll': 'Chọn tất cả',
  'book.import.review.selectNone': 'Bỏ chọn hết',
  'book.import.review.confirm': {
    other: 'Thêm {count} chỗ đặt',
  },
  'book.import.review.confirmNone': 'Chọn một chỗ đặt để thêm',
  'book.import.review.cancel': 'Huỷ',
  'book.import.review.needsReview': 'Cần xem lại',
  'book.import.review.needsReviewHint':
    'Một số ô không có trong tài liệu. Thêm xong thì mở chỗ đặt ra xem.',
  'book.import.review.noPrice': 'Không đọc ra giá',
  'book.import.review.noPriceHint':
    'Tài liệu không ghi rõ giá, nên ô này để trống thay vì đoán.',
  'book.import.review.untitled': 'Chỗ đặt chưa có tên',
  'book.import.empty.title':
    'Chúng tôi không tìm thấy chỗ đặt nào trong tệp đó',
  'book.import.empty.body':
    '“{filename}” không có gì trông giống một xác nhận. Thử tệp khác, hoặc thêm chỗ đặt bằng tay.',
  'book.import.failed.title': 'Không đọc được “{filename}”',
  'book.import.failed.body':
    'Tệp mở được nhưng không dựng ra được gì. Thử tệp khác, hoặc thêm chỗ đặt bằng tay.',
  'book.import.failed.retry': 'Thử tệp khác',
  'book.import.uploadFailed': '“{filename}” chưa tải lên được',
  'book.import.uploadRetry': 'Thử lại',
  'book.import.actionFailed': 'Hãy thử lại sau giây lát.',
  'book.import.toast.added': {
    other: 'Đã thêm {count} chỗ đặt',
  },
  'book.import.partial.title': 'Đã thêm {written} trên {total} chỗ đặt',
  'book.import.partial.body':
    'Phần còn lại vẫn đang được chọn. Thêm lần nữa chỉ ghi những cái đó.',
  'book.import.partial.retry': 'Thêm phần còn lại',
  'book.journeyLink': 'Ở thẻ di chuyển',
  'filter.all': 'Tất cả',
  'book.remove.body':
    'Nó rời trục thời gian vĩnh viễn. Nếu chỉ bị huỷ, hãy đặt trạng thái là “Đã huỷ” để giữ lại bản ghi.',
  'book.remove.confirm': 'Xoá chỗ đặt',
  'book.menu.edit': 'Sửa chỗ đặt…',
  'book.menu.open': 'Mở chỗ đặt',
  'book.noDate': 'Chưa có ngày',
  'book.until': 'Đến',
  'book.provider': 'Nhà cung cấp',
  'book.where': 'Ở đâu',
  'book.guests': 'Số người',
  'book.confirmation': 'Mã xác nhận',
  'book.undated': 'Cho chúng một ngày và chúng sẽ lên trục thời gian',
  statusOf: 'Trạng thái của {title}',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': 'Chưa có trạng thái nào',
  'book.statusChoice.pending': 'Chờ xác nhận — đang đợi phía họ',
  'book.dialog.addTitle': 'Thêm một chỗ đặt',
  'book.dialog.editTitle': 'Sửa chỗ đặt này',
  'book.dialog.typeLegend': 'Loại chỗ đặt nào',
  'book.field.namePlaceholder': '15 Nguyễn Huệ',
  'book.field.priceHint': 'Để trống nếu chưa thanh toán.',
  'book.field.confirmation': 'Mã xác nhận',
  'book.field.confirmationHint': 'Mã họ sẽ hỏi ở quầy.',
  'book.field.day': 'Gắn vào một ngày',
  'book.field.dayHint': 'Ghim vào lịch trình để nó hiện trong kế hoạch.',
  'book.field.noDay': 'Ngoài lịch trình',
  'book.field.link': 'Liên kết',
  'book.field.notesPlaceholder':
    'Đã hẹn nhận phòng muộn. Xin phòng xa thang máy.',
  'book.action.add': 'Thêm chỗ đặt',
  'book.action.save': 'Lưu chỗ đặt',
  'book.action.saving': 'Đang lưu chỗ đặt',
  'book.toast.added': 'Đã thêm chỗ đặt',
  'book.toast.addedBody': 'Nó đã lên trục thời gian.',
  'book.toast.addFailed': 'Chưa thêm được chỗ đặt',
  'book.toast.updated': 'Đã cập nhật chỗ đặt',
  'book.toast.updateFailed': 'Chưa cập nhật được chỗ đặt',
  'book.toast.ledgerRefused': 'Đã lưu, nhưng chưa thêm vào chi phí',
  'book.toast.ledgerRefusedBody':
    'Mở chỗ đặt rồi lưu lại để thêm dòng chi phí của nó.',

  'book.emptyFacts':
    'Ngoài tên thì chưa có gì. Mở ra để thêm giờ, giá và mã xác nhận.',
  'book.onItinerary': 'Trong lịch trình: {day}',
  'book.dayNumber': 'Ngày {n}',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': 'Khác',
  'book.field.host': 'Khách sạn hoặc chủ nhà',
  'book.field.restaurant': 'Tên nhà hàng',
  'book.field.operator': 'Đơn vị tổ chức',
  'book.field.issuer': 'Do ai phát hành',
  'book.field.carrier': 'Nhà vận chuyển',
  'book.field.address': 'Địa chỉ',
  'book.field.meetingPoint': 'Điểm hẹn',
  'book.field.venue': 'Địa điểm',
  'book.field.fromTo': 'Từ và đến',
  'book.field.checkIn': 'Nhận phòng',
  'book.field.date': 'Ngày',
  'book.field.validOn': 'Có hiệu lực',
  'book.field.departs': 'Khởi hành',
  'book.field.checkOut': 'Trả phòng',
  'book.field.ends': 'Kết thúc',
  'book.field.arrives': 'Đến',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': 'Bảo tàng Ghibli',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': 'Ai đang giữ chỗ này cho bạn',
  'book.example.accommodationTitle': 'Hotel Gracery Shinjuku · 2 phòng twin',
  'book.example.restaurantTitle': 'Ăn tối ở Den',
  'book.example.activityTitle': 'teamLab Planets, 4 vé',
  'book.example.tourTitle': 'Đi bộ trong rừng tre Arashiyama',
  'book.example.ticketTitle': 'Bảo tàng Ghibli, vào lúc 10:00',
  'book.example.transportTitle': 'Nozomi 21 đi Kyoto',
  'book.example.otherTitle': 'Bạn đã đặt gì',
  'book.hint.accommodation':
    'Một khách sạn, một ryokan, một căn hộ — bất cứ nơi nào bạn ngủ.',
  'book.hint.restaurant': 'Một bàn đã đặt. Giờ mới là điều họ giữ bạn.',
  'book.hint.activity': 'Một lớp học, một nhà tắm, một trải nghiệm đã đặt.',
  'book.hint.tour': 'Một nơi, một giờ, và người dẫn đang đợi.',
  'book.hint.ticket':
    'Vào theo giờ, vé vào bảo tàng, một trận đấu. Giữ mã trong tay.',
  'book.hint.transport':
    'Một chỗ ngồi đã đặt. Lượt di chuyển đầy đủ kèm mã thuộc về {module}.',
  'book.hint.other':
    'Bất cứ thứ gì giữ dưới tên bạn mà không khớp phần nào khác.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': 'Xếp hành lý',
  'lists.kind.todo': 'Việc cần làm',
  'lists.kind.shopping': 'Mua sắm',
  'lists.kind.documents': 'Giấy tờ',
  'lists.kind.fallback': 'Danh sách',
  'colour.none': 'Không màu',
  'colour.pine': 'Xanh thông',
  'colour.inkBlue': 'Xanh mực',
  'colour.amber': 'Hổ phách',
  'colour.green': 'Xanh lá',
  'colour.red': 'Đỏ',
  'colour.slate': 'Xám đá',
  'lists.toast.created': 'Đã tạo danh sách',
  'lists.toast.createdBody': 'Thêm điều đầu tiên bạn không được quên.',
  'lists.toast.createFailed': 'Chưa tạo được danh sách',
  'lists.toast.updated': 'Đã cập nhật danh sách',
  'lists.toast.updateFailed': 'Chưa cập nhật được danh sách',
  'lists.error.weightLimit': 'Giới hạn khối lượng là một số nguyên gam.',
  'lists.dialog.editTitle': 'Sửa danh sách này',
  'lists.dialog.editBody':
    'Đổi tên, đổi loại danh sách, hoặc giao cho một người.',
  'lists.dialog.addBody':
    'Xếp hành lý, việc cần làm, mua sắm và giấy tờ không được quên — mỗi thứ một danh sách riêng.',
  'lists.action.new': 'Danh sách mới',
  'lists.field.namePlaceholder': 'Hành lý xách tay',
  'lists.field.kind': 'Loại',
  'lists.field.kindAria': 'Loại danh sách',
  'lists.field.owner': 'Thuộc về',
  'lists.field.ownerHint': 'Danh sách dùng chung thì ai cũng tích được.',
  'lists.field.everyone': 'Mọi người trong chuyến đi',
  'lists.field.weightLimit': 'Giới hạn khối lượng',
  'lists.field.weightLimitHint':
    'Gam. Để trống nếu không có giới hạn nào phải giữ.',
  'colour.legend': 'Màu',
  'lists.action.saving': 'Đang lưu danh sách',
  'lists.action.save': 'Lưu danh sách',
  'lists.action.create': 'Tạo danh sách',
  'lists.item.toast.added': 'Đã thêm mục',
  'lists.item.toast.addFailed': 'Chưa thêm được mục',
  'lists.item.toast.updated': 'Đã cập nhật mục',
  'lists.item.toast.updateFailed': 'Chưa cập nhật được mục',
  'lists.item.error.quantity': 'Số lượng là một số nguyên từ 1 đến 999.',
  'lists.item.error.weight': 'Khối lượng là một số nguyên gam.',
  'lists.item.dialog.editTitle': 'Sửa mục này',
  'lists.item.dialog.addTitle': 'Thêm một mục',
  'lists.item.field.label': 'Mục',
  'lists.item.field.placeholder': 'Hộ chiếu',
  'field.category': 'Phân loại',
  'lists.item.field.priority': 'Ưu tiên',
  'lists.priorityChoice.high': 'Cao — đừng quên',
  'lists.priorityChoice.low': 'Thấp — nếu còn chỗ',
  'lists.priorityChoice.normal': 'Thường',
  'lists.item.field.quantity': 'Số lượng',
  'lists.item.field.weight': 'Khối lượng',
  'lists.item.field.weightHint': 'Gam, mỗi cái.',
  'lists.item.field.owner': 'Việc này của ai',
  'lists.item.owner.nobody': 'Không ai cụ thể',
  'lists.item.action.saving': 'Đang lưu mục',
  'lists.item.action.save': 'Lưu mục',
  'lists.item.action.add': 'Thêm vào danh sách',
  'lists.template.loadError': 'Hiện chưa tải được các mẫu.',
  'lists.template.toast.added': 'Đã thêm danh sách từ một mẫu',
  'lists.template.toast.addFailed': 'Mẫu chưa được áp dụng',
  'lists.template.error.apply': 'Cái đó chưa áp dụng được',
  'lists.template.error.load': 'Các mẫu chưa tải được',
  'lists.template.empty.title': 'Chưa có mẫu nào',
  'lists.template.empty.body':
    'Chọn “{menu}” trên một danh sách và mẫu sẽ ở đây cho mọi chuyến đi sau này.',
  'lists.template.applying': 'Đang áp dụng mẫu',
  'lists.template.dialogTitle': 'Bắt đầu từ một mẫu',
  'lists.template.loading': 'Đang tải các mẫu',
  'lists.template.apply': 'Áp dụng mẫu',
  'lists.template.from': 'Từ một mẫu',
  'lists.template.save.menu': 'Lưu làm mẫu',
  'lists.template.save.title': 'Lưu làm mẫu',
  'lists.template.save.disclosure':
    'Mọi người trong không gian của bạn sẽ thấy được mẫu này cùng nội dung bên trong và bắt đầu một danh sách từ đó.',
  'lists.template.save.nameLabel': 'Tên mẫu',
  'lists.template.save.submit': 'Lưu mẫu',
  'lists.template.save.saving': 'Đang lưu mẫu',
  'lists.template.save.toast': 'Đã lưu mẫu',
  'lists.template.save.toastBody':
    'Đã lưu với tên “{name}”. Bắt đầu một danh sách từ mẫu bằng “{from}” trong bất kỳ chuyến đi nào.',
  'lists.template.save.toastFailed': 'Mẫu chưa được lưu',
  'lists.template.save.failed':
    'Mẫu chưa được lưu. Hãy kiểm tra kết nối rồi thử lại.',
  'lists.template.save.forbidden':
    'Chỉ chủ chuyến đi và những người biên tập mới có thể lưu danh sách của chuyến đi làm mẫu.',
  'lists.template.save.conflict.title':
    'Không gian của bạn đã có một mẫu tên “{name}”',
  'lists.template.save.conflict.body':
    'Chọn tên khác, hoặc giữ cả hai bằng cách lưu mẫu này với tên “{suggested}”.',
  'lists.template.save.conflict.copy': 'Lưu với tên “{suggested}”',
  'lists.template.save.replace.action': 'Thay thế',
  'lists.template.save.replace.title': 'Thay thế “{name}”?',
  'lists.template.save.replace.body':
    'Mẫu sẽ được thay bằng danh sách này cho mọi người trong không gian làm việc của bạn. Các danh sách đã tạo từ mẫu không thay đổi. Không thể hoàn tác.',
  'lists.template.save.replace.confirm': 'Thay thế mẫu',
  'lists.template.save.replace.busy': 'Đang thay thế mẫu',
  'lists.template.save.limit.templates':
    'Không gian của bạn giữ tối đa {max} mẫu. Hãy xóa một mẫu bạn không dùng nữa, rồi lưu mẫu này.',
  'lists.template.save.limit.items':
    'Một mẫu chứa tối đa {max} mục, và danh sách này có nhiều hơn.',
  'lists.template.delete.label': 'Xóa “{name}”',
  'lists.template.delete.title': 'Xóa “{name}”?',
  'lists.template.delete.body':
    'Mẫu và {value} mục của mẫu sẽ bị xóa với mọi người trong không gian của bạn. Các danh sách đã tạo từ mẫu này không bị ảnh hưởng. Không thể hoàn tác thao tác này.',
  'lists.template.delete.confirm': 'Xóa mẫu',
  'lists.template.delete.done': 'Đã xóa “{name}”.',
  'lists.template.delete.toastFailed': 'Mẫu chưa được xóa',
  'lists.template.delete.failed':
    'Mẫu đó chưa được xóa. Hãy kiểm tra kết nối và thử lại.',
  'lists.template.delete.forbidden':
    'Chỉ người đã lưu mẫu, hoặc quản trị viên không gian, mới xóa được mẫu này.',
  'lists.template.rename.label': 'Đổi tên “{name}”',
  'lists.template.rename.title': 'Đổi tên mẫu',
  'lists.template.rename.body':
    'Mọi người trong không gian của bạn sẽ thấy tên mới. Nội dung của mẫu vẫn giữ nguyên.',
  'lists.template.rename.submit': 'Đổi tên mẫu',
  'lists.template.rename.saving': 'Đang đổi tên mẫu',
  'lists.template.rename.done': 'Đã đổi tên thành “{name}”.',
  'lists.template.rename.conflict':
    'Không gian của bạn đã có một mẫu tên “{name}”. Hãy chọn tên khác.',
  'lists.template.rename.toastFailed': 'Mẫu chưa được đổi tên',
  'lists.template.rename.failed':
    'Mẫu chưa được đổi tên. Hãy kiểm tra kết nối và thử lại.',
  'lists.template.rename.forbidden':
    'Chỉ người đã lưu mẫu, hoặc quản trị viên không gian, mới đổi tên được mẫu này.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': 'Chưa giao ai',
  'lists.toast.listRemoved': 'Đã xóa danh sách',
  'lists.toast.listRemoveFailed': 'Chưa xóa được danh sách',
  'lists.toast.itemRemoved': 'Đã xóa mục',
  'lists.toast.itemRemoveFailed': 'Chưa xóa được mục',
  'lists.toast.reset': 'Đã đặt lại danh sách',
  'lists.toast.resetBody': 'Mọi dấu tích đã được bỏ, sẵn sàng cho chuyến sau.',
  'lists.toast.resetFailed': 'Chưa đặt lại được danh sách',
  'lists.toast.tickFailed': 'Dấu tích chưa được lưu',
  'lists.toast.tickFailedBody': 'Mục đã trở lại như trước.',
  'lists.toast.tickPartlyFailedBody':
    'Chỉ một số mục được lưu. Các mục còn lại vẫn như trước.',
  'lists.toast.assignFailed': 'Việc giao cho ai chưa được lưu',
  'lists.toast.orderFailed': 'Thứ tự mới chưa được lưu',
  'lists.toast.orderFailedBody': 'Danh sách đã trở lại như trước.',
  'lists.filter.todo': 'Vẫn còn phải làm',
  'lists.filter.done': 'Xong',
  'lists.scope.all': 'Tất cả danh sách',
  'lists.scope.shared': 'Dùng chung',
  'lists.scope.mine': 'Của tôi',
  'lists.empty.mine.title': 'Bạn chưa có danh sách riêng nào',
  'lists.empty.shared.title': 'Chưa có danh sách dùng chung nào',
  'lists.empty.mine.body':
    'Danh sách riêng chỉ bạn tích — tiện cho những thứ không ai khác cần thấy.',
  'lists.empty.shared.body':
    'Danh sách dùng chung thì ai cũng tích, nên hai người không mang cùng một cục chuyển điện.',
  'lists.remove.list': 'Xóa danh sách',
  'lists.remove.item': 'Xóa mục',
  'lists.remove.itemBody':
    'Nó rời khỏi danh sách này. Không có gì khác thay đổi.',
  'lists.menu.editList': 'Sửa danh sách…',
  'lists.menu.tickAll': 'Tích hết',
  'lists.menu.untickAll': 'Bỏ tích hết',
  'lists.menu.reset': 'Đặt lại cho chuyến sau',
  'lists.menu.dragOrderLong': 'Chuyển sang thứ tự bạn có thể kéo',
  'lists.menu.groupAgain': 'Hiển thị theo nhóm trở lại',
  'lists.menu.dragOrder': 'Chuyển sang thứ tự kéo được',
  'lists.menu.groupByCategory': 'Hiển thị theo nhóm',
  'lists.weight.packed': 'Đã xếp {weight}',
  'lists.weight.packedOver': 'Đã xếp {weight} — vượt giới hạn',
  'lists.weight.packedOf': 'Đã xếp {weight} trên {limit} được phép',
  'lists.weight.packedOfOver':
    'Đã xếp {weight} trên {limit} được phép — vượt giới hạn',
  'lists.progress.ticked': 'Đã tích {done} trên {total}',
  'lists.items.empty.title': 'Danh sách này đang trống',
  'lists.items.empty.body':
    'Thêm điều đầu tiên bạn không được quên — ô bên dưới là nhanh nhất.',
  'lists.items.doneEmpty.title': 'Chưa tích gì cả',
  'lists.items.doneEmpty.body': 'Tích một thứ và nó sẽ hiện ở đây.',
  'lists.items.todoEmpty.title': 'Ở đây đã xong hết',
  'lists.items.todoEmpty.body':
    'Mọi mục trong danh sách này đều đã tích. Chuyển sang “{label}” để xem.',
  'lists.category.other': 'Tất cả phần còn lại',
  'lists.group.add': 'Thêm nhóm',
  'lists.group.addAria': 'Thêm nhóm vào {list}',
  'lists.group.dialog.addTitle': 'Thêm nhóm',
  'lists.group.field.name': 'Tên nhóm',
  'lists.group.field.namePlaceholder': 'Quần áo',
  'lists.group.error.name': 'Tên nhóm dài từ 1 đến 60 ký tự.',
  'lists.group.error.duplicate': 'Danh sách này đã có nhóm trùng tên.',
  'lists.group.error.ceiling': 'Mỗi danh sách chứa tối đa {max} nhóm.',
  'lists.item.error.ceiling': 'Mỗi danh sách chứa tối đa {max} mục.',
  'lists.group.toast.added': 'Đã thêm nhóm',
  'lists.group.toast.addFailed': 'Chưa thêm được nhóm.',
  'lists.group.toast.addFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.dialog.renameTitle': 'Đổi tên nhóm này',
  'lists.group.dialog.save': 'Lưu tên',
  'lists.group.menu.rename': 'Đổi tên nhóm…',
  'lists.group.menu.delete': 'Xoá nhóm',
  'lists.group.menu.up': 'Chuyển lên',
  'lists.group.menu.down': 'Chuyển xuống',
  'lists.group.menu.tickAll': 'Tích hết trong nhóm này',
  'lists.group.menu.untickAll': 'Bỏ tích hết trong nhóm này',
  'lists.group.toast.moved': '{name} giờ ở vị trí {position} trên {total}',
  'lists.group.toast.reorderFailed':
    'Chưa lưu được thứ tự. Các nhóm vẫn như cũ.',
  'lists.group.toast.reorderFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.toggle': 'Mục trong {name}',
  'lists.starter.action': 'Thêm bộ khởi đầu',
  'lists.starter.preview': {
    other:
      'Giấy tờ, quần áo, đồ vệ sinh, thiết bị và sức khỏe. Số mục để bắt đầu: {count}.',
  },
  'lists.starter.toast': 'Đã thêm bộ khởi đầu',
  'lists.starter.failed': 'Chưa thêm được bộ khởi đầu. Không có gì thay đổi.',
  'lists.starter.group.documents': 'Giấy tờ',
  'lists.starter.group.clothing': 'Quần áo',
  'lists.starter.group.toiletries': 'Đồ vệ sinh',
  'lists.starter.group.tech': 'Thiết bị',
  'lists.starter.group.health': 'Sức khỏe',
  'lists.starter.item.passport': 'Hộ chiếu hoặc CCCD',
  'lists.starter.item.insurance': 'Bảo hiểm du lịch',
  'lists.starter.item.tickets': 'Vé và đặt chỗ',
  'lists.starter.item.cards': 'Thẻ ngân hàng và tiền mặt',
  'lists.starter.item.tshirts': 'Áo thun',
  'lists.starter.item.underwear': 'Đồ lót và tất',
  'lists.starter.item.jacket': 'Áo khoác',
  'lists.starter.item.shoes': 'Giày thoải mái',
  'lists.starter.item.toothbrush': 'Bàn chải và kem đánh răng',
  'lists.starter.item.shampoo': 'Dầu gội và xà phòng',
  'lists.starter.item.deodorant': 'Lăn khử mùi',
  'lists.starter.item.sunscreen': 'Kem chống nắng',
  'lists.starter.item.charger': 'Sạc điện thoại',
  'lists.starter.item.powerbank': 'Pin dự phòng',
  'lists.starter.item.adapter': 'Đầu chuyển ổ cắm',
  'lists.starter.item.headphones': 'Tai nghe',
  'lists.starter.item.medication': 'Thuốc theo toa',
  'lists.starter.item.firstAid': 'Hộp sơ cứu',
  'lists.starter.item.painkillers': 'Thuốc giảm đau',
  'lists.starter.item.sanitizer': 'Nước rửa tay khô',
  'lists.group.remove.title': 'Xoá “{name}”?',
  'lists.group.remove.confirm': 'Xoá nhóm',
  'lists.group.remove.body': {
    other: '{count} mục trong nhóm vẫn ở lại danh sách, không thuộc nhóm nào.',
  },
  'lists.group.remove.bodyEmpty': 'Nhóm này không có gì.',
  'lists.group.toast.renamed': 'Đã đổi tên nhóm',
  'lists.group.toast.removed': 'Đã xoá nhóm',
  'lists.group.toast.renameFailed':
    'Chưa lưu được tên mới. Nhóm vẫn giữ tên cũ.',
  'lists.group.toast.renameFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.toast.removeFailed':
    'Chưa xoá được nhóm. Các mục vẫn ở nguyên chỗ cũ.',
  'lists.group.toast.removeFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.legacy.body': 'Chưa thể đổi tên hay xoá các tiêu đề này.',
  'lists.group.legacy.action': 'Chuyển thành nhóm',
  'lists.group.legacy.actionAria': 'Chuyển các tiêu đề trong {list} thành nhóm',
  'lists.group.legacy.done':
    'Giờ bạn có thể đổi tên, xoá, thu gọn, chuyển mục giữa các nhóm và chọn người chuẩn bị.',
  'lists.group.people.title': 'Ai chuẩn bị',
  'lists.group.people.done': 'Xong',
  'lists.group.peopleAria': 'Chọn người chuẩn bị {name}, hiện tại: {people}',
  'lists.group.peopleNone': 'Chưa có ai',
  'lists.group.toast.peopleSaved': 'Đã lưu người chuẩn bị {name}',
  'lists.group.toast.peopleFailed':
    'Chưa lưu được người chuẩn bị. Không có gì thay đổi.',
  'lists.group.toast.peopleFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.legacy.ceiling':
    'Cộng với các nhóm đã có, số này sẽ vượt giới hạn {max} nhóm.',
  'lists.group.legacy.failed':
    'Chưa chuyển được các tiêu đề. Không có gì thay đổi.',
  'lists.group.legacy.failedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.empty': 'Nhóm này chưa có gì',
  'lists.group.toast.itemAdded': 'Đã thêm {name}',
  'lists.item.menu.moveTo': 'Chuyển đến…',
  'lists.item.moveTo.title': 'Chuyển “{name}” đến',
  'lists.item.toast.moved': 'Đã chuyển “{item}” đến {group}',
  'lists.item.toast.movedOut': 'Đã chuyển “{item}” đến “Tất cả phần còn lại”',
  'lists.item.toast.moveFailed':
    'Chưa lưu được thao tác chuyển. Mục đã trở về chỗ cũ.',
  'lists.item.toast.moveFailedBody': 'Hãy thử lại sau giây lát.',
  'lists.group.addItem': 'Thêm mục vào {name}',
  'lists.item.field.group': 'Nhóm',
  'lists.item.field.groupHint':
    'Không bắt buộc. Mục không có nhóm nằm dưới “Mọi thứ còn lại”.',
  'lists.item.field.groupNone': 'Không có nhóm',
  'lists.item.field.groupLegacy':
    'Hiện nằm dưới “{heading}”, chưa phải là một nhóm.',
  'lists.items.empty.viewerBody': 'Chưa có gì được thêm vào danh sách này.',
  'lists.dnd.fallbackName': 'mục này',
  'lists.dnd.picked': 'Đã nhấc {name}.',
  'lists.dnd.dropped': 'Đã đặt {name}. Thứ tự mới đang được lưu.',
  'lists.dnd.cancelled': 'Đã hủy. Thứ tự không đổi.',
  'lists.menu.editItem': 'Sửa mục…',
  'lists.quickAdd.placeholder': 'Nhập một mục rồi nhấn Enter',
  'lists.quickAdd.aria': 'Thêm một mục vào danh sách này',
  'lists.quickAdd.detailsHint': 'Thêm kèm cân nặng, nhóm hoặc người phụ trách',
  'lists.quickAdd.detailsAria': 'Thêm một mục với đầy đủ chi tiết',
  'lists.show': 'Hiện',
  'lists.priority.high': 'Cao',
  'lists.action.add': 'Thêm',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    other: '{count} mục',
  },
  'lists.template.copiedIn': {
    other: 'Đã chép {count} mục, sẵn sàng để tích.',
  },
  'lists.remove.listBody': {
    other:
      'Danh sách và {count} mục của nó rời khỏi chuyến này. Các mẫu bạn đã lưu không bị ảnh hưởng.',
  },

  'lists.item.dialog.body':
    'Ngoài tên ra, mọi thứ đều không bắt buộc — cân nặng giúp tổng hành lý chính xác, còn nhóm đưa mục vào dưới một tiêu đề.',
  'lists.template.dialogBody':
    'Mẫu là một danh sách mà không gian của bạn đã giữ lại. Áp dụng mẫu sẽ sao chép nó thành danh sách mới trong chuyến đi này — bản gốc không bị thay đổi.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': 'Xóa “{name}”?',
  actionsFor: 'Thao tác cho {name}',
  'lists.dnd.reorder': 'Sắp xếp lại {name}',
  'lists.action.untickItem': 'Bỏ tích {name}',
  'lists.action.tickOffItem': 'Tích {name}',
  'lists.item.assignAria': 'Giao {name} cho ai đó',
  'lists.item.reassignAria': '{item} là của {owner} — giao lại',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    'Đặt cho chỗ đặt này một cái tên bạn nhận ra trong danh sách.',
  'error.titleLong': 'Giữ tên dưới 160 ký tự.',
  'book.error.required': 'Chỗ đặt này còn thiếu {field}.',
  'book.error.timeNeedsDate': 'Một giờ cần ngày mà nó thuộc về.',
  'book.error.endTimeNeedsDate': 'Giờ kết thúc cần ngày mà nó thuộc về.',
  'book.error.endsBeforeStart': 'Cái này kết thúc trước khi bắt đầu.',
  'book.fieldName.checkInDay': 'ngày nhận phòng',
  'book.fieldName.checkOutDay': 'ngày trả phòng',
  'book.stay.pickDay': 'Chọn một ngày',
  'book.stay.nights': {
    other: '{count} đêm',
  },
  'book.stay.range': 'từ {from} đến {to}',
  'book.stay.label': 'Lưu trú',
  'book.remove.keepsNights':
    'Các đêm vẫn ở trong chuyến đi. Chỉ chỗ đặt bị xoá.',
  'book.menu.removeWithStay': 'Xoá chỗ đặt và lưu trú',
  'book.removeStay.body': 'Cả chỗ đặt lẫn các đêm nó chi trả đều bị xoá.',
  'book.toast.stayRemoved': 'Đã xoá chỗ đặt và lưu trú',
  'book.error.endTimeBeforeStart': 'Giờ kết thúc sớm hơn giờ bắt đầu.',
  'book.error.guests': 'Số khách phải là số nguyên tối đa 1000.',
  'error.price': 'Số tiền này chúng tôi không đọc được.',
  'book.error.url': 'Liên kết phải bắt đầu bằng http:// hoặc https://.',
  'book.error.confirmationLong': 'Mã xác nhận này quá dài để lưu.',
  'book.error.stopGone': 'Điểm dừng đó không còn trong chuyến đi này.',
  'book.ledger.unlinked':
    'Dòng chi phí của đặt chỗ này vẫn nằm trong chi phí chuyến đi, nhưng không còn liên kết với đặt chỗ.',
  'book.ledger.updated':
    'Dòng chi phí của đặt chỗ này sẽ được cập nhật thành {money}.',
  'book.ledger.needsDate':
    'Hãy đặt ngày cho đặt chỗ này để chi phí của nó được thêm vào chi phí chuyến đi.',
  'book.ledger.added':
    'Một dòng {money} sẽ được thêm vào chi phí của chuyến đi này.',
  'book.fieldName.provider': 'nhà vận chuyển',
  'book.fieldName.location': 'địa điểm',
  'book.fieldName.confirmationNumber': 'mã xác nhận',
  'book.fieldName.link': 'liên kết',
  'book.fieldName.date': 'ngày',
  'book.fieldName.time': 'giờ',
  'book.fieldName.endDate': 'ngày kết thúc',
  'book.fieldName.endTime': 'giờ kết thúc',
  'book.fieldName.guests': 'số khách',
  'book.fieldName.price': 'giá',
  'book.fieldName.stop': 'điểm dừng',
  'book.field.stop': 'Điểm dừng liên kết',
  'book.field.stopHint': 'Đặt chỗ này thuộc điểm dừng nào của kế hoạch.',
  'book.field.stopHintEmpty':
    'Hãy thêm một địa điểm vào một ngày trước, rồi mới gắn đặt chỗ này vào đó',
  'book.field.stopPlaceholder': 'Không gắn điểm dừng',
  'book.field.stopSearch': 'Tìm trong điểm dừng và ngày',
  'book.field.stopEmpty': 'Không có điểm dừng nào khớp',
  'book.ledger.splitStale.title': 'Đã lưu, nhưng phần chia không còn khớp',
  'book.ledger.splitStale.body':
    'Đặt chỗ và giá mới đã được lưu, nhưng cách chia khoản chi phí này không theo kịp tổng mới. Hãy mở khoản đó trong Chi phí và sửa lại phần chia.',
  'book.action.done': 'Xong',
  'book.copyConfirmation': 'mã xác nhận của {title}',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': 'Chuyến bay',
  'transports.mode.train': 'Tàu hỏa',
  'transports.mode.bus': 'Xe khách',
  'transports.mode.ferry': 'Phà',
  'transports.mode.car': 'Xe hơi',
  'transports.mode.taxi': 'Taxi',
  'transports.mode.transit': 'Xe công cộng',
  'transports.mode.metro': 'Tàu điện ngầm',
  'transports.mode.tram': 'Tàu điện',
  'transports.mode.bike': 'Xe đạp',
  'transports.mode.walk': 'Đi bộ',
  'transports.mode.other': 'Khác',
  'transports.mode.fallback': 'Lượt di chuyển',
  'transports.rank.earliest': 'Đến sớm nhất',
  'transports.rank.fewestChanges': 'Ít lần chuyển nhất',
  'transports.connection.findStop': 'Tìm điểm dừng',
  'transports.connection.findStopSearch': 'SGN, Sài Gòn, TP.HCM…',
  'transports.connection.findStopEmpty':
    'Không có điểm dừng nào tên đó trong danh mục.',
  'transports.connection.hideStops': 'Ẩn các điểm dừng',
  'transports.connection.seeStops': 'Xem các điểm dừng',
  'transports.connection.saving': 'Đang lưu tuyến',
  'transports.connection.use': 'Chọn tuyến này',
  'transports.connection.onFoot': 'Đi bộ',
  'transports.connection.service': 'Chuyến',
  'transports.connection.direct': 'thẳng',
  'transports.connection.changes': {
    other: '{changes} lần chuyển',
  },
  'transports.connection.tooLong':
    'Tuyến này có hơn {max} chặng, nhiều hơn sức chứa của một bản ghi hành trình. Hãy tìm chặng ngắn hơn và ghi phần còn lại riêng.',
  'transports.connection.refusal.ceiling': 'Tháng này đã hết lượt tìm',
  'transports.connection.refusal.unconfigured':
    'Tìm tuyến bị tắt trên bản triển khai này',
  'transports.connection.refusal.provider':
    'Dịch vụ thời gian biểu không trả lời',
  'transports.connection.refusal.plan': 'Tìm tuyến không nằm trong gói này',
  'transports.connection.refusal.planBody':
    'Nâng gói để tìm thời gian biểu ngay trong chuyến đi. Chặng đi vẫn có thể ghi tay.',
  'transports.connection.refusal.ceilingBody':
    'Hạn mức {ceiling} lượt của tháng đã dùng hết, sẽ làm mới vào ngày đầu tháng sau. Chặng đi vẫn có thể ghi tay.',
  'transports.connection.refusal.unconfiguredBody':
    'Ở đây chưa cài dịch vụ thời gian biểu nên không tìm gì cả. Hãy ghi chặng đi bằng tay.',
  'transports.connection.refusal.providerBody':
    'Không có gì trả về để hiển thị. Thử lại sau giây lát, hoặc ghi chặng đi bằng tay.',
  'transports.connection.invitation':
    'Hai điểm dừng và một ngày, thời gian biểu sẽ trả lời. Không có gì được lưu cho tới khi bạn chọn.',
  'transports.connection.empty':
    'Không tìm thấy tuyến nào giữa hai điểm dừng đó vào ngày đó. Hãy thử ga lân cận, hoặc mở rộng bộ lọc phương tiện.',
  'transports.connection.credit': 'Dữ liệu lịch trình từ',
  'transports.connection.searchFailed': 'Tìm kiếm không chạy',
  'transports.connection.searchFailedBody': 'Hãy thử lại sau giây lát.',
  'transports.connection.saved': 'Đã lưu tuyến',
  'transports.connection.replaced': 'Đã thay lộ trình',
  'transports.connection.replacedBody': 'Mã đặt chỗ và chỗ ngồi vẫn nguyên.',
  'transports.connection.saveFailed': 'Tuyến chưa được lưu',
  'transports.connection.saveError': 'Chưa lưu được',
  'transports.connection.fromHint':
    'Hãy chọn một điểm dừng — thời gian biểu được hỏi ở đâu, không phải tên gọi.',
  'transports.connection.toHint': 'Hãy chọn một điểm dừng từ danh mục.',
  'transports.connection.timeHint':
    'Lịch trình trả về vài chuyến kế tiếp, nên giờ này quyết định là những chuyến nào.',
  'transports.connection.onlyModes': 'Chỉ những phương tiện này',
  'transports.connection.searching': 'Đang tìm trong thời gian biểu',
  'transports.connection.search': 'Tìm tuyến',
  'transports.connection.title': 'Từ {from} đến {to}',
  'transports.status.idea': 'Ý tưởng',
  'transports.status.pending': 'Chờ xác nhận',
  'transports.status.confirmed': 'Đã xác nhận',
  'transports.status.completed': 'Đã xong',
  'transports.status.cancelled': 'Đã hủy',
  'transports.end.fromAirport': 'Sân bay đi',
  'transports.end.toAirport': 'Sân bay đến',
  'transports.end.fromPort': 'Cảng đi',
  'transports.end.toPort': 'Cảng đến',
  'transports.end.fromStation': 'Ga đi',
  'transports.end.toStation': 'Ga đến',
  'transports.end.from': 'Từ',
  'transports.end.to': 'Đến',
  'transports.end.pickUp': 'Nhận xe',
  'transports.end.dropOff': 'Trả xe',
  'transports.end.departureDay': 'Ngày khởi hành',
  'transports.end.arrivalDay': 'Ngày đến',
  'transports.end.pickUpDay': 'Ngày nhận xe',
  'transports.end.returnDay': 'Ngày trả xe',
  'transports.dayNumber': 'Ngày {n}',
  'transports.error.titleEmpty':
    'Đặt cho lượt di chuyển này một cái tên bạn nhận ra trong danh sách.',
  'transports.error.date': 'Ngày viết theo YYYY-MM-DD.',
  'transports.error.time': 'Giờ viết theo HH:MM, đồng hồ 24 giờ.',
  'transports.error.departureNeedsDate':
    'Giờ khởi hành cần ngày mà nó thuộc về.',
  'transports.error.arrivalNeedsDate': 'Giờ đến cần ngày mà nó thuộc về.',
  'transports.error.code': 'Mã gồm 2 đến 8 chữ hoặc số.',
  'transports.error.distance': 'Khoảng cách là số kilômét, tối đa 100.000.',
  'transports.error.arrivesBeforeDeparts':
    'Lượt di chuyển này đến trước khi khởi hành.',
  'transports.error.timingHint':
    'Dịch một trong hai giờ để thực sự bắt được lượt di chuyển này.',
  'transports.error.arrivalDayBeforeDeparture':
    'Ngày đến rơi vào trước ngày khởi hành.',
  'transports.error.returnDayBeforePickUp':
    'Ngày trả xe rơi vào trước ngày nhận xe.',
  'transports.field.noDay': 'Chưa có ngày',
  'transports.fill.legend': 'Cách điền phần này',
  'transports.fill.manual': 'Tự nhập',
  'transports.fill.searchAgain': 'Tìm lại',
  'transports.fill.search': 'Tìm chuyến nối',
  'transports.chain.unsplit': 'Gộp lại thành một chuyến',
  'transports.field.arrivalDayHint':
    'Chuyến đến vào sáng hôm sau sẽ ghi điều đó ở đây.',
  'transports.chain.splitHint':
    'Chuyển tiếp giữa đường? Ghi từng phần với số hiệu, sân ga, chỗ ngồi và giờ riêng.',
  'transports.chain.split': 'Chia thành các chặng',
  'transports.chain.stopNumber': 'điểm dừng {n}',
  'transports.chain.change': 'Chuyển {n}',
  'transports.chain.removeStation': 'Xoá {label}',
  'transports.chain.findStation': 'Tìm sân bay hoặc nhà ga',
  'transports.chain.findStationFor': 'Tìm sân bay hoặc nhà ga cho {label}',
  'transports.chain.findPlaceholder': 'SGN, Tân Sơn Nhất, TP.HCM…',
  'transports.chain.findEmpty':
    'Không có kết quả — hãy tự nhập điểm dừng bên dưới.',
  'transports.chain.stopLabel': 'Điểm dừng',
  'transports.chain.stopPlaceholder': 'Ga Sài Gòn',
  'transports.chain.timezoneHint': 'Điểm dừng này theo đồng hồ nào',
  'transports.chain.timezoneAt': 'Múi giờ tại {label}',
  'transports.chain.timezonePlaceholder': 'Chưa nêu',
  'transports.chain.timezoneSearch': 'Hà Nội, Tokyo, UTC…',
  'transports.chain.acrossClocks': '{gap} qua hai đồng hồ',
  'transports.chain.addStopAfter': 'Thêm điểm dừng sau {label}',
  'transports.chain.servicePlaceholder': 'SE4',
  'transports.chain.leaves': 'Rời {label}',
  'transports.chain.reaches': 'Tới {label}',
  'transports.chain.dayOfLeg': '{label} của chặng {n}',
  'transports.chain.formError': 'Không thể lưu chuỗi này',
  'transports.chain.atCap':
    'Một chuỗi chứa nhiều nhất {max} chặng — đó là giới hạn của một lần lưu, không phải giới hạn số lần chuyển của hành trình.',
  'transports.chain.hint':
    'Thêm điểm dừng vào bất kỳ chặng nào để ghi lại lần đổi tàu; mỗi chặng giữ số hiệu, sân ga và ghế riêng.',
  'transports.field.timezone': 'Múi giờ',
  'transports.field.platform': 'Sân ga',
  'transports.chain.legNumber': 'Chặng {n}',
  'transports.chain.platform': 'Sân ga {value}',
  'transports.chain.seat': 'Ghế {value}',
  'transports.chain.error.stopName':
    'Mỗi điểm dừng cần một tên — đây là nơi bạn chuyển tiếp.',
  'transports.chain.error.stopNameLong':
    'Tên điểm dừng phải ngắn hơn 200 ký tự.',
  'transports.chain.error.timezone': 'Chọn một múi giờ từ danh sách.',
  'transports.chain.error.tooManyLegs': 'Một chuỗi chứa tối đa {max} chặng.',
  'transports.bookingRefFor': 'mã đặt chỗ của {title}',
  'transports.doorToDoor': 'Tính cả đi lại là {gap}.',
  'transports.title.fromTo': '{operator} từ {from} đến {to}',
  'transports.title.from': '{operator} từ {from}',
  'transports.title.to': '{operator} đến {to}',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': 'Không có giờ nào để so',
  'transports.junction.unknown.detail':
    'Điền ngày và giờ cho cả hai lượt di chuyển, việc nối chuyến này sẽ được kiểm tra giúp bạn.',
  'transports.junction.impossible.headline':
    'Khởi hành trước khi lượt di chuyển trước tới {gap}',
  'transports.junction.impossible.detail':
    '“{to}” khởi hành trước khi “{from}” tới, nên không bắt được cả hai. Dịch một lượt.',
  'transports.junction.tight.headline': '{gap} để nối chuyến',
  'transports.junction.tight.detail':
    '{mode} thường cần khoảng {required}. Lần này hơi sát.',
  'transports.junction.tight.detailAt':
    '{mode} ở {place} thường cần khoảng {required}. Lần này hơi sát.',
  'transports.junction.ok.headline': 'Cách nhau {gap}',
  'transports.junction.ok.detail':
    'Tới {landing} nhưng lượt di chuyển sau khởi hành từ {boarding} — bạn sẽ phải sang bên đó.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': 'Đã chia sẻ ghi chú',
  'collab.note.toast.sharedBody': 'Mọi người trong chuyến đi đều thấy rồi.',
  'collab.note.toast.shareFailed': 'Chưa chia sẻ được ghi chú',
  'collab.note.toast.updated': 'Đã cập nhật ghi chú',
  'collab.note.toast.updateFailed': 'Chưa cập nhật được ghi chú',
  'collab.note.dialog.editTitle': 'Sửa ghi chú này',
  'collab.note.dialog.addTitle': 'Ghi chú chung mới',
  'collab.note.dialog.body':
    'Quán ăn nên thử, quy định visa, mã cửa chính — mọi thứ cả chuyến cần nhớ, gom một chỗ.',
  'collab.note.field.title': 'Tiêu đề',
  'collab.note.field.titlePlaceholder': 'Mã cửa chính',
  'collab.note.field.body': 'Ghi chú',
  'collab.note.field.bodyPlaceholder':
    '4821 rồi bấm dấu thăng. Hộp chìa khóa nằm bên trái cửa.',
  'collab.note.field.categoryHint': 'Gom bảng theo một bộ lọc. Không bắt buộc.',
  'collab.note.field.categoryPlaceholder': 'Hậu cần',
  'collab.note.field.pin': 'Ghim lên đầu bảng',
  'collab.note.field.pinHint':
    'Ghi chú đã ghim luôn đứng trước, thêm gì nữa cũng vậy.',
  'collab.note.action.saving': 'Đang lưu ghi chú',
  'collab.note.action.save': 'Lưu ghi chú',
  'collab.note.action.share': 'Chia sẻ ghi chú',
  'collab.poll.toast.opened': 'Đã mở bình chọn',
  'collab.poll.toast.openedBody': 'Mọi người trong chuyến đi có thể bình chọn.',
  'collab.poll.toast.openFailed': 'Chưa mở được bình chọn',
  'collab.poll.dialog.addTitle': 'Bình chọn mới',
  'collab.poll.field.question': 'Câu hỏi',
  'collab.poll.field.questionPlaceholder': 'Tối cuối mình ăn ở đâu?',
  'collab.poll.field.optionsLegend': 'Lựa chọn',
  'collab.poll.field.option': 'Phương án {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': 'Thêm một phương án',
  'collab.poll.action.addOption': 'Thêm một phương án',
  'collab.poll.action.removeOption': 'Bỏ phương án {n}',
  'collab.poll.field.multi': 'Cho chọn nhiều hơn một',
  'collab.poll.field.multiHint':
    'Tắt thì mỗi người một phiếu, đổi ý thì phiếu chuyển sang.',
  'collab.poll.action.opening': 'Đang mở bình chọn',
  'collab.poll.action.open': 'Mở bình chọn',
  'collab.poll.error.tooFew':
    'Bình chọn cần ít nhất hai thứ để chọn giữa chúng.',
  'collab.poll.error.duplicate':
    'Hai phương án nói cùng một điều. Hãy diễn đạt mỗi cái một cách.',
  'collab.presence.viewingNow': 'đang xem',
  'collab.presence.unnamed': 'Thành viên chưa đặt tên',
  'collab.presence.tabsOpen': {
    other: '{name} — {count} thẻ đang mở',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': 'Đồng ý',
  'collab.reaction.love': 'Thích quá',
  'collab.reaction.funny': 'Buồn cười',
  'collab.reaction.celebrate': 'Chúc mừng',
  'collab.reaction.thanks': 'Cảm ơn',
  'collab.reaction.looking': 'Đang xem',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, có cả bạn',
  'collab.thread.today': 'Hôm nay',
  'collab.thread.emptyBody':
    'Mọi người trong chuyến đi này cùng dùng một cuộc trò chuyện. Các quyết định ở đây được lưu cùng chuyến đi thay vì rải rác trong các nhóm trò chuyện.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': 'Bắt đầu cuộc trò chuyện',
  'collab.thread.loadOlder': 'Tải tin nhắn cũ hơn',
  'collab.thread.loadingOlder': 'Đang tải tin nhắn cũ hơn',
  'collab.thread.loadOlderFailed': 'Không tải được tin nhắn cũ hơn',
  'collab.thread.retry': 'Thử lại',
  'collab.thread.start': 'Cuộc trò chuyện bắt đầu từ đây',
  'collab.thread.loadedEarlier': {
    other: 'Đã tải {earlier} tin nhắn cũ hơn',
  },
  'collab.thread.newFrom': 'Tin nhắn mới từ {name}',
  'collab.thread.newMany': {
    other: '{new} tin nhắn mới',
  },
  'collab.toast.reactionFailed': 'Chưa lưu được biểu cảm',
  'collab.toast.messageDeleted': 'Đã xóa tin nhắn',
  'collab.toast.deleteFailed': 'Chưa xóa được tin nhắn',
  'collab.toast.notSent': 'Chưa gửi',
  'collab.toast.notSentBody': 'Không gửi được tin nhắn. Thử lại sau một lát.',
  'collab.toast.messageUpdated': 'Đã cập nhật tin nhắn',
  'collab.toast.editFailed': 'Chưa lưu được chỉnh sửa',
  'collab.message.deleteTitle': 'Xóa tin nhắn này?',
  'collab.message.deleteBody':
    'Nội dung biến khỏi luồng. Các trả lời cho nó vẫn ở nguyên chỗ.',
  'collab.message.delete': 'Xóa tin nhắn',
  'collab.message.reply': 'Trả lời',
  'collab.message.menuEdit': 'Sửa tin nhắn…',
  'collab.message.react': 'Bày tỏ với tin nhắn này',
  'collab.message.edited': 'đã sửa',
  'collab.message.actionsFor': 'Thao tác cho tin nhắn của {name}',
  'collab.compose.editingYours': 'Bạn đang sửa tin nhắn của mình',
  'collab.compose.replyingTo': 'Đang trả lời {name}',
  'collab.compose.cancelReply': 'Hủy trả lời',
  'collab.compose.cancelEdit': 'Hủy sửa',
  'collab.compose.placeholder': 'Nhắn cho cả chuyến',
  'collab.compose.placeholderText': 'Nhắn gì đó cho cả nhóm…',
  'collab.compose.editPlaceholder': 'Sửa tin nhắn của bạn',
  'collab.compose.editPlaceholderText': 'Đổi lại điều bạn đã nói…',
  'collab.compose.send': 'Gửi tin nhắn',
  'collab.compose.savingEdit': 'Đang lưu chỉnh sửa',
  'collab.compose.save': 'Lưu',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint': 'Nhấn Enter để gửi, Shift và Enter để xuống dòng.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Nhấn Escape để hủy.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch': 'Dùng nút gửi để gửi tin nhắn.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': 'Thử lại',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    'Các thay đổi vẫn còn trong ô nhập. Hãy kiểm tra kết nối rồi thử lại.',
  'collab.hint.sends': 'để gửi',
  'collab.hint.addsLine': 'để xuống dòng',
  'collab.hint.cancels': 'để hủy',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': 'Đã xóa ghi chú',
  'collab.toast.noteRemoveFailed': 'Chưa xóa được ghi chú',
  'collab.notes.empty.title': 'Chưa có ghi chú chung nào',
  'collab.notes.empty.body':
    'Quán ăn nên thử, quy định visa, mã cửa chính — mọi thứ cả chuyến cần nhớ.',
  'collab.notes.empty.action': 'Viết ghi chú đầu tiên',
  'collab.note.menu.edit': 'Sửa ghi chú…',
  'collab.note.menu.unpin': 'Bỏ ghim',
  'collab.note.menu.pin': 'Ghim lên đầu',
  'collab.note.remove': 'Xóa ghi chú',
  'collab.note.removeBody':
    'Ghi chú sẽ mất khỏi bảng của mọi người trong chuyến.',
  'collab.note.new': 'Ghi chú mới',
  'collab.poll.toast.voteFailed': 'Chưa lưu được phiếu của bạn',
  'collab.poll.toast.voteFailedBody': 'Số phiếu không đổi.',
  'collab.poll.toast.closed': 'Đã đóng bình chọn',
  'collab.poll.toast.closeFailed': 'Chưa đóng được bình chọn',
  'collab.poll.toast.removed': 'Đã xóa bình chọn',
  'collab.poll.toast.removeFailed': 'Chưa xóa được bình chọn',
  'collab.polls.heading': 'Các bình chọn',
  'collab.polls.empty.title': 'Không có bình chọn nào đang mở',
  'collab.polls.empty.body':
    'Khi cả nhóm không thống nhất được nhà hàng, hãy đưa ra bỏ phiếu và để câu trả lời tự ngã ngũ.',
  'collab.polls.empty.action': 'Hỏi cả nhóm',
  'collab.poll.menu.close': 'Đóng bình chọn',
  'collab.poll.remove': 'Xóa bình chọn',
  'collab.poll.removeTitle': 'Xóa bình chọn này?',
  'collab.poll.actionsFor': 'Thao tác cho bình chọn “{question}”',
  'collab.badge.pinned': 'Đã ghim',
  'collab.badge.closed': 'Đã đóng',
  'collab.badge.open': 'Đang mở',
  'collab.badge.multi': 'Chọn nhiều',
  'collab.badge.leading': 'Dẫn đầu',
  'collab.poll.removeBody': {
    other: '“{question}” và {count} phiếu của nó mất với mọi người.',
  },
  'collab.poll.result': {
    other: '{label} — {votes} trên {count} phiếu',
  },
  'collab.poll.resultMine': {
    other: '{label} — {votes} trên {count} phiếu, có phiếu của bạn',
  },
  'collab.poll.voteCount': {
    other: '{count} phiếu',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': 'Không tải được tệp',
  'files.page.empty': 'Chưa có tệp đính kèm',
  'files.page.summary': '{files} · {size} trong chuyến đi này',
  'files.page.thisTrip': 'Chuyến đi này',
  'files.page.workspaceStorage': 'Dung lượng lưu trữ của không gian làm việc',
  'files.page.photosCaption': 'Hình ảnh từ chuyến đi này',
  'files.page.documents': 'Vé và biên lai',
  'files.page.documentsCaption':
    'Sẵn sàng cho kiểm tra tại biên giới và quyết toán',
  'files.count.filtered': '{shown} trên {total}',
  'files.storage.meter': '{used} trên {limit}',
  'files.storage.meterUnlimited': '{used} trên dung lượng không giới hạn',
  'files.storage.ofLimit': 'trên {limit}',
  'files.storage.percentUsed': 'Đã dùng {percent}%',
  'files.storage.unlimited': 'không giới hạn',
  'files.error.missingTripFile': 'Tệp đó không thuộc chuyến đi này.',
  'files.error.missingCopy': 'Bản lưu của tệp này bị thiếu.',
  'files.reject.empty': 'Tệp “{name}” trống nên không có gì để lưu.',
  'files.reject.tooLarge':
    'Tệp “{name}” có kích thước {size}. Giới hạn cho mỗi tệp là {limit}.',
  'files.reject.unsupportedType':
    'Không gian làm việc này không chấp nhận loại tệp của “{name}”. Hãy thử tệp PDF, hình ảnh, tài liệu hoặc tệp lịch.',
  'files.reject.quota':
    'Cần {size} để lưu “{name}”, nhưng chỉ còn {remaining} trong tổng số {limit} của gói. Hãy xoá một tệp hoặc nâng cấp gói.',
  'files.count.attached': { other: '{count} tệp' },
  'files.kind.document': 'Tài liệu',
  'files.kind.photo': 'Ảnh',
  'files.kind.ticket': 'Vé',
  'files.kind.receipt': 'Biên lai',
  'files.kind.map': 'Bản đồ',
  'files.kind.other': 'Khác',
  'files.kindChoice.ticket': 'Vé hoặc thẻ ra vào',
  'files.kindChoice.map': 'Bản đồ hoặc lộ trình',
  'files.toast.removed': 'Đã xóa tệp',
  'files.toast.removeFailed': 'Chưa xóa được tệp',
  'files.toast.downloadFailed': 'Tải xuống chưa bắt đầu',
  'files.toast.gone': 'Tệp này không còn dùng được trong thẻ này.',
  'files.toast.uploadFailed': 'Tải lên thất bại. Thử lại nhé.',
  'files.toast.updated': 'Đã cập nhật tệp',
  'files.toast.updateFailed': 'Chưa cập nhật được tệp',
  'files.storage.full': 'Không gian làm việc này đã hết dung lượng',
  'files.storage.used':
    'Đã dùng {used} trên {limit}. Xóa bớt một tệp bên dưới, hoặc lên gói cao hơn, trước khi thêm gì nữa.',
  'files.storage.perFile': 'tối đa {size} mỗi tệp',
  'files.action.add': 'Thêm tệp',
  'files.action.choose': 'Chọn tệp',
  'files.action.upload': 'Tải tệp lên',
  'files.places.title': 'Tệp địa điểm',
  'files.places.description':
    'Tải các địa điểm của chuyến đi này dưới dạng GeoJSON hoặc GPX. GPX chỉ bao gồm địa điểm có tọa độ hợp lệ; GeoJSON giữ lại mọi địa điểm.',
  'files.places.action': 'Tải địa điểm (.geojson)',
  'files.places.gpxAction': 'Tải địa điểm (.gpx)',
  'files.places.gpxDone':
    'Đã tải GPX. Địa điểm bị bỏ qua do không có tọa độ hợp lệ: {formattedCount}.',
  'files.places.gpxAllOmitted':
    'Đã tải GPX không có điểm. Tất cả địa điểm đều bị bỏ qua do không có tọa độ hợp lệ: {formattedCount}.',
  'files.places.empty': 'Thêm địa điểm vào chuyến đi này để tải xuống.',
  'files.places.error': 'Không thể chuẩn bị tệp địa điểm. Hãy thử lại.',
  'files.places.pending': 'Đang chuẩn bị tệp địa điểm…',
  'files.places.done': 'Đã tải tệp địa điểm.',
  'files.calendar.live.action': 'Liên kết lịch cập nhật',
  'files.calendar.live.title': 'Liên kết lịch cập nhật',
  'files.calendar.warning':
    'Bất kỳ ai có liên kết này đều có thể đọc địa điểm, thời gian, địa chỉ và ghi chú của chuyến đi mà không cần tài khoản. Hãy bảo vệ như mật khẩu.',
  'files.calendar.enable.action': 'Tạo liên kết',
  'files.calendar.link.once':
    'Sao chép ngay - chúng tôi chỉ hiển thị một lần. Nếu làm mất, hãy tạo liên kết mới; liên kết cũ sẽ ngừng hoạt động.',
  'files.calendar.link.address': 'Địa chỉ liên kết',
  'files.calendar.link.copy': 'Sao chép liên kết',
  'files.calendar.link.copied': 'Đã sao chép liên kết',
  'files.calendar.link.copyFailed':
    'Không thể sao chép. Hãy chọn địa chỉ và tự sao chép.',
  'files.calendar.link.open': 'Mở trong ứng dụng lịch',
  'files.calendar.link.google': 'Thêm vào Google Lịch',
  'files.calendar.link.outlook': 'Thêm vào Outlook',
  'files.calendar.link.done': 'Xong',
  'files.calendar.link.stays':
    'Mã xác nhận, giá và tệp vẫn ở trong planned.travel.',
  'files.calendar.freshness':
    'Ứng dụng lịch có thể mất vài giờ, đôi khi lâu hơn, để hiển thị thay đổi.',
  'files.calendar.state.on': 'Liên kết lịch đang bật',
  'files.calendar.state.lastFetched':
    'Một lịch đã kiểm tra liên kết này lần cuối {when}',
  'files.calendar.state.neverFetched': 'Chưa được tải',
  'files.calendar.rotate.action': 'Tạo liên kết mới',
  'files.calendar.rotate.confirmTitle': 'Tạo liên kết mới?',
  'files.calendar.rotate.confirmBody':
    'Liên kết cũ ngừng hoạt động ngay. Các lịch dùng liên kết đó sẽ ngừng cập nhật cho đến khi bạn cung cấp liên kết mới.',
  'files.calendar.rotate.busy': 'Đang tạo liên kết mới…',
  'files.calendar.error.rotate':
    'Chúng tôi không thể xác nhận liên kết mới đã được tạo. Trạng thái hiện tại hiển thị bên dưới; hãy thử lại nếu cần.',
  'files.calendar.rotate.confirm': 'Tạo liên kết mới',
  'files.calendar.off.action': 'Tắt',
  'files.calendar.off.confirmTitle': 'Tắt liên kết lịch này?',
  'files.calendar.off.confirmBody':
    'Liên kết sẽ ngừng hoạt động ngay. Lịch giữ các sự kiện đã có nhưng không cập nhật nữa.',
  'files.calendar.off.confirm': 'Tắt',
  'files.calendar.off.busy': 'Đang tắt…',
  'files.calendar.closeGuard.title': 'Đóng mà không sao chép liên kết?',
  'files.calendar.closeGuard.body':
    'Chúng tôi không thể hiển thị lại. Bạn sẽ phải tạo liên kết mới.',
  'files.calendar.closeGuard.confirm': 'Vẫn đóng',
  'files.calendar.closeGuard.cancel': 'Giữ mở',
  'files.calendar.error.enable':
    'Không thể xác nhận liên kết đã được tạo. Trạng thái hiện tại ở bên dưới. Nếu đang bật nhưng bạn chưa thấy liên kết, hãy tắt rồi tạo lại.',
  'files.calendar.error.off':
    'Không thể xác nhận liên kết đã được tắt. Trạng thái hiện tại ở bên dưới; hãy thử lại nếu cần.',
  'files.calendar.error.load':
    'Không thể kiểm tra liên kết lịch của chuyến đi này. Hãy thử lại.',
  'files.calendar.retry': 'Thử lại',
  'files.calendar.off.confirmBodyUnused':
    'Liên kết này chưa được sử dụng. Nó sẽ ngừng hoạt động ngay.',
  'files.calendar.link.fallback':
    'Nếu không thêm được trên điện thoại, hãy mở trang này trên máy tính.',
  'files.calendar.link.newTab': 'mở trong thẻ mới',
  'files.calendar.title': 'Lịch',
  'files.calendar.description':
    'Đưa chuyến đi này vào ứng dụng lịch bạn đang dùng.',
  'files.calendar.download.action': 'Tải tệp lịch (.ics)',
  'files.calendar.download.hint':
    'Ảnh chụp nhanh chuyến đi ở thời điểm hiện tại. Tệp không tự cập nhật.',
  'files.calendar.undated':
    'Chuyến đi này chưa có ngày, nên chỉ các đặt chỗ và hành trình có ngày mới xuất hiện.',
  'files.calendar.download.error':
    'Chúng tôi không thể chuẩn bị tệp. Hãy thử lại.',
  'files.calendar.timesNote':
    'Các hành trình có múi giờ hiển thị cùng một thời điểm ở mọi nơi. Mọi thứ khác hiển thị đúng giờ đã lên kế hoạch, dù lịch của bạn ở đâu.',
  'files.drop.active': 'Thả ra để tải lên',
  'files.drop.pasteHint': 'dán hình ảnh đã sao chép hoặc ảnh chụp màn hình',
  'files.reject.blockedType':
    '“{name}” chưa được thêm: tệp XML và tệp SVG nén không được lưu ở đây vì lý do an toàn. Hãy lưu nó thành PDF hoặc hình ảnh rồi thêm tệp đó thay thế.',
  'files.drop.idle': 'Kéo tệp vào đây',
  'files.empty.title': 'Chuyến này chưa có tệp nào',
  'files.empty.body':
    'Mọi thứ mà bình thường bạn phải lục hộp thư ở quầy làm thủ tục đều nằm ở đây, gắn với chuyến đi của nó.',
  'files.empty.hint':
    'Thẻ lên máy bay, xác nhận khách sạn, vé, giấy tờ bảo hiểm và các biên lai chứng minh chi tiêu.',
  'files.heading': 'Tệp đính kèm',
  'files.tableCaption': 'Tệp gắn với chuyến này',
  'files.menu.download': 'Tải xuống',
  'files.menu.rename': 'Đổi tên và mô tả…',
  'files.menu.remove': 'Xóa tệp',
  'files.remove.body':
    'Tệp bị xóa khỏi kho lưu trữ lẫn khỏi chuyến đi, giải phóng {size}. Không hoàn tác được.',
  'files.queue.clear': 'Dọn phần đã xong',
  'files.column.file': 'Tệp',
  'files.column.size': 'Kích cỡ',
  'files.column.addedBy': 'Người thêm',
  'files.column.when': 'Lúc nào',
  'files.status.uploaded': 'Đã tải lên',
  'files.status.failed': 'Thất bại',
  'files.status.cancelled': 'Đã hủy',
  'files.status.uploading': 'Đang tải lên',
  'files.status.waiting': 'Đang chờ',
  'files.error.nameEmpty': 'Tệp cần một cái tên để bạn tìm lại.',
  'files.field.kindHint':
    'Quyết định nó nằm dưới bộ lọc nào và mang biểu tượng gì.',
  'files.field.kindAria': 'Loại tệp',
  'files.field.description': 'Mô tả',
  'files.field.descriptionPlaceholder':
    'Đơn bảo hiểm — bao cả đoàn, đường dây bồi thường ở trang 2.',
  'files.dialog.title': 'Chi tiết tệp',
  'files.action.saving': 'Đang lưu tệp',
  'files.action.save': 'Lưu chi tiết',
  'files.queue.someFailed': {
    other:
      '{count} tệp chưa tải lên được. Lý do nằm ở từng dòng — phần còn lại của lô không bị ảnh hưởng.',
  },

  'files.action.cancelUploadOf': 'Hủy tải lên {name}',
  'files.action.dismissOf': 'Bỏ qua {name}',
  'files.status.downloadingOf': 'Đang tải xuống {name}',
  'files.status.uploadingOf': 'Đang tải lên {name}',
  'files.status.uploadingCount': {
    other: 'Đang tải lên {count} tệp',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - tạo lúc {when}',
  'files.export.madeAt': '{date}, {time}',
  'files.export.email.subject': 'Bản xuất đã sẵn sàng: {title}',
  'files.export.email.body': {
    other:
      'Bản xuất của {title} đã sẵn sàng. Bản xuất được lưu trong {count} ngày.',
  },
  'files.export.email.action': 'Đi đến bản xuất',
  'files.export.email.text': '{body}\n\n{limit}\n\nĐi đến bản xuất: {url}',
  'files.export.limit': {
    other: 'Mỗi chuyến đi giữ lại {count} bản xuất mới nhất.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': 'Xuất chuyến đi',
  'files.export.description':
    'Bản sao có thể in của chuyến đi: các ngày, điểm dừng, đặt chỗ, di chuyển và nơi ở. Đưa cho người không có tài khoản.',
  'files.export.kept': {
    other: 'Mỗi bản xuất được lưu trong {count} ngày.',
  },
  'files.export.empty.title': 'Chưa có bản xuất nào',
  'files.export.empty.body':
    'Tạo bản sao có thể in của chuyến đi để gửi cho người không có tài khoản.',
  'files.export.empty.bodyViewer':
    'Chủ sở hữu hoặc người chỉnh sửa chuyến đi có thể tạo.',
  'files.export.format.pdf': 'Tệp PDF',
  'files.export.format.html': 'Trang để in',
  'files.export.artifact': 'Bản xuất chuyến đi, {date}',
  'files.export.download': 'Tải xuống',
  'files.export.downloadLabelPdf': 'Tải xuống tệp PDF tạo lúc {date}',
  'files.export.downloadLabelHtml': 'Tải xuống trang để in tạo lúc {date}',
  'files.export.error.list': 'Danh sách bản xuất chưa tải được.',
  'files.export.retry': 'Thử lại',
  'files.export.error.missing':
    'Bản xuất đó không còn được lưu. Hãy xuất lại chuyến đi.',
  'files.export.error.missingViewer': 'Bản xuất đó không còn được lưu.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': 'Đã hủy tải lên.',
  'files.error.badAnswer':
    'Máy chủ trả về câu trả lời mà trình duyệt này không đọc được.',
  'files.error.connection':
    'Kết nối rớt giữa chừng khi tải lên. Kiểm tra mạng rồi thử lại.',
  'files.error.timeout': 'Tải lên hết giờ. Thử lại nhé.',
  'files.error.refused': 'Máy chủ từ chối lần tải lên này ({status}).',
  'files.error.downloadShape':
    'Bản tải xuống trở về ở dạng chúng tôi không lưu được.',
  'files.error.downloadFailed': 'Tải xuống thất bại ({status}).',
  'files.toast.uploadedOne': 'Đã tải tệp lên',
  'files.toast.uploadedManyBody': 'Đã thêm {size} vào chuyến này.',
  'files.toast.failedOne': 'Tệp đó chưa tải lên được',
  'files.toast.failedManyBody': 'Hàng đợi bên dưới nói lý do cho từng cái.',
  'files.error.tooMany': {
    other:
      'Mỗi lần chỉ thêm được {count} tệp, nên “{name}” bị bỏ lại. Thả riêng nó vào lần nữa.',
  },
  'files.toast.uploadedMany': {
    other: 'Đã tải lên {count} tệp',
  },
  'files.toast.failedMany': {
    other: '{count} tệp chưa tải lên được',
  },

  'files.export.request': 'Xuất chuyến đi',
  'files.export.includeReferences': 'Bao gồm mã xác nhận',
  'files.export.includeReferencesHint':
    'Không chọn nếu bạn gửi tệp cho người ngoài không gian làm việc.',
  'files.export.pending':
    'Đang chuẩn bị bản xuất. Bạn có thể rời trang; tệp sẽ hiện trong danh sách khi sẵn sàng.',
  'files.export.slow':
    'Quá trình lâu hơn bình thường. Tệp sẽ hiện ở đây khi sẵn sàng. Nếu không thấy, hãy xuất lại.',
  'files.export.refresh': 'Làm mới',
  'files.export.ready': 'Bản xuất đã sẵn sàng',
  'files.export.quota': {
    other:
      'Đã dùng hết hạn mức {count} lần xuất mỗi tháng của không gian này. Bộ đếm bắt đầu lại vào {date}.',
  },
  'files.export.error.request': 'Chưa bắt đầu xuất',
  'files.export.error.requestBody':
    'Lần thử này không bị tính. Hãy thử lại sau ít phút.',
  'files.export.doc.overview': 'Tổng quan',
  'files.export.doc.timezone': 'Múi giờ',
  'files.export.doc.days': 'Ngày',
  'files.export.doc.day': { other: 'Ngày {count} - {date}' },
  'files.export.doc.dayUndated': { other: 'Ngày {count}' },
  'files.export.doc.dayEmpty': 'Chưa có kế hoạch.',
  'files.export.doc.reservations': 'Đặt chỗ',
  'files.export.doc.transport': 'Di chuyển',
  'files.export.doc.reference': 'Mã xác nhận {code}',
  'files.export.doc.route': '{from} đến {to}',
  'files.export.doc.stays': 'Nơi chúng ta ở',
  'files.export.doc.nights': { other: 'Số đêm: {count}' },
  'files.export.doc.truncatedDays': {
    other:
      'Không thể chứa tất cả các ngày trong một tài liệu. Hiển thị {count} ngày đầu.',
  },
  'files.export.doc.truncatedRows': {
    other: 'Hiển thị {count} mục đầu trong tổng số {total}.',
  },
  'files.export.notify': 'Gửi email khi đã sẵn sàng',
  'files.export.viewer':
    'Chỉ chủ sở hữu và người chỉnh sửa có thể tạo bản xuất. Bạn có thể tải các bản hiện có.',
  'files.export.jump': 'Đến các bản xuất',
  'files.export.fromLink': 'Từ liên kết của bạn',
  'files.export.linkGone':
    'Bản xuất này không còn được lưu. Hãy tạo bản mới bên dưới.',
  'files.export.allowance': {
    other: 'Đã dùng {used} trong {count} bản xuất tháng này',
  },
  'files.export.allowanceUnlimited': {
    other: '{count} bản xuất trong tháng này',
  },
  'files.export.linkGoneViewer': 'Bản xuất đó không còn được lưu.',
  'files.calendar.tab.trip': 'Chuyến đi này',
  'files.calendar.tab.workspace': 'Chuyến đi của tôi',
  'files.calendar.workspace.warning':
    'Bất kỳ ai có liên kết này đều có thể đọc các chuyến đi chưa lưu trữ mà bạn tham gia trong không gian làm việc này mà không cần tài khoản: {count} chuyến có ngày bắt đầu mới nhất. Chuyến đi mới tự động xuất hiện. Hãy bảo vệ liên kết như mật khẩu.',
  'files.calendar.workspace.nameNote':
    'Liên kết này hiện trong lịch với tên “planned.travel”. Hãy đổi tên nếu bạn có nhiều liên kết.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': 'Số ngày phép {year}',
  'vacay.allowance.daysLeft': {
    other: 'Còn {value} ngày',
  },
  'vacay.allowance.daysOver': {
    other: 'Vượt {value} ngày',
  },
  'vacay.allowance.progress': 'Số ngày đã dùng: {used}/{total}',
  'vacay.allowance.tile.days': 'Ngày',
  'vacay.allowance.tile.used': 'Đã dùng',
  'vacay.allowance.tile.carried': 'Chuyển sang',
  'vacay.allowance.tile.edit.days': 'Sửa ngày, hiện là {value}',
  'vacay.allowance.input.days': 'Số ngày phép của bạn cho {year}',
  'vacay.allowance.input.invalid': 'Nhập một số nguyên từ 0 đến 365.',
  'vacay.allowance.save': 'Lưu',
  'vacay.allowance.cancel': 'Hủy',
  'vacay.allowance.saving': 'Đang lưu…',
  'vacay.allowance.default.hint':
    'Số ngày phép mặc định. Chọn để đặt số ngày của riêng bạn.',
  'vacay.allowance.saved': 'Đã lưu số ngày phép.',
  'vacay.allowance.error.days': {
    other:
      'Không thể lưu số ngày phép của bạn. {year} vẫn hiển thị {value} ngày.',
  },
  'vacay.allowance.retry': 'Thử lại',
  'vacay.allowance.tile.edit.carried': 'Sửa ngày chuyển sang, hiện là {value}',
  'vacay.allowance.input.carried': 'Số ngày chuyển sang {year}',
  'vacay.allowance.carried.from': 'Chuyển từ {year}',
  'vacay.allowance.carried.opening': 'Mang từ trước {year}. Chọn để sửa.',
  'vacay.allowance.carried.off': 'Chuyển ngày phép đang tắt',
  'vacay.allowance.carried.wholeDays':
    'Chỉ những ngày trọn vẹn mới được chuyển sang năm sau; nửa ngày còn lại thì không.',
  'vacay.allowance.error.derived':
    'Số ngày chuyển sang {year} giờ được tính từ {previousYear}, nên không thể sửa.',
  'vacay.allowance.error.carried': {
    other:
      'Không thể lưu số ngày chuyển sang của bạn. {year} vẫn hiển thị {value} ngày.',
  },
  'vacay.allowance.superseded': {
    other:
      'Số ngày chuyển sang {year} giờ được tính từ {previousYear}. Trước đó bạn đã nhập {value} ngày.',
  },
  'vacay.pending.loading': 'Đang tải',
  'vacay.error.title': 'Không thể tải trình lập kế hoạch nghỉ phép',
  'vacay.year.previous': 'Năm trước',
  'vacay.year.next': 'Năm sau',
  'vacay.settings.open': 'Cài đặt kế hoạch nghỉ phép',
  'vacay.settings.title': 'Cài đặt kế hoạch nghỉ phép',
  'vacay.settings.description':
    'Cách chuyển ngày phép chưa dùng sang năm sau và số ngày bạn có theo mặc định.',
  'vacay.settings.carryOver': 'Chuyển ngày phép chưa dùng sang năm sau',
  'vacay.settings.carryOver.hint':
    'Tắt tùy chọn này sẽ ẩn các ngày đã chuyển, chứ không xóa chúng.',
  'vacay.settings.defaultAllowance': 'Số ngày phép mặc định (ngày mỗi năm)',
  'vacay.settings.defaultAllowance.hint':
    'Áp dụng cho những năm bạn chưa tự đặt số ngày phép.',
  'vacay.settings.save': 'Lưu cài đặt',
  'vacay.settings.cancel': 'Hủy',
  'vacay.settings.saved': 'Đã lưu cài đặt kế hoạch nghỉ phép.',
  'vacay.settings.error':
    'Không thể lưu cài đặt kế hoạch nghỉ phép. Chưa có gì thay đổi.',
  'collections.page.eyebrow': 'Bộ sưu tập',
  'collections.page.all': 'Tất cả',
  'collections.page.back': 'Tất cả bộ sưu tập',
  'collections.page.savedPlaces': { other: 'Địa điểm đã lưu: {count}' },
  'collections.page.loadErrorTitle': 'Không thể tải bộ sưu tập này',
  'collections.index.eyebrow': 'Địa điểm đã lưu',
  'collections.index.title': 'Bộ sưu tập',
  'collections.index.intro':
    'Lưu lại những địa điểm bạn tìm thấy trước khi biết chúng thuộc chuyến đi nào',
  'collections.index.collectionCount': {
    other: '{count} bộ sưu tập',
  },
  'collections.index.savedPlaceCount': {
    other: '{count} địa điểm đã lưu',
  },
  'collections.index.placeCount': {
    other: '{count} địa điểm',
  },
  'collections.index.emptyTitle': 'Chưa có bộ sưu tập nào',
  'collections.index.emptyBody':
    'Một nhà hàng bạn bè giới thiệu, một khách sạn bạn thấy trên tạp chí, một cung đường đi bộ rồi sẽ có ngày bạn đến. Bộ sưu tập giữ tất cả cho đến khi một chuyến đi cần đến.',
  'collections.index.countriesTitle': 'Chúng ở đâu',
  'collections.index.noCountriesTitle': 'Chưa có quốc gia nào',
  'collections.index.noCountriesBody':
    'Các địa điểm đã lưu có quốc gia sẽ hiện ở đây, quốc gia nhiều địa điểm nhất xếp trước.',
  'collections.index.loadErrorTitle': 'Không thể tải các bộ sưu tập của bạn',
  'collections.status.idea': 'Ý tưởng',
  'collections.status.shortlisted': 'Trong danh sách rút gọn',
  'collections.status.planned': 'Đã lên kế hoạch',
  'collections.status.visited': 'Đã tới',
  'collections.status.rejected': 'Đã loại',
  'collections.sharing.everyone': 'Mọi người trong không gian làm việc này',
  'collections.sharing.onlyYou': 'Chỉ bạn',
  'collections.sharing.button': 'Thay đổi người có thể xem bộ sưu tập này',
  'collections.sharing.title': 'Ai có thể xem bộ sưu tập này',
  'collections.sharing.everyone.body':
    'Thành viên có thể xem bộ sưu tập cũng như thêm, sửa và gắn nhãn địa điểm. Chủ sở hữu hoặc quản trị viên có thể gỡ chúng.',
  'collections.sharing.onlyYou.body':
    'Không ai khác trong không gian làm việc này có thể xem bộ sưu tập này hoặc các địa điểm trong đó.',
  'collections.sharing.removers':
    'Chỉ chủ sở hữu hoặc quản trị viên mới có thể gỡ địa điểm hoặc xóa bộ sưu tập.',
  'collections.sharing.warning': {
    other:
      '{count} địa điểm do người khác lưu sẽ không còn hiển thị với họ. Chia sẻ lại thì chúng sẽ hiện trở lại.',
  },
  'collections.sharing.save': 'Lưu',
  'collections.sharing.saved': 'Đã cập nhật chia sẻ.',
  'collections.sharing.failed':
    'Không thể thay đổi người xem bộ sưu tập này. Chưa có gì được thay đổi.',
  'collections.sharing.unconfirmed':
    'Không thể xác nhận đã lưu. Hãy kiểm tra bộ sưu tập trước khi thử lại.',
  'collections.sharing.loadFailed': 'Không thể tải cài đặt chia sẻ.',
  'collections.page.owner': 'Chủ sở hữu: {name}',
  'collections.page.ownerLeft': 'Chủ sở hữu: một thành viên cũ',
  'collections.empty.title': 'Chưa có địa điểm nào được lưu',
  'collections.empty.body':
    'Tự thêm một địa điểm, hoặc thêm địa điểm từ một chuyến đi của bạn.',
  'collections.fromTrip.button': 'Thêm từ một chuyến đi',
  'collections.fromTrip.title': 'Thêm địa điểm từ một chuyến đi',
  'collections.fromTrip.loading': 'Đang tải',
  'collections.fromTrip.tripsLoadFailed':
    'Không thể tải các chuyến đi của bạn.',
  'collections.fromTrip.placesLoadFailed':
    'Không thể tải các địa điểm trong chuyến đi này.',
  'collections.fromTrip.noTrips': 'Bạn chưa có chuyến đi nào để thêm địa điểm.',
  'collections.fromTrip.tripEmpty':
    'Chuyến đi này không có địa điểm nào để thêm.',
  'collections.fromTrip.back': 'Quay lại các chuyến đi',
  'collections.fromTrip.placesTitle': 'Địa điểm trong {trip}',
  'collections.fromTrip.alreadyIn': 'Đã có trong bộ sưu tập này',
  'collections.fromTrip.addNone': 'Thêm địa điểm',
  'collections.fromTrip.noneTicked': 'Đánh dấu các địa điểm muốn thêm.',
  'collections.fromTrip.privateNote':
    'Chuyến đi này không được chia sẻ với không gian làm việc của bạn nên ghi chú và mô tả của nó không được sao chép.',
  'collections.fromTrip.addedNone': 'Không có địa điểm nào được thêm.',
  'collections.fromTrip.failed':
    'Không thể thêm các địa điểm này. Chưa có gì được thêm.',
  'collections.fromTrip.unconfirmed':
    'Không thể xác nhận các địa điểm đã được thêm. Hãy kiểm tra bộ sưu tập trước khi thử lại.',
  'collections.saveTo.button': 'Lưu vào bộ sưu tập khác',
  'collections.saveTo.title': 'Lưu vào bộ sưu tập khác',
  'collections.saveTo.loadFailed': 'Không thể tải các bộ sưu tập của bạn.',
  'collections.saveTo.empty':
    'Bạn không có bộ sưu tập nào khác để lưu địa điểm này.',
  'collections.saveTo.alreadySaved': 'Đã lưu',
  'collections.saveTo.saveNone': 'Lưu',
  'collections.saveTo.noneChecked': 'Chọn các bộ sưu tập để lưu vào.',
  'collections.saveTo.failed':
    'Không thể lưu địa điểm này. Chưa có gì được lưu.',
  'collections.saveTo.unconfirmed':
    'Không thể xác nhận địa điểm đã được lưu. Hãy kiểm tra các bộ sưu tập của bạn trước khi thử lại.',
  'collections.fromTrip.tripPlaces': {
    other: '{count} địa điểm',
  },
  'collections.fromTrip.capped': {
    other: 'Đã chọn {count}, là số tối đa có thể thêm cùng lúc',
  },
  'collections.fromTrip.footer': {
    other: '{count} địa điểm sẽ được thêm',
  },
  'collections.fromTrip.add': {
    other: 'Thêm {count} địa điểm',
  },
  'collections.fromTrip.added': {
    other: 'Đã thêm {count} địa điểm.',
  },
  'collections.fromTrip.alreadyThere': {
    other: '{count} địa điểm đã có sẵn.',
  },
  'collections.saveTo.cap': {
    other:
      'Một địa điểm có thể được lưu vào tối đa {count} bộ sưu tập cùng lúc.',
  },
  'collections.saveTo.save': {
    other: 'Lưu vào {count} bộ sưu tập',
  },
  'collections.saveTo.saved': {
    other: 'Đã lưu vào {count} bộ sưu tập.',
  },
  'collections.bulk.region': 'Địa điểm đã chọn',
  'collections.bulk.selected': {
    other: 'Đã chọn {count}',
  },
  'collections.bulk.select': 'Chọn {name}',
  'collections.bulk.cap': {
    other: 'Đã chọn {count} – đây là số lượng tối đa có thể thao tác cùng lúc.',
  },
  'collections.bulk.status': 'Đặt trạng thái',
  'collections.bulk.label': 'Thêm nhãn',
  'collections.bulk.noLabels': 'Chưa có nhãn nào',
  'collections.bulk.labelFull': {
    other: '{count} địa điểm đã có số nhãn tối đa. Không có gì được thay đổi.',
  },
  'collections.bulk.copy': 'Sao chép sang bộ sưu tập khác',
  'collections.bulk.remove': 'Gỡ bỏ',
  'collections.bulk.clear': 'Bỏ chọn',
  'collections.bulk.removeConfirm': {
    other: 'Gỡ {count} địa điểm khỏi bộ sưu tập này? Không thể hoàn tác.',
  },
  'collections.bulk.removeConfirmButton': 'Gỡ bỏ',
  'collections.bulk.removed': {
    other: 'Đã gỡ {count} địa điểm.',
  },
  'collections.bulk.statusSet': {
    other: 'Đã đặt trạng thái {status} cho {count} địa điểm.',
  },
  'collections.bulk.labelAdded': {
    other: 'Đã thêm nhãn {label} vào {count} địa điểm.',
  },
  'collections.bulk.hiddenNow': {
    other: '{count} địa điểm không còn khớp với bộ lọc này.',
  },
  'collections.bulk.removeFailed':
    'Không thể gỡ các địa điểm này. Không có gì được thay đổi. Bạn có thể thử lại.',
  'collections.bulk.statusFailed':
    'Không thể đổi trạng thái. Không có gì được thay đổi. Bạn có thể thử lại.',
  'collections.bulk.labelFailed':
    'Không thể thêm nhãn. Không có gì được thay đổi. Bạn có thể thử lại.',
  'collections.bulk.unconfirmed':
    'Không thể xác nhận kết quả. Hãy kiểm tra bộ sưu tập trước khi thử lại.',
  'collections.filtered.title': 'Không có gì khớp với bộ lọc đó',
  'collections.filtered.body':
    'Thử trạng thái khác hoặc bỏ các nhãn bạn đang dùng để lọc.',
  'collections.filtered.reset': 'Đặt lại bộ lọc',
  'collections.filtered.showing': {
    other: 'Địa điểm đã lưu đang hiển thị: {count}',
  },
  'collections.map.label': 'Bản đồ các địa điểm trong bộ sưu tập này',
  'collections.map.toggle': 'Bản đồ',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': 'Thêm vị trí cho {name}',
  'collections.map.openFailed': 'Chúng tôi không thể mở địa điểm này.',
  'collections.list.showMore': 'Xem thêm',
  'collections.list.loading': 'Đang tải thêm địa điểm',
  'collections.list.retry': 'Thử lại',
  'collections.list.loadFailed': 'Chúng tôi không thể tải thêm địa điểm.',
  'collections.map.empty': {
    other: 'Địa điểm chưa có vị trí: {count}',
  },
  'collections.map.partial': {
    other: 'Địa điểm không có trên bản đồ: {count}',
  },
  'collections.map.truncated': {
    other: 'Các ghim đầu tiên đang hiển thị: {count}',
  },
  'collections.list.loaded': {
    other: 'Địa điểm đã tải thêm: {count}',
  },
  'collections.filters.statusGroup': 'Lọc theo trạng thái',
  'collections.labels.filterGroup': 'Lọc theo nhãn',
  'collections.labels.panel': 'Nhãn trong bộ sưu tập này',
  'collections.filtered.hidden': {
    other: 'Địa điểm đã lưu bị bộ lọc ẩn: {count}',
  },
  'collections.labels.manage': 'Quản lý nhãn',
  'collections.labels.count': {
    other: '{count} nhãn',
  },
  'collections.manager.title': 'Nhãn',
  'collections.manager.description': {
    other:
      'Nhóm các địa điểm trong bộ sưu tập này. Mỗi địa điểm có thể có tối đa {count} nhãn.',
  },
  'collections.manager.empty.title': 'Chưa có nhãn nào',
  'collections.manager.empty.body':
    'Nhãn là từ do bạn tự đặt, như “brunch” hay “ngày mưa”, có thể gắn cho bất kỳ địa điểm nào.',
  'collections.manager.name': 'Tên nhãn',
  'collections.manager.colour': 'Màu',
  'collections.manager.add': 'Thêm nhãn',
  'collections.manager.rename': 'Đổi tên {name}',
  'collections.manager.save': 'Lưu',
  'collections.manager.cancel': 'Huỷ',
  'collections.manager.colourOf': 'Màu của {name}',
  'collections.manager.duplicate': 'Bộ sưu tập này đã có nhãn trùng tên.',
  'collections.manager.limit': {
    other: 'Bộ sưu tập này đã có {count} nhãn, mức tối đa cho phép.',
  },
  'collections.manager.deleteLabel': 'Xóa {name}',
  'collections.manager.deleteBody': {
    other:
      '{name} đang được gắn cho {count} địa điểm đã lưu. Xóa nhãn sẽ gỡ nhãn khỏi các địa điểm đó; địa điểm vẫn được giữ.',
  },
  'collections.manager.deleteConfirm': 'Xóa nhãn',
  'collections.manager.deleteCancel': 'Giữ nhãn',
  'collections.manager.saved': 'Đã lưu nhãn',
  'collections.manager.deleted': 'Đã xóa nhãn',
  'collections.manager.error':
    'Không thể xác nhận thay đổi đối với nhãn. Kiểm tra các nhãn trước khi thử lại.',
  'collections.manager.retry': 'Thử lại',
  'collections.manager.nameRequired': 'Đặt tên cho nhãn.',
  'collections.manager.nameTooLong': {
    other: 'Độ dài tên nhãn tối đa tính bằng ký tự: {count}',
  },
  'collections.placeLabels.button': 'Nhãn',
  'collections.placeLabels.trigger': 'Nhãn của {place}',
  'collections.placeLabels.hiddenNow':
    '{place} không còn khớp với bộ lọc nhãn và đã bị ẩn',
  'collections.placeLabels.none':
    'Chưa có nhãn nào. Hãy tạo nhãn trong Quản lý nhãn.',
  'collections.placeLabels.full': {
    other: 'Một địa điểm có thể có tối đa {count} nhãn.',
  },
  'collections.placeLabels.saved': 'Đã cập nhật nhãn của {place}',
  'collections.placeLabels.error':
    'Không thể xác nhận nhãn của {place}. Kiểm tra lại trước khi thử lại.',
  'collections.placeLabels.retry': 'Thử lại',
  'collections.card.noLocation': 'Chưa ghi vị trí',
  'collections.card.noPrice': 'Chưa ghi giá',
  'collections.card.website': 'Trang web',
  'collections.actions.trigger': 'Thao tác với {name}',
  'collections.actions.edit': 'Sửa chi tiết',
  'collections.actions.delete': 'Xóa bộ sưu tập…',
  'collections.edit.title': 'Sửa bộ sưu tập',
  'collections.edit.name': 'Tên',
  'collections.edit.description': 'Mô tả',
  'collections.edit.colour': 'Màu',
  'collections.edit.submit': 'Lưu thay đổi',
  'collections.edit.saving': 'Đang lưu',
  'collections.edit.cancel': 'Huỷ',
  'collections.edit.saved': 'Đã cập nhật bộ sưu tập',
  'collections.edit.errorTitle': 'Không thể lưu',
  'collections.edit.error':
    'Không thể xác nhận việc lưu. Kiểm tra bộ sưu tập trước khi thử lại.',
  'collections.edit.nameRequired': 'Đặt tên cho bộ sưu tập.',
  'collections.edit.nameTooLong': {
    other: 'Độ dài tên tối đa tính bằng ký tự: {count}',
  },
  'collections.edit.currentColour': 'Màu hiện tại',
  'collections.discard.title': 'Hủy các thay đổi?',
  'collections.discard.confirm': 'Hủy thay đổi',
  'collections.discard.keep': 'Tiếp tục chỉnh sửa',
  'collections.add.button': 'Thêm địa điểm',
  'collections.add.title': 'Thêm địa điểm',
  'collections.add.name': 'Tên',
  'collections.add.city': 'Thành phố',
  'collections.add.country': 'Quốc gia',
  'collections.add.address': 'Địa chỉ',
  'collections.add.website': 'Trang web',
  'collections.add.phone': 'Điện thoại',
  'collections.add.notes': 'Ghi chú',
  'collections.add.price': 'Giá',
  'collections.add.currency': 'Tiền tệ',
  'collections.add.position': 'Vị trí (không bắt buộc)',
  'collections.add.position.hint':
    'Dán vị trí từ bản đồ: cả hai ô sẽ được điền.',
  'collections.add.latitude': 'Vĩ độ',
  'collections.add.longitude': 'Kinh độ',
  'collections.add.position.pair':
    'Nhập cả vĩ độ và kinh độ, hoặc để trống cả hai.',
  'collections.add.name.required': 'Nhập tên.',
  'collections.add.name.tooLong': {
    other: 'Dùng tối đa {count} ký tự.',
  },
  'collections.add.price.invalid': 'Nhập giá hợp lệ.',
  'collections.add.currency.required': 'Chọn đơn vị tiền tệ cho giá này.',
  'collections.add.website.invalid': 'Nhập địa chỉ web bắt đầu bằng https://.',
  'collections.add.latitude.range':
    'Vĩ độ phải nằm trong khoảng từ -90 đến 90.',
  'collections.add.longitude.range':
    'Kinh độ phải nằm trong khoảng từ -180 đến 180.',
  'collections.add.save': 'Lưu địa điểm',
  'collections.add.saved': 'Đã thêm {name} vào bộ sưu tập này.',
  'collections.add.failed':
    'Chúng tôi không thể lưu địa điểm này. Nội dung bạn nhập vẫn còn.',
  'collections.add.unconfirmed':
    'Chúng tôi không thể xác nhận địa điểm đã được lưu. Hãy kiểm tra bộ sưu tập trước khi thêm lại.',
  'collections.sheet.close': 'Đóng',
  'collections.sheet.edit': 'Chỉnh sửa',
  'collections.sheet.cancelEdit': 'Hủy chỉnh sửa',
  'collections.sheet.remove': 'Xóa địa điểm',
  'collections.sheet.removeHint':
    'Chỉ {owner} hoặc quản trị viên mới có thể xóa địa điểm.',
  'collections.sheet.removeHintAdminOnly':
    'Chỉ quản trị viên mới có thể xóa địa điểm.',
  'collections.sheet.save': 'Lưu thay đổi',
  'collections.sheet.notes': 'Ghi chú',
  'collections.sheet.noNotes': 'Chưa có ghi chú',
  'collections.sheet.phone': 'Điện thoại',
  'collections.sheet.website': 'Trang web',
  'collections.sheet.savedBy': 'Được lưu bởi {name}',
  'collections.sheet.provenance': 'Lưu từ {trip}, {month}',
  'collections.sheet.provenance.noDate': 'Lưu từ {trip}',
  'collections.sheet.provenance.unknown': 'Lưu từ một chuyến đi',
  'collections.sheet.saved': 'Đã lưu thay đổi.',
  'collections.sheet.failed':
    'Chúng tôi không thể lưu thay đổi của bạn. Nội dung bạn nhập vẫn còn.',
  'collections.sheet.unconfirmed':
    'Chúng tôi không thể xác nhận thay đổi đã được lưu. Hãy kiểm tra địa điểm trước khi thử lại.',
  'collections.sheet.removeConfirm':
    'Xóa {name} khỏi bộ sưu tập này? Không thể hoàn tác.',
  'collections.sheet.removeConfirmButton': 'Xóa',
  'collections.sheet.removed': 'Đã xóa {name} khỏi bộ sưu tập này.',
  'collections.sheet.removeFailed':
    'Chúng tôi không thể xóa địa điểm này. Không có gì thay đổi.',
  'collections.sheet.removeUnconfirmed':
    'Chúng tôi không thể xác nhận địa điểm đã bị xóa. Hãy kiểm tra bộ sưu tập.',
  'collections.delete.title': 'Xóa {name}?',
  'collections.delete.loading': 'Đang tải nội dung bộ sưu tập',
  'collections.delete.loadErrorTitle': 'Không thể kiểm tra bộ sưu tập',
  'collections.delete.loadError':
    'Không thể đọc bộ sưu tập hiện tại. Hãy thử lại.',
  'collections.delete.retry': 'Thử lại',
  'collections.delete.places': { other: 'Địa điểm đã lưu: {count}' },
  'collections.delete.labels': { other: 'Số nhãn: {count}' },
  'collections.delete.irreversible':
    'Không thể hoàn tác. Các địa điểm đã lưu và nhãn sẽ bị xóa cùng bộ sưu tập. Địa điểm trong chuyến đi của bạn không bị ảnh hưởng.',
  'collections.delete.typeName': 'Nhập tên bộ sưu tập để xóa.',
  'collections.delete.nameLabel': 'Tên bộ sưu tập',
  'collections.delete.nameNeeded':
    'Bộ sưu tập này hiện có địa điểm đã lưu. Nhập tên để xóa.',
  'collections.delete.confirm': 'Xóa bộ sưu tập',
  'collections.delete.deleting': 'Đang xóa',
  'collections.delete.cancel': 'Huỷ',
  'collections.delete.deleted': 'Đã xóa bộ sưu tập',
  'collections.delete.error':
    'Không thể xác nhận việc xóa. Kiểm tra bộ sưu tập và thử lại.',
  'collections.statusPicker.trigger':
    '{place}: trạng thái {status}. Đổi trạng thái',
  'collections.statusPicker.legend': 'Trạng thái của {place}',
  'collections.statusPicker.saved': '{place}: đã đổi trạng thái thành {status}',
  'collections.statusPicker.hiddenNow':
    '{place} hiện có trạng thái {status} và bị bộ lọc ẩn',
  'collections.statusPicker.error':
    'Không thể xác nhận trạng thái của {place}. Kiểm tra trạng thái hiện tại trước khi thử lại.',
  'collections.statusPicker.retry': 'Thử lại',

  'collections.edit.retry': 'Thử lại',
  'files.readOnly.title': 'Tệp chỉ đọc',
  'files.readOnly.role':
    'Chỉ chủ sở hữu và người chỉnh sửa chuyến đi mới có thể tải lên, đổi tên hoặc xóa tệp. Bạn vẫn có thể tải tệp xuống.',
  'files.readOnly.archived':
    'Chuyến đi này đã được lưu trữ nên các tệp chỉ có thể xem. Bạn vẫn có thể tải xuống. Hãy khôi phục chuyến đi để thay đổi.',
  'lists.readOnly.role':
    'Bạn có thể xem các danh sách này. Chỉ chủ sở hữu chuyến đi và người chỉnh sửa mới có thể thay đổi.',
  'lists.readOnly.archived':
    'Chuyến đi này đã được lưu trữ nên các danh sách chỉ có thể xem. Hãy khôi phục chuyến đi để thay đổi.',
  'vacay.kind.vacation': 'Nghỉ phép',
  'vacay.kind.half_day': 'Nửa ngày nghỉ phép',
  'vacay.kind.sick': 'Nghỉ ốm',
  'vacay.kind.remote': 'Làm việc từ xa',
  'vacay.kind.holiday': 'Ngày lễ',
  'vacay.kind.other': 'Khác',
  'vacay.kind.cost.full': 'Dùng 1 ngày trong hạn mức',
  'vacay.kind.cost.half': 'Dùng nửa ngày trong hạn mức',
  'vacay.kind.cost.none': 'Không dùng hạn mức',
  'vacay.day.clear': 'Xóa ngày này',
  'vacay.day.choose': 'Chọn loại vắng mặt',
  'vacay.day.retry': 'Thử lại',
  'vacay.day.title': 'Đánh dấu {date}',
  'vacay.day.cleared': 'Đã xóa {date}.',
  'vacay.day.saved': '{kind}: {date}.',
  'vacay.day.blocked.weekend':
    'Ngày nghỉ của tôi: cuối tuần bị chặn trong kế hoạch này.',
  'vacay.day.blocked.company':
    'Ngày nghỉ của tôi: ngày nghỉ công ty bị chặn trong kế hoạch này.',
  'vacay.day.failed':
    'Không thể lưu {date}. Mục đã lưu gần nhất được hiển thị.',
  'vacay.grid.empty': 'Chưa đánh dấu ngày nào trong {year}',
  'vacay.grid.gesture': 'Chọn một ngày để đánh dấu nghỉ.',
  'vacay.grid.today': 'Đến hôm nay',
  'vacay.grid.start': 'Đến đầu năm',
  'vacay.grid.help':
    'Phím mũi tên di chuyển theo ngày hoặc tuần, Page Up và Page Down theo tháng, Home và End đến đầu hoặc cuối tuần. Chọn ngày để đánh dấu.',
  'vacay.grid.others': 'Những người đi cùng vắng mặt khác: {value}',
  'vacay.legend.title': 'Chú giải',
  'vacay.legend.company': 'Ngày nghỉ công ty',
  'vacay.legend.other': 'Người khác vắng mặt',
  'vacay.legend.weekend': 'Cuối tuần',
  'collections.leave.title': 'Rời đi mà không lưu?',
  'collections.leave.body': 'Các thay đổi trong bộ sưu tập sẽ bị mất.',
  'collections.leave.stay': 'Ở lại',
  'collections.leave.discard': 'Bỏ thay đổi và rời đi',
  'lists.page.error': 'Không tải được danh sách',
  'lists.page.noItems': 'Chưa có mục nào',
  'lists.page.packedOf': 'Đã đóng gói {done}/{total}',
  'lists.stat.packed': 'Đã đóng gói',
  'lists.stat.ofTotal': 'trên {total}',
  'lists.stat.nothingYet': 'Chưa có gì trong danh sách',
  'lists.stat.percentOfEverything': '{percent} tổng số',
  'lists.stat.lists': 'Danh sách',
  'lists.stat.sharedList': { other: '{count} danh sách chung' },
  'lists.stat.packWeight': 'Trọng lượng hành lý',
  'lists.stat.noWeights': 'Chưa ghi trọng lượng',
  'lists.stat.heaviest': 'nặng nhất: {name}',
  'lists.stat.stillOpen': 'Còn lại',
  'lists.stat.everythingPacked': 'Đã đóng gói hết',
  'lists.stat.waitingToBeTicked': 'Mục đang chờ đánh dấu',
  'lists.progress.everything': 'Tất cả, trên mọi danh sách',
} satisfies TranslationOf<typeof En>

export default messages
