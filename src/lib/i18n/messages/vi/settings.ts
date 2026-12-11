/**
 * Everything the settings module says, in Vietnamese.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Vietnamese does not inflect for number, so `Intl.PluralRules` reports the
 * single category `other` and every `one`/`other` pair collapses to one branch.
 * `count` still selects it and is never printed; every figure a reader sees
 * arrives already grouped for the locale under its own placeholder.
 *
 * **Currency names take their Vietnamese form**, which usually means a
 * transcribed unit plus the country: `Đô la Úc`, `Bảng Anh`, `Yên Nhật`. The
 * euro takes `Đồng euro`, because Vietnamese wants the unit word in front of a
 * borrowed currency name. The ISO code beside them is derived in the route and
 * is not a key.
 *
 * **`Push` becomes `Thiết bị`.** Vietnamese has no settled word for a push
 * notification, and a column header that reads `Push` teaches a reader nothing;
 * naming the devices is both true and translatable, and the hint under it says
 * which devices are meant.
 *
 * **Plan names are words, not identifiers.** `free`, `solo` and `crew` are the
 * ids Polar and the invoice carry and no reader ever sees; the words on the
 * screen are `Miễn phí`, `Cá nhân` and `Nhóm`.
 *
 * **Two keys are cut to a measured budget.** Both live in a `.truncate` box
 * whose width the screen fixes, so length is a correctness question here and
 * not a matter of taste:
 *
 * - `nav.profile.hint` gets 198px. `Bạn, và cách đọc ngày tháng cùng tiền bạc`
 *   measured 260px, so the hint is `Bạn, ngày tháng và tiền tệ` (158px), which
 *   names the same three things without the relative clause.
 * - `regional.workspaceDefault` fills a select trigger 206px wide. `Mặc định
 *   của không gian — ` measured 273px with a date in it; `Mặc định chung — `
 *   brings it to 219px, and `chung` carries the "shared, not yours" sense that
 *   `Workspace default` carries in English. The date row is the one value that
 *   still runs over, and English overruns that same row by 5px (211px), so
 *   this is the screen's own margin rather than a Vietnamese defect — the
 *   other three values measure 160–173px and fit.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': 'Lịch sử phiên bản',
  'nav.releases.hint': 'Xem những cải tiến',
  'releases.title': 'Lịch sử phiên bản',
  'releases.description':
    'Các cải tiến và bản sửa lỗi đã phát hành trên planned.travel.',
  'releases.version': 'Phiên bản {version}',
  'releases.shipped': 'Phát hành {date}',
  'releases.updated': 'Cập nhật ghi chú {date}',
  'releases.features': 'Cải tiến',
  'releases.fixes': 'Sửa lỗi',
  'releases.empty.title': 'Chưa có ghi chú phát hành',
  'releases.empty.body':
    'Các cải tiến và bản sửa lỗi đã công bố sẽ xuất hiện ở đây.',
  'releases.error': 'Không thể tải lịch sử phiên bản. Vui lòng thử lại.',
  'releases.olderError':
    'Không thể tải các phiên bản cũ. Danh sách hiện tại vẫn được giữ nguyên.',
  'releases.retry': 'Thử lại',
  'releases.loading': 'Đang tải lịch sử phiên bản…',
  'releases.older': 'Hiện phiên bản cũ',
  'releases.fallback': 'Các ghi chú này có sẵn bằng tiếng Anh.',
  'releases.loaded': { other: 'Số phiên bản cũ đã tải: {value}.' },

  'workspace.invite.invite': 'Mời',
  'workspace.invite.resend': 'Gửi lại',
  'workspace.invite.revoke': 'Thu hồi',
  'workspace.invite.confirm': 'Thu hồi lời mời',
  'workspace.invite.expired': 'Đã hết hạn',
  'workspace.invite.by': 'Được mời bởi {name}',
  'workspace.invite.sent': 'Đã gửi lời mời',
  'workspace.invite.revoked': 'Đã thu hồi lời mời',
  'workspace.invite.delivery':
    'Đã lưu lời mời nhưng không gửi được email. Hãy gửi lại.',
  'workspace.invite.duplicate': 'Đã có lời mời đang chờ. Hãy gửi lại.',
  'workspace.invite.existing':
    'Người này đã là thành viên không gian làm việc.',
  'workspace.invite.failed':
    'Lời mời không khả dụng. Làm mới danh sách và thử lại.',
  'workspace.invite.reload': 'Làm mới lời mời',

  'page.eyebrow': 'Tài khoản',
  'page.title': 'Cài đặt',
  'page.description':
    'Mọi thứ về bạn, về không gian làm việc và cách planned.travel vận hành',
  'page.error': 'Cài đặt chưa tải được',

  'nav.label': 'Các mục cài đặt',
  'nav.profile': 'Hồ sơ',
  'nav.profile.hint': 'Bạn, ngày tháng và tiền tệ',
  'nav.language': 'Ngôn ngữ',
  'nav.language.hint': 'Thứ tiếng mọi màn hình dùng',
  'nav.appearance': 'Giao diện',
  'nav.appearance.hint': 'Chủ đề, chuyển động và bản đồ',
  'nav.security': 'Bảo mật',
  'nav.security.hint': 'Mật khẩu, hai bước, khóa truy cập',
  'nav.notifications': 'Thông báo',
  'nav.notifications.hint': 'Hộp thư, email và thiết bị',
  'nav.workspace': 'Không gian làm việc',
  'nav.workspace.hint': 'Thành viên và thiết lập chung',
  'nav.admin': 'Bảng điều khiển không gian làm việc',
  'nav.admin.hint': 'Thành viên, lời mời và hoạt động gần đây',
  'nav.billing': 'Thanh toán',
  'nav.billing.hint': 'Gói, chỗ ngồi và hóa đơn',

  'action.save': 'Lưu thay đổi',
  'error.retryBody': 'Không mất gì cả. Kiểm tra kết nối rồi thử lại.',
  'role.owner': 'Chủ sở hữu',
  'role.admin': 'Quản trị viên',
  'role.member': 'Thành viên',

  'regional.workspaceDefault': 'Mặc định chung — {value}',
  'regional.currency.AUD': 'Đô la Úc',
  'regional.currency.CAD': 'Đô la Canada',
  'regional.currency.CHF': 'Franc Thụy Sĩ',
  'regional.currency.EUR': 'Đồng euro',
  'regional.currency.GBP': 'Bảng Anh',
  'regional.currency.JPY': 'Yên Nhật',
  'regional.currency.PLN': 'Złoty Ba Lan',
  'regional.currency.SEK': 'Krona Thụy Điển',
  'regional.currency.USD': 'Đô la Mỹ',
  'regional.distance.metric': 'Ki-lô-mét',
  'regional.distance.imperial': 'Dặm',

  'profile.error': 'Hồ sơ của bạn chưa tải được',
  'profile.account.title': 'Tài khoản của bạn',
  'profile.account.description':
    'Tên và email của bạn lấy từ tài khoản bạn dùng để đăng nhập.',
  'profile.email.verified': 'Email đã xác minh',
  'profile.email.unverified': 'Email chưa xác minh',
  'profile.twoFactor.on': 'Đã bật hai bước',
  'profile.figure.workspace': 'Không gian làm việc',
  'profile.figure.role': 'Vai trò',
  'profile.figure.joined': 'Thành viên từ',
  'profile.figure.joinedUnknown': 'Không có ghi nhận',
  'profile.regional.title': 'Ngày tháng, tiền bạc và đơn vị',
  'profile.regional.description':
    'Những mục này đè lên thiết lập chung, chỉ cho riêng bạn. Để nguyên mặc định thì nó theo không gian làm việc.',
  'profile.regional.saving': 'Đang lưu tùy chọn của bạn',
  'profile.regional.saved': 'Đã lưu tùy chọn của bạn',
  'profile.regional.saveFailed': 'Chưa lưu được tùy chọn của bạn',
  'profile.language.label': 'Ngôn ngữ',
  'profile.language.hint':
    'Chọn ở màn hình riêng, nơi mỗi thứ tiếng được viết bằng chính chữ viết của nó.',
  'profile.language.action': 'Đổi',
  'profile.timezone.label': 'Múi giờ',
  'profile.timezone.hint':
    'Giờ khởi hành và giờ đến đều hiển thị theo múi giờ này.',
  'profile.currency.label': 'Tiền tệ',
  'profile.currency.hint':
    'Chuyến đi mới bắt đầu bằng loại tiền này; mỗi chuyến đều có thể đổi.',
  'profile.dateFormat.label': 'Định dạng ngày',
  'profile.weekStart.label': 'Tuần bắt đầu từ',
  'profile.weekStart.hint': 'Áp dụng cho mọi lịch, kể cả lưới năm của kỳ nghỉ.',
  'profile.distance.label': 'Khoảng cách',

  'language.error': 'Cài đặt ngôn ngữ của bạn chưa tải được',
  'language.section.title': 'Ngôn ngữ',
  'language.section.description':
    'Mọi màn hình, mọi nút bấm và mọi ngày tháng đều đọc bằng thứ tiếng bạn chọn ở đây — hai mươi ba thứ tiếng, mỗi thứ viết bằng chữ viết của chính nó.',
  'language.label': 'Chọn một ngôn ngữ',
  'language.followWorkspace': 'Theo không gian làm việc',
  'language.state.yours': 'Ngôn ngữ của bạn',
  'language.state.workspace': 'Do không gian làm việc cấp',
  'language.state.hint.override':
    'Lựa chọn của riêng bạn. Nó chỉ áp cho bạn, trên mọi thiết bị bạn đăng nhập.',
  'language.state.hint.workspace':
    'Bạn chưa chọn ngôn ngữ riêng, nên bạn đọc theo thiết lập của không gian làm việc. Chủ sở hữu hoặc quản trị viên có thể đổi trong mục Không gian làm việc.',
  'language.saved': 'planned.travel giờ nói {language}',
  'language.saveFailed': 'Ngôn ngữ của bạn chưa được đổi',
  'language.saveFailedBody':
    'Không mất gì cả và bạn vẫn đang đọc {language}. Kiểm tra kết nối, rồi chọn lại.',
  'language.reload.title': 'Ngôn ngữ của bạn đã được lưu',
  'language.reload.body':
    'Trang này chưa kịp chuyển sang {language}. Hãy tải lại để đọc sản phẩm bằng ngôn ngữ mới.',
  'language.sample.title': 'Ngày tháng và con số sẽ đọc thế nào',
  'language.sample.description':
    'Vẫn ba giá trị đó, viết theo cách thứ tiếng này viết.',
  'language.sample.date': 'Một ngày',
  'language.sample.number': 'Một con số',
  'language.sample.money': 'Một khoản tiền',
  'language.legal':
    'Điều khoản và thông báo quyền riêng tư chỉ đăng bằng tiếng Anh. Mọi phần còn lại của sản phẩm đều được dịch.',

  'appearance.layout.title': 'Bố cục',
  'appearance.layout.label': 'Bố cục rộng',
  'appearance.layout.hint':
    'Dùng toàn bộ chiều rộng ứng dụng và căn các tiện ích bảng điều khiển với chuyến đi sắp tới. Chỉ lưu trong trình duyệt này.',
  'appearance.error': 'Giao diện chưa tải được',
  'appearance.theme.title': 'Chủ đề',
  'appearance.theme.description':
    'Cả hai chủ đề đều được thiết kế riêng, không phải đảo màu. Chọn cái bạn đọc dễ chịu nhất.',
  'appearance.theme.light': 'Sáng',
  'appearance.theme.lightHint': 'Giấy ấm, suốt cả ngày',
  'appearance.theme.dark': 'Tối',
  'appearance.theme.darkHint': 'Than ấm, không bao giờ đen kịt',
  'appearance.theme.system': 'Hệ thống',
  'appearance.theme.systemHint': 'Theo thiết bị',
  'appearance.theme.showing': 'Đang hiển thị bảng màu {palette}.',
  'appearance.theme.showingSystem':
    'Đang hiển thị bảng màu {palette}, theo thiết bị của bạn.',
  'appearance.palette.light': 'sáng',
  'appearance.palette.dark': 'tối',
  'appearance.motion.title': 'Chuyển động và bản đồ',
  'appearance.motion.label': 'Giảm chuyển động',
  'appearance.motion.hint':
    'Rút gọn hoạt ảnh xuất hiện thành một lần mờ dần. Thiết lập giảm chuyển động của hệ điều hành luôn được tôn trọng.',
  'appearance.map.label': 'Kiểu bản đồ',
  'appearance.map.hint':
    'Nền bản đồ dùng trong phần lên lịch trình và bản đồ thế giới.',
  'appearance.map.workspace': 'Theo không gian làm việc',
  'appearance.map.workspaceHint':
    'Theo lựa chọn của chủ sở hữu không gian làm việc.',
  'appearance.map.auto': 'Tự động',
  'appearance.map.autoHint': 'Theo giao diện sáng hoặc tối của bạn.',
  'appearance.map.paper': 'Giấy',
  'appearance.map.paperHint': 'Ấm và sáng, dù bạn dùng giao diện nào.',
  'appearance.map.charcoal': 'Than',
  'appearance.map.charcoalHint': 'Ấm và tối, dù bạn dùng giao diện nào.',
  'appearance.map.quiet': 'Yên tĩnh',
  'appearance.map.quietHint':
    'Không có tên đường, để ghim của bạn nổi bật trước.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': 'Trên màn hình dùng chung',
  'appearance.privacy.codesLabel': 'Ẩn mã xác nhận cho đến khi tôi yêu cầu',
  'appearance.privacy.codesHint':
    'Mã đặt chỗ và số xác nhận vẫn được che trong mục đặt chỗ và di chuyển cho đến khi bạn nhấp hoặc chạm vào chúng, và được che lại khi bạn chuyển sang chỗ khác. Giá tiền không bao giờ bị ẩn.',
  'appearance.saveFailed': 'Thay đổi đó chưa được lưu',
  'appearance.saveFailedBody':
    'Nó đang hiện ở đây, nhưng thiết bị bạn đăng nhập lần tới sẽ không có.',

  'security.error': 'Phần bảo mật chưa tải được',
  'security.unverified.title': 'Địa chỉ email của bạn chưa được xác minh',
  'security.unverified.body':
    'Thư đặt lại mật khẩu và lời mời chuyến đi được gửi tới {email}. Xác minh chính là thứ chứng minh địa chỉ đó là của bạn.',
  'security.unverified.action': 'Gửi lại liên kết',
  'security.signin.title': 'Cách đăng nhập',
  'security.signin.description':
    'Cách bạn chứng minh mình là mình. Xác minh hai bước và khóa truy cập đều mạnh hơn mật khẩu đơn thuần.',
  'security.email.label': 'Địa chỉ email',
  'security.email.verified': 'Đã xác minh',
  'security.email.unverified': 'Chưa xác minh',
  'security.password.label': 'Mật khẩu',
  'security.password.hint':
    'Đổi bất cứ lúc nào — bạn sẽ nhận một liên kết dùng một lần chứ không bị hỏi mật khẩu cũ.',
  'security.password.action': 'Đổi mật khẩu',
  'security.twoFactor.label': 'Xác thực hai bước',
  'security.twoFactor.onHint':
    'Mã từ ứng dụng được yêu cầu khi đăng nhập bằng email và mật khẩu, trừ khi bạn tin cậy trình duyệt này.',
  'security.twoFactor.offHint':
    'Thêm một mã sáu chữ số từ ứng dụng xác thực bên cạnh mật khẩu.',
  'security.twoFactor.on': 'Bật',
  'security.twoFactor.off': 'Tắt',
  'security.twoFactor.manage': 'Quản lý',
  'security.twoFactor.enable': 'Bật lên',
  'security.passkeys.label': 'Khóa truy cập',
  'security.passkeys.hint':
    'Đăng nhập bằng vân tay, khuôn mặt hoặc khóa bảo mật mà không phải gõ gì.',
  'security.passkeys.action': 'Quản lý khóa truy cập',
  'security.session.title': 'Phiên này',
  'security.session.description': 'Trình duyệt bạn đang đọc dòng này.',
  'security.session.label': 'Đăng nhập là',
  'security.session.expires': 'Hết hạn {date}',
  'security.session.expiresSoon': 'sắp tới',
  'security.session.noExpiry': 'Không ghi nhận hạn dùng',
  'security.signOut.label': 'Đăng xuất',
  'security.signOut.hint':
    'Kết thúc phiên này và đưa bạn về trang đăng nhập. Các thiết bị khác vẫn đăng nhập.',
  'security.signOut.pending': 'Đang đăng xuất',
  'security.signOut.failed': 'Bạn chưa được đăng xuất',
  'security.signOut.failedBody': 'Kiểm tra kết nối rồi thử lại.',

  'notifications.error': 'Cài đặt thông báo chưa tải được',
  'notifications.title': 'Thông báo',
  'notifications.description':
    'Mỗi công tắc chỉ áp cho riêng bạn. Tắt đi không ngăn được sự việc xảy ra — nó chỉ ngăn chúng tôi báo cho bạn.',
  'notifications.caption': 'Thông báo nào tới kênh nào',
  'notifications.event': 'Sự việc',
  'notifications.switch': '{event} qua {channel}',
  'notifications.saveFailed': 'Tùy chọn đó chưa được lưu',
  'notifications.saveFailedBody':
    'Công tắc đã trả về chỗ cũ. Kiểm tra kết nối rồi thử lại.',
  'notifications.channel.in_app': 'Ứng dụng',
  'notifications.channel.in_app.hint': 'Chuông trên thanh trên cùng',
  'notifications.channel.email': 'Thư điện tử',
  'notifications.channel.email.hint': 'Gửi tới địa chỉ bạn dùng để đăng nhập',
  'notifications.channel.push': 'Thiết bị',
  'notifications.channel.push.hint': 'Trên những thiết bị bạn đã cho phép',
  'notifications.event.trip.invited': 'Lời mời chuyến đi',
  'notifications.event.trip.invited.hint':
    'Ai đó thêm bạn vào chuyến đi họ đang lên kế hoạch.',
  'notifications.event.trip.updated': 'Thay đổi lịch trình',
  'notifications.event.trip.updated.hint':
    'Một ngày, một điểm dừng hay một mốc thời gian đổi chỗ trong chuyến đi của bạn.',
  'notifications.event.trip.starting_soon': 'Nhắc khởi hành',
  'notifications.event.trip.starting_soon.hint':
    'Một lời nhắc trong những ngày trước lúc lên đường.',
  'notifications.event.reservation.reminder': 'Nhắc đặt chỗ',
  'notifications.event.reservation.reminder.hint':
    'Một chỗ ở, một bàn ăn hay một tấm vé sắp đến.',
  'notifications.event.expense.added': 'Khoản chi mới',
  'notifications.event.expense.added.hint':
    'Ai đó ghi lại tiền đã tiêu trong chuyến đi chung.',
  'notifications.event.expense.settled': 'Khoản đã thanh toán',
  'notifications.event.expense.settled.hint':
    'Một khoản bạn có phần đã được trả xong.',
  'notifications.event.list.assigned': 'Việc được giao',
  'notifications.event.list.assigned.hint':
    'Một mục trong danh sách hành lý hay việc cần làm trở thành của bạn.',
  'notifications.event.collab.message': 'Trò chuyện trong chuyến đi',
  'notifications.event.collab.message.hint':
    'Tin nhắn mới trong chuyến đi bạn tham gia.',
  'notifications.event.organization.invited': 'Lời mời không gian làm việc',
  'notifications.event.organization.invited.hint':
    'Bạn được mời vào một không gian làm việc.',

  'notifications.event.billing.plan_changed': 'Thay đổi gói đăng ký',
  'notifications.event.billing.plan_changed.hint':
    'Không gian làm việc của bạn chuyển sang gói khác.',
  'notifications.event.billing.invoice_paid': 'Biên nhận thanh toán',
  'notifications.event.billing.invoice_paid.hint':
    'Một hoá đơn của không gian làm việc đã được thanh toán.',
  'notifications.event.billing.payment_failed': 'Sự cố thanh toán',
  'notifications.event.billing.payment_failed.hint':
    'Một khoản thu cho không gian làm việc không thành công.',
  'workspace.error': 'Không gian làm việc chưa tải được',
  'workspace.summary.description': 'Gói {plan} · tạo ngày {date}',
  'workspace.summary.createdRecently': 'gần đây',
  'workspace.summary.billingAction': 'Gói và thanh toán',
  'workspace.seats.label': 'Chỗ đã dùng',
  'workspace.seats.value': '{used} trên {limit}',
  'workspace.seats.note':
    'Lời mời chưa dùng vẫn chiếm chỗ, nên một không gian không bao giờ vượt quá gói mà nó đang trả tiền.',
  'workspace.seatsFull.title': 'Mọi chỗ trong gói này đã có người',
  'workspace.seatsFull.body':
    '{members} và {invitations} lấp kín cả {limit} chỗ.',
  'workspace.seatsFull.action': 'Thêm chỗ',
  'workspace.members.count': { other: '{value} thành viên' },
  'workspace.invitations.count': { other: '{value} lời mời đang chờ' },
  'workspace.members.title': 'Thành viên',
  'workspace.members.description':
    'Tất cả những người xem được chuyến đi, tiền bạc và tệp trong không gian này.',
  'workspace.members.tableLabel': 'Thành viên của không gian này',
  'workspace.members.person': 'Người',
  'workspace.members.role': 'Vai trò',
  'workspace.members.joined': 'Tham gia',
  'workspace.invitations.title': 'Lời mời',
  'workspace.invitations.description':
    'Những người đã được mời nhưng chưa tham gia.',
  'workspace.invitations.emptyTitle': 'Không còn lời mời nào treo',
  'workspace.invitations.emptyBody':
    'Mọi người được mời vào không gian này đều đã tham gia.',
  'workspace.invitations.expires': 'Hết hạn {date}',
  'workspace.invitations.expiresSoon': 'sắp tới',
  'workspace.defaults.title': 'Thiết lập chung',
  'workspace.defaults.description':
    'Điểm xuất phát của mỗi chuyến đi mới và mỗi thành viên mới. Ai cũng có thể đổi riêng cho mình trong hồ sơ.',
  'workspace.defaults.readOnly': 'Chỉ đọc',
  'workspace.defaults.saving': 'Đang lưu thiết lập chung',
  'workspace.defaults.saved': 'Đã lưu thiết lập chung',
  'workspace.defaults.saveFailed': 'Chưa lưu được thiết lập chung',
  'workspace.defaults.saveFailedBody':
    'Chỉ chủ sở hữu hoặc quản trị viên mới được đổi. Kiểm tra kết nối, rồi thử lại.',
  'workspace.currency.label': 'Tiền tệ mặc định',
  'workspace.currency.hint':
    'Chuyến đi mới được lập ngân sách bằng loại tiền này.',
  'workspace.language.label': 'Ngôn ngữ',
  'workspace.language.hint':
    'Thứ tiếng mà một thành viên chưa tự chọn ngôn ngữ sẽ đọc.',
  'workspace.timezone.label': 'Múi giờ',
  'workspace.dateFormat.label': 'Định dạng ngày',
  'workspace.weekStart.label': 'Tuần bắt đầu từ',
  'workspace.distance.label': 'Khoảng cách',

  'billing.error': 'Phần thanh toán chưa tải được',
  'billing.loading': 'Đang tải gói và các biên nhận',
  'billing.status.none': 'Chưa đăng ký',
  'billing.status.trialing': 'Dùng thử',
  'billing.status.active': 'Đang hoạt động',
  'billing.status.past_due': 'Thanh toán hỏng',
  'billing.status.unpaid': 'Chưa trả',
  'billing.status.paused': 'Đang tạm dừng',
  'billing.status.canceled': 'Đã hủy',
  'billing.status.incomplete': 'Chưa xong',
  'billing.status.incomplete_expired': 'Đã hết hạn',

  'billing.return.pending': 'Đang kiểm tra thay đổi gói',
  'billing.return.checking': 'Đang kiểm tra trạng thái thanh toán',
  'billing.return.confirmed': 'Đã xác nhận gói',
  'billing.return.scheduled': 'Đã lên lịch thay đổi gói',
  'billing.return.delayed': 'Việc xác nhận đang mất nhiều thời gian hơn',
  'billing.return.body':
    'Làm mới để kiểm tra lại. Nếu thay đổi vẫn chưa được xác nhận, hãy liên hệ hỗ trợ.',
  'billing.return.scheduledBody':
    'Thay đổi có hiệu lực vào {date}. Gói hiện tại vẫn có hiệu lực cho đến lúc đó. Điều này không xác nhận thay đổi số lượng chỗ.',

  'billing.checkout.cancelledTitle': 'Đã hủy thanh toán',
  'billing.checkout.cancelledBody':
    'Không có khoản nào bị trừ và gói của bạn không đổi.',
  'billing.portal.backTitle': 'Vừa quay lại từ Polar',
  'billing.portal.backBody':
    'Mọi thay đổi bạn làm bên đó sẽ về đây ngay khi Polar xác nhận.',
  'billing.refresh': 'Làm mới',
  'billing.readOnly.title': 'Bạn là thành viên của không gian này',
  'billing.readOnly.body':
    'Chỉ chủ sở hữu hoặc quản trị viên mới đổi được gói đăng ký. Mọi thứ bên dưới chỉ để bạn đọc.',

  'billing.hero.label': 'Gói hiện tại',
  'billing.hero.endsAtPeriod': 'Kết thúc khi hết kỳ',
  'billing.hero.perYear': '/ năm',
  'billing.hero.perMonth': '/ tháng',
  'billing.hero.freeAllowance': '{trips} chuyến đi, một người',
  'billing.hero.perSeatLine': '{seats} thành viên × {price}',
  'billing.hero.singleTraveller': 'Một người đi',
  'billing.price.free': 'Miễn phí',
  'billing.provider.opening': 'Đang mở Polar',
  'billing.renewal.trialEndsToday':
    'Bản dùng thử kết thúc hôm nay. Lần thu phí đầu tiên sẽ diễn ra trừ khi bạn hủy trước đó.',
  'billing.renewal.trialEndsIn': {
    other:
      'Bản dùng thử kết thúc sau {value} ngày, sau đó lần thu phí đầu tiên sẽ diễn ra trừ khi bạn hủy trước đó.',
  },
  'billing.renewal.trialEnded': 'Bản dùng thử của bạn đã hết.',
  'billing.renewal.endsNoDate':
    'Gói này được đặt kết thúc và sẽ không gia hạn.',
  'billing.renewal.endsOn':
    'Gói này kết thúc vào {date}. Không có gì bị xóa — các phần trả phí chỉ khóa lại.',
  'billing.renewal.pastDue':
    'Lần thanh toán vừa rồi không qua. Cập nhật thẻ để khỏi mất các phần trả phí.',
  'billing.renewal.unpaid':
    'Gói đăng ký này chưa được trả và các phần trả phí đang khóa.',
  'billing.renewal.paused':
    'Gói đăng ký này đang tạm dừng. Mở lại bất cứ khi nào bạn sẵn sàng lên đường.',
  'billing.renewal.lapsed':
    'Chọn một gói bên dưới để mở lại phần đặt chỗ và nhật ký.',
  'billing.renewal.incomplete': 'Polar vẫn đang chờ khoản này được xác nhận.',
  'billing.renewal.free':
    'Hai chuyến cùng lúc, miễn phí. Nâng gói khi nào bạn thấy chật.',
  'billing.renewal.auto': 'Tự động gia hạn.',
  'billing.renewal.renewsOn': 'Gia hạn vào {date}.',

  'billing.usage.title': 'Mức dùng',
  'billing.usage.description':
    'Đếm trực tiếp, nên đồng hồ không bao giờ cũ. Hạn mức theo đúng gói đang có hiệu lực.',
  'billing.quota.seats': 'Thành viên',
  'billing.quota.trips': 'Chuyến đi',
  'billing.quota.storageBytes': 'Dung lượng',
  'billing.quota.unlimited': 'Không giới hạn',
  'billing.quota.places': 'Địa điểm',
  'billing.quota.placesHint':
    'Trong tất cả chuyến đi của không gian làm việc này',
  'billing.quota.exhausted.places': 'Đã dùng hết hạn mức địa điểm',
  'billing.quota.over.places': 'Vượt giới hạn địa điểm thêm {value}',
  'billing.quota.noLimit': 'Gói này không có hạn mức',
  'billing.quota.used': 'Đã dùng {quota}',
  'billing.quota.value': '{used} trên {limit}',
  'billing.quota.over.seats': {
    other: 'Vượt {value} chỗ so với hạn mức của gói này',
  },
  'billing.quota.over.trips': {
    other: 'Vượt {value} suất chuyến đi so với hạn mức của gói này',
  },
  'billing.quota.over.storage': 'Vượt {value} so với hạn mức của gói này',
  'billing.quota.exhausted.seats': 'Mọi chỗ trong gói này đã có người',
  'billing.quota.exhausted.trips':
    'Mọi suất chuyến đi của gói này đang dùng hết',
  'billing.quota.exhausted.storage': 'Dung lượng của gói này đã đầy',
  'billing.quota.left': 'còn {value}',

  'billing.plans.title': 'Các gói',
  'billing.plans.description':
    'Đổi gói bất cứ lúc nào. Nâng gói được tính theo ngày; hạ gói đợi tới khi hết kỳ bạn đã trả.',
  'billing.interval.label': 'Chu kỳ thanh toán',
  'billing.interval.monthly': 'Hằng tháng',
  'billing.interval.yearly': 'Hằng năm',
  'billing.plan.free.name': 'Miễn phí',
  'billing.plan.free.tagline': 'Lên kế hoạch cho hai chuyến sắp tới',
  'billing.plan.free.feature.trips':
    'Hai chuyến cùng lúc và tối đa 150 địa điểm',
  'billing.plan.free.feature.itinerary': 'Lịch trình từng ngày và bản đồ',
  'billing.plan.free.feature.lists': 'Danh sách hành lý và ngân sách đơn giản',
  'billing.plan.free.feature.atlas':
    'Bản đồ thế giới ghi lại những nơi bạn từng tới',
  'billing.plan.solo.name': 'Cá nhân',
  'billing.plan.solo.tagline': 'Dành cho người đi tự lo mọi thứ',
  'billing.plan.solo.feature.trips': 'Chuyến đi và địa điểm không giới hạn',
  'billing.plan.solo.feature.modules':
    'Đủ mọi phần lên kế hoạch — đặt chỗ, nhật ký, ngân sách, hành lý',
  'billing.plan.solo.feature.storage': '5 GB cho ảnh và tài liệu',
  'billing.plan.solo.feature.export': 'Xuất PDF và lịch',
  'billing.plan.crew.name': 'Nhóm',
  'billing.plan.crew.tagline': 'Dành cho gia đình, bạn bè và nhóm nhỏ',
  'billing.plan.crew.feature.members':
    'Tối đa mười thành viên, tính tiền theo người',
  'billing.plan.crew.feature.realtime':
    'Cộng tác tức thời với con trỏ hiện sống',
  'billing.plan.crew.feature.everything':
    'Chuyến đi và địa điểm không giới hạn cùng mọi mô-đun',
  'billing.plan.crew.feature.storage':
    'Chỗ chung cho ảnh và giấy tờ của cả nhóm',

  'billing.plan.current': 'Gói hiện tại',
  'billing.plan.currentBadge': 'Đang dùng',
  'billing.plan.popular': 'Được chuộng',
  'billing.plan.switchYearly': 'Đổi sang trả theo năm',
  'billing.plan.switchMonthly': 'Đổi sang trả theo tháng',
  'billing.plan.upgradeTo': 'Nâng lên {plan}',
  'billing.plan.changeTo': 'Đổi sang {plan}',
  'billing.plan.perMemberMonth': '/ thành viên / tháng',
  'billing.plan.perMonth': '/ tháng',
  'billing.plan.alwaysFree': 'Miễn phí mãi, không cần thẻ',
  'billing.plan.billedYearly': 'Tính {amount} mỗi năm',
  'billing.plan.billedMonthly': 'Tính {amount} mỗi tháng',
  'billing.plan.members': 'Thành viên',
  'billing.plan.membersHint': 'Đổi bất cứ lúc nào — tiền tính theo đó.',
  'billing.plan.seatOption': { other: '{value} thành viên' },

  'billing.invoices.number': 'Hóa đơn',
  'billing.invoices.date': 'Ngày',
  'billing.invoices.amount': 'Số tiền',
  'billing.invoices.status': 'Tình trạng',
  'billing.invoice.paid': 'Đã trả',
  'billing.invoice.draft': 'Nháp',
  'billing.invoice.void': 'Vô hiệu',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    'Nhà cung cấp thanh toán đã từ chối yêu cầu đó. Thử lại sau một lát.',
  'billing.failure.reference': 'Mã tham chiếu cho bộ phận hỗ trợ: {reference}',
  'billing.failure.forbidden':
    'Vai trò của bạn không cho phép thao tác này với thanh toán của không gian làm việc. Hãy nhờ chủ sở hữu hoặc quản trị viên.',
  'billing.failure.providerRefused':
    'Polar không chấp nhận thay đổi đó. Hãy so sánh số chỗ với số thành viên, rồi thử lại hoặc dùng cổng thanh toán.',
  'billing.failure.rateLimited':
    'Polar đang bận. Không có gì thay đổi. Hãy thử lại sau một phút.',
  'billing.failure.notConnected':
    'Thanh toán chưa được kết nối trên bản triển khai này nên không có gì thay đổi. Hãy liên hệ bộ phận hỗ trợ.',
  'billing.failure.orderNotInvoiceable':
    'Polar không thể xuất hóa đơn cho đơn hàng này. Nếu thiếu tên hoặc địa chỉ thanh toán, hãy thêm ở cổng thanh toán rồi thử lại; nếu không, hãy liên hệ bộ phận hỗ trợ.',
  'billing.discount.toggle': 'Bạn có mã khuyến mãi?',
  'billing.discount.label': 'Mã khuyến mãi',
  'billing.discount.hint': 'Áp dụng cho gói bạn chọn tiếp theo.',
  'billing.discount.hintCurrent':
    'Áp dụng cho gói hiện tại của bạn, hoặc chọn một gói bên dưới.',
  'billing.discount.applyCurrent': 'Áp dụng cho gói hiện tại',
  'billing.discount.applying': 'Đang áp dụng mã…',
  'billing.discount.invalidFormat': 'Mã gồm 3 đến 64 chữ cái và chữ số.',
  'billing.discount.rejected.invalid':
    'Mã này không hợp lệ. Hãy kiểm tra và thử lại.',
  'billing.discount.rejected.rateLimited':
    'Đã thử quá nhiều mã. Hãy thử lại sau một giờ.',
  'billing.discount.rejected.notApplicable':
    'Mã này không áp dụng cho gói này.',
  'billing.discount.rejected.busy':
    'Hiện không thể kiểm tra mã. Hãy thử lại sau một phút.',
  'billing.discount.nextRenewal':
    'Mã khuyến mãi của bạn có hiệu lực từ kỳ gia hạn tiếp theo.',
  'billing.discount.appliedTitle': 'Đã áp dụng mã khuyến mãi',
  'billing.hero.manage': 'Quản lý thanh toán',
  'billing.hero.manageHint':
    'Thẻ, địa chỉ thanh toán, mã số thuế, biên nhận và việc huỷ đều nằm ở Polar, nơi phát hành hoá đơn.',
  'billing.hero.manageHintNone':
    'Chưa có hồ sơ thanh toán. Chọn một gói trả phí bên dưới sẽ tạo ra một hồ sơ, và từ đó cổng sẽ mở được.',
  'billing.portal.opening': 'Đang mở cổng thanh toán',
  'billing.plan.notApplied': 'Thay đổi đó chưa được áp dụng',
  'billing.plan.cancelInPortal': 'Huỷ trong cổng',
  'billing.plan.seatsOverMax': {
    other:
      'Không gian này có {members} thành viên và {plan} chỉ tính phí tối đa {max}. Hãy bớt {value} thành viên trước khi chuyển.',
  },
  'billing.plan.seatsBelowMembers':
    'Bạn có {members} thành viên. Hãy chọn ít nhất số chỗ đó — Polar từ chối gói đăng ký có ít chỗ hơn số phân công.',
  'billing.orders.title': 'Đơn hàng',
  'billing.orders.description':
    'Mọi đơn hàng của không gian này, mới nhất trước.',
  'billing.orders.receipts': 'Tất cả biên nhận',
  'billing.orders.unavailableTitle': 'Đơn hàng không tải được',
  'billing.orders.unavailableBody':
    'Polar không trả lời kịp cho phần lịch sử. Mọi thứ phía trên vẫn đang cập nhật — thử lại sau một lát, hoặc đọc bản ghi đầy đủ trong cổng thanh toán.',
  'billing.orders.emptyTitle': 'Chưa có đơn hàng',
  'billing.orders.emptyCustomer':
    'Hoá đơn đầu tiên xuất hiện ở đây ngay khi một kỳ thanh toán kết thúc.',
  'billing.orders.emptyNoCustomer':
    'Không gian này chưa từng bị thu phí. Chọn một gói trả phí và hoá đơn sẽ dồn về đây.',
  'billing.orders.tableLabel': 'Lịch sử đơn hàng',
  'billing.orders.document': 'Tài liệu',
  'billing.orders.dateUnknown': 'Không rõ ngày',
  'billing.order.pending': 'Đang chờ',
  'billing.order.refunded': 'Đã hoàn tiền',
  'billing.order.partiallyRefunded': 'Đã hoàn một phần',
  'billing.order.noInvoiceDraft':
    'Chưa có hoá đơn khi đơn hàng còn là bản nháp',
  'billing.order.preparing': 'Đang chuẩn bị',
  'billing.order.renderingHint':
    'Polar vẫn đang tạo hoá đơn {number}. Bản tải về sẽ trở lại sau vài giây.',
  'billing.order.fetching': 'Đang lấy hoá đơn',
  'billing.order.generating': 'Polar đang chuẩn bị hoá đơn',
  'billing.order.pdfLabel': 'Hoá đơn {number} dạng PDF',
  'billing.order.stillWritingTitle': 'Polar vẫn đang viết hoá đơn đó',
  'billing.order.stillWritingBody':
    'Hoá đơn {number} đang được tạo. Bản tải về sẽ tự trở lại sau vài giây.',
  'billing.order.openFailed': 'Hoá đơn đó không mở được',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': 'Tài khoản',
  'passkeys.page.title': 'Khóa truy cập',
  'passkeys.page.description':
    'Khóa truy cập cho phép bạn đăng nhập bằng vân tay, khuôn mặt hoặc khóa bảo mật mà không phải gõ gì.',
  'passkeys.page.back': 'Quay lại bảo mật',
  'passkeys.list.label': 'Khóa truy cập của bạn',
  'passkeys.add.action': 'Thêm khóa truy cập',
  'passkeys.add.loading': 'Đang chờ thiết bị của bạn',
  'passkeys.add.added': 'Đã thêm khóa truy cập',
  'passkeys.add.dismissed': 'Chưa có khóa truy cập nào được thêm',
  'passkeys.add.exists':
    'Thiết bị này đã có khóa truy cập cho tài khoản của bạn',
  'passkeys.add.failed': 'Chưa thêm được khóa truy cập. Hãy thử lại.',
  'passkeys.add.stale':
    'Để an toàn, việc quản lý khóa truy cập yêu cầu bạn đã đăng nhập gần đây. Nếu chọn “Đăng nhập lại”, bạn sẽ bị đăng xuất trước, rồi được chuyển đến trang đăng nhập.',
  'passkeys.error.sessionEnded':
    'Phiên của bạn đã kết thúc. Hãy đăng nhập lại để tiếp tục quản lý khóa truy cập.',
  'passkeys.signInAgain': 'Đăng nhập lại',
  'passkeys.add.limit':
    'Bạn đã đạt giới hạn {value} khóa truy cập. Hãy xóa một khóa để thêm khóa khác.',
  'passkeys.add.unsupported':
    'Trình duyệt này không tạo được khóa truy cập. Hãy thử trình duyệt hoặc thiết bị khác.',
  'passkeys.empty.title': 'Chưa có khóa truy cập nào',
  'passkeys.empty.body':
    'Thêm một khóa và bạn có thể đăng nhập bằng vân tay, khuôn mặt hoặc khóa bảo mật mà không phải gõ gì.',
  'passkeys.row.fallbackName': 'Khóa truy cập · thêm ngày {date}',
  'passkeys.row.added': 'Thêm ngày {date}',
  'passkeys.row.lastUsed': 'Dùng lần cuối {date}',
  'passkeys.row.neverUsed': 'Chưa dùng để đăng nhập',
  'passkeys.badge.synced': 'Đã đồng bộ',
  'passkeys.badge.singleDevice': 'Chỉ trên một thiết bị',
  'passkeys.error.title': 'Không tải được khóa truy cập của bạn',
  'passkeys.error.retry': 'Thử lại',
  'passkeys.error.rateLimited': 'Thử quá nhiều lần. Hãy thử lại sau vài phút.',
  'passkeys.error.generic': 'Hãy kiểm tra kết nối rồi thử lại.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': 'Đổi tên {name}',
  'passkeys.rename.fieldLabel': 'Đặt tên cho khóa truy cập này',
  'passkeys.rename.placeholder': 'Đặt tên, ví dụ Điện thoại công việc',
  'passkeys.rename.saving': 'Đang lưu tên',
  'passkeys.rename.saved': 'Đã lưu tên',
  'passkeys.rename.cancel': 'Hủy',
  'passkeys.rename.save': 'Lưu',
  'passkeys.rename.failed': 'Tên chưa được lưu. Hãy thử lại.',
  'passkeys.rename.missing':
    'Tên chưa được lưu. Hãy tải lại trang và kiểm tra danh sách khóa truy cập.',
  'passkeys.rename.unknown':
    'Không thể xác nhận đã lưu. Tải lại trang và kiểm tra danh sách khóa truy cập.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': 'Xóa {name}',
  'passkeys.delete.title': 'Xóa khóa truy cập này?',
  'passkeys.delete.body':
    'Bạn sẽ không thể đăng nhập vào tài khoản này bằng {name} nữa.',
  'passkeys.delete.password': 'Mật khẩu',
  'passkeys.delete.passwordHint': 'Nhập mật khẩu của bạn để xác nhận.',
  'passkeys.delete.unnamed': 'khóa truy cập chưa đặt tên này',
  'passkeys.delete.savedEntry':
    'Mục đã lưu có thể vẫn còn trên thiết bị hoặc trong trình quản lý mật khẩu của bạn.',
  'passkeys.delete.confirmOnly':
    'Bạn vẫn có thể dùng các phương thức đăng nhập khác đã thiết lập. Để xóa khóa truy cập, bạn cần đăng nhập gần đây. Nếu phiên đã cũ, bạn cần đăng nhập lại.',
  'passkeys.delete.impersonated':
    'Bạn không thể xóa khóa truy cập khi đang thao tác thay mặt một tài khoản khác.',
  'passkeys.delete.refreshed':
    'Khóa truy cập đó không khả dụng. Danh sách đã được làm mới.',
  'passkeys.delete.unknown':
    'Không thể xác nhận việc xóa. Danh sách khóa truy cập đã được làm mới.',
  'passkeys.delete.confirm': 'Xóa khóa truy cập',
  'passkeys.delete.cancel': 'Hủy',
  'passkeys.delete.wrongPassword': 'Mật khẩu này không đúng.',
  'passkeys.delete.stale':
    'Để an toàn, việc xóa khóa truy cập yêu cầu bạn đã đăng nhập gần đây. Nếu chọn “Đăng nhập lại”, bạn sẽ bị đăng xuất trước, rồi được chuyển đến trang đăng nhập.',
  'passkeys.delete.removed': 'Đã xóa khóa truy cập',
  'passkeys.delete.failed': 'Chưa xóa được khóa truy cập. Hãy thử lại.',
  'passkeys.delete.removing': 'Đang xóa khóa truy cập',
  'passkeys.delete.passwordRequired':
    'Hãy nhập mật khẩu của bạn để xóa khóa truy cập này.',
  'workspace.departure.leave': 'Rời không gian làm việc',
  'workspace.departure.remove': 'Xóa thành viên',
  'workspace.departure.title': 'Chấm dứt tư cách thành viên tại {workspace}?',
  'workspace.departure.body':
    '{name} sẽ mất quyền truy cập vào {workspace}. Tài khoản cùng các chuyến đi và hồ sơ chi phí được lưu giữ vẫn sẽ còn.',
  'workspace.departure.cancel': 'Hủy',
  'workspace.departure.pending': 'Đang chấm dứt tư cách thành viên…',
  'workspace.departure.lastOwner':
    'Chỉ định một thành viên khác làm chủ sở hữu trước khi rời đi hoặc xóa chủ sở hữu này.',
  'workspace.departure.notPermitted':
    'Vai trò hiện tại của bạn không thể xóa thành viên này. Hãy làm mới danh sách thành viên trước khi thử lại.',
  'workspace.departure.notFound':
    'Người này không còn là thành viên của không gian làm việc này.',
  'workspace.departure.impersonated':
    'Dừng mạo danh trước khi thay đổi tư cách thành viên của không gian làm việc.',
  'workspace.departure.failed':
    'Không thể xác nhận kết quả. Hãy tải lại không gian làm việc trước khi thử lại.',
  'workspace.departure.removed': 'Đã xóa thành viên',
  'workspace.departure.reload': 'Tải lại không gian làm việc',
  'workspace.departure.activationFailed':
    'Bạn đã rời không gian làm việc này. Mở không gian tiếp theo để tiếp tục.',
  'workspace.departure.recover': 'Mở không gian tiếp theo',
  'twoFactor.back': 'Quay lại bảo mật',
  'twoFactor.title': 'Xác thực hai yếu tố',
  'twoFactor.description':
    'Thêm bước thứ hai khi đăng nhập bằng email và mật khẩu.',
  'twoFactor.error': 'Không thể tải cài đặt hai yếu tố.',
  'twoFactor.steps.label': 'Thiết lập hai yếu tố',
  'twoFactor.steps.password': 'Xác nhận danh tính của bạn',
  'twoFactor.steps.key': 'Thêm vào ứng dụng xác thực',
  'twoFactor.steps.confirm': 'Nhập mã',
  'twoFactor.steps.state.done': 'Đã xong',
  'twoFactor.steps.state.current': 'Bước hiện tại',
  'twoFactor.steps.state.todo': 'Chưa bắt đầu',
  'twoFactor.password.label': 'Mật khẩu của bạn',
  'twoFactor.password.hint':
    'Chúng tôi hỏi lại trước khi đổi cách bạn đăng nhập.',
  'twoFactor.password.submit': 'Tiếp tục',
  'twoFactor.password.pending': 'Đang thiết lập',
  'twoFactor.password.invalid': 'Mật khẩu này không đúng.',
  'twoFactor.key.intro':
    'Thêm khóa mới này vào ứng dụng xác thực, rồi xác nhận mã. Phương thức đăng nhập hiện tại không thay đổi cho đến khi xác nhận.',
  'twoFactor.key.matrixLabel':
    'Mã thiết lập. Khóa này cũng có sẵn dưới dạng văn bản',
  'twoFactor.key.matrixFailed':
    'Không thể tạo mã cho khóa này. Hãy nhập khóa thiết lập vào ứng dụng của bạn.',
  'twoFactor.key.label': 'Khóa thiết lập',
  'twoFactor.key.copy': 'Sao chép khóa',
  'twoFactor.key.copied': 'Đã sao chép khóa',
  'twoFactor.key.copyFailed':
    'Trình duyệt không thể sao chép khóa. Hãy chọn và sao chép thủ công.',
  'twoFactor.key.open': 'Mở trong ứng dụng xác thực',
  'twoFactor.key.startOver': 'Bắt đầu lại',
  'twoFactor.key.startOverHint':
    'Hủy thiết lập này không thay đổi phương thức đăng nhập hiện tại.',
  'twoFactor.key.next': 'Tôi đã thêm',
  'twoFactor.code.label': 'Mã từ ứng dụng',
  'twoFactor.code.submit': 'Bật hai yếu tố',
  'twoFactor.code.pending': 'Đang kiểm tra',
  'twoFactor.code.invalid':
    'Mã không khớp. Kiểm tra giờ trên điện thoại và nhập mã mới nhất trong ứng dụng.',
  'twoFactor.rateLimited.title': 'Quá nhiều lần thử trong thời gian ngắn',
  'twoFactor.rateLimited.password':
    'Chờ đến khi thao tác này khả dụng trở lại rồi thử lại. Nội dung bạn đã nhập vẫn được giữ.',
  'twoFactor.rateLimited.code':
    'Chờ đến khi thao tác này khả dụng trở lại rồi thử lại. Nội dung bạn đã nhập vẫn được giữ.',
  'twoFactor.codes.title': 'Mã dự phòng của bạn',
  'twoFactor.codes.body':
    'Mỗi mã dùng được một lần nếu bạn mất điện thoại. Mã chỉ hiển thị lúc này, nên hãy cất ở nơi an toàn.',
  'twoFactor.codes.copyAll': 'Sao chép tất cả',
  'twoFactor.codes.copied': 'Đã sao chép mã dự phòng',
  'twoFactor.codes.download': 'Tải xuống dưới dạng tệp văn bản',
  'twoFactor.codes.copyFailed':
    'Trình duyệt không thể sao chép mã. Hãy chọn và sao chép thủ công.',
  'twoFactor.codes.stored': 'Tôi đã lưu các mã dự phòng này',
  'twoFactor.codes.done': 'Hoàn tất',
  'twoFactor.codes.gate': 'Đánh dấu ô để tiếp tục.',
  'twoFactor.codes.lost':
    'Nếu rời trang này trước, bạn có thể tạo bộ mã mới tại đây. Bộ cũ sẽ ngừng hoạt động.',
  'twoFactor.codes.leave.title': 'Rời đi mà chưa lưu mã?',
  'twoFactor.codes.leave.body':
    'Mã dự phòng chỉ hiển thị một lần. Nếu rời đi bây giờ, bạn có thể tạo bộ mới tại đây. Bộ cũ sẽ ngừng hoạt động.',
  'twoFactor.codes.leave.stay': 'Ở lại đây',
  'twoFactor.codes.leave.go': 'Rời đi',
  'twoFactor.on.title': 'Hai yếu tố đang bật',
  'twoFactor.codes.remaining': {
    other: 'Còn {value} mã dự phòng',
  },
  'twoFactor.codes.none':
    'Bạn không còn mã dự phòng nào. Hãy tạo bộ mới khi bạn vẫn dùng được ứng dụng xác thực.',
  'twoFactor.codes.failed':
    'Chúng tôi không kiểm tra được mã dự phòng của bạn. Hãy thử lại.',
  'twoFactor.codes.checking': 'Đang kiểm tra mã dự phòng của bạn',
  'twoFactor.codes.generate': 'Tạo mã dự phòng mới',
  'twoFactor.codes.stale':
    'Đăng nhập lại để xem bạn còn bao nhiêu mã dự phòng.',
  'twoFactor.on.badge': 'Đang bật',
  'twoFactor.on.body':
    'Chúng tôi yêu cầu mã trong ứng dụng khi bạn đăng nhập bằng email và mật khẩu, trừ khi bạn tin cậy trình duyệt này. Đăng nhập bằng Google, Apple hoặc khóa truy cập không yêu cầu mã.',
  'twoFactor.replace.action': 'Thay mã dự phòng',
  'twoFactor.replace.title': 'Thay mã dự phòng của bạn?',
  'twoFactor.replace.body':
    'Bạn sẽ nhận bộ mới. Bộ hiện tại ngừng hoạt động ngay khi bạn tiếp tục.',
  'twoFactor.replace.confirm': 'Thay thế',
  'twoFactor.replace.pending': 'Đang thay thế',
  'twoFactor.nopassword.title': 'Đặt mật khẩu trước',
  'twoFactor.nopassword.body':
    'Hai yếu tố cần mật khẩu cho tài khoản này. Trang tiếp theo yêu cầu email và gửi liên kết đặt mật khẩu. Việc đặt mật khẩu đăng xuất bạn ở mọi nơi. Đăng nhập lại rồi quay lại đây.',
  'twoFactor.nopassword.action': 'Đặt mật khẩu',
  'twoFactor.setup.pending': 'Đang kiểm tra',
  'twoFactor.off.action': 'Tắt xác thực hai yếu tố',
  'twoFactor.off.title': 'Tắt xác thực hai yếu tố?',
  'twoFactor.off.body':
    'Bất kỳ ai biết mật khẩu của bạn sẽ có thể đăng nhập mà không cần mã.',
  'twoFactor.off.confirm': 'Tắt',
  'twoFactor.off.pending': 'Đang tắt',
  'twoFactor.off.cancel': 'Giữ bật',
  'security.other.label': 'Đăng xuất các thiết bị khác',
  'security.other.description':
    'Các thiết bị khác phải đăng nhập lại. Kết nối sẽ đóng bất đồng bộ; trình duyệt tin cậy, Google, Apple và khóa truy cập vẫn dùng được.',
  'security.other.committed':
    'Các thiết bị khác đã đăng xuất. Thiết bị này vẫn đăng nhập.',
  'security.other.refused':
    'Thao tác này không thay đổi gì. Hãy đăng nhập lại rồi xác nhận trong vòng năm phút.',
  'security.other.unknown':
    'Chưa rõ kết quả. Hãy kiểm tra trạng thái trước khi bắt đầu thao tác khác.',
  'security.other.pending':
    'Các phiên khác đã bị thu hồi. Kết nối có thể cần thêm thời gian để đóng.',
  'security.other.check': 'Kiểm tra trạng thái',
  'twoFactor.security.effect':
    'Thay đổi này đăng xuất các thiết bị khác và xóa sự tin cậy trình duyệt trước đó. Thiết bị này nhận một phiên mới.',
  'twoFactor.security.currentStep':
    'Dùng mã hiện tại từ ứng dụng xác thực. Hãy đợi mã mới nếu bạn đã dùng mã này để thay đổi bảo mật.',
  'twoFactor.security.invalidProof':
    'Mã không hợp lệ hoặc đã được dùng. Nhập mã xác thực mới hoặc mã dự phòng chưa dùng.',
  'twoFactor.security.replace': 'Thay ứng dụng xác thực',
  'twoFactor.security.codesLost':
    'Thay đổi đã hoàn tất nhưng không thể hiển thị lại các mã dự phòng mới. Đăng nhập lại để kiểm tra cài đặt.',
  'twoFactor.security.changed': 'Cài đặt bảo mật của bạn đã thay đổi.',
  'twoFactor.security.fresh':
    'Đăng nhập lại rồi xác nhận thay đổi bảo mật này trong vòng năm phút.',
  'twoFactor.security.expired':
    'Thiết lập đã hết hạn. Bắt đầu lại; ứng dụng xác thực đang dùng không thay đổi.',
  'twoFactor.security.stale':
    'Trạng thái bảo mật đã thay đổi. Tải lại trước khi thực hiện thay đổi khác.',
  'twoFactor.security.upgrade':
    'Làm mới trang để sử dụng các bước kiểm tra bảo mật mới.',
  'twoFactor.security.unavailable':
    'Hiện không thể thay đổi bảo mật. Tải lại để kiểm tra lần nữa.',
  'workspace.delete.email.deleted': 'Đã xóa không gian làm việc',
  'workspace.delete.email.receipt':
    '{name} đã bị xóa vĩnh viễn. Tài khoản của bạn vẫn hoạt động.',
  'workspace.delete.email.refused':
    'Yêu cầu xóa không gian làm việc bị từ chối',
  'workspace.delete.email.refusal': 'Không thể xóa {name}. {reason}',
  'workspace.delete.email.billing-unavailable':
    'Không thể xác minh thông tin thanh toán. Vui lòng thử lại.',
  'workspace.delete.email.live-subscription':
    'Gói đăng ký còn hiệu lực ngăn việc xóa.',
  'workspace.delete.email.has-other-members':
    'Vẫn còn thành viên khác trong không gian làm việc này.',
  'workspace.delete.email.footer':
    'Bạn đã yêu cầu xóa không gian làm việc này.',

  'taxonomy.title': 'Danh mục địa điểm',
  'taxonomy.description': 'Sắp xếp các địa điểm trong không gian làm việc này.',
  'taxonomy.addCategory': 'Thêm danh mục',
  'taxonomy.readOnly':
    'Chủ sở hữu và quản trị viên không gian có thể quản lý danh mục.',
  'taxonomy.empty': 'Chưa có danh mục. Địa điểm có thể để chưa phân loại.',
  'taxonomy.placeCount': 'Địa điểm: {count}',
  'taxonomy.moveUp': 'Di chuyển {name} lên',
  'taxonomy.moveDown': 'Di chuyển {name} xuống',
  'taxonomy.rename': 'Đổi tên {name}',
  'taxonomy.delete': 'Xóa {name}',
  'taxonomy.deleteTitle': 'Xóa danh mục {name}?',
  'taxonomy.deleteImpact': 'Địa điểm sẽ không còn danh mục: {count}.',
  'taxonomy.deletePreserves':
    'Các địa điểm sẽ được giữ lại. Số lượng có thể thay đổi khi người khác chỉnh sửa. Các địa điểm đã lưu dùng danh mục này cũng sẽ chưa được phân loại.',
  'taxonomy.loadFailed': 'Không thể tải danh mục. Hãy thử lại.',
  'taxonomy.unknownOutcome': 'Đang kiểm tra xem thay đổi đã được lưu chưa.',
  'taxonomy.reconcileFailed':
    'Không thể xác nhận trạng thái đã lưu. Tải lại trước khi thử lại.',
  'taxonomy.stale':
    'Danh mục đã thay đổi khi bạn chỉnh sửa. Kiểm tra danh sách mới nhất.',
  'taxonomy.permissionChanged':
    'Quyền trong không gian của bạn đã thay đổi. Bạn vẫn có thể xem danh mục.',
  'taxonomy.usage': 'Đã dùng {used} trên {limit} chỗ cho danh mục và thẻ',
  'taxonomy.unlimited':
    'Chỗ đã dùng cho danh mục và thẻ: {used}. Không giới hạn.',
  'taxonomy.limitReached':
    'Đã đạt giới hạn danh mục và thẻ. Xóa mục không dùng trước khi thêm mục mới.',
  'taxonomy.moved': 'Đã di chuyển {name}.',
  'taxonomy.saved': 'Đã lưu danh mục.',
  'taxonomy.deleted': 'Đã xóa danh mục. Các địa điểm được giữ lại.',
  'taxonomy.reload': 'Tải lại',
  'taxonomy.review':
    'Kiểm tra danh sách mới nhất trước khi thử lại. Bản nháp được giữ lại.',
  'taxonomy.colourInvalid': 'Nhập màu thập lục phân, chẳng hạn #3b82f6.',
  'taxonomy.categoryRemoved':
    'Danh mục này đã bị xóa. Chọn danh mục khác hoặc để địa điểm chưa phân loại.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': 'Cẩm nang',
  'help.eyebrow': 'Cẩm nang',
  'help.title': 'Cách dùng planned.travel',
  'help.description':
    'Các màn hình liên kết với nhau ra sao, giải thích dễ hiểu.',
  'help.search.label': 'Tìm bài viết theo tiêu đề',
  'help.search.placeholder': 'Tìm theo tiêu đề',
  'help.search.count': { other: '{count} bài viết' },
  'help.search.clear': 'Xóa tìm kiếm',
  'help.empty.title': 'Không có kết quả phù hợp',
  'help.empty.body':
    'Thử một từ ngắn hơn, hoặc xóa tìm kiếm để xem mọi bài viết.',
  'help.contents': 'Mục lục',
  'help.contents.label': 'Mục lục cẩm nang',
  'help.next': 'Tiếp theo: {title}',
  'help.anchor.copy': 'Sao chép liên kết đến mục {section}',
  'help.anchor.copied': 'Đã sao chép liên kết',
  'help.anchor.failed':
    'Không sao chép được liên kết. Thanh địa chỉ hiện đã trỏ đến mục này.',
  'help.notFound.title': 'Bài viết đó không tồn tại',
  'help.notFound.body':
    'Liên kết có thể đã cũ hoặc gõ sai. Cẩm nang có danh sách mới nhất.',
  'help.notFound.back': 'Quay lại cẩm nang',
  'help.error': 'Chưa tải được cẩm nang',
  'help.article.getting-started.title': 'Bắt đầu',
  'help.article.getting-started.summary':
    'Không gian làm việc, chuyến đi đầu tiên và vị trí của mọi thứ.',
  'help.article.getting-started.intro':
    'planned.travel gom cả chuyến đi vào một nơi: các ngày, đặt chỗ, hành lý và tiền bạc.',
  'help.article.getting-started.workspace.heading':
    'Không gian làm việc và chuyến đi của bạn',
  'help.article.getting-started.workspace.body':
    'Mọi thứ bạn lên kế hoạch đều nằm trong một không gian làm việc, và mỗi chuyến đi chỉ thuộc về đúng một không gian. Chuyến đi mới chỉ hiển thị với thành viên của nó cho đến khi chế độ hiển thị được thay đổi.',
  'help.article.getting-started.workspace.switch':
    'Mỗi lúc bạn làm việc trong một không gian. Menu tài khoản liệt kê các không gian bạn tham gia, để bạn chuyển qua lại hoặc tạo thêm.',
  'help.article.getting-started.trip.heading': 'Bắt đầu một chuyến đi',
  'help.article.getting-started.trip.open.title': 'Mở các chuyến đi của bạn',
  'help.article.getting-started.trip.open.detail':
    'Chọn Chuyến đi của tôi trên thanh điều hướng, rồi chọn Tất cả chuyến đi. Nếu bạn chưa có chuyến nào, màn hình đầu tiên sẽ gợi ý tạo một chuyến.',
  'help.article.getting-started.trip.new.title': 'Chọn Chuyến đi mới',
  'help.article.getting-started.trip.new.detail':
    'Đặt tên cho chuyến đi. Chỉ cần vậy thôi: điểm đến, ngày và tiền tệ của ngân sách có thể để sau.',
  'help.article.getting-started.trip.create.title': 'Tạo chuyến đi',
  'help.article.getting-started.trip.create.detail':
    'Chọn Tạo chuyến đi. Nếu bạn đã nhập ngày, lịch trình từng ngày sẽ được dựng theo đó.',
  'help.article.getting-started.trip.undated.title': 'Chưa có ngày?',
  'help.article.getting-started.trip.undated.body':
    'Chuyến đi chưa có ngày vẫn có các ngày được đánh số, nên bạn có thể lên kế hoạch trước khi đặt bất cứ thứ gì.',
  'help.article.getting-started.around.heading': 'Làm quen với giao diện',
  'help.article.getting-started.around.body':
    'Bốn mục luôn có trên thanh điều hướng, nằm ở đầu màn hình rộng và ở cuối màn hình điện thoại:',
  'help.article.getting-started.around.trips':
    'Chuyến đi của tôi: những gì sắp tới và mọi chuyến đi bạn đang lên kế hoạch.',
  'help.article.getting-started.around.vacay':
    'Kỳ nghỉ: những ngày bạn đi vắng, đặt cạnh ngày của mọi người.',
  'help.article.getting-started.around.atlas':
    'Bản đồ thế giới: bản đồ các quốc gia bạn đã đến.',
  'help.article.getting-started.around.journey':
    'Nhật ký: nhật ký du lịch tạo từ các chuyến đi của bạn.',
  'help.article.getting-started.around.tabs':
    'Bên trong một chuyến đi có các thẻ Lịch trình, Di chuyển, Đặt chỗ, Danh sách, Chi phí, Tệp và Cùng nhau.',
  'help.article.getting-started.around.menu':
    'Menu tài khoản, mở từ ảnh của bạn, chứa Cài đặt, Gói và thanh toán và cẩm nang này.',
  'help.article.getting-started.next.heading': 'Xem tiếp',
  'help.article.getting-started.next.trips.label': 'Chuyến đi của bạn',
  'help.article.getting-started.next.trips.description':
    'Xem mọi chuyến đi, hoặc bắt đầu chuyến mới.',
  'help.article.getting-started.next.settings.label': 'Cài đặt',
  'help.article.getting-started.next.settings.description':
    'Hồ sơ, ngôn ngữ, giao diện và thông báo của bạn.',
  'help.article.planning-a-trip-day-by-day.title':
    'Lên kế hoạch chuyến đi theo từng ngày',
  'help.article.planning-a-trip-day-by-day.summary':
    'Thêm địa điểm, xếp chúng vào ngày và giữ ghi chú cùng các chặng di chuyển bên cạnh.',
  'help.article.planning-a-trip-day-by-day.intro':
    'Thẻ Lịch trình của chuyến đi trình bày từng ngày một, bên cạnh bản đồ và bảng các địa điểm bạn đã thu thập.',
  'help.article.planning-a-trip-day-by-day.days.heading': 'Ngày và điểm dừng',
  'help.article.planning-a-trip-day-by-day.days.body':
    'Mỗi ngày có một danh sách theo đúng thứ tự bạn sẽ thực hiện: điểm dừng, ghi chú và chặng di chuyển. Điểm dừng là địa điểm bạn đã xếp vào một ngày.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    'Địa điểm chưa có ngày sẽ chờ trong bảng Địa điểm cho đến khi bạn chọn ngày cho nó.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    'Ai có thể thay đổi lịch trình',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    'Chủ chuyến đi và người chỉnh sửa có thể thay đổi. Những người khác chỉ có thể xem, và chuyến đi đã lưu trữ thì chỉ đọc.',
  'help.article.planning-a-trip-day-by-day.add.heading': 'Thêm địa điểm',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    'Chọn Thêm địa điểm',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    'Một biểu mẫu cho địa điểm mới sẽ mở ra.',
  'help.article.planning-a-trip-day-by-day.add.name.title': 'Đặt tên',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    'Chỉ cần tên là đủ để bắt đầu. Bạn có thể đặt vị trí sau.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    'Chọn ngày, hoặc để chưa lên kế hoạch',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    'Nếu chọn ngày, địa điểm trở thành điểm dừng trong ngày đó. Nếu không, nó vẫn nằm trong bảng Địa điểm.',
  'help.article.planning-a-trip-day-by-day.add.map':
    'Nếu muốn bắt đầu từ bản đồ, hãy mở menu bên cạnh Thêm địa điểm, chọn Đặt lên bản đồ rồi chọn vị trí.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    'Di chuyển mục giữa các ngày',
  'help.article.planning-a-trip-day-by-day.move.drag':
    'Kéo điểm dừng hoặc ghi chú bằng tay cầm để sắp xếp lại hoặc chuyển sang ngày khác. Menu của điểm dừng cũng có Chuyển sang ngày khác và Đưa về chưa lên kế hoạch.',
  'help.article.planning-a-trip-day-by-day.move.once':
    'Mỗi địa điểm chỉ xuất hiện một lần trong một ngày, và ghi chú luôn thuộc về một ngày.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    'Khi tay cầm sắp xếp đang được chọn: nhấc mục lên, di chuyển bằng các phím mũi tên, rồi nhấn lần nữa để thả. Phím Escape đưa mục về chỗ cũ.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    'Điểm dừng có giờ',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    'Nếu vị trí mới mâu thuẫn với giờ của một mục, bạn sẽ được hỏi trước. Việc di chuyển sẽ xóa giờ đó.',
  'help.article.planning-a-trip-day-by-day.notes.heading': 'Ghi chú',
  'help.article.planning-a-trip-day-by-day.notes.body':
    'Chọn Thêm ghi chú trong một ngày cho những gì không phải địa điểm, chẳng hạn lời nhắc đi lấy vé.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    'Ngày chỉ hiển thị một dòng của ghi chú. Bạn có thể thêm chi tiết dài hơn, giờ và biểu tượng.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    'Đặt chỗ và di chuyển trong ngày',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    'Chọn một ngày để xem chung nơi lưu trú, ghi chú và đặt chỗ của ngày đó. Bạn có thể thêm nơi lưu trú từ đó.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    'Các chặng bạn thêm ở thẻ Di chuyển sẽ hiện vào những ngày chúng diễn ra. Ngày của một chặng được lấy từ ngày giờ của nó, nên hãy thay đổi ở thẻ đó.',
  'help.article.getting-started.next.planning.label':
    'Lên kế hoạch chuyến đi theo từng ngày',
  'help.article.getting-started.next.planning.description':
    'Thêm địa điểm, sắp xếp các ngày và lưu ghi chú.',
  'help.article.money-and-who-owes-what.title': 'Tiền bạc và ai nợ ai',
  'help.article.money-and-who-owes-what.summary':
    'Ghi lại chi phí chuyến đi, chia ra và xem ai nợ ai.',
  'help.article.money-and-who-owes-what.intro':
    'Mở một chuyến đi và chọn Chi phí. Ở đó có các khoản chi của chuyến đi, cùng số tiền mỗi người nợ và được nhận lại.',
  'help.article.money-and-who-owes-what.expense.heading': 'Ghi một khoản chi',
  'help.article.money-and-who-owes-what.expense.add.title':
    'Chọn Thêm khoản chi',
  'help.article.money-and-who-owes-what.expense.add.detail':
    'Nút này ở đầu thẻ Chi phí.',
  'help.article.money-and-who-owes-what.expense.what.title':
    'Ghi rõ chi cho việc gì',
  'help.article.money-and-who-owes-what.expense.what.detail':
    'Đặt tên và nhập số tiền. Bạn cũng có thể chọn danh mục, ngày và thêm ghi chú.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    'Chọn người đã trả',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    'Mục Người trả ban đầu là Chưa có ai. Hãy chọn người đã trả để những người khác nợ người đó, rồi chọn Thêm khoản chi.',
  'help.article.money-and-who-owes-what.expense.change':
    'Bạn có thể sửa hoặc xóa một khoản chi ngay trên dòng của nó. Đã xóa thì không hoàn tác được.',
  'help.article.money-and-who-owes-what.split.heading': 'Chia khoản chi',
  'help.article.money-and-who-owes-what.split.body':
    'Khoản chi mới được chia đều cho mọi người trong chuyến đi. Bỏ chọn người không liên quan, hoặc chọn cách chia khác.',
  'help.article.money-and-who-owes-what.split.equal':
    'Chia đều: mọi người được tính đều trả như nhau.',
  'help.article.money-and-who-owes-what.split.exact':
    'Đúng số tiền: bạn nhập số mỗi người nợ, và tổng phải khớp với số tiền của khoản chi.',
  'help.article.money-and-who-owes-what.split.shares':
    'Phần: bạn chia theo trọng số, ví dụ 2 phần cho một cặp đôi và 1 phần cho mỗi người còn lại.',
  'help.article.money-and-who-owes-what.split.percent':
    'Phần trăm: bạn gán tỷ lệ cho từng người, và tổng phải bằng 100.',
  'help.article.money-and-who-owes-what.currency.heading': 'Tiền tệ',
  'help.article.money-and-who-owes-what.currency.budget':
    'Mỗi chuyến đi có một tiền tệ ngân sách, được chọn khi tạo chuyến đi. Tổng và số dư tính bằng tiền tệ đó.',
  'help.article.money-and-who-owes-what.currency.receipt':
    'Nếu bạn trả bằng tiền tệ khác, hãy chọn nó trong khoản chi và nhập số tiền quy ra tiền tệ ngân sách theo sao kê của bạn. Cả hai số tiền được lưu, và tỷ giá giữa chúng không đổi khi tỷ giá thị trường thay đổi. Nếu chuyến đi đã có tỷ giá cho tiền tệ đó, biểu mẫu sẽ gợi ý một số tiền mà bạn có thể sửa.',
  'help.article.money-and-who-owes-what.currency.display':
    'Tiền tệ hiển thị thêm một con số ước chừng bằng tiền tệ bạn chọn, chỉ dành cho bạn. Con số không có tỷ giá được ghi lại sẽ được đánh dấu Chưa quy đổi.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    'Đổi tiền tệ của ngân sách',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    'Chỉ chủ chuyến đi làm được việc này, từ thẻ Chi phí. Chủ chuyến đi xác nhận một tỷ giá, rồi tổng và số dư được quy đổi theo tỷ giá đó.',
  'help.article.money-and-who-owes-what.settle.heading': 'Thanh toán cho nhau',
  'help.article.money-and-who-owes-what.settle.body':
    'Quyết toán gợi ý ai nên trả cho ai để mọi người hết nợ. Số dư cho biết tình hình của từng người.',
  'help.article.money-and-who-owes-what.settle.record':
    'Khi ai đó đã trả, chọn Quyết toán bên cạnh gợi ý, kiểm tra thông tin rồi ghi lại khoản trả. Với khoản trả khác, chọn Thêm khoản trả.',
  'help.article.money-and-who-owes-what.settle.fix':
    'Không thể sửa một khoản trả. Nếu sai, hãy xóa và ghi lại.',
  'help.article.money-and-who-owes-what.settle.money.title':
    'Không có tiền nào được chuyển',
  'help.article.money-and-who-owes-what.settle.money.body':
    'Ghi một khoản trả chỉ cập nhật số dư. Bạn tự chuyển tiền, ví dụ qua ngân hàng hoặc bằng tiền mặt.',
  'help.article.money-and-who-owes-what.roles.heading': 'Ai được sửa chi phí',
  'help.article.money-and-who-owes-what.roles.write':
    'Chủ và người chỉnh sửa chuyến đi có thể thêm, sửa, xóa khoản chi và ghi khoản trả.',
  'help.article.money-and-who-owes-what.roles.read':
    'Người xem, và thành viên không gian làm việc xem được chuyến đi mà không tham gia, có thể đọc chi phí nhưng không sửa được. Với chuyến đi đã lưu trữ, không ai sửa được cho đến khi khôi phục.',
  'help.article.getting-started.next.money.label': 'Tiền bạc và ai nợ ai',
  'help.article.getting-started.next.money.description':
    'Ghi chi phí, chia ra và thanh toán cho nhau.',
  'help.article.packing-lists.title': 'Danh sách hành lý',
  'help.article.packing-lists.summary':
    'Lập danh sách hành lý và việc cần làm, đánh dấu và sao chép chuyến đi.',
  'help.article.packing-lists.intro':
    'Mở một chuyến đi và chọn Danh sách. Danh sách hành lý và việc cần làm của chuyến đi nằm ở đó.',
  'help.article.packing-lists.packs.heading': 'Hành lý và việc cần làm',
  'help.article.packing-lists.packs.add.title': 'Chọn Danh sách mới',
  'help.article.packing-lists.packs.add.detail': 'Nút nằm ở đầu thẻ Danh sách.',
  'help.article.packing-lists.packs.shape.title':
    'Xác định danh sách dùng để làm gì',
  'help.article.packing-lists.packs.shape.detail':
    'Đặt tên và chọn loại: Xếp hành lý, Việc cần làm, Mua sắm hoặc Giấy tờ. Ở mục Thuộc về, giữ Mọi người trong chuyến đi hoặc chọn một người.',
  'help.article.packing-lists.packs.items.title': 'Thêm các mục',
  'help.article.packing-lists.packs.items.detail':
    'Nhập một mục vào ô dưới danh sách rồi nhấn Enter. Nút cạnh ô mở biểu mẫu đầy đủ, nơi bạn đặt trọng lượng, nhóm hoặc người phụ trách.',
  'help.article.packing-lists.packs.groups':
    'Chọn Thêm nhóm để xếp các mục dưới những tiêu đề như Quần áo. Danh sách hành lý trống còn có Thêm bộ khởi đầu, gồm những món thường dùng để bắt đầu.',
  'help.article.packing-lists.packs.templates':
    'Để dùng lại một danh sách, chọn Lưu làm mẫu trong menu của nó. Mọi người trong không gian làm việc đều thấy mẫu, và Từ một mẫu thêm danh sách mới từ mẫu đó vào chuyến đi.',
  'help.article.packing-lists.packs.roles.title': 'Ai được sửa danh sách',
  'help.article.packing-lists.packs.roles.body':
    'Chủ chuyến đi và người chỉnh sửa có thể sửa danh sách. Những người khác xem được chuyến đi thì đọc được. Với chuyến đi đã lưu trữ, không ai sửa được cho đến khi nó được khôi phục.',
  'help.article.packing-lists.ticking.heading': 'Đánh dấu',
  'help.article.packing-lists.ticking.body':
    'Tích vào ô cạnh một mục khi đã xếp hoặc đã làm xong. Ai mở danh sách cũng thấy cùng dấu tích đó, và thanh tiến độ tăng theo.',
  'help.article.packing-lists.ticking.filters':
    'Vẫn còn phải làm và Xong lọc các mục theo dấu tích. Dùng chung hiện danh sách cho mọi người trong chuyến đi, còn Của tôi hiện danh sách thuộc về bạn.',
  'help.article.packing-lists.ticking.all':
    'Menu của danh sách có Tích hết, Bỏ tích hết và Đặt lại cho chuyến sau, giữ nguyên các mục và bỏ dấu tích.',
  'help.article.packing-lists.copy.heading': 'Sao chép chuyến đi',
  'help.article.packing-lists.copy.body':
    'Ở Chuyến đi của tôi, mở menu của một chuyến đi và chọn Sao chép. Đặt tên bản sao, chọn ngày hoặc chọn Sao chép không kèm ngày, rồi chọn Sao chép chuyến đi. Ai xem được chuyến đi đều có thể sao chép, và bản sao thuộc về người đó.',
  'help.article.packing-lists.copy.carries':
    'Các ngày, địa điểm, ghi chú và danh sách được chép sang, trừ danh sách việc cần làm. Danh sách được sao chép không có mục nào được tích và không giao cho ai.',
  'help.article.packing-lists.copy.stays.title': 'Những gì không được chép',
  'help.article.packing-lists.copy.stays.body':
    'Đặt chỗ, phương tiện, chỗ ở, chi phí, tệp và những người trong chuyến đi không được sao chép.',
  'help.article.getting-started.next.packing.label': 'Danh sách hành lý',
  'help.article.getting-started.next.packing.description':
    'Xếp đồ, đánh dấu và sao chép chuyến đi.',
  'help.article.sharing-a-trip.title': 'Chia sẻ chuyến đi',
  'help.article.sharing-a-trip.summary':
    'Thêm người vào chuyến đi, chọn việc họ được làm và quyết định ai xem được chuyến đi.',
  'help.article.sharing-a-trip.intro':
    'Nút Chia sẻ ở đầu chuyến đi mở màn hình Người tham gia. Màn hình này cho biết ai đang tham gia và ai tìm thấy được chuyến đi.',
  'help.article.sharing-a-trip.members.heading':
    'Thành viên chuyến đi và vai trò của họ',
  'help.article.sharing-a-trip.members.body':
    'Thành viên chuyến đi là người có tài khoản và tham gia chuyến đi. Mỗi thành viên có một vai trò.',
  'help.article.sharing-a-trip.members.owner':
    'Chủ sở hữu: làm được mọi việc của người chỉnh sửa, đồng thời thay đổi thông tin chuyến đi, lưu trữ hoặc xóa chuyến đi và quản lý người tham gia.',
  'help.article.sharing-a-trip.members.editor':
    'Người chỉnh sửa: thay đổi kế hoạch và chi phí, tham gia trò chuyện, ghi chú và bình chọn của chuyến đi.',
  'help.article.sharing-a-trip.members.viewer':
    'Người xem: đọc chuyến đi, kể cả chi phí và cuộc trò chuyện, nhưng không thay đổi gì.',
  'help.article.sharing-a-trip.members.add':
    'Để thêm người, chủ sở hữu vào Thêm người, tìm một người trong không gian làm việc, chọn vai trò ở Tham gia với vai trò, rồi chọn Thêm vào chuyến đi.',
  'help.article.sharing-a-trip.members.change':
    'Chủ sở hữu có thể đổi vai trò của thành viên hoặc xóa họ khỏi danh sách. Một chuyến đi có thể có nhiều chủ sở hữu.',
  'help.article.sharing-a-trip.members.link':
    'Chủ sở hữu cũng có thể tạo liên kết mời. Người trong không gian làm việc mở liên kết có thể tham gia với vai trò người xem hoặc người chỉnh sửa, không bao giờ là chủ sở hữu. Khi liên kết bị thay thế hoặc tắt, các bản đã gửi sẽ không còn dùng được.',
  'help.article.sharing-a-trip.members.workspace.title':
    'Người ngoài không gian làm việc',
  'help.article.sharing-a-trip.members.workspace.body':
    'Chỉ người trong không gian làm việc của bạn mới trở thành thành viên chuyến đi. Trước hết, chủ sở hữu hoặc quản trị viên của không gian mời người mới trong phần Cài đặt.',
  'help.article.sharing-a-trip.guests.heading': 'Khách',
  'help.article.sharing-a-trip.guests.body':
    'Khách là người đi cùng bạn nhưng không có tài khoản. Khách chỉ là một cái tên: họ không đăng nhập được và không nhận thông báo.',
  'help.article.sharing-a-trip.guests.add':
    'Để thêm khách, chủ sở hữu nhập tên ở mục Đi cùng bạn rồi chọn Thêm khách. Hai khách trong một chuyến đi không được trùng tên, và mỗi chuyến đi có tối đa 50 khách.',
  'help.article.sharing-a-trip.guests.manage':
    'Chủ sở hữu có thể đổi tên hoặc xóa khách. Nếu sau này người đó tham gia với tư cách thành viên, chủ sở hữu có thể gộp khách vào thành viên đó. Thao tác này không hoàn tác được.',
  'help.article.sharing-a-trip.visibility.heading': 'Ai xem được chuyến đi',
  'help.article.sharing-a-trip.visibility.private':
    'Chuyến đi mới là riêng tư: chỉ thành viên mới xem được.',
  'help.article.sharing-a-trip.visibility.workspace':
    'Ở mục Ai có thể tìm thấy chuyến đi này, chủ sở hữu có thể bật Hiển thị với mọi người trong không gian. Khi đó mọi người trong không gian đều mở và đọc được chuyến đi, nhưng chỉ chủ sở hữu và người chỉnh sửa mới đổi được kế hoạch.',
  'help.article.sharing-a-trip.leaving.heading': 'Rời chuyến đi',
  'help.article.sharing-a-trip.leaving.body':
    'Thành viên nào cũng có thể rời đi: trên màn hình Người tham gia, chọn Rời chuyến đi này cạnh tên bạn rồi xác nhận.',
  'help.article.sharing-a-trip.leaving.private':
    'Những gì bạn đã thêm vẫn ở lại chuyến đi. Bạn không mở được chuyến đi riêng tư nữa trừ khi được thêm lại. Nếu chuyến đi hiển thị với không gian làm việc, bạn vẫn đọc được.',
  'help.article.sharing-a-trip.leaving.costs':
    'Rời đi không xóa phần của bạn trong chi phí: các phần chia được giữ nguyên và tiền chưa thanh toán vẫn nằm trong số dư.',
  'help.article.sharing-a-trip.leaving.owner.title': 'Chủ sở hữu cuối cùng',
  'help.article.sharing-a-trip.leaving.owner.body':
    'Chuyến đi luôn có ít nhất một chủ sở hữu. Nếu bạn là người duy nhất, hãy đặt người khác làm chủ sở hữu trước.',
  'help.article.getting-started.next.sharing.label': 'Chia sẻ chuyến đi',
  'help.article.getting-started.next.sharing.description':
    'Thêm người, giao vai trò và chọn ai xem được chuyến đi.',
  'help.article.your-account-and-security.title':
    'Tài khoản và bảo mật của bạn',
  'help.article.your-account-and-security.summary':
    'Hồ sơ, giao diện và thông báo, đăng nhập và không gian làm việc của bạn.',
  'help.article.your-account-and-security.intro':
    '“Cài đặt” trong menu tài khoản gom các tùy chọn cho tài khoản và không gian làm việc của bạn.',
  'help.article.your-account-and-security.profile.heading': 'Hồ sơ của bạn',
  'help.article.your-account-and-security.profile.body':
    '“Hồ sơ” hiển thị tên, địa chỉ email và vai trò của bạn trong không gian làm việc. Tên và email lấy từ tài khoản bạn dùng để đăng nhập.',
  'help.article.your-account-and-security.profile.regional':
    'Trong “Ngày tháng, tiền bạc và đơn vị”, bạn có thể tự chọn múi giờ, tiền tệ, định dạng ngày, ngày đầu tuần và đơn vị khoảng cách. Mục nào để mặc định sẽ theo không gian làm việc. Chọn “Lưu thay đổi” để giữ lựa chọn của bạn.',
  'help.article.your-account-and-security.preferences.heading':
    'Ngôn ngữ, giao diện và thông báo',
  'help.article.your-account-and-security.preferences.language':
    'Trong “Ngôn ngữ”, hãy chọn ngôn ngữ bạn dùng để đọc sản phẩm. Lựa chọn chỉ áp dụng cho bạn, trên mọi thiết bị bạn đăng nhập. “Theo không gian làm việc” đưa bạn trở lại ngôn ngữ của không gian làm việc.',
  'help.article.your-account-and-security.preferences.appearance':
    'Trong “Giao diện”, bạn có thể:',
  'help.article.your-account-and-security.preferences.theme':
    'Chọn giao diện “Sáng”, “Tối” hoặc “Hệ thống”. “Hệ thống” theo thiết bị của bạn.',
  'help.article.your-account-and-security.preferences.layout':
    'Bật “Bố cục rộng” để dùng toàn bộ chiều rộng ứng dụng. Chỉ được lưu trên trình duyệt này.',
  'help.article.your-account-and-security.preferences.motion':
    'Bật “Giảm chuyển động” để giảm hiệu ứng chuyển động.',
  'help.article.your-account-and-security.preferences.map':
    'Chọn bản đồ cho trình lập kế hoạch và atlas ở “Kiểu bản đồ”.',
  'help.article.your-account-and-security.preferences.codes':
    'Bật “Ẩn mã xác nhận cho đến khi tôi yêu cầu” để ẩn mã xác nhận của đặt chỗ và phương tiện cho đến khi bạn bấm hoặc chạm vào một mã.',
  'help.article.your-account-and-security.preferences.notifications':
    'Trong “Thông báo”, mỗi loại sự kiện có công tắc riêng, gồm “Ứng dụng” và “Thư điện tử”. Chúng chỉ áp dụng cho bạn: tắt một công tắc thay đổi điều bạn được báo, không thay đổi điều xảy ra.',
  'help.article.your-account-and-security.security.heading':
    'Đăng nhập và bảo mật',
  'help.article.your-account-and-security.security.body':
    '“Bảo mật” cho biết email của bạn đã được xác minh chưa và bạn đăng nhập bằng cách nào.',
  'help.article.your-account-and-security.security.password':
    'Để đặt mật khẩu mới, chọn “Đổi mật khẩu” rồi “Xin liên kết mới”. Bạn sẽ nhận qua email một liên kết chỉ dùng được một lần và hết hạn sau một giờ.',
  'help.article.your-account-and-security.security.two-factor':
    '“Xác thực hai bước” yêu cầu mã từ ứng dụng xác thực khi bạn đăng nhập bằng email và mật khẩu. Chọn “Bật lên”, xác nhận mật khẩu, thêm khóa thiết lập vào ứng dụng rồi nhập mã hiển thị.',
  'help.article.your-account-and-security.security.passkeys':
    'Tại “Quản lý khóa truy cập”, bạn thêm, đổi tên và xóa khóa truy cập, giúp đăng nhập bằng vân tay, khuôn mặt hoặc khóa bảo mật.',
  'help.article.your-account-and-security.security.backup.title':
    'Giữ mã dự phòng',
  'help.article.your-account-and-security.security.backup.body':
    'Khi bật xác thực hai yếu tố, bạn nhận các mã dự phòng chỉ hiển thị đúng lúc đó. Mỗi mã dùng được một lần nếu bạn không dùng được ứng dụng xác thực.',
  'help.article.your-account-and-security.security.sessions':
    '“Đăng xuất” kết thúc phiên trên trình duyệt bạn đang dùng, các thiết bị khác vẫn đăng nhập. Để kết thúc chúng, chọn “Đăng xuất các thiết bị khác” khi tùy chọn này có sẵn.',
  'help.article.your-account-and-security.workspace.heading':
    'Không gian làm việc của bạn',
  'help.article.your-account-and-security.workspace.body':
    'Mỗi không gian làm việc có chuyến đi, địa điểm và thành viên riêng. Nếu bạn thuộc nhiều không gian, hãy chuyển đổi trong menu tài khoản.',
  'help.article.your-account-and-security.workspace.settings':
    '“Không gian làm việc” trong “Cài đặt” hiển thị thành viên và vai trò, số chỗ đã dùng và lời mời đang chờ. Trong “Thiết lập chung”, chủ sở hữu hoặc quản trị viên đặt tiền tệ, ngôn ngữ, múi giờ, định dạng ngày, ngày đầu tuần và đơn vị khoảng cách ban đầu cho thành viên.',
  'help.article.your-account-and-security.workspace.invite':
    'Để mời ai đó, chủ sở hữu hoặc quản trị viên mở “Quản trị” trong menu tài khoản, rồi “Thành viên”.',
  'help.article.your-account-and-security.workspace.leave':
    'Để rời đi, chọn “Rời không gian làm việc” cạnh tên bạn trong danh sách thành viên rồi xác nhận. Bạn mất quyền truy cập không gian làm việc. Tài khoản của bạn vẫn còn, cũng như các chuyến đi và bản ghi chi phí của không gian.',
  'help.article.your-account-and-security.workspace.owner.title':
    'Chủ sở hữu cuối cùng',
  'help.article.your-account-and-security.workspace.owner.body':
    'Không gian làm việc luôn có ít nhất một chủ sở hữu. Nếu bạn là người duy nhất, bạn không thể rời đi.',
  'help.article.getting-started.next.account.label':
    'Tài khoản và bảo mật của bạn',
  'help.article.getting-started.next.account.description':
    'Đặt ngôn ngữ và giao diện, quản lý cách đăng nhập và xem không gian làm việc.',
  'help.article.keyboard-shortcuts.title': 'Phím tắt',
  'help.article.keyboard-shortcuts.summary':
    'Các phím hoạt động khi bạn viết trong cuộc trò chuyện, di chuyển mục trong trình lập kế hoạch, và dùng bản đồ cùng các danh sách của nó.',
  'help.article.keyboard-shortcuts.intro':
    'Đây là toàn bộ phím tắt của sản phẩm. Không phím nào hoạt động ở mọi nơi: mỗi phím chỉ áp dụng ở nơi được mô tả.',
  'help.article.keyboard-shortcuts.conv.heading': 'Viết trong cuộc trò chuyện',
  'help.article.keyboard-shortcuts.conv.body':
    'Trong ô tin nhắn của một cuộc trò chuyện, trên thiết bị có chuột hoặc bàn di chuột:',
  'help.article.keyboard-shortcuts.conv.send': 'Gửi tin nhắn.',
  'help.article.keyboard-shortcuts.conv.line': 'Thêm một dòng mới.',
  'help.article.keyboard-shortcuts.conv.cancel':
    'Hủy khi bạn đang sửa một tin nhắn hoặc trả lời một tin nhắn.',
  'help.article.keyboard-shortcuts.conv.touch':
    'Trên màn hình cảm ứng, Enter thêm một dòng. Hãy dùng nút gửi để gửi.',
  'help.article.keyboard-shortcuts.planner.heading':
    'Di chuyển mục trong trình lập kế hoạch',
  'help.article.keyboard-shortcuts.planner.body':
    'Mỗi điểm dừng, ghi chú và phương tiện di chuyển trong một ngày đều có tay nắm để sắp xếp lại. Khi một tay nắm đang được tiêu điểm:',
  'help.article.keyboard-shortcuts.planner.lift':
    'Nhấc mục lên và, khi đang giữ, thả nó vào ngày mà nó đang nằm trên. Enter cũng làm vậy.',
  'help.article.keyboard-shortcuts.planner.move':
    'Di chuyển mục đang giữ lên xuống trong hành trình và giữa các ngày.',
  'help.article.keyboard-shortcuts.planner.putback':
    'Đặt mục đang giữ về chỗ cũ.',
  'help.article.keyboard-shortcuts.planner.escape':
    'Khi không giữ gì, trước tiên dừng việc đặt ghim trên bản đồ, rồi bỏ chọn.',
  'help.article.keyboard-shortcuts.map.heading': 'Bản đồ và các danh sách',
  'help.article.keyboard-shortcuts.map.list':
    'Trong atlas, danh sách quốc gia là một điểm dừng duy nhất cho phím Tab. Khi một quốc gia trong danh sách đang được tiêu điểm:',
  'help.article.keyboard-shortcuts.map.arrows':
    'Di chuyển lên xuống trong danh sách, mỗi lần một quốc gia.',
  'help.article.keyboard-shortcuts.map.page':
    'Lên năm quốc gia. Page Down xuống năm quốc gia.',
  'help.article.keyboard-shortcuts.map.home':
    'Đến quốc gia đầu tiên. End đến quốc gia cuối cùng.',
  'help.article.keyboard-shortcuts.map.type':
    'Gõ phần đầu tên một quốc gia sẽ nhảy đến quốc gia đó.',
  'help.article.keyboard-shortcuts.map.bars':
    'Bộ lọc danh mục phía trên bản đồ và các nút điều khiển bản đồ là thanh công cụ. Khi một nút trong đó đang được tiêu điểm:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    'Di chuyển giữa các nút: dọc theo bộ lọc, hoặc lên xuống trong các nút điều khiển.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    'Đến nút đầu tiên. End đến nút cuối cùng.',
  'help.article.getting-started.next.shortcuts.label': 'Phím tắt',
  'help.article.getting-started.next.shortcuts.description':
    'Xem những phím nào viết, di chuyển và duyệt thay bạn.',
  'help.article.plans-and-billing.title': 'Gói và thanh toán',
  'help.article.plans-and-billing.summary':
    'Xem gói và giới hạn của không gian làm việc, đổi gói và quản lý thanh toán.',
  'help.article.plans-and-billing.intro':
    'Gói thuộc về một không gian làm việc, không thuộc về một người. Mọi thứ nằm ở màn hình “Thanh toán” trong Cài đặt.',
  'help.article.plans-and-billing.read.heading': 'Xem gói và giới hạn',
  'help.article.plans-and-billing.read.body':
    'Đầu màn hình nêu gói hiện tại và cho biết gói sẽ gia hạn hay kết thúc. Bên dưới, mức sử dụng cho thấy không gian đã dùng bao nhiêu mỗi giới hạn: thành viên, chuyến đi, dung lượng và địa điểm.',
  'help.article.plans-and-billing.read.live':
    'Mức sử dụng được đếm trực tiếp và theo gói đang có hiệu lực. Thước đo cho biết khi giới hạn đã hết và khi gói không có giới hạn.',
  'help.article.plans-and-billing.read.role.title':
    'Chỉ chủ sở hữu và quản trị viên mới đổi được',
  'help.article.plans-and-billing.read.role.body':
    'Nếu bạn là thành viên của không gian làm việc, bạn đọc được màn hình “Thanh toán” nhưng không đổi được.',
  'help.article.plans-and-billing.change.heading': 'Đổi gói',
  'help.article.plans-and-billing.change.interval.title':
    'Chọn theo tháng hoặc theo năm',
  'help.article.plans-and-billing.change.interval.detail':
    'Dùng công tắc “Chu kỳ thanh toán” phía trên các gói.',
  'help.article.plans-and-billing.change.members.title': 'Đặt số thành viên',
  'help.article.plans-and-billing.change.members.detail':
    'Với gói tính theo thành viên, hãy chọn số thành viên trước. Số này không được ít hơn số người đã có trong không gian.',
  'help.article.plans-and-billing.change.choose.title': 'Chọn gói',
  'help.article.plans-and-billing.change.choose.detail':
    'Nhấn nút của gói bạn muốn. Tùy thay đổi, bạn sang Polar để thanh toán, hoặc thay đổi được áp dụng và bạn quay lại đây.',
  'help.article.plans-and-billing.change.confirm':
    'Sau đó màn hình xác nhận gói mới, hoặc cho biết thay đổi đã được lên lịch và ngày có hiệu lực. Nếu vẫn đang chờ, hãy dùng “Làm mới”.',
  'help.article.plans-and-billing.change.code':
    'Có mã khuyến mãi? Mở “Bạn có mã khuyến mãi?” phía trên các gói và nhập mã. Mã áp dụng từ kỳ gia hạn tiếp theo.',
  'help.article.plans-and-billing.pay.heading': 'Quản lý thanh toán',
  'help.article.plans-and-billing.pay.body':
    '“Quản lý thanh toán” mở cổng thanh toán của Polar, nhà cung cấp thanh toán của chúng tôi. Thẻ, địa chỉ thanh toán và biên nhận được quản lý ở đó, việc hủy cũng vậy.',
  'help.article.plans-and-billing.pay.none':
    'Khi không gian chưa chọn gói trả phí thì chưa có hồ sơ thanh toán và “Quản lý thanh toán” bị tắt. Chọn gói trả phí sẽ tạo hồ sơ.',
  'help.article.plans-and-billing.pay.orders':
    '“Đơn hàng” ở phía dưới màn hình liệt kê các đơn hàng của không gian, mới nhất trước.',
  'help.article.plans-and-billing.pay.failed':
    'Nếu lần thanh toán gần nhất không thành công, khối gói ở đầu màn hình sẽ nói rõ. Hãy cập nhật thẻ trong cổng.',
  'help.article.getting-started.next.billing.label': 'Gói và thanh toán',
  'help.article.getting-started.next.billing.description':
    'Xem gói và giới hạn, đổi gói và quản lý thanh toán.',
} satisfies TranslationOf<typeof En>

export default messages
