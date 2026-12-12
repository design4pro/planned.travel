/**
 * The app shell — navigation, the account menu, the inbox, the
 * dashboard, the admin console and the shared status vocabulary, in Korean.
 *
 * Authored from `../en/shell`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Korean has no plural inflection, so `Intl.PluralRules` reports the single
 * category `other` and every `one`/`other` pair English writes collapses to one
 * branch. Spacing is the thing to get right instead: a counter noun (개, 명, 박,
 * 일) is written separately from the numeral, and a particle is chosen for the
 * noun it follows.
 */

import type En from '../en/shell'
import type { TranslationOf } from '../../types'

const messages = {
  'validation.visibleName': '눈에 보이는 문자를 하나 이상 입력하세요.',
  'dashboard.mascot.notification': '알림이 도착했습니다.',
  'dashboard.mascot.actionNotification': '답변을 기다리는 알림이 있습니다.',
  'dashboard.mascot.event': '예정된 일정이 {date}에 시작됩니다.',
  'dashboard.mascot.openEvent': '여행 계획 보기',
  'dashboard.mascot.empty': '지금은 추천 항목이 없습니다.',
  'dashboard.mascot.sourceUnavailable': '일부 추천 항목을 불러오지 못했습니다.',
  'dashboard.mascot.retry': '다시 시도',
  'dashboard.mascot.reservation': '확인된 예약이 {date}에 시작됩니다.',
  'dashboard.mascot.openReservation': '예약 보기',
  'dashboard.mascot.openChat': '여행 채팅 열기',
  'dashboard.mascot.chatUnavailableTitle': '여행 채팅을 사용할 수 없습니다',
  'dashboard.mascot.chatUnavailableBody':
    '알림과 여행 세부정보는 계속 확인할 수 있습니다.',
  'dashboard.mascot.openInbox': '알림 열기',
  'dashboard.mascot.pause': '애니메이션 일시정지',
  'account.platformConsole': '플랫폼 관리 콘솔',
  'toaster.label': '알림',
  'nav.primary': '주요 섹션',
  'nav.mobile': '섹션',
  'nav.dashboardLink': 'planned.travel 대시보드',
  'nav.homeLink': 'planned.travel 홈',
  'nav.newTrip': '새 여행',
  'nav.trips': '내 여행',
  'nav.trips.short': '여행',
  'nav.vacay': '휴가',
  'nav.vacay.short': '휴가',
  'nav.atlas': '아틀라스',
  'nav.atlas.short': '아틀라스',
  'nav.journey': '여행 일지',
  'nav.journey.short': '일지',
  'trip.nav.label': '여행 섹션',
  'trip.nav.back': '여행',
  'trip.nav.share': '공유',
  'trip.nav.shareLabel': '이 여행 공유',
  'trip.tab.plan': '일정',
  'trip.tab.transports': '이동',
  'trip.tab.book': '예약',
  'trip.tab.lists': '목록',
  'trip.tab.costs': '비용',
  'trip.tab.files': '파일',
  'trip.tab.collab': '협업',
  'account.menu': '{name}, 계정 메뉴',
  'account.settings': '설정',
  'account.billing': '플랜과 결제',
  'account.admin': '관리',
  'account.signOut': '로그아웃',
  'account.signingOut': '로그아웃하는 중…',
  'account.signOutFailed': '로그아웃하지 못했어요',
  'account.signOutFailedBody': '연결을 확인하고 다시 시도해 주세요.',

  /* ------------------------------------------------------ workspace switcher */
  'workspace.label': '워크스페이스',
  'workspace.switched': '{name}(으)로 전환했습니다',
  'workspace.switchFailed': '워크스페이스를 전환하지 못했어요',
  'workspace.switchFailedBody': '연결을 확인하고 다시 시도해 주세요.',
  'workspace.switchUnconfirmedBody':
    '활성 워크스페이스를 확인할 수 없습니다. 계속하기 전에 페이지를 새로고침해 주세요.',
  'workspace.switchRateLimitedBody':
    '워크스페이스를 너무 자주 전환했습니다. 잠시 후 다시 시도해 주세요.',
  'workspace.create': '워크스페이스 만들기',
  'workspace.createTitle': '새 워크스페이스 만들기',
  'workspace.createDescription':
    '자체 여행, 장소, 사람을 따로 모아 두는 별도의 공간이에요. 프리 요금제로 시작하며, 지금 있는 워크스페이스의 요금제와는 공유되지 않아요.',
  'workspace.createPermanent':
    'planned.travel에는 아직 워크스페이스를 삭제하는 옵션이 없어요. 만들거나 참여한 워크스페이스는 모두 한도에 포함되며, {limit}개의 워크스페이스에 속하면 새로 만들 수 없어요.',
  'workspace.createName': '워크스페이스 이름',
  'workspace.createNameRequired': '워크스페이스 이름을 입력해 주세요.',
  'workspace.createUpgrade':
    '“{workspace}”은(는) 프리 요금제라서, 유료 요금제의 워크스페이스에서만 다른 워크스페이스를 만들 수 있어요. 다른 워크스페이스 중에 유료 요금제인 곳이 있다면 그곳으로 전환해서 만들어 주세요. 없다면 “{workspace}”을(를) 유료 요금제로 업그레이드해 주세요.',
  'workspace.createLimitReached':
    '한도까지 워크스페이스에 속해 있어서 새로 만들 수 없어요.',
  'workspace.createRoleRequired':
    '워크스페이스는 워크스페이스 관리자만 만들 수 있어요. 이 워크스페이스의 관리자에게 요청하거나, 직접 관리하는 워크스페이스로 전환해 주세요.',
  'workspace.createFailed': '워크스페이스를 만들지 못했어요',
  'theme.label': '화면',
  'theme.light': '라이트',
  'theme.dark': '다크',
  'theme.system': '시스템 따르기',
  'theme.state.light': '라이트',
  'theme.state.dark': '다크',
  'theme.state.system': '시스템을 따르는 중',
  'theme.trigger': '테마: {state}. 테마 바꾸기',
  'language.trigger': '언어: {language}. 언어 변경',
  'language.hint':
    '이 기기에 기억됩니다. 로그인하면 계정에 설정된 언어가 적용되며, 설정에서 변경할 수 있습니다.',
  'language.announce': '언어가 {language}(으)로 변경되었습니다',
  'language.signedIn':
    '로그인되어 있습니다. 이제 개인 언어 또는 워크스페이스 언어가 적용됩니다. 설정에서 변경하세요.',
  'language.notApplied':
    '이 브라우저가 선택을 저장하지 않았습니다. 이 사이트의 쿠키를 허용한 다음 다시 선택하세요.',
  'bell.none': '알림, 읽지 않은 것 없음',
  'bell.unread': { other: '알림, 읽지 않음 {unread}개' },
  'inbox.eyebrow': '알림함',
  'inbox.title': '알림',
  'inbox.error': '알림함을 불러오지 못했어요',
  'inbox.allRead': '모두 읽었어요',
  'inbox.unread': { other: '읽지 않은 알림 {unread}개' },
  'inbox.markAll': '모두 읽음으로',
  'inbox.markingAll': '모두 읽음으로 표시하는 중',
  'inbox.cleared': '알림함을 비웠어요',
  'inbox.markAllFailed': '모두 읽음으로 표시하지 못했어요',
  'inbox.retryHint': '연결을 확인하고 다시 시도해 주세요.',
  'inbox.filter.all': '전체',
  'inbox.filter.unread': '읽지 않음',
  'inbox.waiting': { other: '기다리는 초대 {invitations}건' },
  'inbox.empty.title': '알림함이 비어 있어요',
  'inbox.empty.body':
    '여행 초대, 계획 변경, 예약 알림, 정산 소식이 모두 여기로 도착해요.',
  'inbox.empty.action': '대시보드로 돌아가기',
  'inbox.emptyUnread.title': '읽지 않은 알림이 없어요',
  'inbox.emptyUnread.body':
    '전부 읽으셨어요. ‘전체’로 바꾸면 지난 기록을 다시 볼 수 있어요.',
  'inbox.emptyUnread.action': '전체 보기',
  'inbox.row.new': '새 알림',
  'inbox.row.accepted': '수락',
  'inbox.row.declined': '거절',
  'inbox.row.open': '열기',
  'inbox.row.markRead': '읽음',
  'inbox.row.markingRead': '읽음으로 표시하는 중',
  'inbox.row.markReadFailed': '읽음으로 표시하지 못했어요',
  'inbox.preferences':
    '이 알림들을 알림함과 이메일, 휴대폰 중 어디로 받을지 고를 수 있어요.',
  'inbox.preferencesAction': '알림 설정',
  'notification.trip.invited.title': '{tripTitle}에 초대됐어요',
  'notification.trip.invited.body': '{actorName} 님이 여행에 초대했어요.',
  'notification.trip.updated.title': '{tripTitle} 여행이 업데이트됐어요',
  'notification.trip.updated.body': '{actorName} 님이 계획을 바꿨어요.',
  'notification.trip.member_added.title':
    '{memberName} 님이 {tripTitle}에 참여했어요',
  'notification.trip.member_added.body':
    '이제 일정과 예약, 비용을 볼 수 있어요.',
  'notification.trip.member_removed.title':
    '{memberName} 님이 {tripTitle}에서 나갔어요',
  'notification.trip.member_removed.body': '이 여행에 대한 접근이 끝났어요.',
  'notification.trip.starting_soon.title': {
    other: '{tripTitle} 출발까지 {days}일',
  },
  'notification.trip.starting_soon.body': '준비물 목록과 예약을 확인할 때예요.',
  'notification.trip.deletion_due.title': {
    other: '{tripTitle} 삭제까지 {days}일',
  },
  'notification.trip.deletion_due.body':
    '보관한 지 1년이 지났어요. 남기려면 복원하세요.',
  'notification.trip.copied.title': '{tripTitle} 준비 완료',
  'notification.trip.copied.body': {
    other: '{days}일이 넘어왔습니다',
  },
  'notification.trip.copied.places': {
    other: '장소 {places}곳',
  },
  'notification.trip.copied.dropped': {
    other: '메모 {dropped}개는 빠졌습니다',
  },
  'notification.trip.copyFailed.title': '{tripTitle}을(를) 복사하지 못했습니다',
  'notification.trip.copyFailed.body':
    '잃어버린 것은 없습니다. 원본에서 다시 시도해 주세요.',
  'notification.reservation.reminder.title': '{title} 일정이 다가와요',
  'notification.reservation.reminder.body':
    '예약의 시간과 확인 번호를 확인해 주세요.',
  'notification.reservation.confirmed.title': '{title} 예약이 확정됐어요',
  'notification.reservation.confirmed.body':
    '{tripTitle}의 이 예약이 확정으로 표시됐어요.',
  'notification.expense.added.title': '{actorName} 님이 지출을 추가했어요',
  'notification.expense.added.body': '{tripTitle}의 {title}.',
  'notification.expense.settled.title': '{actorName} 님이 정산했어요',
  'notification.expense.settled.body': '{tripTitle}의 잔액이 지급됐어요.',
  'notification.list.assigned.title': '{actorName} 님이 할 일을 맡겼어요',
  'notification.list.assigned.body': '{tripTitle}의 {title}.',
  'notification.list.category_assigned.title':
    '{actorName}님이 {categoryName}을(를) 챙겨 달라고 요청했습니다',
  'notification.list.category_assigned.body': '{tripTitle}의 {listName}에서.',
  'notification.collab.message.title':
    '{actorName} 님이 {tripTitle}에 글을 남겼어요',
  /**
   * The whole body is a quotation of somebody else's message, and Korean
   * quotes with double quotation marks rather than leaving the fragment
   * bare.
   */
  'notification.collab.message.body': '“{preview}”',
  'notification.collab.poll.title': '{tripTitle}에 투표가 열렸어요',
  'notification.collab.poll.body': '“{question}”',
  'notification.organization.invited.title': '{organizationName}에 초대됐어요',
  'notification.organization.invited.body':
    '수락하면 워크스페이스와 그 안에서 공유되는 모든 것에 참여해요.',
  'notification.journey.published.title': '{title} 일지를 공개했어요',
  'notification.journey.published.body':
    '이제 링크를 아는 사람은 이 여행 일지를 읽을 수 있어요.',
  'notification.billing.plan_changed.title': '플랜이 바뀌었어요',
  'notification.billing.plan_changed.body':
    '{organizationName} 워크스페이스는 이제 {plan} 플랜이에요.',
  'notification.billing.invoice_paid.title': '결제가 확인됐어요',
  'notification.billing.invoice_paid.body':
    '{organizationName}의 최근 청구서가 결제됐어요.',
  'notification.billing.payment_failed.title': '결제가 되지 않았어요',
  'notification.billing.payment_failed.body':
    '{organizationName}의 결제가 밀렸어요. 플랜을 유지하려면 결제 수단을 업데이트해 주세요.',
  'notification.fallback.title': '워크스페이스에서 무언가 바뀌었어요',
  'notification.fallback.body':
    '여행을 열어 보면 무엇이 바뀌었는지 알 수 있어요.',
  'dashboard.error': '대시보드를 불러오지 못했어요',
  'dashboard.blank.title': '다음 여행은 여기서 시작해요',
  'dashboard.blank.body':
    '여행을 만들고 가고 싶은 곳을 지도에 올려 두면, planned.travel이 그 주변으로 하루하루의 계획을 짜 줘요.',
  'dashboard.blank.action': '여행 계획하기',
  'dashboard.blank.secondary': '내 아틀라스 보기',
  'dashboard.upNext': '다음 일정',
  'dashboard.openPlan': '계획 열기',
  'dashboard.hero.travellers': '여행자',
  'dashboard.hero.datesMissing': '날짜를 넣으면 하루씩 짜 드려요',
  'dashboard.hero.startsIn': '출발까지',
  'dashboard.hero.started': '출발한 뒤',
  'dashboard.hero.today': '오늘',
  'dashboard.hero.startUnknown': '출발일 없음',
  'dashboard.hero.startToday': '좋은 여행 되세요',
  /**
   * A bare unit under a numeral the reader is already looking at: 일 전 for a
   * departure behind us, 일 for one still ahead, with the space Korean puts
   * before 전.
   */
  'dashboard.hero.startPast': { other: '일 전' },
  'dashboard.hero.startFuture': { other: '일' },
  'dashboard.hero.nights': '숙박',
  'dashboard.hero.companionsHint': '이 여행의 참여자',
  'dashboard.hero.progress': '여행 중',
  'dashboard.hero.places': '장소',
  'dashboard.hero.placesNone': '아직 지도에 없어요',
  'dashboard.hero.placesHint': '지도 위에',
  'dashboard.stat.countries': '가 본 나라',
  'dashboard.stat.countriesUnit': '전체 {total}개국 중',
  'dashboard.stat.countriesNone': '나라를 표시하면 아틀라스가 시작돼요',
  'dashboard.stat.visits': { other: '{visits}번의 방문 기록' },
  'dashboard.stat.trips': '전체 여행',
  'dashboard.stat.tripsCaption': '계획 중 {planning} · 예약 완료 {booked}',
  'dashboard.stat.places': '지도에 올린 장소',
  'dashboard.stat.placesNone': '아직 지도에 아무것도 없어요',
  'dashboard.stat.placesAcross': { other: '여행 {trips}개에 걸쳐' },
  'dashboard.stat.bookings': '확정된 예약',
  'dashboard.stat.bookingsNone': '다가오는 예약이 없어요',
  'dashboard.stat.bookingsSoon': { other: '다가오는 예약 {bookings}건' },
  'dashboard.trips.label': '내 여행',
  'dashboard.trips.all': '전체 여행',
  'dashboard.trips.empty.title': '아직 여행이 없어요',
  'dashboard.trips.empty.body': '계획한 여행이 최신 순으로 여기에 쌓여요.',
  'dashboard.trips.empty.action': '여행 만들기',
  'dashboard.bookings.label': '다가오는 예약',
  'dashboard.bookings.empty.title': '아직 예약이 없어요',
  'dashboard.bookings.empty.body':
    '확정된 숙소와 식당, 티켓이 날짜가 가까워지면 여기에 나타나요.',
  'dashboard.pipeline.label': '여행 진행 상황',
  'dashboard.pipeline.empty':
    '진행 중인 것이 없어요. 첫 여행을 만들면 단계별로 나눠서 보여 드려요.',
  'dashboard.pipeline.favourites': { other: '즐겨찾기 {favourites}개' },
  'dashboard.pipeline.archived': { other: '보관한 여행 {archived}개' },
  'dashboard.storage.label': '저장 공간',
  'dashboard.storage.count': '{limit} 중 {used}',
  'dashboard.storage.files': {
    other: '사진과 티켓까지, 모든 여행에 걸쳐 파일 {files}개.',
  },
  'dashboard.storage.more': '공간이 더 필요하신가요?',
  'dashboard.storage.plans': '플랜 보기',
  /* 01-S5 — the reference column and its clock */
  'dashboard.widgets.label': '참고',
  'dashboard.widgets.choose': '위젯 선택',
  'dashboard.widgets.description': '대시보드 옆에 두는 위젯입니다.',
  'dashboard.clock.label': '세계 시계',
  'dashboard.clock.add': '시간대 추가',
  'dashboard.clock.search': '도시 및 지역 검색',
  'dashboard.clock.noMatches': '그런 이름의 시간대가 없습니다',
  'dashboard.clock.remove': '{zone} 제거',
  'dashboard.clock.offset': '내 시간과 {offset}',
  'dashboard.clock.here': '내 시간',
  'dashboard.clock.empty.title': '고정된 시간대가 없습니다',
  'dashboard.clock.empty.body':
    '장소를 고정하면 내 시계 옆에서 그곳의 시간을 볼 수 있습니다.',
  'dashboard.clock.unknown.title': '이 기기는 {zone}을(를) 알지 못합니다',
  'dashboard.clock.unknown.body':
    '여기서는 시간을 읽을 수 없습니다. 행을 제거하면 해결됩니다.',
  'admin.error': '관리 콘솔을 불러오지 못했어요',
  'admin.denied.title': '여기는 워크스페이스 관리자만 열 수 있어요',
  'admin.denied.body':
    '필요하다면 이 워크스페이스의 소유자나 관리자에게 역할을 바꿔 달라고 해 주세요.',
  'admin.denied.action': '대시보드로 돌아가기',
  'admin.nav.label': '워크스페이스 관리',
  'admin.nav.overview': '개요',
  'admin.nav.members': '멤버',
  'admin.nav.audit': '감사',
  'admin.members.error': '멤버를 불러오지 못했습니다',
  'admin.audit.error': '최근 활동을 불러오지 못했습니다',
  'admin.eyebrow': '워크스페이스 콘솔',
  'admin.description': '{plan} 플랜 · {date} 생성',
  'admin.createdUnknown': '최근',
  'admin.workspaceSettings': '워크스페이스 설정',
  'admin.billing': '플랜과 결제',
  'admin.invitations.title': {
    other: '아직 처리되지 않은 초대 {invitations}건',
  },
  'admin.invitations.body':
    '처리되지 않은 초대도 플랜이 지불한 좌석을 하나씩 차지해요.',
  'admin.invitations.action': '초대 살펴보기',
  'admin.stat.members': '멤버',
  'admin.stat.membersCaption': { other: '대기 중인 초대 {invitations}건' },
  'admin.stat.storage': '저장 공간',
  'admin.stat.storageUnit': '총 {limit} 중',
  'admin.stat.storageUnlimited': '한도 없음',
  'admin.stat.storageCaption': '파일과 사진, 내보낸 자료',
  'admin.stat.audit': '최근 감사 기록',
  'admin.stat.auditCaption': '감사의 최신 기록 최대 25개',
  'admin.stat.plan': '플랜',
  'admin.stat.planCaption': '한도는 저장소 경계에서 지켜져요',
  'admin.quotas.label': '사용 한도',
  'admin.quotas.count': { other: '지표 {metrics}개' },
  'admin.quotas.unlimited': '무제한',
  'admin.quotas.value': '{limit} 중 {used}',
  'admin.members.label': '멤버',
  'admin.members.table': '이 워크스페이스의 멤버',
  'admin.members.person': '사람',
  'admin.members.role': '역할',
  'admin.members.joined': '참여',
  'admin.members.role.label': '{name}의 역할',
  'admin.members.role.saved': '{name}님의 역할이 {role}(으)로 바뀌었어요.',
  'admin.members.role.impersonated':
    '이 세션에서는 역할을 변경할 수 없어요. 다시 로그인하거나 다른 계정으로 활동하는 것을 종료한 뒤 역할을 변경하세요.',
  'admin.members.role.notPermitted':
    '이 변경은 할 수 없어요. 소유자 역할을 부여하거나 소유자를 변경하려면 워크스페이스 소유자에게 요청하세요.',
  'admin.members.role.lastOwner':
    '워크스페이스에는 소유자가 있어야 해요. 먼저 다른 멤버를 소유자로 지정하세요.',
  'admin.members.role.notFound':
    '이 사람은 더 이상 워크스페이스에 없어요. 목록을 새로 불러왔어요.',
  'admin.members.role.failed': '역할을 바꾸지 못했어요. 다시 시도해 주세요.',
  'admin.members.role.demote.title': '내 역할을 변경할까요?',
  'admin.members.role.demote.admin':
    '더 이상 워크스페이스 소유자를 관리할 수 없어요. 다른 소유자만 역할을 복구할 수 있어요.',
  'admin.members.role.demote.member':
    '워크스페이스 콘솔과 결제, 멤버, 설정 관리 기능에 접근할 수 없게 돼요. 역할을 복구하려면 워크스페이스 소유자에게 요청하세요.',
  'admin.members.role.demote.confirm': '내 역할 변경',
  'admin.members.role.pending': '역할 변경 중…',
  'admin.members.role.promote.title': '{name}님을 소유자로 지정할까요?',
  'admin.members.role.promote.body':
    '{name}님도 결제, 멤버, 설정까지 당신과 같은 권한을 갖게 돼요. 소유자는 당신을 포함한 다른 소유자를 강등하거나 내보낼 수 있어요.',
  'admin.members.role.promote.confirm': '소유자로 지정',
  'admin.members.role.promote.cancel': '취소',
  'admin.activity.label': '최근 활동',
  'admin.activity.empty.title': '아직 기록이 없어요',
  'admin.activity.empty.body':
    '의미 있는 쓰기 작업은 일어날 때마다 감사 기록에 남아요.',
  'admin.activity.workspace': '워크스페이스 자체',
  'admin.actions.label': '가장 많은 작업',
  'admin.actions.count': { other: '작업 {actions}건' },
  'tripStatus.draft': '임시 저장',
  'tripStatus.planning': '계획 중',
  'tripStatus.booked': '예약 완료',
  'tripStatus.active': '진행 중',
  'tripStatus.completed': '완료',
  'tripStatus.archived': '보관됨',
  'bookingStatus.none': '예약 안 함',
  'bookingStatus.pending': '대기 중',
  'bookingStatus.confirmed': '확정',
  'bookingStatus.cancelled': '취소',
  'bookingStatus.completed': '끝',
  'bookingType.accommodation': '숙소',
  'bookingType.restaurant': '식당',
  'bookingType.activity': '액티비티',
  'bookingType.tour': '투어',
  'bookingType.ticket': '티켓',
  'bookingType.transport': '이동',
  'bookingType.other': '예약',
  'role.owner': '소유자',
  'role.admin': '관리자',
  'role.member': '멤버',

  /* ------------------------------------------- the trips index */
  'trips.count.trips': {
    other: '여행 {value}개',
  },
  'trips.count.favourites': {
    other: '즐겨찾기 {value}개',
  },
  'trips.count.archived': {
    other: '보관 {value}개',
  },
  'trips.atLimit.body':
    '현재 플랜은 {trips}까지입니다. 끝난 여행을 보관하거나, 상위 플랜으로 올리면 한 번에 더 많이 열어 둘 수 있습니다.',
  /* --------------------------------------- the new-trip dialog */
  /* ------------------- the journey and collection dialogs */
  'newJourney.trigger': '새 여행 기록',
  'newJourney.title': '여행 기록 시작',
  'newJourney.description':
    '여행 기록은 여행의 쓰인 쪽입니다. 날짜순 항목에, 기억하는 사진과 날씨가 함께 담깁니다.',
  'newJourney.titlePlaceholder': '교토에서 두 주',
  'newJourney.subtitle': '부제',
  'newJourney.subtitleHint': '표지에서 제목 아래 한 줄.',
  'newJourney.subtitlePlaceholder': '절과 기차, 그리고 너무 많은 말차',
  'newJourney.trip': '여행을 바탕으로',
  'newJourney.tripHint': '선택 사항 — 이야기를 그 일정에 연결합니다.',
  'newJourney.tripNone': '여행에 연결하지 않음',
  'newJourney.datesError': '종료일이 시작일보다 앞섭니다.',
  'newJourney.submit': '기록 만들기',
  'newJourney.creating': '기록을 만들고 있습니다',
  'newJourney.created': '여행 기록을 시작했습니다',
  'newJourney.createdBody': '첫 항목을 추가해 이야기를 시작하세요.',
  'newJourney.error': '기록을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'newCollection.trigger': '새 컬렉션',
  'newCollection.title': '컬렉션 시작',
  'newCollection.description':
    '어느 여행에 속하는지 알기 전에 발견한 장소를 담아 두는 곳입니다.',
  'newCollection.namePlaceholder': '도시를 건널 만한 커피',
  'newCollection.descriptionHint': '여기에 들어갈 것과 들어가지 않을 것.',
  'newCollection.submit': '컬렉션 만들기',
  'newCollection.creating': '컬렉션을 만들고 있습니다',
  'newCollection.created': '컬렉션을 만들었습니다',
  'newCollection.createdBody': '장소를 저장해 보세요.',
  'newCollection.error':
    '컬렉션을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.',

  'newTrip.title': '새 여행 시작',
  'newTrip.description':
    '제목만 있으면 됩니다. 날짜가 하루하루 계획을 세우고, 나머지는 알게 될 때까지 기다려도 됩니다.',
  'newTrip.name': '여행 이름',
  'newTrip.namePlaceholder': '벚꽃 철의 교토',
  'newTrip.destination': '목적지',
  'newTrip.destinationHint': '도시, 지역, 또는 전체 경로.',
  'newTrip.destinationPlaceholder': '교토, 일본',
  'newTrip.departure': '출발',
  'newTrip.return': '귀국',
  'newTrip.returnError': '귀국 날짜가 출발보다 앞섭니다.',
  'newTrip.currency': '예산 통화',
  'newTrip.currencyHint': '이 여행의 모든 지출을 이 통화로 합산합니다.',
  'newTrip.currencySearch': '코드 또는 이름으로 검색',
  'newTrip.currencyEmpty': '일치하는 통화가 없습니다.',
  'newTrip.currencyFavourites': '즐겨찾기',
  'newTrip.currencyAll': '모든 통화',
  'newTrip.summary': '요약',
  'newTrip.summaryPlaceholder': '사찰과 기차와 라멘의 2주.',
  'newTrip.duration': '기간(일)',
  'newTrip.durationHint':
    '날짜가 없으면 이 일수만큼 날짜 미정인 일정으로 여행이 시작됩니다.',
  'newTrip.durationDerived': '두 날짜로 계산했습니다.',
  'newTrip.reminder': '출발 전 알림',
  'newTrip.reminderNone': '없음',
  'newTrip.reminderBefore': {
    other: '{count}일 전',
  },
  'newTrip.reminderCustom': '직접 설정',
  'newTrip.reminderCustomDays': '출발 며칠 전',
  'newTrip.reminderOn': '{date}에 알림',
  'newTrip.reminderNoDeparture': '출발일을 고르면 날짜를 볼 수 있습니다.',
  'newTrip.submit': '여행 만들기',
  'newTrip.creating': '여행을 만들고 있습니다',
  'newTrip.error': '여행을 만들지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'newTrip.created': '여행을 만들었습니다',
  'newTrip.createdBody': '지도에 장소를 놓아 보세요.',
  'newTrip.coverChoose': '표지 이미지 추가',
  'newTrip.coverChange': '표지 이미지 변경',
  'newTrip.coverHint':
    '이미지를 여기에 끌어다 놓거나 붙여넣거나 파일을 선택하세요. PNG, JPEG, WebP, AVIF, GIF를 지원합니다.',
  'newTrip.coverChosen': '표지 이미지: {name}',
  'newTrip.coverRemove': '표지 이미지 삭제',
  'newTrip.coverTypeError':
    '“{name}”은(는) 표지 이미지로 쓸 수 없습니다. PNG, JPEG, WebP, AVIF, GIF 중에서 선택하세요.',
  'newTrip.coverSizeError':
    '“{name}” 파일이 {max}보다 큽니다. 더 작은 이미지를 선택하세요.',
  'newTrip.coverUploading': '표지 이미지를 업로드하고 있습니다',
  'newTrip.coverFailedTitle': '표지 이미지를 추가하지 못했습니다',
  'newTrip.coverFailed':
    '여행은 만들었지만 “{name}”을(를) 표지로 업로드하지 못했습니다.',
  'newTrip.coverRetry': '다시 시도',
  'newTrip.coverContinue': '표지 없이 여행 열기',
  'newTrip.people': '참여자',
  'newTrip.peopleHint':
    '여행을 만들면 바로 추가됩니다. 소유자는 그대로 유지돼요.',
  'newTrip.peoplePlaceholder': '워크스페이스에서 선택',
  'newTrip.peopleSearch': '이름으로 검색',
  'newTrip.peopleLoading': '워크스페이스의 사람들을 불러오는 중',
  'newTrip.peopleLoadError':
    '워크스페이스의 사람들을 불러오지 못했습니다. 여행을 만든 뒤 참여자 화면에서 추가해 주세요.',
  'newTrip.peopleNone': '지금은 이 워크스페이스에 회원님뿐이에요.',
  'newTrip.peopleNoneMember':
    '워크스페이스의 소유자나 관리자가 더 많은 사람을 초대할 수 있어요.',
  'newTrip.peopleInvite': '워크스페이스에 사람 초대하기',
  'newTrip.peopleChosen': '선택한 사람과 역할',
  'newTrip.peopleFailedTitle': '여행은 만들었지만 모두를 추가하지는 못했습니다',
  'newTrip.noticeBothTitle':
    '여행은 만들었지만 모든 것을 추가하지는 못했습니다',
  'newTrip.peopleNotInWorkspace':
    '{name}님은 더 이상 이 워크스페이스에 없어서 추가되지 않았습니다.',
  'newTrip.peopleAlreadyOn': '{name}님은 이미 이 여행에 있습니다.',
  'newTrip.peopleUnconfirmed':
    '{name}님의 추가를 확인하지 못했습니다. 참여자 화면에서 추가됐는지 확인해 주세요.',
  'newTrip.peopleContinue': '계속',
  'newTrip.peopleRetry': '다시 시도',
  'newTrip.coverRetryOnly': '커버 다시 시도',
  'newTrip.peopleOpen': '참여자 열기',
  'newTrip.createdBodyPeople': '참여자 화면에서 누가 추가되었는지 확인하세요.',
  'newTrip.peopleAdding': '참여자 추가 중 · {done}/{total}',
  'newTrip.peopleAddingOne': '참여자 추가 중',
  'newTrip.peopleAddingStarted': {
    other: '{count}명을 추가하는 중',
  },
  'newTrip.peopleAddingDone': '참여자 추가를 마쳤습니다',

  /* ------------------------------- the trip action menu */
  'tripActions.trigger': '{title} 작업',
  'tripActions.copy': '복사',
  'tripActions.favourite': '즐겨찾기에 추가',
  'tripActions.unfavourite': '즐겨찾기에서 제거',
  'tripActions.edit': '편집',
  'tripActions.archive': '보관',
  'tripActions.restore': '복원',
  'tripActions.delete': '삭제',
  'tripActions.deleteForGood': '영구 삭제',
  'tripActions.starFailed': '즐겨찾기를 저장하지 못했습니다',
  'tripActions.starFallback': '여행이 이전 상태로 돌아갔습니다.',
  'tripActions.archived': '여행을 보관했습니다',
  'tripActions.archiveFailed': '여행을 보관하지 못했습니다',
  'tripActions.restored': '여행을 복원했습니다',
  'tripActions.restoreFailed': '여행을 복원하지 못했습니다',
  /* --------------------------------- the trip edit sheet */
  'editTrip.title': '여행 편집',
  'editTrip.submit': '변경 사항 저장',
  'editTrip.saving': '여행을 저장하는 중',
  'editTrip.cancel': '취소',
  'editTrip.saved': '여행을 업데이트했습니다',
  'editTrip.errorTitle': '저장되지 않았습니다',
  'editTrip.retry': '다시 시도',
  'editTrip.error': '여행을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'editTrip.coverFailed':
    '“{name}”을(를) 표지로 업로드하지 못했습니다. 다른 변경 사항은 아직 저장되지 않았습니다.',
  'editTrip.coverContinue': '새 표지 없이 저장',
  'editTrip.currencyLocked':
    '이 여행에는 이미 금액이 있어서 여기서는 예산 통화를 바꿀 수 없습니다. 비용 탭의 “예산 통화 변경”을 사용하거나, 다른 변경 사항을 저장하려면 통화를 {current}(으)로 되돌려 주세요.',
  'editTrip.currencyReadonly': '예산 통화는 비용 탭에서 바꿉니다.',
  'editTrip.currencyUnsaved':
    '비용 탭을 열기 전에 변경사항을 저장하거나 취소하세요.',
  'editTrip.currencyArchived':
    '여행이 보관된 상태에서는 예산 통화를 변경할 수 없습니다.',
  'editTrip.currencyLink': '비용 탭 열기',
  /* ------------------------------ the delete-trip dialog */
  'deleteTrip.title': '“{title}”을(를) 영구 삭제할까요?',
  'deleteTrip.description':
    '되돌리기도 휴지통도 없습니다. 보관하면 잃지 않고 목록에서만 뺄 수 있습니다.',
  'deleteTrip.reading': '이 여행에 담긴 내용을 읽는 중',
  'deleteTrip.errorTitle': '불러오지 못했습니다',
  'deleteTrip.summaryError': '이 여행에 담긴 내용을 읽지 못했습니다.',
  'deleteTrip.confirmLabel': '확인하려면 여행 이름을 입력하세요',
  'deleteTrip.deleting': '여행을 삭제하는 중',
  'deleteTrip.deleted': '여행을 삭제했습니다',
  'deleteTrip.failed': '여행을 삭제하지 못했습니다',
  'deleteTrip.carried.reservations': {
    other: '건의 예약',
  },
  'deleteTrip.carried.transports': {
    other: '건의 이동',
  },
  'deleteTrip.carried.expenses': {
    other: '건의 지출',
  },
  'deleteTrip.carried.files': {
    other: '개의 파일',
  },
  'deleteTrip.carried.members': {
    other: '명의 멤버',
  },
  'copyTrip.title': '“{title}” 복사',
  'copyTrip.nameLabel': '복사본 이름',
  'copyTrip.titleRequired': '복사본에 이름을 지어 주세요.',
  'copyTrip.datesLabel': '날짜',
  'copyTrip.datesTogether': '두 날짜를 모두 정하거나 둘 다 비워 주세요.',
  'copyTrip.clearDates': '날짜 없이 복사',
  'copyTrip.carries':
    '날짜, 장소, 메모, 목록(할 일 제외)은 함께 넘어갑니다. 예약, 비용, 파일, 사람은 넘어가지 않습니다.',
  'copyTrip.shorter':
    '원본보다 짧습니다. 남는 날의 장소는 아이디어로 옮겨지고 그 메모는 사라집니다.',
  'copyTrip.submit': '여행 복사',
  'copyTrip.copying': '여행을 복사하는 중',
  'copyTrip.cancel': '취소',
  'copyTrip.started': '“{title}”을(를) 복사하는 중',
  'copyTrip.errorTitle': '복사되지 않았습니다',
  'copyTrip.error': '여행을 복사하지 못했습니다. 잠시 후 다시 시도해 주세요.',

  'trips.error': '여행을 불러오지 못했습니다',
  'trips.eyebrow': '워크스페이스',
  'trips.nothingPlanned': '아직 계획이 없습니다',
  'trips.search': '여행 검색',
  'trips.atLimit.title': '플랜이 허용하는 여행을 모두 채웠습니다',
  'trips.atLimit.action': '플랜 비교',
  'trips.noMatch.title': '이 필터에 맞는 것이 없습니다',
  'trips.noMatch.body':
    '다른 단계를 골라 보거나, 검색을 지우거나, 보관함을 확인하세요.',
  'trips.noMatch.action': '필터 초기화',
  'trips.empty.body':
    '여행 하나가 일정, 지도, 예약, 짐 목록, 돈을 함께 담습니다. 하나를 시작하면 나머지는 따라옵니다.',
  'trips.next.title': '다음은 어딘가로',
  'trips.next.body':
    '여행을 시작하면 planned.travel이 날짜마다 하루를 만들어, 저장한 것들을 받아 둡니다.',
  'trips.savedPlaces': '저장한 장소',
  'trips.filter.all': '전체',
  'trips.filter.favourites': '즐겨찾기',
  'trips.view.label': '보기 방식',
  'trips.view.grid': '격자',
  'trips.view.list': '목록',
  'trips.card.favourite': '즐겨찾기 항목',
  'trips.card.noDestination': '목적지 미정',
  'trips.card.noDates': '날짜 미정',
  'trips.card.startsIn': '{days}일 후',
  'trips.card.days': '{days}일',
  'trips.card.copying': '복사 중',
  'trips.card.copyingLabel': '{title}은(는) 아직 복사 중입니다',
  'trips.card.copyingReason': '복사가 끝날 때까지 기다려 주세요.',
  'trips.card.archivedReason': '이 여행을 편집하려면 먼저 복원하세요.',
  'metric.trips': '여행',
  'metric.places': '장소',
  'metric.members': '멤버',
  'metric.files': '파일',
  'metric.storage_bytes': '저장 공간',
  'metric.collections': '컬렉션',
  'metric.journeys': '여행 일지',
  'error.title': '이 화면을 불러오지 못했어요',
  'error.body':
    '잃어버린 것은 없어요. 다시 시도해 보시고, 계속 이러면 아래 내용을 보내 주세요.',
  'error.retry': '다시 시도',
  'error.dashboard': '대시보드로 돌아가기',
  'error.reported': '오류가 접수되었고 확인하고 있습니다.',
  'error.reference': '참조 번호',
  'error.feedback.open': '무슨 일이 있었는지 알려주세요',
  'error.feedback.label': '문제가 생겼을 때 무엇을 하고 계셨나요?',
  'error.feedback.send': '보내기',
  'error.feedback.sent': '감사합니다. 큰 도움이 됩니다.',
  'error.feedback.failed':
    '보내지 못했습니다. 위 참조 번호는 그대로 전달됩니다.',
  'error.root': '길을 벗어났어요',
  'error.session': '워크스페이스 접근 권한이 바뀌었어요',
  /* ------------------------------------------------- reporting a problem */
  'feedback.triggerLabel': '문제 신고',
  'feedback.formTitle': '문제 신고',
  'feedback.messageLabel': '무엇이 잘못되었거나 무엇을 바꿔야 하나요?',
  'feedback.messagePlaceholder': '무엇을 기대했고 대신 무슨 일이 있었나요?',
  'feedback.emailLabel': '이메일 주소',
  'feedback.emailPlaceholder': 'name@example.com',
  'feedback.isRequiredLabel': '(필수)',
  'feedback.submitButtonLabel': '신고 보내기',
  'feedback.cancelButtonLabel': '취소',
  'feedback.confirmButtonLabel': '확인',
  'feedback.addScreenshotButtonLabel': '스크린샷 추가',
  'feedback.removeScreenshotButtonLabel': '스크린샷 삭제',
  'feedback.highlightToolText': '강조',
  'feedback.hideToolText': '가리기',
  'feedback.successMessageText': '감사합니다 — 신고를 받았습니다.',
  'feedback.errorEmptyMessageText':
    '먼저 한 문장을 써 주세요 — 빈 신고는 아무것도 알려주지 않습니다.',
  'feedback.errorTimeoutText':
    '너무 오래 걸려서 신고가 전송되었는지 확인할 수 없습니다.',
  'feedback.errorForbiddenText': '이 페이지는 신고를 보낼 수 없습니다.',
  'feedback.errorGenericText':
    '보내지 못했습니다. 연결 상태와 광고 차단기가 막고 있는지 확인해 주세요.',

  'notFound.eyebrow': '오류 404',
  'notFound.title': '이 페이지는 지도에 없어요',
  'notFound.body':
    '링크가 오래됐거나, 가리키던 여행이 옮겨지거나 삭제됐을 수 있어요.',
  'notFound.trips': '전체 여행',
  'notFound.rootBody':
    '길을 따라 다 찾아봤어요. 주소를 잘못 입력했거나, 페이지가 그동안 옮겨 간 것 같아요.',
  'notFound.home': '홈으로 돌아가기',
  'notFound.plans': '플랜 보기',
  'session.noWorkspace':
    '이 계정은 아직 워크스페이스에 연결되지 않았어요. 로그아웃한 뒤 다시 로그인하면 설정이 마무리돼요.',
  'session.membershipRemoved': '이 워크스페이스의 멤버 자격이 해제됐어요.',
  'session.workspaceChanged':
    '워크스페이스가 다른 탭이나 창에서 바뀌었어요. 저장된 내용은 없어요.',
  'session.workspaceChangedTitle': '다른 탭에서 워크스페이스가 바뀌었어요',
  'session.workspaceChangedBody':
    '이 탭에는 {name}이(가) 표시되어 있지만, 워크스페이스가 다른 탭이나 창에서 바뀌었어요. 저장된 내용은 없어요.',
  'session.openCurrentWorkspace': '현재 워크스페이스 열기',
  'session.workspaceChangedDismiss': '나중에',
  'session.workspaceCheck': '이 워크스페이스 확인',
  'session.workspaceCheckPending': '워크스페이스 접근 권한 확인 중…',
  'session.workspaceCheckFailed':
    '이 워크스페이스의 접근 권한을 확인할 수 없습니다. 어떤 작업도 다시 실행되지 않았습니다. 다시 확인할 수 있습니다.',
  'dashboard.currency.label': '통화 변환기',
  'dashboard.currency.amount': '금액',
  'dashboard.currency.from': '원본 통화',
  'dashboard.currency.to': '대상 통화',
  'dashboard.currency.swap': '통화 바꾸기',
  'dashboard.currency.refresh': '환율 새로고침',
  'dashboard.currency.result': '변환된 금액',
  'dashboard.currency.invalid': '0부터 1,000,000,000 사이의 금액을 입력하세요.',
  'dashboard.currency.unsupported': '이 통화 쌍은 사용할 수 없습니다.',
  'dashboard.currency.stale': '이 참고 환율은 오래되었을 수 있습니다.',
  'dashboard.currency.blocked': '환율 서비스 한도에 도달했습니다.',
  'dashboard.currency.failed': '환율을 새로고침하지 못했습니다.',
  'dashboard.currency.cooldown': '{time} 이후에 다시 시도하세요.',
  'dashboard.currency.source': 'Frankfurter를 통한 ECB 참고 환율',
  'dashboard.currency.notice': '정보 제공용 계산이며 거래 견적이 아닙니다.',
  'dashboard.currency.free': 'ECB 참고 환율은 ECB에서 무료로 제공됩니다.',
  'dashboard.currency.date': '환율 기준일: {date}',
} satisfies TranslationOf<typeof En>

export default messages
