/**
 * The settings screens — profile, language, appearance, security,
 * notifications, workspace and billing, in Korean.
 *
 * Authored from `../en/settings`, which is our own English copy — never another
 * product's catalogue (`docs/SPEC.md` §1, §8.9).
 *
 * Korean has no plural inflection, so `Intl.PluralRules` reports the single
 * category `other` and every `one`/`other` pair English writes collapses to one
 * branch. Spacing is the thing to get right instead: a counter noun (개, 명, 박,
 * 일) is written separately from the numeral, and a particle is chosen for the
 * noun it follows.
 */

import type En from '../en/settings'
import type { TranslationOf } from '../../types'

const messages = {
  'nav.releases': '릴리스 기록',
  'nav.releases.hint': '개선 사항 살펴보기',
  'releases.title': '릴리스 기록',
  'releases.description':
    'planned.travel에 출시된 개선 사항과 수정 사항입니다.',
  'releases.version': '버전 {version}',
  'releases.shipped': '출시일 {date}',
  'releases.updated': '노트 수정일 {date}',
  'releases.features': '개선 사항',
  'releases.fixes': '수정 사항',
  'releases.empty.title': '아직 릴리스 노트가 없습니다',
  'releases.empty.body': '게시된 개선 사항과 수정 사항이 여기에 표시됩니다.',
  'releases.error': '릴리스 기록을 불러올 수 없습니다. 다시 시도해 주세요.',
  'releases.olderError':
    '이전 릴리스를 불러올 수 없습니다. 현재 목록은 그대로 유지됩니다.',
  'releases.retry': '다시 시도',
  'releases.loading': '릴리스 기록을 불러오는 중…',
  'releases.older': '이전 릴리스 보기',
  'releases.fallback': '이 노트는 영어로 제공됩니다.',
  'releases.loaded': { other: '이전 릴리스 {value}개를 불러왔습니다.' },

  'workspace.invite.invite': '초대',
  'workspace.invite.resend': '다시 보내기',
  'workspace.invite.revoke': '취소',
  'workspace.invite.confirm': '초대 취소',
  'workspace.invite.expired': '만료됨',
  'workspace.invite.by': '초대한 사람: {name}',
  'workspace.invite.sent': '초대를 보냈습니다',
  'workspace.invite.revoked': '초대를 취소했습니다',
  'workspace.invite.delivery':
    '초대가 저장되었지만 이메일을 보내지 못했습니다. 다시 보내세요.',
  'workspace.invite.duplicate':
    '대기 중인 초대가 이미 있습니다. 다시 보내세요.',
  'workspace.invite.existing': '이 사람은 이미 워크스페이스 멤버입니다.',
  'workspace.invite.failed':
    '초대를 사용할 수 없습니다. 목록을 새로 고치고 다시 시도하세요.',
  'workspace.invite.reload': '초대 새로 고침',

  'page.eyebrow': '계정',
  'page.title': '설정',
  'page.description':
    '나와 워크스페이스, 그리고 planned.travel이 움직이는 방식에 관한 모든 것',
  'page.error': '설정을 불러오지 못했어요',
  'nav.label': '설정 섹션',
  'nav.profile': '프로필',
  'nav.profile.hint': '나, 그리고 날짜와 금액을 읽는 방식',
  'nav.language': '언어',
  'nav.language.hint': '모든 화면이 말하는 언어',
  'nav.appearance': '화면',
  'nav.appearance.hint': '테마와 모션, 지도',
  'nav.security': '보안',
  'nav.security.hint': '비밀번호, 2단계 인증, 패스키',
  'nav.notifications': '알림',
  'nav.notifications.hint': '알림함과 이메일, 푸시',
  'nav.workspace': '워크스페이스',
  'nav.workspace.hint': '멤버와 공용 기본값',
  'nav.admin': '워크스페이스 콘솔',
  'nav.admin.hint': '멤버, 초대 및 최근 활동',
  'nav.billing': '결제',
  'nav.billing.hint': '플랜과 좌석, 청구서',
  'action.save': '변경 사항 저장',
  'error.retryBody':
    '잃어버린 것은 없어요. 연결을 확인하고 다시 시도해 주세요.',
  'role.owner': '소유자',
  'role.admin': '관리자',
  'role.member': '멤버',
  'regional.workspaceDefault': '워크스페이스 기본값 — {value}',
  'regional.currency.AUD': '호주 달러',
  'regional.currency.CAD': '캐나다 달러',
  'regional.currency.CHF': '스위스 프랑',
  'regional.currency.EUR': '유로',
  'regional.currency.GBP': '영국 파운드',
  'regional.currency.JPY': '일본 엔',
  'regional.currency.PLN': '폴란드 즈워티',
  'regional.currency.SEK': '스웨덴 크로나',
  'regional.currency.USD': '미국 달러',
  'regional.distance.metric': '킬로미터',
  'regional.distance.imperial': '마일',
  'profile.error': '프로필을 불러오지 못했어요',
  'profile.account.title': '내 계정',
  'profile.account.description':
    '이름과 이메일은 로그인에 쓰는 계정에서 가져와요.',
  'profile.email.verified': '이메일 확인 완료',
  'profile.email.unverified': '이메일 미확인',
  'profile.twoFactor.on': '2단계 인증 켬',
  'profile.figure.workspace': '워크스페이스',
  'profile.figure.role': '역할',
  'profile.figure.joined': '가입일',
  'profile.figure.joinedUnknown': '기록 없음',
  'profile.regional.title': '날짜와 금액, 단위',
  'profile.regional.description':
    '여기서 고른 값은 나에게만 워크스페이스 기본값보다 앞서요. 기본값으로 두면 워크스페이스를 따라가요.',
  'profile.regional.saving': '설정을 저장하는 중',
  'profile.regional.saved': '설정을 저장했어요',
  'profile.regional.saveFailed': '설정을 저장하지 못했어요',
  'profile.language.label': '언어',
  'profile.language.hint':
    '전용 화면에서 고를 수 있어요. 모든 언어가 자기 문자로 적혀 있어요.',
  'profile.language.action': '바꾸기',
  'profile.timezone.label': '시간대',
  'profile.timezone.hint': '출발과 도착 시간은 이 기준으로 보여 드려요.',
  'profile.currency.label': '통화',
  'profile.currency.hint':
    '새 여행은 이 통화로 시작해요. 여행마다 따로 바꿀 수 있어요.',
  'profile.dateFormat.label': '날짜 형식',
  'profile.weekStart.label': '주의 시작',
  'profile.weekStart.hint': '휴가 연간 달력을 포함해 모든 달력에 적용돼요.',
  'profile.distance.label': '거리',
  'language.error': '언어 설정을 불러오지 못했어요',
  'language.section.title': '언어',
  'language.section.description':
    '모든 화면과 버튼, 날짜가 여기서 고른 언어로 읽혀요. 스물세 개 언어가 각자의 문자로 적혀 있어요.',
  'language.label': '언어 고르기',
  'language.followWorkspace': '워크스페이스 따르기',
  'language.state.yours': '내 언어',
  'language.state.workspace': '워크스페이스에서 온 값',
  'language.state.hint.override':
    '내가 직접 고른 언어예요. 로그인하는 모든 기기에서 나에게만 적용돼요.',
  'language.state.hint.workspace':
    '나만의 언어를 정하지 않았으니 워크스페이스에 설정된 언어로 읽게 돼요. 소유자나 관리자가 워크스페이스에서 바꿀 수 있어요.',
  /**
   * Spoken in the language just chosen, so it has to read as Korean written
   * by a Korean rather than as a translated English sentence.
   */
  'language.saved': '{language} — 이제 planned.travel이 쓰는 언어예요',
  'language.saveFailed': '언어를 바꾸지 못했어요',
  'language.saveFailedBody':
    '잃어버린 것은 없고 지금도 {language} 화면을 보고 계세요. 연결을 확인한 뒤 다시 골라 주세요.',
  'language.reload.title': '언어를 저장했어요',
  'language.reload.body':
    '이 페이지가 {language} 화면으로 바꾸는 것을 끝내지 못했어요. 새로 고치면 새 언어로 읽을 수 있어요.',
  'language.sample.title': '날짜와 숫자가 보이는 방식',
  'language.sample.description':
    '같은 값 세 개를 이 언어가 쓰는 방식으로 적어 봤어요.',
  'language.sample.date': '날짜',
  'language.sample.number': '숫자',
  'language.sample.money': '금액',
  'language.legal':
    '이용약관과 개인정보 처리방침은 영어로만 게시해요. 그 밖의 모든 것은 번역돼 있어요.',
  'appearance.layout.title': '레이아웃',
  'appearance.layout.label': '넓은 레이아웃',
  'appearance.layout.hint':
    '앱의 전체 너비를 사용하고 대시보드 위젯을 다가오는 여행과 위쪽으로 맞춥니다. 이 브라우저에만 저장됩니다.',
  'appearance.error': '화면 설정을 불러오지 못했어요',
  'appearance.theme.title': '테마',
  'appearance.theme.description':
    '두 테마 모두 뒤집은 것이 아니라 따로 설계했어요. 더 편하게 읽히는 쪽을 골라 주세요.',
  'appearance.theme.light': '라이트',
  'appearance.theme.lightHint': '하루 종일 따뜻한 종이',
  'appearance.theme.dark': '다크',
  'appearance.theme.darkHint': '검정이 아닌 따뜻한 숯빛',
  'appearance.theme.system': '시스템',
  'appearance.theme.systemHint': '기기를 따라가요',
  'appearance.theme.showing': '지금은 {palette} 팔레트를 보고 계세요.',
  'appearance.theme.showingSystem':
    '지금은 기기를 따라 {palette} 팔레트를 보고 계세요.',
  'appearance.palette.light': '라이트',
  'appearance.palette.dark': '다크',
  'appearance.motion.title': '모션과 지도',
  'appearance.motion.label': '모션 줄이기',
  'appearance.motion.hint':
    '등장 애니메이션을 단순한 페이드로 바꿔요. 운영체제의 모션 줄이기 설정도 항상 존중해요.',
  'appearance.map.label': '지도 스타일',
  'appearance.map.hint': '플래너와 아틀라스에서 쓰는 바탕 지도예요.',
  'appearance.map.workspace': '워크스페이스 따르기',
  'appearance.map.workspaceHint': '워크스페이스 소유자가 고른 스타일이에요.',
  'appearance.map.auto': '자동',
  'appearance.map.autoHint': '라이트나 다크 테마를 따라가요.',
  'appearance.map.paper': '종이',
  'appearance.map.paperHint': '어떤 테마에서도 따뜻하고 밝아요.',
  'appearance.map.charcoal': '숯',
  'appearance.map.charcoalHint': '어떤 테마에서도 따뜻하고 어두워요.',
  'appearance.map.quiet': '조용한 지도',
  'appearance.map.quietHint': '도로 이름이 없어서 핀이 먼저 보여요.',
  /* The shoulder-safety switch: the bookings desk and the transports tab both obey it. */
  'appearance.privacy.title': '함께 보는 화면에서',
  'appearance.privacy.codesLabel': '확인 코드는 요청할 때까지 가리기',
  'appearance.privacy.codesHint':
    '예약 번호와 확인 코드는 예약 데스크와 이동 화면에서 가려 두고, 클릭하거나 탭할 때만 보여 주며 다른 곳으로 넘어가면 다시 가립니다. 금액은 절대 가리지 않습니다.',
  'appearance.saveFailed': '그 변경은 저장되지 않았어요',
  'appearance.saveFailedBody':
    '여기서는 보이지만, 다음에 다른 기기로 로그인하면 반영되지 않아요.',
  'security.error': '보안 설정을 불러오지 못했어요',
  'security.unverified.title': '이메일 주소가 아직 확인되지 않았어요',
  'security.unverified.body':
    '비밀번호 재설정과 여행 초대는 {email} 주소로 가요. 확인하는 것이 그 주소가 내 것이라는 증명이에요.',
  'security.unverified.action': '링크 다시 보내기',
  'security.signin.title': '로그인',
  'security.signin.description':
    '본인임을 증명하는 방법이에요. 2단계 인증과 패스키는 둘 다 비밀번호 하나보다 강해요.',
  'security.email.label': '이메일 주소',
  'security.email.verified': '확인됨',
  'security.email.unverified': '미확인',
  'security.password.label': '비밀번호',
  'security.password.hint':
    '언제든 바꿀 수 있어요. 예전 비밀번호를 묻지 않고 한 번만 쓰는 링크를 보내 드려요.',
  'security.password.action': '비밀번호 변경',
  'security.twoFactor.label': '2단계 인증',
  'security.twoFactor.onHint':
    '이메일과 비밀번호로 로그인할 때 신뢰하는 브라우저가 아니면 인증 앱 코드를 요청합니다.',
  'security.twoFactor.offHint':
    '비밀번호에 인증 앱의 여섯 자리 코드를 더할 수 있어요.',
  'security.twoFactor.on': '켬',
  'security.twoFactor.off': '끔',
  'security.twoFactor.manage': '관리',
  'security.twoFactor.enable': '켜기',
  'security.passkeys.label': '패스키',
  'security.passkeys.hint':
    '아무것도 입력하지 않고 지문이나 얼굴, 보안 키로 로그인해요.',
  'security.passkeys.action': '패스키 관리',
  'security.session.title': '이 세션',
  'security.session.description': '지금 이 글을 읽고 있는 브라우저예요.',
  'security.session.label': '로그인 계정',
  'security.session.expires': '만료 {date}',
  'security.session.expiresSoon': '곧',
  'security.session.noExpiry': '만료 기록 없음',
  'security.signOut.label': '로그아웃',
  'security.signOut.hint':
    '이 세션을 끝내고 로그인 화면으로 돌아가요. 다른 기기는 로그인 상태로 남아요.',
  'security.signOut.pending': '로그아웃하는 중',
  'security.signOut.failed': '로그아웃되지 않았어요',
  'security.signOut.failedBody': '연결을 확인하고 다시 시도해 주세요.',
  'notifications.error': '알림 설정을 불러오지 못했어요',
  'notifications.title': '알림',
  'notifications.description':
    '모든 스위치는 나에게만 적용돼요. 꺼도 그 일이 일어나지 않는 건 아니고, 알려 드리지 않게 되는 것뿐이에요.',
  'notifications.caption': '어떤 알림을 어떤 경로로 받을지',
  'notifications.event': '이벤트',
  'notifications.switch': '{event} — {channel} 알림',
  'notifications.saveFailed': '그 설정은 저장되지 않았어요',
  'notifications.saveFailedBody':
    '스위치를 원래대로 돌려 놨어요. 연결을 확인하고 다시 시도해 주세요.',
  'notifications.channel.in_app': '앱 안에서',
  'notifications.channel.in_app.hint': '상단 바의 종',
  'notifications.channel.email': '이메일',
  'notifications.channel.email.hint': '로그인에 쓰는 주소로 보내요',
  'notifications.channel.push': '푸시',
  'notifications.channel.push.hint': '허용한 기기로',
  'notifications.event.trip.invited': '여행 초대',
  'notifications.event.trip.invited.hint':
    '누군가 계획 중인 여행에 나를 넣었을 때.',
  'notifications.event.trip.updated': '계획 변경',
  'notifications.event.trip.updated.hint':
    '함께하는 여행에서 하루나 들르는 곳, 날짜가 움직였을 때.',
  'notifications.event.trip.starting_soon': '출발 알림',
  'notifications.event.trip.starting_soon.hint':
    '여행이 시작되기 며칠 전의 짧은 알림.',
  'notifications.event.reservation.reminder': '예약 알림',
  'notifications.event.reservation.reminder.hint':
    '숙소나 식당, 티켓의 날이 다가올 때.',
  'notifications.event.expense.added': '새 지출',
  'notifications.event.expense.added.hint':
    '함께하는 여행에서 누군가 쓴 돈을 기록했을 때.',
  'notifications.event.expense.settled': '정산된 잔액',
  'notifications.event.expense.settled.hint':
    '내가 함께 있던 잔액이 지급됐을 때.',
  'notifications.event.list.assigned': '맡겨진 항목',
  'notifications.event.list.assigned.hint':
    '준비물이나 할 일 목록의 항목이 내 몫이 됐을 때.',
  'notifications.event.collab.message': '여행 대화',
  'notifications.event.collab.message.hint':
    '함께 떠나는 여행에 새 메시지가 올라왔을 때.',
  'notifications.event.organization.invited': '워크스페이스 초대',
  'notifications.event.organization.invited.hint':
    '워크스페이스에 초대받았을 때.',
  'notifications.event.billing.plan_changed': '구독 변경',
  'notifications.event.billing.plan_changed.hint':
    '워크스페이스가 다른 플랜으로 바뀔 때.',
  'notifications.event.billing.invoice_paid': '결제 영수증',
  'notifications.event.billing.invoice_paid.hint':
    '워크스페이스 청구서가 결제됐을 때.',
  'notifications.event.billing.payment_failed': '결제 문제',
  'notifications.event.billing.payment_failed.hint':
    '워크스페이스 청구가 실패했을 때.',
  'workspace.error': '워크스페이스를 불러오지 못했어요',
  'workspace.summary.description': '{plan} 플랜 · {date} 생성',
  'workspace.summary.createdRecently': '최근',
  'workspace.summary.billingAction': '플랜과 결제',
  'workspace.seats.label': '쓰고 있는 좌석',
  /**
   * Korean counts the whole before the part, and each figure keeps the 석
   * counter it is measured in.
   */
  'workspace.seats.value': '{limit}석 중 {used}석',
  'workspace.seats.note':
    '처리되지 않은 초대도 좌석을 차지하니, 워크스페이스가 지불한 것보다 많은 사람을 넣을 수는 없어요.',
  'workspace.seatsFull.title': '이 플랜의 좌석이 모두 찼어요',
  'workspace.seatsFull.body':
    '{members}과 {invitations}이 {limit}석을 모두 채웠어요.',
  'workspace.seatsFull.action': '좌석 늘리기',
  'workspace.members.count': { other: '멤버 {value}명' },
  'workspace.invitations.count': { other: '대기 중인 초대 {value}건' },
  'workspace.members.title': '멤버',
  'workspace.members.description':
    '이 워크스페이스의 여행과 금액, 파일을 볼 수 있는 사람 모두예요.',
  'workspace.members.tableLabel': '이 워크스페이스의 멤버',
  'workspace.members.person': '사람',
  'workspace.members.role': '역할',
  'workspace.members.joined': '참여',
  'workspace.invitations.title': '초대',
  'workspace.invitations.description':
    '초대는 받았지만 아직 참여하지 않은 사람들이에요.',
  'workspace.invitations.emptyTitle': '처리되지 않은 초대가 없어요',
  'workspace.invitations.emptyBody':
    '이 워크스페이스에 초대한 사람은 모두 이미 참여했어요.',
  'workspace.invitations.expires': '만료 {date}',
  'workspace.invitations.expiresSoon': '곧',
  'workspace.defaults.title': '공용 기본값',
  'workspace.defaults.description':
    '새 여행과 새 멤버가 처음 쓰는 값이에요. 누구나 프로필에서 자기 것만 바꿀 수 있어요.',
  'workspace.defaults.readOnly': '읽기 전용',
  'workspace.defaults.saving': '워크스페이스 기본값을 저장하는 중',
  'workspace.defaults.saved': '워크스페이스 기본값을 저장했어요',
  'workspace.defaults.saveFailed': '워크스페이스 기본값을 저장하지 못했어요',
  'workspace.defaults.saveFailedBody':
    '소유자나 관리자만 바꿀 수 있어요. 연결을 확인한 뒤 다시 시도해 주세요.',
  'workspace.currency.label': '기본 통화',
  'workspace.currency.hint': '새 여행의 예산은 이 통화로 잡아요.',
  'workspace.language.label': '언어',
  'workspace.language.hint': '자기 언어를 고르지 않은 멤버가 읽는 언어예요.',
  'workspace.timezone.label': '시간대',
  'workspace.dateFormat.label': '날짜 형식',
  'workspace.weekStart.label': '주의 시작',
  'workspace.distance.label': '거리',
  'billing.error': '결제 정보를 불러오지 못했어요',
  'billing.loading': '플랜과 영수증을 불러오는 중',
  'billing.status.none': '구독 없음',
  'billing.status.trialing': '체험 중',
  'billing.status.active': '이용 중',
  'billing.status.past_due': '결제 실패',
  'billing.status.unpaid': '미결제',
  'billing.status.paused': '일시 중지',
  'billing.status.canceled': '해지됨',
  'billing.status.incomplete': '미완료',
  'billing.status.incomplete_expired': '만료됨',
  'billing.return.pending': '요금제 변경 확인 중',
  'billing.return.checking': '결제 상태 확인 중',
  'billing.return.confirmed': '요금제 확인 완료',
  'billing.return.scheduled': '요금제 변경 예약됨',
  'billing.return.delayed': '확인이 지연되고 있습니다',
  'billing.return.body':
    '새로고침하여 다시 확인하세요. 변경이 확인되지 않으면 지원팀에 문의하세요.',
  'billing.return.scheduledBody':
    '변경 사항은 {date}에 적용됩니다. 그때까지 현재 요금제가 유지됩니다. 좌석 수 변경을 확인하는 것은 아닙니다.',

  'billing.checkout.cancelledTitle': '결제를 취소했어요',
  'billing.checkout.cancelledBody': '청구된 것은 없고 플랜도 그대로예요.',
  'billing.portal.backTitle': 'Polar에서 돌아왔어요',
  'billing.portal.backBody':
    '거기서 바꾼 내용은 Polar가 확인하는 대로 여기에 반영돼요.',
  'billing.refresh': '새로 고침',
  'billing.readOnly.title': '이 워크스페이스의 멤버예요',
  'billing.readOnly.body':
    '구독은 소유자나 관리자만 바꿀 수 있어요. 아래 내용은 모두 읽기 전용이에요.',
  'billing.hero.label': '현재 플랜',
  'billing.hero.endsAtPeriod': '기간이 끝나면 종료',
  'billing.hero.perYear': '/년',
  'billing.hero.perMonth': '/월',
  'billing.hero.freeAllowance': '여행 {trips}개, 혼자 여행',
  'billing.hero.perSeatLine': '멤버 {seats}명 × {price}',
  'billing.hero.singleTraveller': '여행자 한 명',
  'billing.price.free': '무료',
  'billing.provider.opening': 'Polar를 여는 중',
  'billing.renewal.trialEndsToday':
    '무료 체험이 오늘 끝납니다. 그 전에 해지하지 않으면 첫 결제가 이루어집니다.',
  'billing.renewal.trialEndsIn': {
    other:
      '무료 체험이 {value}일 뒤에 끝납니다. 그 전에 해지하지 않으면 첫 결제가 이루어집니다.',
  },
  'billing.renewal.trialEnded': '체험이 끝났어요.',
  'billing.renewal.endsNoDate': '이 플랜은 종료될 예정이고 갱신되지 않아요.',
  'billing.renewal.endsOn':
    '이 플랜은 {date}에 끝나요. 삭제되는 것은 없고, 유료 모듈만 잠겨요.',
  'billing.renewal.pastDue':
    '지난번 결제가 되지 않았어요. 유료 모듈을 잃기 전에 카드를 업데이트해 주세요.',
  'billing.renewal.unpaid':
    '이 구독은 미결제 상태이고 유료 모듈은 잠겨 있어요.',
  'billing.renewal.paused':
    '이 구독은 일시 중지 상태예요. 다시 떠날 준비가 되면 재개해 주세요.',
  'billing.renewal.lapsed':
    '예약과 여행 일지를 다시 쓰려면 아래에서 플랜을 골라 주세요.',
  'billing.renewal.incomplete':
    'Polar가 아직 이 결제의 확인을 기다리고 있어요.',
  'billing.renewal.free':
    '한 번에 두 개의 여행까지, 무료로. 부족해지면 언제든 올리면 돼요.',
  'billing.renewal.auto': '자동으로 갱신돼요.',
  'billing.renewal.renewsOn': '{date}에 갱신돼요.',
  'billing.usage.title': '사용량',
  'billing.usage.description':
    '실시간으로 세니 숫자가 낡는 일이 없어요. 한도는 지금 적용 중인 플랜을 따라요.',
  'billing.quota.seats': '멤버',
  'billing.quota.trips': '여행',
  'billing.quota.storageBytes': '저장 공간',
  'billing.quota.unlimited': '무제한',
  'billing.quota.places': '장소',
  'billing.quota.placesHint': '이 워크스페이스의 모든 여행 기준',
  'billing.quota.exhausted.places': '장소 한도를 모두 사용했습니다',
  'billing.quota.over.places': '장소 한도를 {value}개 초과했습니다',
  'billing.quota.noLimit': '이 플랜에는 한도가 없어요',
  'billing.quota.used': '{quota} 사용',
  'billing.quota.value': '한도 {limit} 중 {used} 사용',
  'billing.quota.over.seats': { other: '이 플랜의 한도를 {value}석 넘겼어요' },
  'billing.quota.over.trips': {
    other: '이 플랜의 한도를 여행 {value}개만큼 넘겼어요',
  },
  'billing.quota.over.storage': '이 플랜의 한도를 {value} 넘겼어요',
  'billing.quota.exhausted.seats': '이 플랜의 좌석이 모두 찼어요',
  'billing.quota.exhausted.trips': '이 플랜의 여행 자리가 모두 쓰였어요',
  'billing.quota.exhausted.storage': '이 플랜의 저장 공간이 가득 찼어요',
  'billing.quota.left': '{value} 남음',
  'billing.plans.title': '플랜',
  'billing.plans.description':
    '플랜은 언제든 바꿀 수 있어요. 상향은 날짜에 맞춰 일할 계산되고, 하향은 이미 결제한 기간이 끝난 뒤에 적용돼요.',
  'billing.interval.label': '결제 주기',
  'billing.interval.monthly': '월간',
  'billing.interval.yearly': '연간',
  'billing.plan.free.name': '프리',
  'billing.plan.free.tagline': '다음 두 여행을 계획해요',
  'billing.plan.free.feature.trips': '한 번에 두 개의 여행과 최대 150개의 장소',
  'billing.plan.free.feature.itinerary': '하루하루의 일정과 지도',
  'billing.plan.free.feature.lists': '준비물 목록과 간단한 예산',
  'billing.plan.free.feature.atlas': '다녀온 곳을 기록하는 세계 지도',
  'billing.plan.solo.name': '솔로',
  'billing.plan.solo.tagline': '모든 것을 직접 계획하는 여행자에게',
  'billing.plan.solo.feature.trips': '여행과 장소 무제한',
  'billing.plan.solo.feature.modules': '예약과 일지, 예산, 준비물 — 모든 모듈',
  'billing.plan.solo.feature.storage': '사진과 문서용 5 GB',
  'billing.plan.solo.feature.export': 'PDF와 캘린더 내보내기',
  'billing.plan.crew.name': '크루',
  'billing.plan.crew.tagline': '가족과 친구, 작은 팀에게',
  'billing.plan.crew.feature.members': '최대 열 명까지, 한 사람 단위로 결제',
  'billing.plan.crew.feature.realtime': '커서까지 보이는 실시간 공동 작업',
  'billing.plan.crew.feature.everything': '무제한 여행과 장소, 모든 모듈',
  'billing.plan.crew.feature.storage': '모두의 사진과 서류를 둘 공용 공간',
  'billing.plan.current': '현재 플랜',
  'billing.plan.currentBadge': '현재',
  'billing.plan.popular': '인기',
  'billing.plan.switchYearly': '연간으로 바꾸기',
  'billing.plan.switchMonthly': '월간으로 바꾸기',
  'billing.plan.upgradeTo': '{plan} 플랜으로 올리기',
  'billing.plan.changeTo': '{plan} 플랜으로 바꾸기',
  'billing.plan.perMemberMonth': '/1인/월',
  'billing.plan.perMonth': '/월',
  'billing.plan.alwaysFree': '언제나 무료, 카드 없이',
  'billing.plan.billedYearly': '해마다 {amount} 청구',
  'billing.plan.billedMonthly': '달마다 {amount} 청구',
  'billing.plan.members': '멤버',
  'billing.plan.membersHint': '언제든 바꿀 수 있어요. 결제도 따라가요.',
  'billing.plan.seatOption': { other: '멤버 {value}명' },
  'billing.invoices.number': '청구서',
  'billing.invoices.date': '날짜',
  'billing.invoices.amount': '금액',
  'billing.invoices.status': '상태',
  'billing.invoice.paid': '결제 완료',
  'billing.invoice.draft': '임시',
  'billing.invoice.void': '무효',
  /**
   * Polar's order vocabulary, and the actions around one order's document.
   *
   * An order is not an invoice: a draft order has no invoice at all, and an
   * order can be refunded or partly refunded. `billing.invoices.*` above was
   * written against the invoice model this replaced, so the words that describe
   * an order live here rather than being bent into that group.
   */
  'billing.provider.rejected':
    '결제 제공업체가 그 요청을 거부했습니다. 잠시 후 다시 시도해 주세요.',
  'billing.failure.reference': '지원팀에 알려 줄 참조 번호: {reference}',
  'billing.failure.forbidden':
    '이 워크스페이스의 결제에 대해서는 현재 역할로 할 수 없습니다. 소유자나 관리자에게 요청하세요.',
  'billing.failure.providerRefused':
    'Polar가 해당 변경을 받아들이지 않았습니다. 좌석 수와 멤버 수를 비교해 본 뒤 다시 시도하거나 결제 포털을 이용하세요.',
  'billing.failure.rateLimited':
    'Polar가 지금 혼잡합니다. 변경된 내용은 없습니다. 1분 후에 다시 시도하세요.',
  'billing.failure.notConnected':
    '이 배포에는 아직 결제가 연결되어 있지 않아 변경된 내용이 없습니다. 지원팀에 문의하세요.',
  'billing.failure.orderNotInvoiceable':
    'Polar가 이 주문의 청구서를 발급할 수 없습니다. 청구 이름이나 주소가 없다면 결제 포털에서 추가한 뒤 다시 시도하고, 그렇지 않으면 지원팀에 문의하세요.',
  'billing.discount.toggle': '프로모션 코드가 있으신가요?',
  'billing.discount.label': '프로모션 코드',
  'billing.discount.hint': '다음에 선택하는 요금제에 적용됩니다.',
  'billing.discount.hintCurrent':
    '현재 요금제에 적용하거나 아래에서 요금제를 선택하세요.',
  'billing.discount.applyCurrent': '현재 요금제에 적용',
  'billing.discount.applying': '코드 적용 중…',
  'billing.discount.invalidFormat': '코드는 3~64자의 영문자와 숫자입니다.',
  'billing.discount.rejected.invalid':
    '유효하지 않은 코드입니다. 확인 후 다시 시도하세요.',
  'billing.discount.rejected.rateLimited':
    '시도한 코드가 너무 많습니다. 1시간 후 다시 시도하세요.',
  'billing.discount.rejected.notApplicable':
    '이 코드는 이 요금제에 적용되지 않습니다.',
  'billing.discount.rejected.busy':
    '지금은 코드를 확인할 수 없습니다. 1분 후 다시 시도하세요.',
  'billing.discount.nextRenewal': '프로모션 코드는 다음 갱신부터 적용됩니다.',
  'billing.discount.appliedTitle': '프로모션 코드 적용됨',
  'billing.hero.manage': '결제 관리',
  'billing.hero.manageHint':
    '카드, 청구 주소, 사업자번호, 영수증, 해지는 청구서를 발행하는 Polar에 있습니다.',
  'billing.hero.manageHintNone':
    '아직 결제 프로필이 없습니다. 아래에서 유료 플랜을 고르면 만들어지고, 그 뒤부터 포털이 열립니다.',
  'billing.portal.opening': '결제 포털을 여는 중',
  'billing.plan.notApplied': '그 변경은 적용되지 않았습니다',
  'billing.plan.cancelInPortal': '포털에서 해지',
  'billing.plan.seatsOverMax': {
    other:
      '이 워크스페이스에는 멤버가 {members}명이고 {plan}은 최대 {max}명까지 청구합니다. 바꾸기 전에 {value}명을 내보내세요.',
  },
  'billing.plan.seatsBelowMembers':
    '멤버가 {members}명입니다. 최소 그만큼의 좌석을 고르세요. Polar는 배정보다 좌석이 적은 구독을 거부합니다.',
  'billing.orders.title': '주문',
  'billing.orders.description': '이 워크스페이스의 모든 주문을 최신순으로.',
  'billing.orders.receipts': '모든 영수증',
  'billing.orders.unavailableTitle': '주문을 불러오지 못했습니다',
  'billing.orders.unavailableBody':
    'Polar가 이력에 대해 제때 응답하지 않았습니다. 위의 내용은 모두 최신입니다. 잠시 후 다시 시도하거나 결제 포털에서 전체 기록을 확인하세요.',
  'billing.orders.emptyTitle': '아직 주문이 없습니다',
  'billing.orders.emptyCustomer':
    '청구 기간이 끝나는 대로 첫 청구서가 여기에 나타납니다.',
  'billing.orders.emptyNoCustomer':
    '이 워크스페이스에는 청구된 적이 없습니다. 유료 플랜을 고르면 청구서가 여기에 모입니다.',
  'billing.orders.tableLabel': '주문 이력',
  'billing.orders.document': '문서',
  'billing.orders.dateUnknown': '날짜 미상',
  'billing.order.pending': '대기 중',
  'billing.order.refunded': '환불됨',
  'billing.order.partiallyRefunded': '일부 환불됨',
  'billing.order.noInvoiceDraft': '주문이 초안인 동안에는 청구서가 없습니다',
  'billing.order.preparing': '준비 중',
  'billing.order.renderingHint':
    'Polar가 청구서 {number}을 아직 만들고 있습니다. 다운로드는 몇 초 뒤에 돌아옵니다.',
  'billing.order.fetching': '청구서를 가져오는 중',
  'billing.order.generating': 'Polar가 청구서를 준비하고 있습니다',
  'billing.order.pdfLabel': '청구서 {number}을 PDF로',
  'billing.order.stillWritingTitle':
    'Polar가 그 청구서를 아직 작성하고 있습니다',
  'billing.order.stillWritingBody':
    '청구서 {number}을 만들고 있습니다. 다운로드는 몇 초 뒤에 저절로 돌아옵니다.',
  'billing.order.openFailed': '그 청구서는 열리지 않았습니다',
  // 09-S1a: the passkeys screen. 09-S1b and 09-S1c append their keys below this line.
  'passkeys.page.eyebrow': '계정',
  'passkeys.page.title': '패스키',
  'passkeys.page.description':
    '패스키를 쓰면 아무것도 입력하지 않고 지문이나 얼굴, 보안 키로 로그인할 수 있어요.',
  'passkeys.page.back': '보안으로 돌아가기',
  'passkeys.list.label': '내 패스키',
  'passkeys.add.action': '패스키 추가',
  'passkeys.add.loading': '기기를 기다리는 중',
  'passkeys.add.added': '패스키를 추가했어요',
  'passkeys.add.dismissed': '패스키가 추가되지 않았어요',
  'passkeys.add.exists': '이 기기에는 이미 내 계정의 패스키가 있어요',
  'passkeys.add.failed': '패스키를 추가하지 못했어요. 다시 시도해 주세요.',
  'passkeys.add.stale':
    '안전을 위해 패스키를 관리하려면 최근에 로그인해야 해요. ‘다시 로그인’을 누르면 먼저 로그아웃된 다음 로그인 페이지로 이동해요.',
  'passkeys.error.sessionEnded':
    '세션이 끝났어요. 패스키 관리를 계속하려면 다시 로그인해 주세요.',
  'passkeys.signInAgain': '다시 로그인',
  'passkeys.add.limit':
    '패스키 {value}개 한도에 도달했어요. 다른 패스키를 추가하려면 하나를 삭제해 주세요.',
  'passkeys.add.unsupported':
    '이 브라우저에서는 패스키를 만들 수 없어요. 다른 브라우저나 기기를 사용해 보세요.',
  'passkeys.empty.title': '아직 패스키가 없어요',
  'passkeys.empty.body':
    '하나 추가하면 아무것도 입력하지 않고 지문이나 얼굴, 보안 키로 로그인할 수 있어요.',
  'passkeys.row.fallbackName': '패스키 · {date} 추가',
  'passkeys.row.added': '{date} 추가',
  'passkeys.row.lastUsed': '마지막 사용: {date}',
  'passkeys.row.neverUsed': '아직 로그인에 쓴 적 없어요',
  'passkeys.badge.synced': '동기화됨',
  'passkeys.badge.singleDevice': '기기 한 대에만 있음',
  'passkeys.error.title': '패스키를 불러오지 못했어요',
  'passkeys.error.retry': '다시 시도',
  'passkeys.error.rateLimited':
    '시도가 너무 많아요. 몇 분 뒤에 다시 시도해 주세요.',
  'passkeys.error.generic': '연결을 확인한 뒤 다시 시도해 주세요.',
  // 09-S1b: naming a passkey.
  'passkeys.rename.action': '{name} 이름 바꾸기',
  'passkeys.rename.fieldLabel': '이 패스키에 이름 붙이기',
  'passkeys.rename.placeholder': '이름을 입력해 주세요. 예: 회사 휴대폰',
  'passkeys.rename.saving': '이름을 저장하는 중',
  'passkeys.rename.saved': '이름을 저장했어요',
  'passkeys.rename.cancel': '취소',
  'passkeys.rename.save': '저장',
  'passkeys.rename.failed': '이름을 저장하지 못했습니다. 다시 시도하세요.',
  'passkeys.rename.missing':
    '이름을 저장하지 못했습니다. 페이지를 새로고침하고 패스키 목록을 확인하세요.',
  'passkeys.rename.unknown':
    '저장 여부를 확인할 수 없습니다. 페이지를 새로고침하고 패스키 목록을 확인하세요.',
  'passkeys.rename.failedFor': '{name}: {detail}',
  'passkeys.delete.action': '{name} 삭제',
  'passkeys.delete.title': '이 패스키를 삭제할까요?',
  'passkeys.delete.body': '더 이상 {name}(으)로 이 계정에 로그인할 수 없어요.',
  'passkeys.delete.password': '비밀번호',
  'passkeys.delete.passwordHint': '확인을 위해 비밀번호를 입력해 주세요.',
  'passkeys.delete.unnamed': '이 이름 없는 패스키',
  'passkeys.delete.savedEntry':
    '기기나 비밀번호 관리자에 저장된 항목은 남아 있을 수 있습니다.',
  'passkeys.delete.confirmOnly':
    '설정한 다른 로그인 방법은 계속 사용할 수 있습니다. 패스키를 삭제하려면 최근에 로그인한 세션이 필요합니다. 로그인한 지 오래되었다면 다시 로그인해야 합니다.',
  'passkeys.delete.impersonated':
    '다른 계정으로 대신 작업하는 동안에는 패스키를 삭제할 수 없습니다.',
  'passkeys.delete.refreshed':
    '이 패스키를 사용할 수 없었습니다. 목록을 새로고침했습니다.',
  'passkeys.delete.unknown':
    '삭제 여부를 확인할 수 없습니다. 패스키 목록을 새로 고쳤습니다.',
  'passkeys.delete.confirm': '패스키 삭제',
  'passkeys.delete.cancel': '취소',
  'passkeys.delete.wrongPassword': '비밀번호가 맞지 않아요.',
  'passkeys.delete.stale':
    '안전을 위해 패스키를 삭제하려면 최근에 로그인해야 해요. ‘다시 로그인’을 누르면 먼저 로그아웃된 다음 로그인 페이지로 이동해요.',
  'passkeys.delete.removed': '패스키를 삭제했어요',
  'passkeys.delete.failed': '패스키를 삭제하지 못했어요. 다시 시도해 주세요.',
  'passkeys.delete.removing': '패스키를 삭제하는 중',
  'passkeys.delete.passwordRequired':
    '이 패스키를 삭제하려면 비밀번호를 입력해 주세요.',
  'workspace.departure.leave': '워크스페이스 나가기',
  'workspace.departure.remove': '멤버 제거',
  'workspace.departure.title': '{workspace} 멤버십을 종료할까요?',
  'workspace.departure.body':
    '{name} 님이 {workspace}에 접근할 수 없게 됩니다. 계정과 보관된 여행 및 비용 기록은 유지됩니다.',
  'workspace.departure.cancel': '취소',
  'workspace.departure.pending': '멤버십 종료 중…',
  'workspace.departure.lastOwner':
    '나가거나 이 소유자를 제거하기 전에 다른 멤버를 소유자로 지정하세요.',
  'workspace.departure.notPermitted':
    '현재 역할로는 이 멤버를 제거할 수 없습니다. 멤버 목록을 새로고침한 후 다시 시도하세요.',
  'workspace.departure.notFound':
    '이 사람은 더 이상 이 워크스페이스의 멤버가 아닙니다.',
  'workspace.departure.impersonated':
    '워크스페이스 멤버십을 변경하기 전에 다른 사용자로 활동하는 모드를 종료하세요.',
  'workspace.departure.failed':
    '결과를 확인할 수 없습니다. 워크스페이스를 새로고침한 후 다시 시도하세요.',
  'workspace.departure.removed': '멤버를 삭제했습니다',
  'workspace.departure.reload': '워크스페이스 새로고침',
  'workspace.departure.activationFailed':
    '이 워크스페이스를 나갔습니다. 계속하려면 다음 워크스페이스를 여세요.',
  'workspace.departure.recover': '다음 워크스페이스 열기',
  'twoFactor.back': '보안으로 돌아가기',
  'twoFactor.title': '2단계 인증',
  'twoFactor.description':
    '이메일과 비밀번호로 로그인할 때 두 번째 단계를 추가하세요.',
  'twoFactor.error': '2단계 인증 설정을 불러오지 못했습니다.',
  'twoFactor.steps.label': '2단계 인증 설정',
  'twoFactor.steps.password': '본인 확인',
  'twoFactor.steps.key': '인증 앱에 추가',
  'twoFactor.steps.confirm': '코드 입력',
  'twoFactor.steps.state.done': '완료됨',
  'twoFactor.steps.state.current': '현재 단계',
  'twoFactor.steps.state.todo': '시작 전',
  'twoFactor.password.label': '비밀번호',
  'twoFactor.password.hint': '로그인 방식을 변경하기 전에 다시 확인합니다.',
  'twoFactor.password.submit': '계속',
  'twoFactor.password.pending': '설정 중',
  'twoFactor.password.invalid': '비밀번호가 올바르지 않습니다.',
  'twoFactor.key.intro':
    '이 새 키를 인증 앱에 추가한 다음 코드를 확인하세요. 확인 전까지 현재 로그인 방식은 변경되지 않습니다.',
  'twoFactor.key.matrixLabel':
    '설정 코드. 동일한 키를 텍스트로도 확인할 수 있습니다',
  'twoFactor.key.matrixFailed':
    '이 키의 코드를 생성하지 못했습니다. 앱에 설정 키를 입력하세요.',
  'twoFactor.key.label': '설정 키',
  'twoFactor.key.copy': '키 복사',
  'twoFactor.key.copied': '키가 복사되었습니다',
  'twoFactor.key.copyFailed':
    '브라우저에서 키를 복사하지 못했습니다. 선택하여 직접 복사하세요.',
  'twoFactor.key.open': '인증 앱에서 열기',
  'twoFactor.key.startOver': '처음부터 다시 시작',
  'twoFactor.key.startOverHint':
    '이 설정을 취소해도 현재 로그인 방식은 변경되지 않습니다.',
  'twoFactor.key.next': '추가했습니다',
  'twoFactor.code.label': '앱의 코드',
  'twoFactor.code.submit': '2단계 인증 켜기',
  'twoFactor.code.pending': '확인 중',
  'twoFactor.code.invalid':
    '코드가 일치하지 않습니다. 휴대전화 시간을 확인하고 앱의 최신 코드를 입력하세요.',
  'twoFactor.rateLimited.title': '짧은 시간에 너무 많이 시도했습니다',
  'twoFactor.rateLimited.password':
    '이 작업을 다시 사용할 수 있을 때까지 기다린 후 재시도하세요. 입력한 내용은 유지됩니다.',
  'twoFactor.rateLimited.code':
    '이 작업을 다시 사용할 수 있을 때까지 기다린 후 재시도하세요. 입력한 내용은 유지됩니다.',
  'twoFactor.codes.title': '백업 코드',
  'twoFactor.codes.body':
    '휴대전화를 잃어버리면 각 코드를 한 번 사용할 수 있습니다. 지금만 표시되므로 안전한 곳에 보관하세요.',
  'twoFactor.codes.copyAll': '모두 복사',
  'twoFactor.codes.copied': '백업 코드가 복사되었습니다',
  'twoFactor.codes.download': '텍스트 파일로 다운로드',
  'twoFactor.codes.copyFailed':
    '브라우저에서 코드를 복사하지 못했습니다. 선택하여 직접 복사하세요.',
  'twoFactor.codes.stored': '이 백업 코드를 보관했습니다',
  'twoFactor.codes.done': '완료',
  'twoFactor.codes.gate': '계속하려면 상자를 선택하세요.',
  'twoFactor.codes.lost':
    '먼저 이 페이지를 떠나면 여기서 새 코드 묶음을 만들 수 있습니다. 기존 코드는 작동하지 않게 됩니다.',
  'twoFactor.codes.leave.title': '코드를 보관하지 않고 떠날까요?',
  'twoFactor.codes.leave.body':
    '백업 코드는 한 번만 표시됩니다. 지금 떠나면 여기서 새 코드 묶음을 만들 수 있습니다. 기존 코드는 작동하지 않게 됩니다.',
  'twoFactor.codes.leave.stay': '여기 머물기',
  'twoFactor.codes.leave.go': '떠나기',
  'twoFactor.on.title': '2단계 인증이 켜져 있습니다',
  'twoFactor.codes.remaining': {
    other: '남은 백업 코드 {value}개',
  },
  'twoFactor.codes.none':
    '남은 백업 코드가 없어요. 인증 앱을 쓸 수 있을 때 새 코드를 만들어 두세요.',
  'twoFactor.codes.failed':
    '백업 코드를 확인하지 못했어요. 다시 시도해 주세요.',
  'twoFactor.codes.checking': '백업 코드를 확인하는 중',
  'twoFactor.codes.generate': '새 백업 코드 만들기',
  'twoFactor.codes.stale': '남은 백업 코드 수를 보려면 다시 로그인해 주세요.',
  'twoFactor.on.badge': '켜짐',
  'twoFactor.on.body':
    '이메일과 비밀번호로 로그인할 때 신뢰하는 브라우저가 아니면 인증 앱 코드를 요청합니다. Google, Apple 또는 패스키로 로그인하면 코드를 요청하지 않습니다.',
  'twoFactor.replace.action': '백업 코드 교체',
  'twoFactor.replace.title': '백업 코드를 교체할까요?',
  'twoFactor.replace.body':
    '새 코드 묶음이 발급됩니다. 계속하면 현재 코드는 즉시 작동하지 않게 됩니다.',
  'twoFactor.replace.confirm': '교체',
  'twoFactor.replace.pending': '교체 중',
  'twoFactor.nopassword.title': '먼저 비밀번호를 설정하세요',
  'twoFactor.nopassword.body':
    '2단계 인증을 사용하려면 이 계정에 비밀번호가 필요합니다. 다음 페이지에서 이메일을 입력하면 설정 링크가 전송됩니다. 비밀번호를 설정하면 모든 곳에서 로그아웃됩니다. 다시 로그인한 후 여기로 돌아오세요.',
  'twoFactor.nopassword.action': '비밀번호 설정',
  'twoFactor.setup.pending': '확인 중',
  'twoFactor.off.action': '2단계 인증 끄기',
  'twoFactor.off.title': '2단계 인증을 끄시겠어요?',
  'twoFactor.off.body':
    '비밀번호를 아는 사람은 누구나 코드 없이 로그인할 수 있게 됩니다.',
  'twoFactor.off.confirm': '끄기',
  'twoFactor.off.pending': '끄는 중',
  'twoFactor.off.cancel': '켜진 상태로 유지',
  'security.other.label': '다른 기기에서 로그아웃',
  'security.other.description':
    '다른 기기는 다시 로그인해야 합니다. 연결은 비동기적으로 종료되며 신뢰하는 브라우저, Google, Apple 및 패스키는 계속 사용할 수 있습니다.',
  'security.other.committed':
    '다른 기기에서 로그아웃했습니다. 이 기기는 로그인 상태를 유지합니다.',
  'security.other.refused':
    '이 작업은 변경 사항을 적용하지 않았습니다. 다시 로그인하고 5분 이내에 확인하세요.',
  'security.other.unknown':
    '결과를 알 수 없습니다. 다른 작업을 시작하기 전에 상태를 확인하세요.',
  'security.other.pending':
    '다른 세션이 무효화되었습니다. 연결 종료에는 시간이 더 걸릴 수 있습니다.',
  'security.other.check': '상태 확인',
  'twoFactor.security.effect':
    '이 변경으로 다른 기기가 로그아웃되고 기존 브라우저 신뢰가 해제됩니다. 이 기기에는 새 세션이 발급됩니다.',
  'twoFactor.security.currentStep':
    '인증 앱의 현재 코드를 사용하세요. 보안 변경에 이미 사용했다면 새 코드를 기다리세요.',
  'twoFactor.security.invalidProof':
    '잘못되었거나 이미 사용한 코드입니다. 새 인증 코드 또는 사용하지 않은 백업 코드를 입력하세요.',
  'twoFactor.security.replace': '인증 앱 교체',
  'twoFactor.security.codesLost':
    '변경이 완료되었지만 새 백업 코드는 다시 표시할 수 없습니다. 다시 로그인하여 설정을 확인하세요.',
  'twoFactor.security.changed': '보안 설정이 변경되었습니다.',
  'twoFactor.security.fresh':
    '다시 로그인한 다음 5분 안에 이 보안 변경을 확인하세요.',
  'twoFactor.security.expired':
    '설정 시간이 만료되었습니다. 다시 시작하세요. 기존 인증 앱은 변경되지 않았습니다.',
  'twoFactor.security.stale':
    '보안 상태가 변경되었습니다. 다른 변경을 시작하기 전에 새로 고치세요.',
  'twoFactor.security.upgrade':
    '페이지를 새로 고쳐 업데이트된 보안 검사를 사용하세요.',
  'twoFactor.security.unavailable':
    '보안 변경을 사용할 수 없습니다. 새로 고쳐 다시 확인하세요.',
  'workspace.delete.email.deleted': '워크스페이스가 삭제되었습니다',
  'workspace.delete.email.receipt':
    '{name}이(가) 영구적으로 삭제되었습니다. 계정은 계속 활성 상태로 유지됩니다.',
  'workspace.delete.email.refused': '워크스페이스 삭제가 거부되었습니다',
  'workspace.delete.email.refusal': '{name}을(를) 삭제할 수 없습니다. {reason}',
  'workspace.delete.email.billing-unavailable':
    '결제 정보를 확인할 수 없습니다. 다시 시도해 주세요.',
  'workspace.delete.email.live-subscription':
    '이용 중인 구독으로 인해 삭제할 수 없습니다.',
  'workspace.delete.email.has-other-members':
    '이 워크스페이스에 아직 다른 멤버가 있습니다.',
  'workspace.delete.email.footer': '이 워크스페이스의 삭제를 요청하셨습니다.',

  'taxonomy.title': '장소 카테고리',
  'taxonomy.description': '이 작업 공간의 장소를 정리하세요.',
  'taxonomy.addCategory': '카테고리 추가',
  'taxonomy.readOnly':
    '작업 공간 소유자와 관리자가 카테고리를 관리할 수 있습니다.',
  'taxonomy.empty': '아직 카테고리가 없습니다. 장소는 미분류로 둘 수 있습니다.',
  'taxonomy.placeCount': '장소 수: {count}',
  'taxonomy.moveUp': '{name} 위로 이동',
  'taxonomy.moveDown': '{name} 아래로 이동',
  'taxonomy.rename': '{name} 이름 변경',
  'taxonomy.delete': '{name} 삭제',
  'taxonomy.deleteTitle': '{name} 카테고리를 삭제할까요?',
  'taxonomy.deleteImpact': '미분류가 될 장소 수: {count}.',
  'taxonomy.deletePreserves':
    '장소는 유지됩니다. 다른 사람이 편집하는 동안 개수가 달라질 수 있습니다. 이 카테고리를 사용하는 저장된 장소도 미분류가 됩니다.',
  'taxonomy.loadFailed': '카테고리를 불러오지 못했습니다. 다시 시도하세요.',
  'taxonomy.unknownOutcome': '변경 사항의 저장 여부를 확인하고 있습니다.',
  'taxonomy.reconcileFailed':
    '저장 상태를 확인하지 못했습니다. 다시 시도하기 전에 새로고침하세요.',
  'taxonomy.stale':
    '편집 중 카테고리가 변경되었습니다. 최신 목록을 확인하세요.',
  'taxonomy.permissionChanged':
    '작업 공간 권한이 변경되었습니다. 카테고리는 계속 볼 수 있습니다.',
  'taxonomy.usage': '카테고리 및 태그 슬롯 {limit}개 중 {used}개 사용',
  'taxonomy.unlimited': '사용 중인 카테고리 및 태그 슬롯: {used}. 제한 없음.',
  'taxonomy.limitReached':
    '카테고리 및 태그 한도에 도달했습니다. 새 항목을 추가하기 전에 사용하지 않는 항목을 삭제하세요.',
  'taxonomy.moved': '{name} 항목을 이동했습니다.',
  'taxonomy.saved': '카테고리가 저장되었습니다.',
  'taxonomy.deleted': '카테고리가 삭제되었습니다. 장소는 유지됩니다.',
  'taxonomy.reload': '새로고침',
  'taxonomy.review':
    '다시 시도하기 전에 최신 목록을 확인하세요. 초안은 유지됩니다.',
  'taxonomy.colourInvalid': '#3b82f6과 같은 16진수 색상을 입력하세요.',
  'taxonomy.categoryRemoved':
    '이 카테고리가 삭제되었습니다. 다른 카테고리를 선택하거나 장소를 미분류로 두세요.',

  /* ---------------------------------------------------------------- handbook */
  'help.menu': '핸드북',
  'help.eyebrow': '핸드북',
  'help.title': 'planned.travel 사용하기',
  'help.description': '화면들이 어떻게 이어지는지 쉬운 말로 설명합니다.',
  'help.search.label': '제목으로 글 찾기',
  'help.search.placeholder': '제목으로 검색',
  'help.search.count': {
    other: '글 {count}개',
  },
  'help.search.clear': '검색 지우기',
  'help.empty.title': '일치하는 글이 없습니다',
  'help.empty.body':
    '더 짧은 단어로 찾아보거나, 검색을 지워 모든 글을 확인하세요.',
  'help.contents': '목차',
  'help.contents.label': '핸드북 목차',
  'help.next': '다음: {title}',
  'help.anchor.copy': '{section} 링크 복사',
  'help.anchor.copied': '링크를 복사했습니다',
  'help.anchor.failed':
    '링크를 복사하지 못했습니다. 이제 주소창이 이 섹션을 가리킵니다.',
  'help.notFound.title': '존재하지 않는 글입니다',
  'help.notFound.body':
    '링크가 오래되었거나 잘못 입력되었을 수 있습니다. 최신 목록은 핸드북에 있습니다.',
  'help.notFound.back': '핸드북으로 돌아가기',
  'help.error': '핸드북을 불러오지 못했습니다',
  'help.article.getting-started.title': '시작하기',
  'help.article.getting-started.summary':
    '워크스페이스, 첫 여행, 그리고 각 기능이 있는 곳.',
  'help.article.getting-started.intro':
    'planned.travel은 날짜별 일정, 예약, 짐, 돈까지 여행의 모든 것을 한곳에 모아 둡니다.',
  'help.article.getting-started.workspace.heading': '워크스페이스와 여행',
  'help.article.getting-started.workspace.body':
    '계획하는 모든 것은 워크스페이스에 담기며, 각 여행은 정확히 하나의 워크스페이스에 속합니다. 새 여행은 공개 범위를 바꾸기 전까지 그 여행의 멤버만 볼 수 있습니다.',
  'help.article.getting-started.workspace.switch':
    '한 번에 하나의 워크스페이스에서 작업합니다. 계정 메뉴에 소속된 워크스페이스가 나열되므로, 서로 전환하거나 새로 만들 수 있습니다.',
  'help.article.getting-started.trip.heading': '여행 시작하기',
  'help.article.getting-started.trip.open.title': '여행 목록 열기',
  'help.article.getting-started.trip.open.detail':
    '내비게이션에서 ‘내 여행’을 선택한 다음 ‘전체 여행’을 선택하세요. 아직 여행이 없다면 첫 화면에서 바로 시작할 수 있습니다.',
  'help.article.getting-started.trip.new.title': '‘새 여행’ 선택하기',
  'help.article.getting-started.trip.new.detail':
    '여행 이름을 정하세요. 그것만 있으면 됩니다. 목적지, 날짜, 예산 통화는 나중에 정해도 됩니다.',
  'help.article.getting-started.trip.create.title': '여행 만들기',
  'help.article.getting-started.trip.create.detail':
    '‘여행 만들기’를 선택하세요. 날짜를 입력했다면 그 날짜로 하루하루의 일정이 만들어집니다.',
  'help.article.getting-started.trip.undated.title': '아직 날짜가 없나요?',
  'help.article.getting-started.trip.undated.body':
    '날짜가 없는 여행에도 번호가 붙은 날이 있어, 아무것도 예약하기 전에 계획을 시작할 수 있습니다.',
  'help.article.getting-started.around.heading': '화면 둘러보기',
  'help.article.getting-started.around.body':
    '내비게이션에는 항상 네 개의 섹션이 있습니다. 넓은 화면에서는 위쪽에, 휴대전화에서는 아래쪽에 표시됩니다.',
  'help.article.getting-started.around.trips':
    '내 여행: 다가오는 일정과 계획 중인 모든 여행.',
  'help.article.getting-started.around.vacay':
    '휴가: 내가 자리를 비우는 날을 다른 사람들의 일정과 비교해 보여 줍니다.',
  'help.article.getting-started.around.atlas':
    '아틀라스: 지금까지 다녀온 나라를 표시한 지도.',
  'help.article.getting-started.around.journey':
    '여행 일지: 내 여행으로 만드는 여행 기록.',
  'help.article.getting-started.around.tabs':
    '여행 안의 탭은 일정, 이동, 예약, 목록, 비용, 파일, 협업입니다.',
  'help.article.getting-started.around.menu':
    '프로필 사진을 누르면 열리는 계정 메뉴에는 ‘설정’, ‘플랜과 결제’, 그리고 이 핸드북이 있습니다.',
  'help.article.getting-started.next.heading': '다음에 살펴볼 곳',
  'help.article.getting-started.next.trips.label': '내 여행 목록',
  'help.article.getting-started.next.trips.description':
    '모든 여행을 보거나 새 여행을 시작하세요.',
  'help.article.getting-started.next.settings.label': '설정',
  'help.article.getting-started.next.settings.description':
    '프로필, 언어, 화면, 알림.',
  'help.article.planning-a-trip-day-by-day.title': '하루하루 여행 계획하기',
  'help.article.planning-a-trip-day-by-day.summary':
    '장소를 추가하고 날짜를 정한 뒤, 메모와 이동도 함께 관리하세요.',
  'help.article.planning-a-trip-day-by-day.intro':
    '여행의 ‘일정’ 탭은 지도와 모아 둔 장소 패널 옆에 여행을 하루 단위로 펼쳐 보여 줍니다.',
  'help.article.planning-a-trip-day-by-day.days.heading': '날짜와 경유지',
  'help.article.planning-a-trip-day-by-day.days.body':
    '각 날짜에는 경유지, 메모, 이동이 실제로 따라갈 순서대로 하나의 목록에 담깁니다. 경유지는 특정 날짜에 넣은 장소입니다.',
  'help.article.planning-a-trip-day-by-day.days.waiting':
    '날짜가 없는 장소는 날짜를 정할 때까지 ‘장소’ 패널에서 기다립니다.',
  'help.article.planning-a-trip-day-by-day.days.roles.title':
    '일정을 바꿀 수 있는 사람',
  'help.article.planning-a-trip-day-by-day.days.roles.body':
    '여행의 소유자와 편집자가 바꿀 수 있습니다. 그 밖의 사람은 읽을 수만 있으며, 보관된 여행은 읽기 전용입니다.',
  'help.article.planning-a-trip-day-by-day.add.heading': '장소 추가하기',
  'help.article.planning-a-trip-day-by-day.add.open.title':
    '‘장소 추가’ 선택하기',
  'help.article.planning-a-trip-day-by-day.add.open.detail':
    '새 장소를 입력하는 양식이 열립니다.',
  'help.article.planning-a-trip-day-by-day.add.name.title': '이름 정하기',
  'help.article.planning-a-trip-day-by-day.add.name.detail':
    '이름만 있으면 시작할 수 있습니다. 위치는 나중에 지정해도 됩니다.',
  'help.article.planning-a-trip-day-by-day.add.day.title':
    '날짜를 고르거나 미계획으로 두기',
  'help.article.planning-a-trip-day-by-day.add.day.detail':
    '날짜를 정하면 그날의 경유지가 됩니다. 정하지 않으면 ‘장소’ 패널에 남습니다.',
  'help.article.planning-a-trip-day-by-day.add.map':
    '지도에서 시작하려면 ‘장소 추가’ 옆의 메뉴를 열고 ‘지도에 배치’를 선택한 다음 위치를 고르세요.',
  'help.article.planning-a-trip-day-by-day.move.heading':
    '날짜 사이에서 옮기기',
  'help.article.planning-a-trip-day-by-day.move.drag':
    '경유지나 메모의 핸들을 끌어 순서를 바꾸거나 다른 날로 옮기세요. 경유지 메뉴에도 ‘다른 날로 이동’과 ‘미계획으로 되돌리기’가 있습니다.',
  'help.article.planning-a-trip-day-by-day.move.once':
    '한 장소는 하루에 한 번만 넣을 수 있으며, 메모는 항상 특정 날짜에 속합니다.',
  'help.article.planning-a-trip-day-by-day.move.keys':
    '순서 변경 핸들에 포커스가 있을 때 항목을 집어 화살표 키로 옮긴 다음, 다시 눌러 내려놓으세요. Escape 키를 누르면 원래 자리로 돌아갑니다.',
  'help.article.planning-a-trip-day-by-day.move.timed.title':
    '시간이 있는 경유지',
  'help.article.planning-a-trip-day-by-day.move.timed.body':
    '새 위치가 항목의 시간과 맞지 않으면 먼저 확인을 요청합니다. 옮기면 시간이 지워집니다.',
  'help.article.planning-a-trip-day-by-day.notes.heading': '메모',
  'help.article.planning-a-trip-day-by-day.notes.body':
    '티켓 수령 알림처럼 장소가 아닌 것은 해당 날짜에서 ‘메모 추가’를 선택하세요.',
  'help.article.planning-a-trip-day-by-day.notes.fields':
    '날짜에는 메모의 한 줄이 표시됩니다. 더 긴 세부 내용, 시간, 아이콘을 추가할 수 있습니다.',
  'help.article.planning-a-trip-day-by-day.bookings.heading':
    '하루 일정 속 예약과 이동',
  'help.article.planning-a-trip-day-by-day.bookings.detail':
    '날짜를 선택하면 그날의 숙소, 메모, 예약을 함께 볼 수 있습니다. 거기에서 숙소를 추가할 수도 있습니다.',
  'help.article.planning-a-trip-day-by-day.bookings.transport':
    '‘이동’ 탭에서 추가한 이동은 해당하는 날짜에 표시됩니다. 이동의 날은 그 날짜에서 정해지므로, 날짜는 그 탭에서 바꾸세요.',
  'help.article.getting-started.next.planning.label': '하루하루 여행 계획하기',
  'help.article.getting-started.next.planning.description':
    '장소를 추가하고, 날짜별 순서를 정하고, 메모를 남기세요.',
  'help.article.money-and-who-owes-what.title': '돈과 누가 누구에게 갚을지',
  'help.article.money-and-who-owes-what.summary':
    '여행 비용을 기록하고 나눈 뒤, 누가 누구에게 갚아야 하는지 확인하세요.',
  'help.article.money-and-who-owes-what.intro':
    '여행을 열고 비용을 선택하세요. 여행의 지출과 각자 갚을 금액, 받을 금액이 표시됩니다.',
  'help.article.money-and-who-owes-what.expense.heading': '지출 기록하기',
  'help.article.money-and-who-owes-what.expense.add.title': '지출 추가 선택',
  'help.article.money-and-who-owes-what.expense.add.detail':
    '버튼은 비용 탭 위쪽에 있습니다.',
  'help.article.money-and-who-owes-what.expense.what.title':
    '무엇에 썼는지 입력',
  'help.article.money-and-who-owes-what.expense.what.detail':
    '이름과 금액을 입력하세요. 카테고리와 날짜를 정하고 메모를 추가할 수도 있습니다.',
  'help.article.money-and-who-owes-what.expense.payer.title':
    '결제한 사람 선택',
  'help.article.money-and-who-owes-what.expense.payer.detail':
    '결제한 사람은 처음에 아직 없음으로 되어 있습니다. 다른 사람들이 갚을 수 있도록 결제한 사람을 고른 다음 지출 추가를 선택하세요.',
  'help.article.money-and-who-owes-what.expense.change':
    '지출은 해당 줄에서 수정하거나 삭제할 수 있습니다. 삭제는 되돌릴 수 없습니다.',
  'help.article.money-and-who-owes-what.split.heading': '나누기',
  'help.article.money-and-who-owes-what.split.body':
    '새 지출은 여행의 모든 사람에게 똑같이 나뉩니다. 해당하지 않는 사람은 선택을 해제하거나, 다른 방식으로 나누세요.',
  'help.article.money-and-who-owes-what.split.equal':
    '균등: 포함된 모든 사람이 같은 금액을 냅니다.',
  'help.article.money-and-who-owes-what.split.exact':
    '금액 지정: 각자 낼 금액을 입력하며, 합이 총액과 같아야 합니다.',
  'help.article.money-and-who-owes-what.split.shares':
    '지분: 비중을 두어 나눕니다. 예를 들어 커플은 2, 나머지는 각각 1입니다.',
  'help.article.money-and-who-owes-what.split.percent':
    '퍼센트: 각자에게 비율을 정하며, 합이 100이어야 합니다.',
  'help.article.money-and-who-owes-what.currency.heading': '통화',
  'help.article.money-and-who-owes-what.currency.budget':
    '모든 여행에는 만들 때 선택한 예산 통화가 있습니다. 합계와 잔액은 이 통화로 표시됩니다.',
  'help.article.money-and-who-owes-what.currency.receipt':
    '다른 통화로 결제했다면 지출에서 그 통화를 고르고, 명세서에 찍힌 예산 통화 금액을 입력하세요. 두 금액이 모두 저장되며, 둘 사이의 환율은 시세가 바뀌어도 변하지 않습니다. 여행에 그 통화의 환율이 이미 있으면, 바꿀 수 있는 금액이 제안됩니다.',
  'help.article.money-and-who-owes-what.currency.display':
    '표시 통화는 선택한 통화로 환산한 대략의 금액을 나에게만 추가로 보여 줍니다. 기록된 환율이 없는 금액은 환산 안 됨으로 표시됩니다.',
  'help.article.money-and-who-owes-what.currency.rebase.title':
    '예산 통화 변경',
  'help.article.money-and-who-owes-what.currency.rebase.body':
    '여행의 소유자만 비용 탭에서 할 수 있습니다. 소유자가 환율 하나를 확인하면 합계와 잔액이 그 환율로 환산됩니다.',
  'help.article.money-and-who-owes-what.settle.heading': '정산하기',
  'help.article.money-and-who-owes-what.settle.body':
    '정산은 모두의 계산이 끝나도록 누가 누구에게 보내야 하는지 제안합니다. 잔액은 각자의 상황을 보여 줍니다.',
  'help.article.money-and-who-owes-what.settle.record':
    '누군가 돈을 보냈다면 제안 옆의 정산하기를 선택하고, 내용을 확인한 뒤 결제를 기록하세요. 다른 결제는 결제 추가를 선택하세요.',
  'help.article.money-and-who-owes-what.settle.fix':
    '결제는 수정할 수 없습니다. 잘못되었다면 삭제하고 다시 기록하세요.',
  'help.article.money-and-who-owes-what.settle.money.title':
    '돈은 이동하지 않습니다',
  'help.article.money-and-who-owes-what.settle.money.body':
    '결제를 기록하면 잔액만 갱신됩니다. 송금은 계좌 이체나 현금 등으로 직접 하세요.',
  'help.article.money-and-who-owes-what.roles.heading':
    '비용을 바꿀 수 있는 사람',
  'help.article.money-and-who-owes-what.roles.write':
    '여행의 소유자와 편집자는 지출을 추가, 수정, 삭제하고 결제를 기록할 수 있습니다.',
  'help.article.money-and-who-owes-what.roles.read':
    '보기 권한이 있는 사람과, 여행에 속하지 않지만 볼 수 있는 워크스페이스 멤버는 비용을 읽을 수만 있습니다. 보관된 여행은 복원하기 전까지 아무도 바꿀 수 없습니다.',
  'help.article.getting-started.next.money.label': '돈과 누가 누구에게 갚을지',
  'help.article.getting-started.next.money.description':
    '비용을 기록하고 나눠서 정산하세요.',
  'help.article.packing-lists.title': '짐 목록',
  'help.article.packing-lists.summary':
    '짐 목록과 할 일을 만들고, 체크하고, 여행을 복사하세요.',
  'help.article.packing-lists.intro':
    '여행을 열고 ‘목록’을 선택하세요. 그 여행의 짐 목록과 할 일이 있습니다.',
  'help.article.packing-lists.packs.heading': '짐 싸기와 할 일',
  'help.article.packing-lists.packs.add.title': '‘새 목록’ 선택',
  'help.article.packing-lists.packs.add.detail':
    '버튼은 ‘목록’ 탭 위쪽에 있습니다.',
  'help.article.packing-lists.packs.shape.title': '목록의 용도 정하기',
  'help.article.packing-lists.packs.shape.detail':
    '이름을 정하고 종류를 ‘짐 싸기’, ‘할 일’, ‘장보기’, ‘서류’ 중에서 고르세요. ‘소속’은 ‘여행에 함께하는 모두’로 두거나 한 사람을 선택하세요.',
  'help.article.packing-lists.packs.items.title': '항목 추가하기',
  'help.article.packing-lists.packs.items.detail':
    '목록 아래 입력란에 항목을 입력하고 Enter를 누르세요. 입력란 옆의 버튼을 누르면 전체 양식이 열려 무게, 그룹, 담당자를 정할 수 있습니다.',
  'help.article.packing-lists.packs.groups':
    '‘그룹 추가’를 선택하면 의류 같은 제목 아래에 항목을 모을 수 있습니다. 빈 짐 목록에는 흔히 챙기는 물건이 담긴 ‘스타터 세트 추가’도 있습니다.',
  'help.article.packing-lists.packs.templates':
    '목록을 다시 쓰려면 목록 메뉴에서 ‘템플릿으로 저장’을 선택하세요. 워크스페이스의 모든 사람이 템플릿을 볼 수 있고, ‘템플릿에서’를 누르면 여행에 새 목록이 추가됩니다.',
  'help.article.packing-lists.packs.roles.title': '목록을 바꿀 수 있는 사람',
  'help.article.packing-lists.packs.roles.body':
    '여행 소유자와 편집자가 목록을 바꿀 수 있습니다. 여행을 볼 수 있는 다른 사람은 읽기만 할 수 있습니다. 보관된 여행은 복원하기 전까지 아무도 바꿀 수 없습니다.',
  'help.article.packing-lists.ticking.heading': '체크하기',
  'help.article.packing-lists.ticking.body':
    '짐을 쌌거나 일을 마쳤으면 항목 옆의 칸에 체크하세요. 목록을 여는 모든 사람에게 같은 체크가 보이고, 진행 막대도 함께 움직입니다.',
  'help.article.packing-lists.ticking.filters':
    '‘아직 할 일’과 ‘완료’는 체크 여부로 항목을 거릅니다. ‘공유’는 모두를 위한 목록을, ‘내 것’은 내 목록을 보여 줍니다.',
  'help.article.packing-lists.ticking.all':
    '목록 메뉴에는 ‘전부 체크’, ‘체크 전부 해제’, ‘다음 여행용으로 초기화’가 있습니다. 초기화하면 항목은 남고 체크만 사라집니다.',
  'help.article.packing-lists.copy.heading': '여행 복사하기',
  'help.article.packing-lists.copy.body':
    '‘내 여행’에서 여행 메뉴를 열고 ‘복사’를 선택하세요. 사본의 이름을 정하고 날짜를 지정하거나 ‘날짜 없이 복사’를 선택한 다음 ‘여행 복사’를 누르세요. 여행을 볼 수 있는 사람은 누구나 복사할 수 있고, 사본은 복사한 사람의 것입니다.',
  'help.article.packing-lists.copy.carries':
    '날짜, 장소, 메모, 목록이 복사되며 할 일 목록은 제외됩니다. 복사된 목록은 체크된 항목과 담당자가 없는 상태입니다.',
  'help.article.packing-lists.copy.stays.title': '복사되지 않는 것',
  'help.article.packing-lists.copy.stays.body':
    '예약, 교통편, 숙박, 지출, 파일, 여행 참여자는 복사되지 않습니다.',
  'help.article.getting-started.next.packing.label': '짐 목록',
  'help.article.getting-started.next.packing.description':
    '짐을 싸고, 체크하고, 여행을 복사하세요.',
  'help.article.sharing-a-trip.title': '여행 공유하기',
  'help.article.sharing-a-trip.summary':
    '여행에 사람을 추가하고, 할 수 있는 일과 여행을 볼 수 있는 사람을 정하세요.',
  'help.article.sharing-a-trip.intro':
    '여행 상단의 ‘공유’를 누르면 ‘참여자’ 화면이 열립니다. 누가 함께하는지, 누가 여행을 찾을 수 있는지 보여 줍니다.',
  'help.article.sharing-a-trip.members.heading': '여행 멤버와 역할',
  'help.article.sharing-a-trip.members.body':
    '여행 멤버는 계정이 있고 여행에 참여한 사람입니다. 멤버마다 역할이 하나씩 있습니다.',
  'help.article.sharing-a-trip.members.owner':
    '소유자: 편집자가 하는 모든 일을 할 수 있고, 여행 정보 변경, 보관 또는 삭제, 참여자 관리도 합니다.',
  'help.article.sharing-a-trip.members.editor':
    '편집자: 일정과 비용을 바꾸고 여행의 대화, 메모, 투표에 참여합니다.',
  'help.article.sharing-a-trip.members.viewer':
    '뷰어: 비용과 대화를 포함해 여행을 읽을 수 있지만 아무것도 바꾸지 않습니다.',
  'help.article.sharing-a-trip.members.add':
    '사람을 추가하려면 소유자가 ‘사람 추가’에서 워크스페이스의 사람을 찾고, ‘참여 역할’에서 역할을 고른 뒤 ‘여행에 추가’를 누릅니다.',
  'help.article.sharing-a-trip.members.change':
    '소유자는 멤버의 역할을 바꾸거나 목록에서 내보낼 수 있습니다. 여행에는 소유자가 여러 명일 수 있습니다.',
  'help.article.sharing-a-trip.members.link':
    '소유자는 초대 링크를 만들 수도 있습니다. 워크스페이스에 속한 사람이 링크를 열면 뷰어나 편집자로 참여할 수 있으며, 소유자로는 참여할 수 없습니다. 링크를 교체하거나 끄면 이미 보낸 링크는 작동하지 않습니다.',
  'help.article.sharing-a-trip.members.workspace.title':
    '워크스페이스 밖의 사람',
  'help.article.sharing-a-trip.members.workspace.body':
    '워크스페이스에 속한 사람만 여행 멤버가 될 수 있습니다. 새로운 사람은 먼저 워크스페이스 소유자나 관리자가 설정에서 초대합니다.',
  'help.article.sharing-a-trip.guests.heading': '게스트',
  'help.article.sharing-a-trip.guests.body':
    '게스트는 함께 여행하지만 계정이 없는 사람입니다. 게스트는 이름만 있어 로그인할 수 없고 알림도 받지 않습니다.',
  'help.article.sharing-a-trip.guests.add':
    '게스트를 추가하려면 소유자가 ‘함께 여행하는 사람’에 이름을 입력하고 ‘게스트 추가’를 누릅니다. 한 여행에서 게스트 이름은 겹칠 수 없고, 게스트는 50명까지 가능합니다.',
  'help.article.sharing-a-trip.guests.manage':
    '소유자는 게스트 이름을 바꾸거나 게스트를 삭제할 수 있습니다. 그 사람이 나중에 멤버로 참여하면 소유자가 게스트를 그 멤버에 합칠 수 있습니다. 이 작업은 되돌릴 수 없습니다.',
  'help.article.sharing-a-trip.visibility.heading': '여행을 볼 수 있는 사람',
  'help.article.sharing-a-trip.visibility.private':
    '새 여행은 비공개라서 멤버만 볼 수 있습니다.',
  'help.article.sharing-a-trip.visibility.workspace':
    '소유자는 ‘이 여행을 찾을 수 있는 사람’에서 ‘워크스페이스의 모두에게 보이기’를 켤 수 있습니다. 그러면 워크스페이스의 모두가 여행을 열어 읽을 수 있지만, 일정은 소유자와 편집자만 바꿀 수 있습니다.',
  'help.article.sharing-a-trip.leaving.heading': '여행에서 나가기',
  'help.article.sharing-a-trip.leaving.body':
    '멤버라면 누구나 나갈 수 있습니다. ‘참여자’ 화면에서 내 이름 옆의 ‘이 여행에서 나가기’를 선택하고 확인하세요.',
  'help.article.sharing-a-trip.leaving.private':
    '내가 추가한 내용은 여행에 남습니다. 비공개 여행은 다시 추가되기 전까지 열 수 없습니다. 워크스페이스에 공개된 여행이라면 계속 읽을 수 있습니다.',
  'help.article.sharing-a-trip.leaving.costs':
    '나가도 비용에서 내 몫은 지워지지 않습니다. 분담액은 유지되고 정산하지 않은 금액은 잔액에 남습니다.',
  'help.article.sharing-a-trip.leaving.owner.title': '마지막 소유자',
  'help.article.sharing-a-trip.leaving.owner.body':
    '여행에는 항상 소유자가 한 명 이상 있어야 합니다. 소유자가 나뿐이라면 먼저 다른 사람을 소유자로 지정하세요.',
  'help.article.getting-started.next.sharing.label': '여행 공유하기',
  'help.article.getting-started.next.sharing.description':
    '사람을 추가하고 역할을 정하고 누가 볼지 선택하세요.',
  'help.article.your-account-and-security.title': '내 계정과 보안',
  'help.article.your-account-and-security.summary':
    '프로필, 화면과 알림, 로그인, 워크스페이스를 설명합니다.',
  'help.article.your-account-and-security.intro':
    '계정 메뉴의 ‘설정’에는 계정과 워크스페이스의 설정이 모여 있습니다.',
  'help.article.your-account-and-security.profile.heading': '내 프로필',
  'help.article.your-account-and-security.profile.body':
    '‘프로필’에는 이름, 이메일 주소, 워크스페이스에서의 역할이 표시됩니다. 이름과 이메일은 로그인하는 계정에서 가져옵니다.',
  'help.article.your-account-and-security.profile.regional':
    '‘날짜와 금액, 단위’에서 시간대, 통화, 날짜 형식, 한 주의 시작 요일, 거리 단위를 직접 고를 수 있습니다. 기본값으로 둔 항목은 워크스페이스를 따릅니다. ‘변경 사항 저장’를 눌러 선택을 저장합니다.',
  'help.article.your-account-and-security.preferences.heading':
    '언어, 화면, 알림',
  'help.article.your-account-and-security.preferences.language':
    '‘언어’에서 제품을 읽을 언어를 고릅니다. 이 선택은 나에게만 적용되며 로그인하는 모든 기기에서 유지됩니다. ‘워크스페이스 따르기’를 고르면 워크스페이스 언어로 돌아갑니다.',
  'help.article.your-account-and-security.preferences.appearance':
    '‘화면’에서 다음을 할 수 있습니다.',
  'help.article.your-account-and-security.preferences.theme':
    '‘라이트’, ‘다크’, ‘시스템’ 테마 고르기. ‘시스템’는 기기 설정을 따릅니다.',
  'help.article.your-account-and-security.preferences.layout':
    '‘넓은 레이아웃’을 켜서 앱의 전체 너비 사용하기. 이 브라우저에만 저장됩니다.',
  'help.article.your-account-and-security.preferences.motion':
    '‘모션 줄이기’를 켜서 애니메이션 줄이기.',
  'help.article.your-account-and-security.preferences.map':
    '‘지도 스타일’에서 플래너와 지도첩의 지도 고르기.',
  'help.article.your-account-and-security.preferences.codes':
    '‘확인 코드는 요청할 때까지 가리기’를 켜서 예약과 교통편의 확인 코드를 클릭하거나 누를 때까지 가리기.',
  'help.article.your-account-and-security.preferences.notifications':
    '‘알림’에서는 이벤트 종류마다 ‘앱 안에서’, ‘이메일’ 같은 스위치가 따로 있습니다. 나에게만 적용되며, 끄면 받는 알림이 달라질 뿐 일어나는 일은 그대로입니다.',
  'help.article.your-account-and-security.security.heading': '로그인과 보안',
  'help.article.your-account-and-security.security.body':
    '‘보안’에는 이메일 주소의 인증 여부와 로그인 방법이 표시됩니다.',
  'help.article.your-account-and-security.security.password':
    '새 비밀번호를 설정하려면 ‘비밀번호 변경’을 고른 다음 ‘새 링크 요청하기’을 누릅니다. 한 번만 쓸 수 있고 한 시간 뒤 만료되는 링크가 이메일로 발송됩니다.',
  'help.article.your-account-and-security.security.two-factor':
    '‘2단계 인증’을 켜면 이메일과 비밀번호로 로그인할 때 인증 앱의 코드를 묻습니다. ‘켜기’를 고르고 비밀번호를 확인한 뒤, 설정 키를 앱에 추가하고 표시된 코드를 입력합니다.',
  'help.article.your-account-and-security.security.passkeys':
    '‘패스키 관리’에서 패스키를 추가하고 이름을 바꾸고 삭제합니다. 패스키로는 지문, 얼굴, 보안 키로 로그인할 수 있습니다.',
  'help.article.your-account-and-security.security.backup.title':
    '백업 코드를 보관하세요',
  'help.article.your-account-and-security.security.backup.body':
    '2단계 인증을 켜면 백업 코드를 받으며, 그때에만 표시됩니다. 인증 앱을 쓸 수 없을 때 코드마다 한 번씩 사용할 수 있습니다.',
  'help.article.your-account-and-security.security.sessions':
    '‘로그아웃’은 지금 쓰는 브라우저의 세션을 끝내며 다른 기기는 로그인 상태로 남습니다. 다른 기기도 끝내려면 표시되는 경우 ‘다른 기기에서 로그아웃’을 고릅니다.',
  'help.article.your-account-and-security.workspace.heading': '내 워크스페이스',
  'help.article.your-account-and-security.workspace.body':
    '워크스페이스마다 여행, 장소, 사람이 따로 있습니다. 여러 곳에 속해 있다면 계정 메뉴에서 전환합니다.',
  'help.article.your-account-and-security.workspace.settings':
    '‘설정’의 ‘워크스페이스’에는 구성원과 역할, 사용 중인 좌석, 대기 중인 초대가 표시됩니다. ‘공용 기본값’에서는 워크스페이스의 소유자나 관리자가 구성원의 기본 통화, 언어, 시간대, 날짜 형식, 한 주의 시작 요일, 거리 단위를 정합니다.',
  'help.article.your-account-and-security.workspace.invite':
    '누군가를 초대하려면 소유자나 관리자가 계정 메뉴에서 ‘관리’를 연 다음 ‘멤버’을 엽니다.',
  'help.article.your-account-and-security.workspace.leave':
    '나가려면 구성원 목록에서 내 이름 옆의 ‘워크스페이스 나가기’를 누르고 확인합니다. 워크스페이스에 접근할 수 없게 됩니다. 계정은 남고, 워크스페이스의 여행과 비용 기록도 남습니다.',
  'help.article.your-account-and-security.workspace.owner.title':
    '마지막 소유자',
  'help.article.your-account-and-security.workspace.owner.body':
    '워크스페이스에는 항상 소유자가 한 명 이상 있어야 합니다. 소유자가 나뿐이면 나갈 수 없습니다.',
  'help.article.getting-started.next.account.label': '내 계정과 보안',
  'help.article.getting-started.next.account.description':
    '언어와 테마를 정하고, 로그인 방법을 관리하고, 워크스페이스를 확인합니다.',
  'help.article.keyboard-shortcuts.title': '키보드 단축키',
  'help.article.keyboard-shortcuts.summary':
    '대화에 글을 쓰거나, 플래너에서 항목을 옮기거나, 지도와 목록을 사용할 때 작동하는 키입니다.',
  'help.article.keyboard-shortcuts.intro':
    '이것이 제품의 모든 키보드 단축키입니다. 어디서나 작동하는 단축키는 없으며, 각각 설명된 곳에서만 적용됩니다.',
  'help.article.keyboard-shortcuts.conv.heading': '대화에 글쓰기',
  'help.article.keyboard-shortcuts.conv.body':
    '마우스나 트랙패드가 있는 기기에서 대화의 메시지 입력란에 있을 때:',
  'help.article.keyboard-shortcuts.conv.send': '메시지를 보냅니다.',
  'help.article.keyboard-shortcuts.conv.line': '새 줄을 추가합니다.',
  'help.article.keyboard-shortcuts.conv.cancel':
    '메시지를 수정하거나 답장하는 중에 취소합니다.',
  'help.article.keyboard-shortcuts.conv.touch':
    '터치스크린에서는 Enter가 줄을 추가합니다. 보내려면 보내기 버튼을 사용하세요.',
  'help.article.keyboard-shortcuts.planner.heading': '플래너에서 항목 옮기기',
  'help.article.keyboard-shortcuts.planner.body':
    '하루의 모든 경유지, 메모, 이동 수단에는 순서 변경 핸들이 있습니다. 핸들에 포커스가 있을 때:',
  'help.article.keyboard-shortcuts.planner.lift':
    '항목을 집어 들고, 들고 있는 동안에는 그 항목이 위에 놓인 날에 내려놓습니다. Enter도 같은 일을 합니다.',
  'help.article.keyboard-shortcuts.planner.move':
    '들고 있는 항목을 일정 위아래로, 그리고 날짜 사이로 옮깁니다.',
  'help.article.keyboard-shortcuts.planner.putback':
    '들고 있는 항목을 원래 자리로 돌려놓습니다.',
  'help.article.keyboard-shortcuts.planner.escape':
    '아무것도 들고 있지 않으면 먼저 지도에 핀 놓기를 멈추고, 그다음 선택을 해제합니다.',
  'help.article.keyboard-shortcuts.map.heading': '지도와 목록',
  'help.article.keyboard-shortcuts.map.list':
    '아틀라스에서 국가 목록은 Tab 키가 멈추는 곳이 하나입니다. 목록의 국가에 포커스가 있을 때:',
  'help.article.keyboard-shortcuts.map.arrows':
    '목록을 한 번에 한 나라씩 위아래로 이동합니다.',
  'help.article.keyboard-shortcuts.map.page':
    '다섯 나라 위로 이동합니다. Page Down은 다섯 나라 아래로 이동합니다.',
  'help.article.keyboard-shortcuts.map.home':
    '첫 번째 나라로 이동합니다. End는 마지막 나라로 이동합니다.',
  'help.article.keyboard-shortcuts.map.type':
    '나라 이름의 앞부분을 입력하면 그 나라로 이동합니다.',
  'help.article.keyboard-shortcuts.map.bars':
    '지도 위의 카테고리 필터와 지도 컨트롤은 도구 모음입니다. 그중 하나의 버튼에 포커스가 있을 때:',
  'help.article.keyboard-shortcuts.map.bars.arrows':
    '버튼 사이를 이동합니다. 필터에서는 가로로, 컨트롤에서는 위아래로 움직입니다.',
  'help.article.keyboard-shortcuts.map.bars.ends':
    '첫 번째 버튼으로 이동합니다. End는 마지막 버튼으로 이동합니다.',
  'help.article.getting-started.next.shortcuts.label': '키보드 단축키',
  'help.article.getting-started.next.shortcuts.description':
    '어떤 키가 대신 쓰고, 옮기고, 둘러보는지 확인하세요.',
  'help.article.plans-and-billing.title': '요금제와 결제',
  'help.article.plans-and-billing.summary':
    '워크스페이스의 요금제와 한도를 확인하고, 요금제를 바꾸고, 결제를 관리하세요.',
  'help.article.plans-and-billing.intro':
    '요금제는 사람이 아니라 워크스페이스에 속합니다. 모든 내용은 설정의 ‘결제’ 화면에 있습니다.',
  'help.article.plans-and-billing.read.heading': '요금제와 한도 읽기',
  'help.article.plans-and-billing.read.body':
    '화면 위쪽에는 현재 요금제와 갱신되는지 종료되는지가 나옵니다. 그 아래 사용량은 워크스페이스가 한도마다 얼마나 썼는지 보여 줍니다: 멤버, 여행, 저장 공간, 장소.',
  'help.article.plans-and-billing.read.live':
    '사용량은 실시간으로 집계되며 지금 적용 중인 요금제를 따릅니다. 미터는 한도를 다 썼을 때와 요금제에 한도가 없을 때를 알려 줍니다.',
  'help.article.plans-and-billing.read.role.title':
    '소유자와 관리자만 바꿀 수 있습니다',
  'help.article.plans-and-billing.read.role.body':
    '워크스페이스 멤버라면 ‘결제’ 화면을 읽을 수는 있지만 바꿀 수는 없습니다.',
  'help.article.plans-and-billing.change.heading': '요금제 바꾸기',
  'help.article.plans-and-billing.change.interval.title':
    '월간 또는 연간 고르기',
  'help.article.plans-and-billing.change.interval.detail':
    '요금제 위의 ‘결제 주기’ 스위치를 사용하세요.',
  'help.article.plans-and-billing.change.members.title': '멤버 수 정하기',
  'help.article.plans-and-billing.change.members.detail':
    '멤버당 청구되는 요금제에서는 먼저 멤버 수를 고르세요. 이미 워크스페이스에 있는 인원보다 적을 수 없습니다.',
  'help.article.plans-and-billing.change.choose.title': '요금제 고르기',
  'help.article.plans-and-billing.change.choose.detail':
    '원하는 요금제의 버튼을 누르세요. 변경에 따라 결제하러 Polar로 가거나, 변경이 바로 적용되어 여기로 돌아옵니다.',
  'help.article.plans-and-billing.change.confirm':
    '그러면 화면이 새 요금제를 확인하거나, 변경이 예약되었다고 알리며 적용일을 알려 줍니다. 아직 기다리는 중이면 ‘새로 고침’를 사용하세요.',
  'help.article.plans-and-billing.change.code':
    '프로모션 코드가 있나요? 요금제 위의 ‘프로모션 코드가 있으신가요?’를 열고 입력하세요. 다음 갱신부터 적용됩니다.',
  'help.article.plans-and-billing.pay.heading': '결제 관리',
  'help.article.plans-and-billing.pay.body':
    '‘결제 관리’는 결제 서비스 업체인 Polar의 결제 포털을 엽니다. 카드, 청구 주소, 영수증은 그곳에서 관리하며 해지도 마찬가지입니다.',
  'help.article.plans-and-billing.pay.none':
    '워크스페이스가 유료 요금제를 고르기 전에는 결제 프로필이 없고 ‘결제 관리’가 꺼져 있습니다. 유료 요금제를 고르면 만들어집니다.',
  'help.article.plans-and-billing.pay.orders':
    '화면 더 아래의 ‘주문’에는 워크스페이스의 주문이 최신순으로 나옵니다.',
  'help.article.plans-and-billing.pay.failed':
    '마지막 결제가 처리되지 않았다면 위쪽 요금제 블록이 알려 줍니다. 포털에서 카드를 업데이트하세요.',
  'help.article.getting-started.next.billing.label': '요금제와 결제',
  'help.article.getting-started.next.billing.description':
    '요금제와 한도를 확인하고, 요금제를 바꾸고, 결제를 관리하세요.',
} satisfies TranslationOf<typeof En>

export default messages
