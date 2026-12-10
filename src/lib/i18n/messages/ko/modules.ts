/**
 * The trip modules' own copy, in ko.
 *
 * Authored from `../en/modules.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **복수형.** 한국어는 `other` 한 분기만 사용한다.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/modules'

const messages = {
  'files.preview.position': '{total}개 중 {current}번째',
  'files.preview.download': '{name} 다운로드',
  'files.preview.loading': '미리보기 불러오는 중',
  'files.preview.missing': '저장된 사본이 없습니다.',
  'files.preview.failed':
    '미리보기를 불러오지 못했습니다. 다시 시도하거나 파일을 다운로드하세요.',
  'files.preview.previous': '이전 이미지',
  'files.preview.next': '다음 이미지',
  'vacay.page.eyebrow': '쉬는 날',
  'vacay.page.title': '휴가',
  'vacay.page.description':
    '자리를 비우는 날을 계획하고 다른 사람들의 일정과 비교하세요',
  'vacay.people.title': '여행자',
  'vacay.people.you': '{name} (나)',

  /* -------------------------------------------- shared by every module */
  'value.notSet': '설정되지 않음',
  /* ----------------------------------------- the realtime presence bar */
  'presence.connecting.title': '연결 중',
  'presence.connecting.body': '이 여행의 실시간 방에 들어가고 있습니다.',
  'presence.live.title': '실시간',
  'presence.live.body': '메시지, 메모, 투표가 생기는 즉시 여기에 도착합니다.',
  'presence.reconnecting.title': '다시 연결 중',
  'presence.reconnecting.body':
    '연결이 끊겼습니다. 다시 시도하고 있습니다. 보낸 내용은 그대로 저장됩니다.',
  'presence.offline.title': '실시간 아님',
  'presence.offline.body':
    '실시간 업데이트가 꺼져 있습니다. 저장은 계속됩니다. 새로 고치거나 다시 시도하면 따라잡습니다.',
  'presence.reconnect': '다시 연결',
  'presence.workspaceChanged.title': '실시간 업데이트가 멈췄어요',
  'presence.workspaceChanged.body':
    '이 탭은 다른 탭이나 창에서 바뀐 워크스페이스에 속해 있어요. 여기서 한 변경 사항은 저장되지 않아요.',
  'presence.workspaceChanged.discard': '이 탭에서 보내지 않은 글은 사라져요.',
  'presence.workspaceChanged.confirm': '그래도 열기',
  /* ------------------------------------------- the transports timeline */
  'transports.filter.all': '모든 이동',
  'transports.empty.title': '아직 이동이 없습니다',
  'transports.empty.body':
    '항공, 기차, 페리, 공항에서의 이동이 모두 여기 모입니다. 예약 번호와 좌석 번호를 당일 바로 꺼낼 수 있고, 환승은 앞 이동과 맞춰 확인합니다.',
  'transports.empty.action': '첫 이동 추가',
  'transports.filtered.title': '그런 종류의 이동이 없습니다',
  'transports.filtered.body':
    '이 여행의 이동은 각각 방식이 다릅니다. “{label}”로 돌아가면 전부 보입니다.',
  'transports.filtered.action': '모든 이동 보기',
  'transports.alert.impossible.title': {
    other: '환승 {value}건이 불가능합니다',
  },
  'transports.alert.impossible.body':
    '앞 이동이 도착하기 전에 다음 이동이 출발합니다. 아래 연결 지점이 어느 것이 얼마나 어긋나는지 알려 줍니다.',
  'transports.alert.tight.title': {
    other: '환승 {value}건이 촉박합니다',
  },
  'transports.alert.tight.body':
    '시간은 있지만 잡아야 하는 교통편에는 넉넉하지 않습니다. 아래 연결 지점이 각각 얼마를 남기는지 보여 줍니다.',
  'transports.badge.impossible': {
    other: '불가능한 환승 {value}건',
  },
  'transports.badge.tight': {
    other: '촉박한 환승 {value}건',
  },
  'transports.badge.ok': '모든 환승이 가능합니다',
  'transports.remove.body':
    '이 이동은 예약 번호와 좌석까지 이 여행에서 완전히 사라집니다. 취소만 된 경우라면 상태를 “취소됨”으로 바꾸세요.',
  'transports.remove.confirm': '이동 삭제',
  'transports.menu.edit': '이동 편집…',
  'transports.field.service': '편명',
  'transports.field.bookingRef': '예약 번호',
  'transports.field.seat': '좌석',
  'transports.field.distance': '거리',
  'transports.noTime': '시간 미정',
  'transports.toast.statusFailed.title': '상태가 변경되지 않았습니다',
  'transports.toast.statusFailed.body': '이동은 이전 상태 그대로입니다.',
  'transports.refusal.gone':
    '이 창이 열려 있는 동안 삭제되었습니다. 초안을 새 이동으로 저장하거나 창을 닫아 최신 목록을 확인하세요.',
  'transports.action.saveAsNew': '새 이동으로 저장',
  'transports.refusal.goneTitle': '이 이동은 더 이상 존재하지 않습니다',
  'transports.error.saveFallback': '잠시 후 다시 시도하세요.',
  'transports.toast.removed': '이동을 삭제했습니다',
  'transports.toast.removeFailed': '이동을 삭제하지 못했습니다',

  /* --------------------------------------- the transport dialog */
  'transports.dialog.addTitle': '이동 추가',
  'transports.dialog.editTitle': '이 이동 편집',
  'transports.dialog.description':
    '항공, 기차, 페리, 공항에서의 이동. 시간은 티켓에 인쇄된 현지 시간입니다.',
  'transports.form.modeLegend': '어떻게 이동하나요',
  'transports.form.timingError': '시간을 확인하세요',
  'transports.field.namePlaceholder': '대한항공 ICN 출발 HND 도착',
  'transports.field.place': '장소',
  'transports.field.code': '코드',
  'transports.field.date': '날짜',
  'transports.field.time': '이 시각 이후 출발',
  'transports.field.departurePlaceholder': '서울 인천',
  'transports.field.arrivalPlaceholder': '도쿄 하네다',
  'transports.field.carrier': '운항사',
  'transports.field.serviceNumber': '편명·열차 번호',
  'transports.field.bookingRefHint': '카운터에서 말할 번호입니다.',
  'transports.field.notesPlaceholder':
    '통로 쪽 좌석 요청. 수하물은 교토까지 연결 위탁.',
  'transports.action.add': '이동 추가',
  'transports.action.save': '이동 저장',
  'transports.action.saving': '이동 저장 중',
  'transports.toast.added': '이동을 추가했습니다',
  'transports.toast.addedBody': '이동 순서에 들어갔습니다.',
  'transports.toast.addFailed': '이동을 추가하지 못했습니다',
  'transports.toast.updated': '이동을 수정했습니다',
  'transports.toast.updateFailed': '이동을 수정하지 못했습니다',

  /* ------------------------------- shared labels and the bookings timeline */
  'field.name': '이름',
  'field.time': '시간',
  'field.price': '요금',
  'field.notes': '메모',
  'field.status': '상태',
  'form.saveError': '저장되지 않았습니다',
  'action.cancel': '취소',
  'action.showCode': '{label} 표시',
  'book.status.none': '상태 없음',
  'book.status.pending': '확인 대기',
  'book.status.confirmed': '확정',
  'book.status.completed': '완료',
  'book.status.cancelled': '취소됨',
  'book.toast.statusFailed': '상태가 변경되지 않았습니다',
  'book.toast.statusFailedBody': '예약은 이전 상태 그대로입니다.',
  'book.toast.removed': '예약을 삭제했습니다',
  'book.toast.removeFailed': '예약을 삭제하지 못했습니다',
  'book.empty.title': '아직 예약이 없습니다',
  'book.empty.body':
    '숙소, 자리, 투어, 티켓이 여기 모입니다. 문 앞에서 필요한 확인 번호를 적어 두고, 날짜를 넣으면 일정 타임라인에 놓입니다.',
  'book.empty.action': '첫 예약 추가',
  'book.filtered.title': '아직 그런 종류는 없습니다',
  'book.filtered.body':
    '선택한 종류의 예약이 여기에는 없습니다. 필터를 지우면 나머지가 보입니다.',
  'book.filtered.action': '필터 지우기',
  'book.panel.outstanding': '아직 정리할 것',
  'book.panel.outstandingEmpty':
    '남은 것이 없습니다 — 여기 있는 예약은 모두 정리됐습니다.',
  'book.panel.settled': '정리됨',
  'book.panel.settledEmpty': '아직 정리된 것이 없습니다 — 전부 챙겨야 합니다.',
  'book.import.badge': '확인 안 된 가져오기',
  'book.import.hint':
    '확인 메일에서 가져왔습니다. 열어서 저장하면 확인한 것으로 표시됩니다.',
  'book.import.action': '가져오기',
  'book.import.title': '파일에서 예약 가져오기',
  'book.import.description':
    '확인서를 놓으면 읽어 드립니다. 직접 보기 전에는 여행에 아무것도 들어가지 않습니다.',
  'book.import.drop.idle': '여기에 파일을 놓거나 직접 고르세요',
  'book.import.drop.active': '놓으면 추가됩니다',
  'book.import.drop.formats':
    'PDF, 저장한 메일, 웹페이지, 사진, Word, Excel, 캘린더 파일, JSON 내보내기.',
  'book.import.drop.limits': '한 번에 {files}개까지, 각각 {size} 이내.',
  'book.import.drop.browse': '파일 고르기',
  'book.import.refused.format':
    '“{filename}”은 이 가져오기가 읽을 수 있는 파일이 아닙니다. 읽을 수 있는 것은 PDF, 저장한 메일, 웹페이지, 사진, Word나 Excel 문서, 캘린더 파일, JSON 내보내기입니다.',
  'book.import.refused.tooMany':
    '한 번에 {files}개까지입니다. 나머지는 추가하지 않았습니다.',
  'book.import.refused.tooLarge':
    '“{filename}”은 {size}입니다. 가져오기는 {limit} 이내 파일을 읽습니다.',
  'book.import.refused.empty': '“{filename}”은 비어 있어서 읽을 것이 없습니다.',
  'book.import.ceiling.title':
    '이 워크스페이스는 이번 달 확인서를 모두 읽었습니다',
  'book.import.ceiling.body':
    '요금제에는 한 달 {ceiling}건의 파일 읽기가 들어 있고, 한도는 1일에 다시 채워집니다. 예약은 직접 입력해 언제든 추가할 수 있습니다.',
  'book.import.ceiling.none':
    '확인서 파일 읽기는 이 워크스페이스의 요금제에 들어 있지 않습니다',
  'book.import.ceiling.noneBody':
    '요금제를 올리면 확인서를 대신 읽어 드립니다. 직접 입력해 추가하는 것은 언제나 됩니다.',
  'book.import.widget.title': '확인서를 읽는 중',
  'book.import.widget.working': '{total}개 중 {done}개 읽음',
  'book.import.widget.file': '“{filename}” 읽는 중',
  'book.import.widget.done': {
    other: '확인할 예약 {count}개',
  },
  'book.import.widget.review': '확인하기',
  'book.import.widget.failed': '“{filename}”을 읽지 못했습니다',
  'book.import.widget.stalled': '생각보다 오래 걸리고 있습니다',
  'book.import.widget.check': '다시 확인',
  'book.import.widget.dismiss': '닫기',
  'book.import.review.dismissWarning':
    '“{filename}” 작업을 목록에서 삭제할까요? 확인하지 않은 행은 이 목록을 통해 접근할 수 없게 됩니다. 검토 창만 닫으면 작업은 유지됩니다. 행이 더 이상 표시되지 않으면 임시 데이터가 만료되었을 수 있습니다. 작업을 목록에서 삭제하거나 다시 확인할 수 있습니다.',
  'book.import.review.title': '읽어 낸 내용',
  'book.import.review.from': '“{filename}”에서',
  'book.import.review.selectAll': '전부 선택',
  'book.import.review.selectNone': '선택 해제',
  'book.import.review.confirm': {
    other: '예약 {count}개 추가',
  },
  'book.import.review.confirmNone': '추가할 예약을 고르세요',
  'book.import.review.cancel': '취소',
  'book.import.review.needsReview': '살펴봐야 함',
  'book.import.review.needsReviewHint':
    '문서에 없던 항목이 있습니다. 추가한 뒤 예약을 열어 보세요.',
  'book.import.review.noPrice': '금액을 읽지 못함',
  'book.import.review.noPriceHint':
    '문서에 분명히 적혀 있지 않아, 추측하지 않고 비워 두었습니다.',
  'book.import.review.untitled': '제목 없는 예약',
  'book.import.empty.title': '그 파일에서는 예약을 찾지 못했습니다',
  'book.import.empty.body':
    '“{filename}”에는 확인서로 보이는 내용이 없었습니다. 다른 파일을 넣거나 예약을 직접 입력하세요.',
  'book.import.failed.title': '“{filename}”을 읽지 못했습니다',
  'book.import.failed.body':
    '파일은 열렸지만 내용을 만들어 낼 수 없었습니다. 다른 파일을 넣거나 예약을 직접 입력하세요.',
  'book.import.failed.retry': '다른 파일 넣기',
  'book.import.uploadFailed': '“{filename}”이 올라가지 않았습니다',
  'book.import.uploadRetry': '다시 시도',
  'book.import.actionFailed': '잠시 후 다시 시도해 주세요.',
  'book.import.toast.added': {
    other: '예약 {count}개를 추가했습니다',
  },
  'book.import.partial.title': '예약 {total}개 중 {written}개를 추가했습니다',
  'book.import.partial.body':
    '나머지는 그대로 선택돼 있습니다. 다시 추가하면 그것만 기록됩니다.',
  'book.import.partial.retry': '나머지 추가',
  'book.journeyLink': '이동 탭에서 보기',
  'filter.all': '전체',
  'book.remove.body':
    '타임라인에서 완전히 사라집니다. 취소만 된 경우라면 기록을 남기기 위해 상태를 “취소됨”으로 바꾸세요.',
  'book.remove.confirm': '예약 삭제',
  'book.menu.edit': '예약 편집…',
  'book.menu.open': '예약 열기',
  'book.noDate': '날짜 미정',
  'book.until': '까지',
  'book.provider': '제공처',
  'book.where': '장소',
  'book.guests': '인원',
  'book.confirmation': '확인 번호',
  'book.undated': '날짜를 넣으면 타임라인에 놓입니다',
  statusOf: '{title} 상태',

  /* ------------------------------------------- the booking dialog */
  'book.statusChoice.none': '아직 상태 없음',
  'book.statusChoice.pending': '확인 대기 — 상대의 답을 기다립니다',
  'book.dialog.addTitle': '예약 추가',
  'book.dialog.editTitle': '이 예약 편집',
  'book.dialog.typeLegend': '어떤 예약인가요',
  'book.field.namePlaceholder': '니시신주쿠 1-19-3',
  'book.field.priceHint': '아직 정산하지 않았으면 비워 두세요.',
  'book.field.confirmation': '확인 번호',
  'book.field.confirmationHint': '카운터에서 물어볼 번호입니다.',
  'book.field.day': '날짜에 연결',
  'book.field.dayHint': '일정에 고정해 계획에 나타나게 합니다.',
  'book.field.noDay': '일정에 넣지 않음',
  'book.field.link': '링크',
  'book.field.notesPlaceholder':
    '늦은 체크인 협의 완료. 엘리베이터에서 먼 방 요청.',
  'book.action.add': '예약 추가',
  'book.action.save': '예약 저장',
  'book.action.saving': '예약 저장 중',
  'book.toast.added': '예약을 추가했습니다',
  'book.toast.addedBody': '타임라인에 올라갔습니다.',
  'book.toast.addFailed': '예약을 추가하지 못했습니다',
  'book.toast.updated': '예약을 수정했습니다',
  'book.toast.updateFailed': '예약을 수정하지 못했습니다',
  'book.toast.ledgerRefused': '저장했지만 비용에는 넣지 못했습니다',
  'book.toast.ledgerRefusedBody':
    '예약을 열어 다시 저장하면 비용 항목이 추가됩니다.',

  'book.emptyFacts':
    '이름 말고는 아직 아무것도 없습니다. 열어서 시각, 금액, 확인 번호를 넣어 주세요.',
  'book.onItinerary': '일정에 등록: {day}',
  'book.dayNumber': '{n}일차',

  /* ------------------------------ the booking type table, per type */
  'book.shape.other.label': '기타',
  'book.field.host': '호텔 또는 호스트',
  'book.field.restaurant': '가게 이름',
  'book.field.operator': '주최',
  'book.field.issuer': '발행처',
  'book.field.carrier': '운송사',
  'book.field.address': '주소',
  'book.field.meetingPoint': '집합 장소',
  'book.field.venue': '장소',
  'book.field.fromTo': '구간',
  'book.field.checkIn': '체크인',
  'book.field.date': '날짜',
  'book.field.validOn': '유효일',
  'book.field.departs': '출발',
  'book.field.checkOut': '체크아웃',
  'book.field.ends': '종료',
  'book.field.arrives': '도착',
  'book.example.accommodationProvider': 'Booking.com',
  'book.example.restaurantProvider': 'Den',
  'book.example.activityProvider': 'teamLab',
  'book.example.tourProvider': 'Kyoto Free Walking Tour',
  'book.example.ticketProvider': '지브리 미술관',
  'book.example.transportProvider': 'JR Central',
  'book.example.otherProvider': '누가 잡아 두었는지',
  'book.example.accommodationTitle': '호텔 그레이서리 신주쿠 · 트윈 2실',
  'book.example.restaurantTitle': 'Den에서 저녁',
  'book.example.activityTitle': 'teamLab Planets, 티켓 4장',
  'book.example.tourTitle': '아라시야마 대나무숲 산책',
  'book.example.ticketTitle': '지브리 미술관, 10:00 입장',
  'book.example.transportTitle': '노조미 21호 교토행',
  'book.example.otherTitle': '무엇을 예약했는지',
  'book.hint.accommodation': '호텔, 료칸, 아파트 — 잠자는 곳이라면 어디든.',
  'book.hint.restaurant': '예약한 자리. 지켜야 하는 건 시간입니다.',
  'book.hint.activity': '수업, 목욕탕, 예약한 체험.',
  'book.hint.tour': '장소와 시간, 그리고 기다리는 가이드.',
  'book.hint.ticket': '시간 지정 입장, 미술관 패스, 경기. 번호는 손닿는 곳에.',
  'book.hint.transport': '예약한 좌석. 이동 전체와 번호는 {module}에 둡니다.',
  'book.hint.other': '내 이름으로 잡혀 있고 다른 데 맞지 않는 것.',

  /* -------------------------------------- lists: the dialogs */
  'lists.kind.packing': '짐 싸기',
  'lists.kind.todo': '할 일',
  'lists.kind.shopping': '장보기',
  'lists.kind.documents': '서류',
  'lists.kind.fallback': '목록',
  'colour.none': '색 없음',
  'colour.pine': '솔색',
  'colour.inkBlue': '잉크 블루',
  'colour.amber': '호박색',
  'colour.green': '초록',
  'colour.red': '빨강',
  'colour.slate': '슬레이트',
  'lists.toast.created': '목록을 만들었습니다',
  'lists.toast.createdBody': '잊으면 안 되는 것부터 넣어 보세요.',
  'lists.toast.createFailed': '목록을 만들지 못했습니다',
  'lists.toast.updated': '목록을 수정했습니다',
  'lists.toast.updateFailed': '목록을 수정하지 못했습니다',
  'lists.error.weightLimit': '무게 한도는 그램 단위 정수입니다.',
  'lists.dialog.editTitle': '이 목록 편집',
  'lists.dialog.editBody':
    '이름을 바꾸거나, 종류를 바꾸거나, 한 사람에게 넘기세요.',
  'lists.dialog.addBody':
    '짐 싸기, 할 일, 장보기, 잊으면 안 되는 서류 — 각각 따로 목록을 둡니다.',
  'lists.action.new': '새 목록',
  'lists.field.namePlaceholder': '기내 수하물',
  'lists.field.kind': '종류',
  'lists.field.kindAria': '목록 종류',
  'lists.field.owner': '소속',
  'lists.field.ownerHint': '공유 목록은 누구나 체크할 수 있습니다.',
  'lists.field.everyone': '여행에 함께하는 모두',
  'lists.field.weightLimit': '무게 한도',
  'lists.field.weightLimitHint': '그램. 지켜야 할 한도가 없으면 비워 두세요.',
  'colour.legend': '색',
  'lists.action.saving': '목록 저장 중',
  'lists.action.save': '목록 저장',
  'lists.action.create': '목록 만들기',
  'lists.item.toast.added': '항목을 추가했습니다',
  'lists.item.toast.addFailed': '항목을 추가하지 못했습니다',
  'lists.item.toast.updated': '항목을 수정했습니다',
  'lists.item.toast.updateFailed': '항목을 수정하지 못했습니다',
  'lists.item.error.quantity': '수량은 1에서 999까지의 정수입니다.',
  'lists.item.error.weight': '무게는 그램 단위 정수입니다.',
  'lists.item.dialog.editTitle': '이 항목 편집',
  'lists.item.dialog.addTitle': '항목 추가하기',
  'lists.item.field.label': '항목',
  'lists.item.field.placeholder': '여권',
  'field.category': '분류',
  'lists.item.field.priority': '우선순위',
  'lists.priorityChoice.high': '높음 — 잊지 말 것',
  'lists.priorityChoice.low': '낮음 — 자리가 남으면',
  'lists.priorityChoice.normal': '보통',
  'lists.item.field.quantity': '수량',
  'lists.item.field.weight': '무게',
  'lists.item.field.weightHint': '그램, 개당.',
  'lists.item.field.owner': '누가 맡을 일인가',
  'lists.item.owner.nobody': '특별히 아무도',
  'lists.item.action.saving': '항목 저장 중',
  'lists.item.action.save': '항목 저장',
  'lists.item.action.add': '목록에 추가',
  'lists.template.loadError': '지금은 템플릿을 불러오지 못했습니다.',
  'lists.template.toast.added': '템플릿에서 목록을 추가했습니다',
  'lists.template.toast.addFailed': '템플릿이 적용되지 않았습니다',
  'lists.template.error.apply': '적용하지 못했습니다',
  'lists.template.error.load': '템플릿을 불러오지 못했습니다',
  'lists.template.empty.title': '아직 템플릿이 없습니다',
  'lists.template.empty.body':
    '목록에서 “{menu}”을(를) 선택하면 앞으로의 모든 여행에서 여기에 표시됩니다.',
  'lists.template.applying': '템플릿 적용 중',
  'lists.template.dialogTitle': '템플릿에서 시작',
  'lists.template.loading': '템플릿 불러오는 중',
  'lists.template.apply': '템플릿 적용',
  'lists.template.from': '템플릿에서',
  'lists.template.save.menu': '템플릿으로 저장',
  'lists.template.save.title': '템플릿으로 저장',
  'lists.template.save.disclosure':
    '워크스페이스의 모든 사람이 이 템플릿과 그 내용을 보고, 이를 바탕으로 목록을 만들 수 있습니다.',
  'lists.template.save.nameLabel': '템플릿 이름',
  'lists.template.save.submit': '템플릿 저장',
  'lists.template.save.saving': '템플릿을 저장하는 중',
  'lists.template.save.toast': '템플릿을 저장했습니다',
  'lists.template.save.toastBody':
    '“{name}”(으)로 저장했습니다. 어느 여행에서든 “{from}”로 이 템플릿에서 목록을 시작하세요.',
  'lists.template.save.toastFailed': '템플릿을 저장하지 못했습니다',
  'lists.template.save.failed':
    '템플릿을 저장하지 못했습니다. 연결을 확인하고 다시 시도하세요.',
  'lists.template.save.forbidden':
    '여행의 목록을 템플릿으로 저장할 수 있는 사람은 여행의 소유자와 편집자뿐입니다.',
  'lists.template.save.conflict.title':
    '워크스페이스에 “{name}”(이)라는 템플릿이 이미 있습니다',
  'lists.template.save.conflict.body':
    '다른 이름을 고르거나 “{suggested}”(으)로 저장해 둘 다 보관하세요.',
  'lists.template.save.conflict.copy': '“{suggested}”(으)로 저장',
  'lists.template.save.replace.action': '바꾸기',
  'lists.template.save.replace.title': '“{name}”을(를) 바꾸시겠어요?',
  'lists.template.save.replace.body':
    '워크스페이스의 모든 사람에게 이 템플릿이 이 목록으로 교체됩니다. 이미 이 템플릿으로 만든 목록은 그대로입니다. 되돌릴 수 없습니다.',
  'lists.template.save.replace.confirm': '템플릿 바꾸기',
  'lists.template.save.replace.busy': '템플릿을 바꾸는 중',
  'lists.template.save.limit.templates':
    '워크스페이스에는 템플릿을 최대 {max}개까지 보관할 수 있습니다. 더 이상 쓰지 않는 템플릿을 하나 삭제한 다음 이 템플릿을 저장하세요.',
  'lists.template.save.limit.items':
    '템플릿에는 항목을 최대 {max}개까지 담을 수 있는데, 이 목록은 그보다 많습니다.',
  'lists.template.delete.label': '“{name}” 삭제',
  'lists.template.delete.title': '“{name}”을(를) 삭제할까요?',
  'lists.template.delete.body':
    '이 템플릿과 항목 {value}개가 워크스페이스의 모든 사람에게서 삭제됩니다. 이 템플릿으로 이미 만든 목록은 그대로 유지됩니다. 이 작업은 되돌릴 수 없습니다.',
  'lists.template.delete.confirm': '템플릿 삭제',
  'lists.template.delete.done': '“{name}”을(를) 삭제했습니다.',
  'lists.template.delete.toastFailed': '템플릿이 삭제되지 않았습니다',
  'lists.template.delete.failed':
    '해당 템플릿이 삭제되지 않았습니다. 연결을 확인하고 다시 시도해 주세요.',
  'lists.template.delete.forbidden':
    '이 템플릿은 저장한 사람이나 워크스페이스 관리자만 삭제할 수 있습니다.',
  'lists.template.rename.label': '“{name}” 이름 바꾸기',
  'lists.template.rename.title': '템플릿 이름 바꾸기',
  'lists.template.rename.body':
    '워크스페이스의 모든 사람에게 새 이름이 표시됩니다. 템플릿 내용은 그대로입니다.',
  'lists.template.rename.submit': '이름 바꾸기',
  'lists.template.rename.saving': '템플릿 이름을 바꾸는 중',
  'lists.template.rename.done': '이름을 “{name}”(으)로 바꿨습니다.',
  'lists.template.rename.conflict':
    '워크스페이스에 “{name}”(이)라는 템플릿이 이미 있습니다. 다른 이름을 선택해 주세요.',
  'lists.template.rename.toastFailed': '템플릿 이름이 바뀌지 않았습니다',
  'lists.template.rename.failed':
    '템플릿 이름이 바뀌지 않았습니다. 연결을 확인하고 다시 시도해 주세요.',
  'lists.template.rename.forbidden':
    '이 템플릿의 이름은 저장한 사람이나 워크스페이스 관리자만 바꿀 수 있습니다.',

  /* ---------------------------------------- lists: the board */
  'lists.unassigned': '담당 없음',
  'lists.toast.listRemoved': '목록을 삭제했습니다',
  'lists.toast.listRemoveFailed': '목록을 삭제하지 못했습니다',
  'lists.toast.itemRemoved': '항목을 삭제했습니다',
  'lists.toast.itemRemoveFailed': '항목을 삭제하지 못했습니다',
  'lists.toast.reset': '목록을 초기화했습니다',
  'lists.toast.resetBody': '체크를 모두 풀어 다음 여행에 대비했습니다.',
  'lists.toast.resetFailed': '목록을 초기화하지 못했습니다',
  'lists.toast.tickFailed': '체크를 저장하지 못했습니다',
  'lists.toast.tickFailedBody': '항목이 원래대로 돌아갔습니다.',
  'lists.toast.tickPartlyFailedBody':
    '일부 항목만 저장되었습니다. 나머지는 원래대로입니다.',
  'lists.toast.assignFailed': '담당 지정을 저장하지 못했습니다',
  'lists.toast.orderFailed': '새 순서를 저장하지 못했습니다',
  'lists.toast.orderFailedBody': '목록이 원래대로 돌아갔습니다.',
  'lists.filter.todo': '아직 할 일',
  'lists.filter.done': '완료',
  'lists.scope.all': '모든 목록',
  'lists.scope.shared': '공유',
  'lists.scope.mine': '내 것',
  'lists.empty.mine.title': '아직 내 목록이 없습니다',
  'lists.empty.shared.title': '아직 공유 목록이 없습니다',
  'lists.empty.mine.body':
    '내 목록은 나만 체크합니다 — 다른 사람이 볼 필요 없는 것에 좋습니다.',
  'lists.empty.shared.body':
    '공유 목록은 누구나 체크하니, 두 사람이 같은 어댑터를 챙기지 않습니다.',
  'lists.remove.list': '목록 삭제',
  'lists.remove.item': '항목 삭제',
  'lists.remove.itemBody': '이 목록에서 빠집니다. 다른 건 그대로입니다.',
  'lists.menu.editList': '목록 편집…',
  'lists.menu.tickAll': '전부 체크',
  'lists.menu.untickAll': '체크 전부 해제',
  'lists.menu.reset': '다음 여행용으로 초기화',
  'lists.menu.dragOrderLong': '끌어서 옮길 수 있는 순서로 바꾸기',
  'lists.menu.groupAgain': '다시 그룹으로 보기',
  'lists.menu.dragOrder': '끌 수 있는 순서로 바꾸기',
  'lists.menu.groupByCategory': '그룹으로 보기',
  'lists.weight.packed': '{weight} 챙김',
  'lists.weight.packedOver': '{weight} 챙김 — 한도 초과',
  'lists.weight.packedOf': '{weight} 챙김, 한도 {limit}',
  'lists.weight.packedOfOver': '{weight} 챙김, 한도 {limit} — 한도 초과',
  'lists.progress.ticked': '{total}개 중 {done}개 체크',
  'lists.items.empty.title': '이 목록은 비어 있습니다',
  'lists.items.empty.body':
    '잊으면 안 되는 것부터 넣어 보세요 — 아래 입력란이 가장 빠릅니다.',
  'lists.items.doneEmpty.title': '아직 체크한 것이 없습니다',
  'lists.items.doneEmpty.body': '무언가 체크하면 여기에 나타납니다.',
  'lists.items.todoEmpty.title': '여기는 전부 끝났습니다',
  'lists.items.todoEmpty.body':
    '이 목록의 항목이 모두 체크되었습니다. ‘{label}’로 바꾸면 보입니다.',
  'lists.category.other': '나머지 전부',
  'lists.group.add': '그룹 추가',
  'lists.group.addAria': '{list}에 그룹 추가',
  'lists.group.dialog.addTitle': '그룹 추가',
  'lists.group.field.name': '그룹 이름',
  'lists.group.field.namePlaceholder': '의류',
  'lists.group.error.name': '그룹 이름은 1~60자입니다.',
  'lists.group.error.duplicate':
    '이 목록에는 같은 이름의 그룹이 이미 있습니다.',
  'lists.group.error.ceiling':
    '목록 하나에는 그룹을 {max}개까지 둘 수 있습니다.',
  'lists.item.error.ceiling':
    '목록 하나에는 항목을 {max}개까지 담을 수 있습니다.',
  'lists.group.toast.added': '그룹을 추가했습니다',
  'lists.group.toast.addFailed': '그룹을 추가하지 못했습니다.',
  'lists.group.toast.addFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.dialog.renameTitle': '이 그룹 이름 바꾸기',
  'lists.group.dialog.save': '이름 저장',
  'lists.group.menu.rename': '그룹 이름 바꾸기…',
  'lists.group.menu.delete': '그룹 삭제',
  'lists.group.menu.up': '위로 이동',
  'lists.group.menu.down': '아래로 이동',
  'lists.group.menu.tickAll': '이 그룹 전부 체크',
  'lists.group.menu.untickAll': '이 그룹 체크 전부 해제',
  'lists.group.toast.moved':
    '{name} 그룹은 이제 {total}개 중 {position}번째입니다',
  'lists.group.toast.reorderFailed':
    '순서를 저장하지 못했습니다. 그룹은 그대로입니다.',
  'lists.group.toast.reorderFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.toggle': '{name}의 항목',
  'lists.starter.action': '스타터 세트 추가',
  'lists.starter.preview': {
    other: '서류, 의류, 세면도구, 전자기기, 건강. 시작용 항목 수: {count}.',
  },
  'lists.starter.toast': '스타터 세트를 추가했습니다',
  'lists.starter.failed':
    '스타터 세트를 추가하지 못했습니다. 변경된 것은 없습니다.',
  'lists.starter.group.documents': '서류',
  'lists.starter.group.clothing': '의류',
  'lists.starter.group.toiletries': '세면도구',
  'lists.starter.group.tech': '전자기기',
  'lists.starter.group.health': '건강',
  'lists.starter.item.passport': '여권 또는 신분증',
  'lists.starter.item.insurance': '여행자 보험',
  'lists.starter.item.tickets': '티켓과 예약',
  'lists.starter.item.cards': '은행 카드와 현금',
  'lists.starter.item.tshirts': '티셔츠',
  'lists.starter.item.underwear': '속옷과 양말',
  'lists.starter.item.jacket': '재킷',
  'lists.starter.item.shoes': '편한 신발',
  'lists.starter.item.toothbrush': '칫솔과 치약',
  'lists.starter.item.shampoo': '샴푸와 비누',
  'lists.starter.item.deodorant': '데오도란트',
  'lists.starter.item.sunscreen': '자외선 차단제',
  'lists.starter.item.charger': '휴대폰 충전기',
  'lists.starter.item.powerbank': '보조 배터리',
  'lists.starter.item.adapter': '여행용 어댑터',
  'lists.starter.item.headphones': '헤드폰',
  'lists.starter.item.medication': '처방약',
  'lists.starter.item.firstAid': '구급상자',
  'lists.starter.item.painkillers': '진통제',
  'lists.starter.item.sanitizer': '손 소독제',
  'lists.group.remove.title': '‘{name}’을(를) 삭제할까요?',
  'lists.group.remove.confirm': '그룹 삭제',
  'lists.group.remove.body': {
    other: '안에 있는 항목 {count}개는 그룹 없이 목록에 남습니다.',
  },
  'lists.group.remove.bodyEmpty': '안에 아무것도 없습니다.',
  'lists.group.toast.renamed': '그룹 이름을 바꿨습니다',
  'lists.group.toast.removed': '그룹을 삭제했습니다',
  'lists.group.toast.renameFailed':
    '새 이름을 저장하지 못했습니다. 그룹은 이전 이름을 유지합니다.',
  'lists.group.toast.renameFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.toast.removeFailed':
    '그룹을 삭제하지 못했습니다. 항목은 그대로 있습니다.',
  'lists.group.toast.removeFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.legacy.body':
    '이 제목들은 아직 이름을 바꾸거나 삭제할 수 없습니다.',
  'lists.group.legacy.action': '그룹으로 만들기',
  'lists.group.legacy.actionAria': '{list}의 제목을 그룹으로 만들기',
  'lists.group.legacy.done':
    '이제 이름을 바꾸고, 삭제하고, 접고, 그룹 사이에서 항목을 옮기고, 누가 챙길지 정할 수 있습니다.',
  'lists.group.people.title': '챙길 사람',
  'lists.group.people.done': '완료',
  'lists.group.peopleAria': '{name}을(를) 챙길 사람 선택, 현재: {people}',
  'lists.group.peopleNone': '아직 없음',
  'lists.group.toast.peopleSaved': '{name}을(를) 챙길 사람을 저장했습니다',
  'lists.group.toast.peopleFailed':
    '챙길 사람을 저장하지 못했습니다. 변경된 내용은 없습니다.',
  'lists.group.toast.peopleFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.legacy.ceiling':
    '이미 있는 그룹과 합치면 그룹 한도 {max}개를 넘습니다.',
  'lists.group.legacy.failed':
    '제목을 변환하지 못했습니다. 바뀐 것은 없습니다.',
  'lists.group.legacy.failedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.empty': '이 그룹에는 아직 아무것도 없습니다',
  'lists.group.toast.itemAdded': '{name} 추가됨',
  'lists.item.menu.moveTo': '이동…',
  'lists.item.moveTo.title': '‘{name}’ 이동할 곳',
  'lists.item.toast.moved': '‘{item}’ 항목을 {group}(으)로 옮겼습니다',
  'lists.item.toast.movedOut': '‘{item}’ 항목을 ‘나머지 전부’(으)로 옮겼습니다',
  'lists.item.toast.moveFailed':
    '이동을 저장하지 못했습니다. 항목은 원래 자리로 돌아갔습니다.',
  'lists.item.toast.moveFailedBody': '잠시 후 다시 시도해 주세요.',
  'lists.group.addItem': '{name}에 항목 추가',
  'lists.item.field.group': '그룹',
  'lists.item.field.groupHint':
    '선택 사항입니다. 그룹이 없는 항목은 ‘그 밖의 것’에 놓입니다.',
  'lists.item.field.groupNone': '그룹 없음',
  'lists.item.field.groupLegacy':
    '지금은 아직 그룹이 아닌 ‘{heading}’ 아래에 있습니다.',
  'lists.items.empty.viewerBody': '이 목록에는 아직 추가된 것이 없습니다.',
  'lists.dnd.fallbackName': '이 항목',
  'lists.dnd.picked': '{name}을(를) 집었습니다.',
  'lists.dnd.dropped': '{name}을(를) 놓았습니다. 새 순서를 저장하고 있습니다.',
  'lists.dnd.cancelled': '취소했습니다. 순서는 그대로입니다.',
  'lists.menu.editItem': '항목 편집…',
  'lists.quickAdd.placeholder': '항목을 쓰고 Enter를 누르세요',
  'lists.quickAdd.aria': '이 목록에 항목 추가',
  'lists.quickAdd.detailsHint': '무게, 그룹, 담당자를 넣어 추가',
  'lists.quickAdd.detailsAria': '모든 항목 정보를 넣어 추가',
  'lists.show': '보기',
  'lists.priority.high': '높음',
  'lists.action.add': '추가',

  /* ------------------------------- lists: counted in items */
  'lists.template.itemCount': {
    other: '{count}개',
  },
  'lists.template.copiedIn': {
    other: '{count}개를 복사했습니다. 체크할 준비가 되었습니다.',
  },
  'lists.remove.listBody': {
    other:
      '이 목록과 항목 {count}개가 이 여행에서 빠집니다. 저장한 템플릿은 그대로입니다.',
  },

  'lists.item.dialog.body':
    '이름 말고는 모두 선택 사항입니다. 무게를 넣으면 짐 총무게가 정확해지고, 그룹을 고르면 제목 아래에 모입니다.',
  'lists.template.dialogBody':
    '템플릿은 워크스페이스가 보관한 목록입니다. 적용하면 이 여행에 새 목록으로 복사되며, 원본은 그대로 남습니다.',

  /* ------------------------ lists: names built around a row */
  'remove.confirmTitle': '‘{name}’을(를) 삭제할까요?',
  actionsFor: '{name} 작업',
  'lists.dnd.reorder': '{name} 순서 바꾸기',
  'lists.action.untickItem': '{name} 체크 해제',
  'lists.action.tickOffItem': '{name} 체크하기',
  'lists.item.assignAria': '{name}을(를) 누군가에게 맡기기',
  'lists.item.reassignAria': '{item}은(는) {owner} 담당 — 다시 맡기기',

  /* ------------------------------ book: what the form refuses */
  'book.error.titleEmpty':
    '목록에서 알아볼 수 있는 이름을 이 예약에 지어 주세요.',
  'error.titleLong': '이름은 160자 미만으로 해 주세요.',
  'book.error.required': '이 예약에는 {field}이(가) 없습니다.',
  'book.error.timeNeedsDate': '시각에는 그 날짜가 필요합니다.',
  'book.error.endTimeNeedsDate': '종료 시각에는 그 날짜가 필요합니다.',
  'book.error.endsBeforeStart': '시작하기 전에 끝나 있습니다.',
  'book.fieldName.checkInDay': '체크인 날',
  'book.fieldName.checkOutDay': '체크아웃 날',
  'book.stay.pickDay': '날을 고르세요',
  'book.stay.nights': {
    other: '{count}박',
  },
  'book.stay.range': '{from}부터 {to}까지',
  'book.stay.label': '숙박',
  'book.remove.keepsNights': '숙박한 밤은 여행에 남습니다. 예약만 삭제됩니다.',
  'book.menu.removeWithStay': '예약과 숙박 삭제',
  'book.removeStay.body': '예약과 그 예약이 치르는 밤이 모두 삭제됩니다.',
  'book.toast.stayRemoved': '예약과 숙박을 삭제했습니다',
  'book.error.endTimeBeforeStart': '종료 시각이 시작 시각보다 앞섭니다.',
  'book.error.guests': '인원은 1000까지의 정수여야 합니다.',
  'error.price': '이 금액은 읽을 수 없습니다.',
  'book.error.url': '링크는 http:// 또는 https:// 로 시작해야 합니다.',
  'book.error.confirmationLong': '이 확인 번호는 너무 길어 저장할 수 없습니다.',
  'book.error.stopGone': '그 경유지는 이 여행에 더 이상 없습니다.',
  'book.ledger.unlinked':
    '이 예약의 비용 항목은 여행 비용에 남지만, 예약과의 연결은 해제됩니다.',
  'book.ledger.updated': '이 예약의 비용 항목이 {money}(으)로 변경됩니다.',
  'book.ledger.needsDate':
    '이 예약에 날짜를 넣으면 비용이 여행 비용에 추가됩니다.',
  'book.ledger.added': '이 여행의 비용에 {money} 항목이 추가됩니다.',
  'book.fieldName.provider': '운송사',
  'book.fieldName.location': '장소',
  'book.fieldName.confirmationNumber': '확인 번호',
  'book.fieldName.link': '링크',
  'book.fieldName.date': '날짜',
  'book.fieldName.time': '시각',
  'book.fieldName.endDate': '종료일',
  'book.fieldName.endTime': '종료 시각',
  'book.fieldName.guests': '인원',
  'book.fieldName.price': '금액',
  'book.fieldName.stop': '경유지',
  'book.field.stop': '연결된 경유지',
  'book.field.stopHint': '이 예약이 계획의 어느 경유지에 해당하는지.',
  'book.field.stopHintEmpty':
    '먼저 어느 날에 장소를 추가하면 이 예약을 거기에 연결할 수 있습니다',
  'book.field.stopPlaceholder': '경유지 없음',
  'book.field.stopSearch': '경유지와 날짜 검색',
  'book.field.stopEmpty': '일치하는 경유지가 없습니다',
  'book.ledger.splitStale.title':
    '저장했지만 정산 분배가 더 이상 맞지 않습니다',
  'book.ledger.splitStale.body':
    '예약과 새 가격은 저장했지만, 이 비용 항목의 분배는 새 합계를 따라가지 못했습니다. 비용에서 이 항목을 열어 분배를 고쳐 주세요.',
  'book.action.done': '완료',
  'book.copyConfirmation': '{title}의 확인 번호',

  /* -------------------------- transports: modes, ends, refusals */
  'transports.mode.flight': '항공',
  'transports.mode.train': '기차',
  'transports.mode.bus': '버스',
  'transports.mode.ferry': '페리',
  'transports.mode.car': '자동차',
  'transports.mode.taxi': '택시',
  'transports.mode.transit': '대중교통',
  'transports.mode.metro': '지하철',
  'transports.mode.tram': '트램',
  'transports.mode.bike': '자전거',
  'transports.mode.walk': '걷기',
  'transports.mode.other': '기타',
  'transports.mode.fallback': '이동',
  'transports.rank.earliest': '가장 이른 도착',
  'transports.rank.fewestChanges': '환승 최소',
  'transports.connection.findStop': '정류장 찾기',
  'transports.connection.findStopSearch': 'ICN, 서울역, 서울…',
  'transports.connection.findStopEmpty': '그 이름의 정류장은 목록에 없습니다.',
  'transports.connection.hideStops': '정차지 숨기기',
  'transports.connection.seeStops': '정차지 보기',
  'transports.connection.saving': '연결을 저장하는 중',
  'transports.connection.use': '이걸로 하기',
  'transports.connection.onFoot': '도보',
  'transports.connection.service': '편',
  'transports.connection.direct': '직통',
  'transports.connection.changes': {
    other: '환승 {changes}회',
  },
  'transports.connection.tooLong':
    '이 연결은 구간이 {max}개를 넘어, 여정 기록 하나에 담기지 않습니다. 더 짧은 구간으로 찾고 나머지는 따로 기록하세요.',
  'transports.connection.refusal.ceiling': '이번 달 남은 검색이 없습니다',
  'transports.connection.refusal.unconfigured':
    '이 배포에서는 연결 검색이 꺼져 있습니다',
  'transports.connection.refusal.provider':
    '시간표 서비스가 응답하지 않았습니다',
  'transports.connection.refusal.plan':
    '연결 검색은 이 플랜에 포함되어 있지 않습니다',
  'transports.connection.refusal.planBody':
    '여행 안에서 시간표를 검색하려면 플랜을 변경하세요. 이동은 직접 입력해서 기록할 수도 있습니다.',
  'transports.connection.refusal.ceilingBody':
    '이번 달 {ceiling}회를 모두 썼습니다. 다음 달 1일에 다시 채워집니다. 이동은 직접 입력해서 기록할 수도 있습니다.',
  'transports.connection.refusal.unconfiguredBody':
    '여기에는 시간표 서비스가 설정되어 있지 않아 아무것도 검색하지 않았습니다. 이동을 직접 입력해 기록하세요.',
  'transports.connection.refusal.providerBody':
    '보여줄 것이 돌아오지 않았습니다. 잠시 후 다시 시도하거나 이동을 직접 입력해 기록하세요.',
  'transports.connection.invitation':
    '정류장 둘과 날짜만 있으면 시간표가 답합니다. 고르기 전까지는 아무것도 저장되지 않습니다.',
  'transports.connection.empty':
    '그 날짜에 두 정류장을 잇는 연결을 찾지 못했습니다. 이웃 역을 시도하거나 수단 필터를 넓혀 보세요.',
  'transports.connection.credit': '시간표 데이터 출처:',
  'transports.connection.searchFailed': '검색이 실행되지 않았습니다',
  'transports.connection.searchFailedBody': '잠시 후 다시 시도하세요.',
  'transports.connection.saved': '연결을 저장했습니다',
  'transports.connection.replaced': '경로를 교체했습니다',
  'transports.connection.replacedBody': '예약 번호와 좌석은 그대로입니다.',
  'transports.connection.saveFailed': '연결이 저장되지 않았습니다',
  'transports.connection.saveError': '저장되지 않았습니다',
  'transports.connection.fromHint':
    '정류장을 고르세요 — 시간표에 묻는 것은 장소이지 이름이 아닙니다.',
  'transports.connection.toHint': '목록에서 정류장을 고르세요.',
  'transports.connection.timeHint':
    '시간표는 바로 다음 몇 편으로 답하므로, 이 시각이 어떤 편인지를 정합니다.',
  'transports.connection.onlyModes': '이 수단만',
  'transports.connection.searching': '시간표를 찾는 중',
  'transports.connection.search': '연결 검색',
  'transports.connection.title': '{from} → {to}',
  'transports.status.idea': '검토 중',
  'transports.status.pending': '확인 대기',
  'transports.status.confirmed': '확정',
  'transports.status.completed': '완료',
  'transports.status.cancelled': '취소',
  'transports.end.fromAirport': '출발 공항',
  'transports.end.toAirport': '도착 공항',
  'transports.end.fromPort': '출발 항구',
  'transports.end.toPort': '도착 항구',
  'transports.end.fromStation': '출발역',
  'transports.end.toStation': '도착역',
  'transports.end.from': '출발',
  'transports.end.to': '도착',
  'transports.end.pickUp': '수령',
  'transports.end.dropOff': '반납',
  'transports.end.departureDay': '출발일',
  'transports.end.arrivalDay': '도착일',
  'transports.end.pickUpDay': '수령일',
  'transports.end.returnDay': '반납일',
  'transports.dayNumber': '{n}일차',
  'transports.error.titleEmpty':
    '이 이동에 목록에서 알아볼 수 있는 이름을 지어 주세요.',
  'transports.error.date': '날짜는 YYYY-MM-DD 로 씁니다.',
  'transports.error.time': '시각은 24시간제 HH:MM 으로 씁니다.',
  'transports.error.departureNeedsDate': '출발 시각에는 그 날짜가 필요합니다.',
  'transports.error.arrivalNeedsDate': '도착 시각에는 그 날짜가 필요합니다.',
  'transports.error.code': '코드는 2~8자의 영문자나 숫자입니다.',
  'transports.error.distance': '거리는 킬로미터 단위 숫자로, 100,000까지.',
  'transports.error.arrivesBeforeDeparts':
    '이 이동은 출발보다 먼저 도착합니다.',
  'transports.error.timingHint':
    '둘 중 하나를 옮겨서 이 이동을 실제로 탈 수 있게 해 주세요.',
  'transports.error.arrivalDayBeforeDeparture': '도착일이 출발일보다 앞섭니다.',
  'transports.error.returnDayBeforePickUp': '반납일이 수령일보다 앞섭니다.',
  'transports.field.noDay': '아직 날짜 없음',
  'transports.fill.legend': '작성 방법',
  'transports.fill.manual': '직접 입력',
  'transports.fill.searchAgain': '다시 검색',
  'transports.fill.search': '연결편 검색',
  'transports.chain.unsplit': '다시 하나의 여정으로 합치기',
  'transports.field.arrivalDayHint':
    '다음 날 아침에 도착하는 여정은 여기에서 그렇게 알립니다.',
  'transports.chain.splitHint':
    '중간에 환승하나요? 각 구간을 편명, 승강장, 좌석, 시각과 함께 기록하세요.',
  'transports.chain.split': '구간으로 나누기',
  'transports.chain.stopNumber': '{n}번째 경유지',
  'transports.chain.change': '{n}번째 환승',
  'transports.chain.removeStation': '{label} 삭제',
  'transports.chain.findStation': '공항이나 역 찾기',
  'transports.chain.findStationFor': '{label}의 공항이나 역 찾기',
  'transports.chain.findPlaceholder': 'ICN, 인천, 서울…',
  'transports.chain.findEmpty':
    '일치하는 것이 없습니다 — 아래에 직접 입력하세요.',
  'transports.chain.stopLabel': '경유지',
  'transports.chain.stopPlaceholder': '서울역',
  'transports.chain.timezoneHint': '이 경유지가 쓰는 시계',
  'transports.chain.timezoneAt': '{label}의 시간대',
  'transports.chain.timezonePlaceholder': '지정 안 함',
  'transports.chain.timezoneSearch': '도쿄, 리스본, UTC…',
  'transports.chain.acrossClocks': '{gap}, 시계 둘을 건너',
  'transports.chain.addStopAfter': '{label} 뒤에 경유지 추가',
  'transports.chain.servicePlaceholder': 'KTX 101',
  'transports.chain.leaves': '{label} 출발',
  'transports.chain.reaches': '{label} 도착',
  'transports.chain.dayOfLeg': '{n}번째 구간의 {label}',
  'transports.chain.formError': '이 연결은 저장할 수 없습니다',
  'transports.chain.atCap':
    '한 연결에는 최대 {max}개 구간이 들어갑니다 — 한 번의 저장이 담는 양의 한계이지, 환승 횟수의 한계가 아닙니다.',
  'transports.chain.hint':
    '어느 구간에든 경유지를 더하면 열차 갈아탐을 기록할 수 있고, 구간마다 열차 번호와 승강장, 좌석을 따로 가집니다.',
  'transports.field.timezone': '시간대',
  'transports.field.platform': '승강장',
  'transports.chain.legNumber': '{n}번째 구간',
  'transports.chain.platform': '{value}번 승강장',
  'transports.chain.seat': '{value} 좌석',
  'transports.chain.error.stopName':
    '모든 경유지에는 이름이 필요합니다 — 여기서 환승합니다.',
  'transports.chain.error.stopNameLong':
    '경유지 이름은 200자 미만이어야 합니다.',
  'transports.chain.error.timezone': '목록에서 시간대를 선택하세요.',
  'transports.chain.error.tooManyLegs':
    '한 경로에는 최대 {max}개의 구간만 담을 수 있습니다.',
  'transports.bookingRefFor': '{title}의 예약 번호',
  'transports.doorToDoor': '문에서 문까지 {gap} 입니다.',
  'transports.title.fromTo': '{operator} {from} → {to}',
  'transports.title.from': '{operator} {from} 출발',
  'transports.title.to': '{operator} {to} 도착',

  /* ------------------ transports: whether a hand-over can be made */
  'transports.junction.unknown.headline': '비교할 시각이 없습니다',
  'transports.junction.unknown.detail':
    '두 이동에 날짜와 시각을 넣으면 이 환승을 확인해 드립니다.',
  'transports.junction.impossible.headline':
    '이전 이동이 도착하기 {gap} 전에 출발합니다',
  'transports.junction.impossible.detail':
    '‘{to}’이(가) ‘{from}’ 도착보다 먼저 출발해서 둘 다 탈 수 없습니다. 하나를 옮겨 주세요.',
  'transports.junction.tight.headline': '환승 {gap}',
  'transports.junction.tight.detail':
    '{mode}은(는) 보통 {required} 정도 필요합니다. 이건 빡빡합니다.',
  'transports.junction.tight.detailAt':
    '{place}에서 {mode}은(는) 보통 {required} 정도 필요합니다. 이건 빡빡합니다.',
  'transports.junction.ok.headline': '{gap} 간격',
  'transports.junction.ok.detail':
    '{landing}에 도착하지만 다음 이동은 {boarding} 출발입니다 — 그곳까지 가야 합니다.',

  /* ------------------------------ collab: the note and poll dialogs */
  'collab.note.toast.shared': '메모를 공유했습니다',
  'collab.note.toast.sharedBody': '여행에 함께하는 모두가 볼 수 있습니다.',
  'collab.note.toast.shareFailed': '메모를 공유하지 못했습니다',
  'collab.note.toast.updated': '메모를 수정했습니다',
  'collab.note.toast.updateFailed': '메모를 수정하지 못했습니다',
  'collab.note.dialog.editTitle': '이 메모 편집',
  'collab.note.dialog.addTitle': '새 공유 메모',
  'collab.note.dialog.body':
    '추천 식당, 비자 규정, 현관 비밀번호 — 여행 전체가 기억해야 할 것을 한곳에.',
  'collab.note.field.title': '제목',
  'collab.note.field.titlePlaceholder': '현관 비밀번호',
  'collab.note.field.body': '메모',
  'collab.note.field.bodyPlaceholder':
    '4821 다음에 # 키. 키 박스는 문 왼쪽에 있습니다.',
  'collab.note.field.categoryHint': '보드를 필터로 묶습니다. 선택 사항.',
  'collab.note.field.categoryPlaceholder': '준비',
  'collab.note.field.pin': '보드 맨 위에 고정',
  'collab.note.field.pinHint':
    '고정한 메모는 무엇이 더 올라와도 맨 앞에 옵니다.',
  'collab.note.action.saving': '메모 저장 중',
  'collab.note.action.save': '메모 저장',
  'collab.note.action.share': '메모 공유',
  'collab.poll.toast.opened': '투표를 열었습니다',
  'collab.poll.toast.openedBody': '여행에 함께하는 모두가 투표할 수 있습니다.',
  'collab.poll.toast.openFailed': '투표를 열지 못했습니다',
  'collab.poll.dialog.addTitle': '새 투표',
  'collab.poll.field.question': '질문',
  'collab.poll.field.questionPlaceholder': '마지막 밤에는 어디서 먹을까요?',
  'collab.poll.field.optionsLegend': '선택지',
  'collab.poll.field.option': '항목 {n}',
  'collab.poll.example.first': 'Den',
  'collab.poll.example.second': 'Narisawa',
  'collab.poll.example.third': '다른 항목',
  'collab.poll.action.addOption': '항목 추가',
  'collab.poll.action.removeOption': '항목 삭제 {n}',
  'collab.poll.field.multi': '여러 개 고를 수 있게 하기',
  'collab.poll.field.multiHint':
    '끄면 한 사람 한 표이고, 마음이 바뀌면 표가 옮겨집니다.',
  'collab.poll.action.opening': '투표 여는 중',
  'collab.poll.action.open': '투표 열기',
  'collab.poll.error.tooFew': '투표에는 고를 것이 최소 두 개 필요합니다.',
  'collab.poll.error.duplicate':
    '두 항목이 같은 말을 합니다. 각각 다르게 써 주세요.',
  'collab.presence.viewingNow': '명이 보고 있음',
  'collab.presence.unnamed': '이름 없는 멤버',
  'collab.presence.tabsOpen': {
    other: '{name} — 탭 {count}개 열림',
  },

  /* ----------------------------------------- collab: the thread */
  'collab.reaction.agree': '동의',
  'collab.reaction.love': '좋아요',
  'collab.reaction.funny': '웃겨요',
  'collab.reaction.celebrate': '축하해요',
  'collab.reaction.thanks': '고마워요',
  'collab.reaction.looking': '보는 중',
  'collab.reaction.tally': '{emoji} — {count}',
  'collab.reaction.tallyMine': '{emoji} — {count}, 나 포함',
  'collab.thread.today': '오늘',
  'collab.thread.emptyBody':
    '이 여행의 모든 참여자가 하나의 대화를 공유합니다. 여기서 내린 결정은 여러 그룹 채팅에 흩어지지 않고 여행과 함께 남습니다.',
  /** Invitation to write the first message of an empty conversation, not a command. */
  'collab.thread.empty': '첫 메시지를 남겨 보세요',
  'collab.thread.loadOlder': '이전 메시지 불러오기',
  'collab.thread.loadingOlder': '이전 메시지를 불러오는 중',
  'collab.thread.loadOlderFailed': '이전 메시지를 불러오지 못했습니다',
  'collab.thread.retry': '다시 시도',
  'collab.thread.start': '여기서 대화가 시작됩니다',
  'collab.thread.loadedEarlier': {
    other: '이전 메시지 {earlier}개를 불러왔습니다',
  },
  'collab.thread.newFrom': '{name}님의 새 메시지',
  'collab.thread.newMany': {
    other: '새 메시지 {new}개',
  },
  'collab.toast.reactionFailed': '반응을 저장하지 못했습니다',
  'collab.toast.messageDeleted': '메시지를 삭제했습니다',
  'collab.toast.deleteFailed': '메시지를 삭제하지 못했습니다',
  'collab.toast.notSent': '보내지 못함',
  'collab.toast.notSentBody':
    '메시지를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'collab.toast.messageUpdated': '메시지를 수정했습니다',
  'collab.toast.editFailed': '수정을 저장하지 못했습니다',
  'collab.message.deleteTitle': '이 메시지를 삭제할까요?',
  'collab.message.deleteBody':
    '본문이 스레드에서 사라집니다. 여기 달린 답글은 자리에 남습니다.',
  'collab.message.delete': '메시지 삭제',
  'collab.message.reply': '답글',
  'collab.message.menuEdit': '메시지 편집…',
  'collab.message.react': '이 메시지에 반응하기',
  'collab.message.edited': '수정됨',
  'collab.message.actionsFor': '{name}의 메시지 작업',
  'collab.compose.editingYours': '내 메시지를 편집 중',
  'collab.compose.replyingTo': '{name}에게 답글 중',
  'collab.compose.cancelReply': '답글 취소',
  'collab.compose.cancelEdit': '편집 취소',
  'collab.compose.placeholder': '여행에 남기기',
  'collab.compose.placeholderText': '그룹에 한마디 남기기…',
  'collab.compose.editPlaceholder': '내 메시지 편집',
  'collab.compose.editPlaceholderText': '쓴 내용 바꾸기…',
  'collab.compose.send': '메시지 보내기',
  'collab.compose.savingEdit': '수정 저장 중',
  'collab.compose.save': '저장',
  /** Textarea description for a fine pointer; input-method composition never sends. */
  'collab.compose.keysHint': 'Enter로 전송하고 Shift와 Enter로 줄을 바꿉니다.',
  /** Added to the textarea description only while replying or editing. */
  'collab.compose.keysHintEsc': 'Escape로 취소합니다.',
  /** Textarea description on a coarse pointer; Enter adds a line. */
  'collab.compose.keysHintTouch': '전송 버튼을 눌러 메시지를 보내세요.',
  /** Button retries the failed send or edit using the text currently in the field. */
  'collab.compose.retry': '다시 시도',
  /** Fixed failed-edit body, also used as the edit toast fallback; never server diagnostics. */
  'collab.toast.editFailedBody':
    '변경 내용은 입력란에 남아 있어요. 연결을 확인한 후 다시 시도하세요.',
  'collab.hint.sends': '보내기',
  'collab.hint.addsLine': '줄 바꾸기',
  'collab.hint.cancels': '취소',

  /* ------------------------------------------ collab: the board */
  'collab.toast.noteRemoved': '메모를 삭제했습니다',
  'collab.toast.noteRemoveFailed': '메모를 삭제하지 못했습니다',
  'collab.notes.empty.title': '공유 메모가 없습니다',
  'collab.notes.empty.body':
    '추천 식당, 비자 규정, 현관 비밀번호 — 여행 전체가 기억해야 할 것.',
  'collab.notes.empty.action': '첫 메모 쓰기',
  'collab.note.menu.edit': '메모 편집…',
  'collab.note.menu.unpin': '고정 해제',
  'collab.note.menu.pin': '맨 위에 고정',
  'collab.note.remove': '메모 삭제',
  'collab.note.removeBody':
    '메모는 여행에 함께하는 모두의 보드에서 사라집니다.',
  'collab.note.new': '새 메모',
  'collab.poll.toast.voteFailed': '내 표를 저장하지 못했습니다',
  'collab.poll.toast.voteFailedBody': '집계는 그대로입니다.',
  'collab.poll.toast.closed': '투표를 마감했습니다',
  'collab.poll.toast.closeFailed': '투표를 마감하지 못했습니다',
  'collab.poll.toast.removed': '투표를 삭제했습니다',
  'collab.poll.toast.removeFailed': '투표를 삭제하지 못했습니다',
  'collab.polls.heading': '투표 목록',
  'collab.polls.empty.title': '열린 투표가 없습니다',
  'collab.polls.empty.body':
    '식당을 두고 의견이 갈릴 때는 투표에 부쳐 답이 저절로 정해지게 하세요.',
  'collab.polls.empty.action': '함께 정하기',
  'collab.poll.menu.close': '투표 마감',
  'collab.poll.remove': '투표 삭제',
  'collab.poll.removeTitle': '이 투표를 삭제할까요?',
  'collab.poll.actionsFor': '‘{question}’ 투표 작업',
  'collab.badge.pinned': '고정됨',
  'collab.badge.closed': '마감',
  'collab.badge.open': '진행 중',
  'collab.badge.multi': '복수 선택',
  'collab.badge.leading': '1위',
  'collab.poll.removeBody': {
    other: '‘{question}’과(와) 표 {count}개가 모두에게서 사라집니다.',
  },
  'collab.poll.result': {
    other: '{label} — {count}표 중 {votes}표',
  },
  'collab.poll.resultMine': {
    other: '{label} — {count}표 중 {votes}표, 내 표 포함',
  },
  'collab.poll.voteCount': {
    other: '{count}표',
  },

  /* ------------------------------------------- files: the library */
  'files.page.error': '파일을 불러오지 못했습니다',
  'files.page.empty': '아직 첨부 파일이 없습니다',
  'files.page.summary': '{files} · 이 여행에 {size}',
  'files.page.thisTrip': '이 여행',
  'files.page.workspaceStorage': '작업 공간 저장 용량',
  'files.page.photosCaption': '이 여행의 이미지',
  'files.page.documents': '티켓 및 영수증',
  'files.page.documentsCaption': '국경 심사와 회계 처리에 바로 사용하세요',
  'files.count.filtered': '{total}개 중 {shown}개',
  'files.storage.meter': '{limit} 중 {used}',
  'files.storage.meterUnlimited': '무제한 용량 중 {used}',
  'files.storage.ofLimit': '/ {limit}',
  'files.storage.percentUsed': '{percent}% 사용',
  'files.storage.unlimited': '무제한',
  'files.error.missingTripFile': '이 파일은 이 여행에 속하지 않습니다.',
  'files.error.missingCopy': '이 파일의 저장된 사본을 찾을 수 없습니다.',
  'files.reject.empty': '“{name}” 파일이 비어 있어 저장할 내용이 없습니다.',
  'files.reject.tooLarge':
    '“{name}” 파일의 크기는 {size}입니다. 파일당 한도는 {limit}입니다.',
  'files.reject.unsupportedType':
    '이 작업 공간은 “{name}”의 파일 형식을 지원하지 않습니다. PDF, 이미지, 문서 또는 캘린더 파일을 사용해 보세요.',
  'files.reject.quota':
    '“{name}”을 저장하려면 {size}가 필요하지만 요금제 한도 {limit} 중 {remaining}만 남았습니다. 파일을 삭제하거나 요금제를 업그레이드하세요.',
  'files.count.attached': { other: '파일 {count}개' },
  'files.kind.document': '문서',
  'files.kind.photo': '사진',
  'files.kind.ticket': '티켓',
  'files.kind.receipt': '영수증',
  'files.kind.map': '지도',
  'files.kind.other': '기타',
  'files.kindChoice.ticket': '티켓 또는 출입증',
  'files.kindChoice.map': '지도 또는 경로',
  'files.toast.removed': '파일을 삭제했습니다',
  'files.toast.removeFailed': '파일을 삭제하지 못했습니다',
  'files.toast.downloadFailed': '내려받기가 시작되지 않았습니다',
  'files.toast.gone': '이 파일은 이 탭에서 더 이상 쓸 수 없습니다.',
  'files.toast.uploadFailed': '올리기에 실패했습니다. 다시 시도해 주세요.',
  'files.toast.updated': '파일을 수정했습니다',
  'files.toast.updateFailed': '파일을 수정하지 못했습니다',
  'files.storage.full': '이 작업 공간의 저장 공간이 없습니다',
  'files.storage.used':
    '{limit} 중 {used}을(를) 쓰고 있습니다. 아래에서 파일을 지우거나 상위 요금제로 올린 뒤에 더 넣어 주세요.',
  'files.storage.perFile': '개당 {size}까지',
  'files.action.add': '파일 추가',
  'files.action.choose': '파일 고르기',
  'files.action.upload': '파일 올리기',
  'files.places.title': '장소 파일',
  'files.places.description':
    '이 여행의 장소를 GeoJSON 또는 GPX로 다운로드하세요. GPX에는 유효한 좌표가 있는 장소만 포함되며 GeoJSON은 모든 장소를 유지합니다.',
  'files.places.action': '장소 다운로드 (.geojson)',
  'files.places.gpxAction': '장소 다운로드 (.gpx)',
  'files.places.gpxDone':
    'GPX를 다운로드했습니다. 유효한 좌표가 없어 제외된 장소: {formattedCount}.',
  'files.places.gpxAllOmitted':
    '지점이 없는 GPX를 다운로드했습니다. 유효한 좌표가 없어 모든 장소가 제외되었습니다: {formattedCount}.',
  'files.places.empty': '다운로드하려면 이 여행에 장소를 추가하세요.',
  'files.places.error': '장소 파일을 준비하지 못했습니다. 다시 시도하세요.',
  'files.places.pending': '장소 파일 준비 중…',
  'files.places.done': '장소 파일을 다운로드했습니다.',
  'files.calendar.live.action': '자동 갱신 캘린더 링크',
  'files.calendar.live.title': '자동 갱신 캘린더 링크',
  'files.calendar.warning':
    '이 링크가 있는 사람은 계정 없이 여행의 장소, 시간, 주소, 메모를 읽을 수 있습니다. 비밀번호처럼 보호하세요.',
  'files.calendar.enable.action': '링크 만들기',
  'files.calendar.link.once':
    '지금 복사하세요. 한 번만 표시됩니다. 잃어버리면 새 링크를 만드세요. 기존 링크는 작동하지 않게 됩니다.',
  'files.calendar.link.address': '링크 주소',
  'files.calendar.link.copy': '링크 복사',
  'files.calendar.link.copied': '링크가 복사되었습니다',
  'files.calendar.link.copyFailed':
    '복사하지 못했습니다. 주소를 선택해 직접 복사하세요.',
  'files.calendar.link.open': '캘린더 앱에서 열기',
  'files.calendar.link.google': 'Google 캘린더에 추가',
  'files.calendar.link.outlook': 'Outlook에 추가',
  'files.calendar.link.done': '완료',
  'files.calendar.link.stays':
    '확인 번호, 가격, 파일은 planned.travel에 보관됩니다.',
  'files.calendar.freshness':
    '캘린더 앱에 변경 사항이 표시되기까지 몇 시간 또는 그 이상 걸릴 수 있습니다.',
  'files.calendar.state.on': '캘린더 링크가 켜져 있습니다',
  'files.calendar.state.lastFetched':
    '캘린더가 이 링크를 마지막으로 확인한 시간: {when}',
  'files.calendar.state.neverFetched': '아직 가져오지 않음',
  'files.calendar.rotate.action': '새 링크 만들기',
  'files.calendar.rotate.confirmTitle': '새 링크를 만들까요?',
  'files.calendar.rotate.confirmBody':
    '기존 링크는 지금부터 작동하지 않습니다. 이 링크를 사용하는 캘린더는 새 링크를 설정할 때까지 업데이트되지 않습니다.',
  'files.calendar.rotate.busy': '새 링크 만드는 중…',
  'files.calendar.error.rotate':
    '새 링크가 만들어졌는지 확인하지 못했습니다. 현재 상태가 아래에 표시됩니다. 필요하면 다시 시도하세요.',
  'files.calendar.rotate.confirm': '새 링크 만들기',
  'files.calendar.off.action': '끄기',
  'files.calendar.off.confirmTitle': '이 캘린더 링크를 끌까요?',
  'files.calendar.off.confirmBody':
    '링크가 즉시 작동을 멈춥니다. 캘린더는 받은 일정을 유지하지만 더 이상 갱신하지 않습니다.',
  'files.calendar.off.confirm': '끄기',
  'files.calendar.off.busy': '끄는 중…',
  'files.calendar.closeGuard.title': '링크를 복사하지 않고 닫을까요?',
  'files.calendar.closeGuard.body':
    '다시 표시할 수 없습니다. 새 링크를 만들어야 합니다.',
  'files.calendar.closeGuard.confirm': '그래도 닫기',
  'files.calendar.closeGuard.cancel': '열어 두기',
  'files.calendar.error.enable':
    '링크가 만들어졌는지 확인하지 못했습니다. 현재 상태가 아래에 표시됩니다. 켜져 있지만 링크를 보지 못했다면 끄고 다시 만드세요.',
  'files.calendar.error.off':
    '링크가 꺼졌는지 확인하지 못했습니다. 현재 상태가 아래에 표시됩니다. 필요하면 다시 시도하세요.',
  'files.calendar.error.load':
    '이 여행의 캘린더 링크를 확인하지 못했습니다. 다시 시도하세요.',
  'files.calendar.retry': '다시 시도',
  'files.calendar.off.confirmBodyUnused':
    '아직 이 링크를 사용하지 않았습니다. 즉시 작동을 멈춥니다.',
  'files.calendar.link.fallback':
    '휴대전화에서 추가할 수 없다면 컴퓨터에서 이 페이지를 여세요.',
  'files.calendar.link.newTab': '새 탭에서 열림',
  'files.calendar.title': '캘린더',
  'files.calendar.description':
    '이 여행을 이미 쓰고 있는 캘린더 앱으로 가져가세요.',
  'files.calendar.download.action': '캘린더 파일 내려받기 (.ics)',
  'files.calendar.download.hint':
    '지금 상태의 여행을 담은 스냅샷입니다. 자동으로 업데이트되지 않습니다.',
  'files.calendar.undated':
    '이 여행에는 아직 날짜가 없어서 날짜가 있는 예약과 이동만 표시됩니다.',
  'files.calendar.download.error':
    '파일을 준비하지 못했습니다. 다시 시도해 주세요.',
  'files.calendar.timesNote':
    '시간대가 있는 이동은 어디서나 같은 순간에 표시됩니다. 나머지는 캘린더가 어디에 있든 계획한 시계 시각 그대로 표시됩니다.',
  'files.drop.active': '놓으면 올라갑니다',
  'files.drop.pasteHint': '복사한 이미지나 스크린샷을 붙여넣습니다',
  'files.reject.blockedType':
    '‘{name}’은(는) 추가되지 않았습니다. XML 파일과 압축된 SVG 파일은 안전을 위해 여기에 저장되지 않습니다. PDF나 이미지로 저장한 뒤 그 파일을 대신 추가해 주세요.',
  'files.drop.idle': '여기로 파일을 끌어 오세요',
  'files.empty.title': '이 여행에 파일이 없습니다',
  'files.empty.body':
    '체크인 카운터에서 메일함을 뒤져야 할 것들이 여기, 해당 여행에 붙어 있습니다.',
  'files.empty.hint':
    '탑승권, 호텔 확인서, 티켓, 보험 서류, 그리고 지출을 뒷받침할 영수증.',
  'files.heading': '첨부',
  'files.tableCaption': '이 여행에 붙은 파일',
  'files.menu.download': '내려받기',
  'files.menu.rename': '이름과 설명 바꾸기…',
  'files.menu.remove': '파일 삭제',
  'files.remove.body':
    '파일은 여행에서만이 아니라 저장소에서도 지워지고 {size}이(가) 비워집니다. 되돌릴 수 없습니다.',
  'files.queue.clear': '끝난 것 정리',
  'files.column.file': '파일',
  'files.column.size': '크기',
  'files.column.addedBy': '추가한 사람',
  'files.column.when': '언제',
  'files.status.uploaded': '올림 완료',
  'files.status.failed': '실패',
  'files.status.cancelled': '취소됨',
  'files.status.uploading': '올리는 중',
  'files.status.waiting': '대기 중',
  'files.error.nameEmpty': '파일에는 나중에 찾을 수 있는 이름이 필요합니다.',
  'files.field.kindHint': '어느 필터에 들어가고 어떤 기호를 받을지 정합니다.',
  'files.field.kindAria': '파일 종류',
  'files.field.description': '설명',
  'files.field.descriptionPlaceholder':
    '보험 증권 — 일행 전체가 대상, 청구 연락처는 2쪽.',
  'files.dialog.title': '파일 세부 정보',
  'files.action.saving': '파일 저장 중',
  'files.action.save': '세부 정보 저장',
  'files.queue.someFailed': {
    other:
      '파일 {count}개가 올라가지 않았습니다. 이유는 각 줄에 있습니다. 묶음의 나머지는 영향을 받지 않았습니다.',
  },

  'files.action.cancelUploadOf': '{name} 올리기 취소',
  'files.action.dismissOf': '{name} 닫기',
  'files.status.downloadingOf': '{name} 내려받는 중',
  'files.status.uploadingOf': '{name} 올리는 중',
  'files.status.uploadingCount': {
    other: '파일 {count}개 올리는 중',
  },

  /* --------------------------- files: the trip export document and its email */
  'files.export.doc.footer': '{app} - 생성: {when}',
  'files.export.madeAt': '{date} {time}',
  'files.export.email.subject': '내보내기 준비 완료: {title}',
  'files.export.email.body': {
    other: '{title}의 내보내기가 준비되었습니다. {count}일 동안 보관됩니다.',
  },
  'files.export.email.action': '내보내기로 이동',
  'files.export.email.text': '{body}\n\n{limit}\n\n내보내기로 이동: {url}',
  'files.export.limit': {
    other: '여행마다 최근 내보내기 {count}개가 보관됩니다.',
  },

  /* --------------------------- files: the trip export list */
  'files.export.label': '여행 내보내기',
  'files.export.description':
    '여행의 인쇄용 사본입니다: 일정, 방문지, 예약, 이동 수단, 숙소가 담겨 있습니다. 계정이 없는 사람에게 전달하세요.',
  'files.export.kept': {
    other: '내보내기는 각각 {count}일 동안 보관됩니다.',
  },
  'files.export.empty.title': '아직 내보내기가 없습니다',
  'files.export.empty.body':
    '계정이 없는 사람에게 보낼 수 있도록 여행의 인쇄용 사본을 만드세요.',
  'files.export.empty.bodyViewer': '여행의 소유자나 편집자가 만들 수 있습니다.',
  'files.export.format.pdf': 'PDF 파일',
  'files.export.format.html': '인쇄용 페이지',
  'files.export.artifact': '여행 내보내기, {date}',
  'files.export.download': '내려받기',
  'files.export.downloadLabelPdf': '{date}에 만든 PDF 내려받기',
  'files.export.downloadLabelHtml': '{date}에 만든 인쇄용 페이지 내려받기',
  'files.export.error.list': '내보내기 목록을 불러오지 못했습니다.',
  'files.export.retry': '다시 시도',
  'files.export.error.missing':
    '이 내보내기는 더 이상 보관되지 않습니다. 여행을 다시 내보내세요.',
  'files.export.error.missingViewer':
    '이 내보내기는 더 이상 보관되지 않습니다.',

  /* --------------------------- files: the upload and download chain */
  'files.error.cancelled': '올리기를 취소했습니다.',
  'files.error.badAnswer': '서버가 보낸 답을 이 브라우저가 읽지 못했습니다.',
  'files.error.connection':
    '올리는 중에 연결이 끊겼습니다. 네트워크를 확인하고 다시 시도해 주세요.',
  'files.error.timeout': '올리기가 시간을 넘겼습니다. 다시 시도해 주세요.',
  'files.error.refused': '서버가 올리기를 거부했습니다({status}).',
  'files.error.downloadShape': '내려받은 것이 저장할 수 없는 형태로 왔습니다.',
  'files.error.downloadFailed': '내려받기에 실패했습니다({status}).',
  'files.toast.uploadedOne': '파일을 올렸습니다',
  'files.toast.uploadedManyBody': '이 여행에 {size}이(가) 추가되었습니다.',
  'files.toast.failedOne': '그 파일은 올라가지 않았습니다',
  'files.toast.failedManyBody': '아래 목록에 각각의 이유가 있습니다.',
  'files.error.tooMany': {
    other:
      '한 번에 {count}개까지만 넣을 수 있어 ‘{name}’은(는) 빠졌습니다. 따로 다시 넣어 주세요.',
  },
  'files.toast.uploadedMany': {
    other: '파일 {count}개를 올렸습니다',
  },
  'files.toast.failedMany': {
    other: '파일 {count}개가 올라가지 않았습니다',
  },

  'files.export.request': '여행 내보내기',
  'files.export.includeReferences': '확인 코드 포함',
  'files.export.includeReferencesHint':
    '작업 공간 외부의 사람에게 파일을 보낼 경우 선택하지 마세요.',
  'files.export.pending':
    '내보내기를 준비하고 있습니다. 이 페이지를 떠나도 준비되면 목록에 표시됩니다.',
  'files.export.slow':
    '평소보다 오래 걸리고 있습니다. 준비되면 여기에 표시됩니다. 표시되지 않으면 다시 내보내세요.',
  'files.export.refresh': '새로고침',
  'files.export.ready': '내보내기가 준비되었습니다',
  'files.export.quota': {
    other:
      '이 작업 공간의 월간 내보내기 한도 {count}회를 모두 사용했습니다. {date}에 다시 시작됩니다.',
  },
  'files.export.error.request': '내보내기가 시작되지 않았습니다',
  'files.export.error.requestBody':
    '이번 시도는 사용량에 포함되지 않았습니다. 잠시 후 다시 시도하세요.',
  'files.export.doc.overview': '개요',
  'files.export.doc.timezone': '시간대',
  'files.export.doc.days': '일수',
  'files.export.doc.day': { other: '{count}일차 - {date}' },
  'files.export.doc.dayUndated': { other: '{count}일차' },
  'files.export.doc.dayEmpty': '아직 계획이 없습니다.',
  'files.export.doc.reservations': '예약',
  'files.export.doc.transport': '교통',
  'files.export.doc.reference': '확인 코드 {code}',
  'files.export.doc.route': '{from}에서 {to}까지',
  'files.export.doc.stays': '숙소',
  'files.export.doc.nights': { other: '숙박 일수: {count}' },
  'files.export.doc.truncatedDays': {
    other: '모든 일정을 담을 수 없어 처음 {count}일을 표시합니다.',
  },
  'files.export.doc.truncatedRows': {
    other: '전체 {total}개 중 처음 {count}개를 표시합니다.',
  },
  'files.export.notify': '준비되면 이메일로 알림 받기',
  'files.export.viewer':
    '소유자와 편집자만 내보내기를 만들 수 있습니다. 기존 파일은 다운로드할 수 있습니다.',
  'files.export.jump': '내보내기로 이동',
  'files.export.fromLink': '링크에서 열림',
  'files.export.linkGone':
    '이 내보내기는 더 이상 보관되지 않습니다. 아래에서 새로 만드세요.',
  'files.export.allowance': {
    other: '이번 달 내보내기 {count}개 중 {used}개 사용',
  },
  'files.export.allowanceUnlimited': { other: '이번 달 내보내기 {count}개' },
  'files.export.linkGoneViewer': '이 내보내기는 더 이상 보관되지 않습니다.',
  'files.calendar.tab.trip': '이 여행',
  'files.calendar.tab.workspace': '내 여행',
  'files.calendar.workspace.warning':
    '이 링크가 있는 사람은 계정 없이 이 워크스페이스에서 내가 참여하는 보관되지 않은 여행을 볼 수 있습니다. 시작일이 가장 최근인 {count}개가 포함되며 새 여행은 자동으로 표시됩니다. 비밀번호처럼 보호하세요.',
  'files.calendar.workspace.nameNote':
    '이 링크는 캘린더에 “planned.travel”로 표시됩니다. 여러 개라면 이름을 변경하세요.',
  /* ----------------------------------- the leave planner's allowance */
  'vacay.allowance.label': '휴가 일수 {year}',
  'vacay.allowance.daysLeft': {
    other: '{value}일 남음',
  },
  'vacay.allowance.daysOver': {
    other: '{value}일 초과',
  },
  'vacay.allowance.progress': '사용한 일수: {used} / {total}',
  'vacay.allowance.tile.days': '일수',
  'vacay.allowance.tile.used': '사용',
  'vacay.allowance.tile.carried': '이월',
  'vacay.allowance.tile.edit.days': '일수 편집, 현재 {value}',
  'vacay.allowance.input.days': '{year}년 휴가 일수',
  'vacay.allowance.input.invalid': '0에서 365 사이의 정수를 입력하세요.',
  'vacay.allowance.save': '저장',
  'vacay.allowance.cancel': '취소',
  'vacay.allowance.saving': '저장 중…',
  'vacay.allowance.default.hint': '기본 일수입니다. 선택하여 직접 설정하세요.',
  'vacay.allowance.saved': '휴가 일수를 저장했습니다.',
  'vacay.allowance.error.days': {
    other:
      '휴가 일수를 저장하지 못했습니다. {year}년은 여전히 {value}일로 표시됩니다.',
  },
  'vacay.allowance.retry': '다시 시도',
  'vacay.allowance.tile.edit.carried': '이월 일수 편집, 현재 {value}',
  'vacay.allowance.input.carried': '{year}년으로 이월된 일수',
  'vacay.allowance.carried.from': '{year}년에서 이월',
  'vacay.allowance.carried.opening':
    '{year}년 이전에서 가져왔습니다. 선택하여 편집하세요.',
  'vacay.allowance.carried.off': '이월이 꺼져 있습니다',
  'vacay.allowance.carried.wholeDays':
    '다음 해로는 온전한 일수만 이월되며, 남은 반일은 이월되지 않습니다.',
  'vacay.allowance.error.derived':
    '{year}년의 이월 일수는 이제 {previousYear}년에서 계산되므로 편집할 수 없습니다.',
  'vacay.allowance.error.carried': {
    other:
      '이월 일수를 저장하지 못했습니다. {year}년은 여전히 {value}일로 표시됩니다.',
  },
  'vacay.allowance.superseded': {
    other:
      '{year}년의 이월 일수는 이제 {previousYear}년에서 계산됩니다. 직접 입력했던 값은 {value}일였습니다.',
  },
  'vacay.pending.loading': '불러오는 중',
  'vacay.error.title': '휴가 플래너를 불러오지 못했습니다',
  'vacay.year.previous': '이전 연도',
  'vacay.year.next': '다음 연도',
  'vacay.settings.open': '휴가 계획 설정',
  'vacay.settings.title': '휴가 계획 설정',
  'vacay.settings.description':
    '사용하지 않은 일수를 이월하는 방식과 기본 일수를 설정합니다.',
  'vacay.settings.carryOver': '사용하지 않은 일수를 다음 해로 이월',
  'vacay.settings.carryOver.hint':
    '끄면 이월된 일수가 숨겨질 뿐 삭제되지는 않습니다.',
  'vacay.settings.defaultAllowance': '기본 일수(연간)',
  'vacay.settings.defaultAllowance.hint':
    '직접 일수를 설정하지 않은 해에 적용됩니다.',
  'vacay.settings.save': '설정 저장',
  'vacay.settings.cancel': '취소',
  'vacay.settings.saved': '휴가 계획 설정을 저장했습니다.',
  'vacay.settings.error':
    '휴가 계획 설정을 저장하지 못했습니다. 변경된 내용은 없습니다.',
  'collections.page.eyebrow': '컬렉션',
  'collections.page.all': '전체',
  'collections.page.back': '모든 컬렉션',
  'collections.page.savedPlaces': { other: '저장한 장소: {count}개' },
  'collections.page.loadErrorTitle': '이 컬렉션을 불러오지 못했습니다',
  'collections.index.eyebrow': '저장한 장소',
  'collections.index.title': '컬렉션',
  'collections.index.intro':
    '어느 여행에 넣을지 정하기 전에 발견한 장소를 담아 두세요',
  'collections.index.collectionCount': {
    other: '컬렉션 {count}개',
  },
  'collections.index.savedPlaceCount': {
    other: '저장한 장소 {count}개',
  },
  'collections.index.placeCount': {
    other: '장소 {count}곳',
  },
  'collections.index.emptyTitle': '아직 컬렉션이 없습니다',
  'collections.index.emptyBody':
    '친구가 추천한 식당, 잡지에서 본 호텔, 언젠가 걸어 볼 등산로. 여행에 필요해질 때까지 컬렉션에 모두 담아 둘 수 있습니다.',
  'collections.index.countriesTitle': '장소가 있는 곳',
  'collections.index.noCountriesTitle': '아직 국가가 없습니다',
  'collections.index.noCountriesBody':
    '국가가 지정된 저장 장소가 많은 순서대로 여기에 표시됩니다.',
  'collections.index.loadErrorTitle': '컬렉션을 불러오지 못했습니다',
  'collections.status.idea': '검토 중',
  'collections.status.shortlisted': '후보 목록',
  'collections.status.planned': '계획됨',
  'collections.status.visited': '방문함',
  'collections.status.rejected': '제외됨',
  'collections.sharing.everyone': '이 작업 공간의 모든 사람',
  'collections.sharing.onlyYou': '나만',
  'collections.sharing.button': '이 컬렉션을 볼 수 있는 사람 변경',
  'collections.sharing.title': '이 컬렉션을 볼 수 있는 사람',
  'collections.sharing.everyone.body':
    '멤버는 컬렉션을 보고 장소를 추가, 수정, 라벨 지정할 수 있습니다. 삭제는 소유자나 관리자가 할 수 있습니다.',
  'collections.sharing.onlyYou.body':
    '이 작업 공간의 다른 누구도 이 컬렉션과 장소를 볼 수 없습니다.',
  'collections.sharing.removers':
    '장소를 삭제하거나 컬렉션을 삭제할 수 있는 사람은 소유자 또는 관리자뿐입니다.',
  'collections.sharing.warning': {
    other:
      '다른 사람이 저장한 장소 {count}개가 그들에게 더 이상 보이지 않습니다. 다시 공유하면 다시 표시됩니다.',
  },
  'collections.sharing.save': '저장',
  'collections.sharing.saved': '공유 설정을 업데이트했습니다.',
  'collections.sharing.failed':
    '컬렉션을 볼 수 있는 사람을 변경하지 못했습니다. 아무것도 바뀌지 않았습니다.',
  'collections.sharing.unconfirmed':
    '저장되었는지 확인하지 못했습니다. 다시 시도하기 전에 컬렉션을 확인하세요.',
  'collections.sharing.loadFailed': '공유 설정을 불러오지 못했습니다.',
  'collections.page.owner': '소유자: {name}',
  'collections.page.ownerLeft': '소유자: 이전 멤버',
  'collections.empty.title': '아직 저장한 장소가 없습니다',
  'collections.empty.body':
    '직접 장소를 추가하거나 여행에서 장소를 추가해 보세요.',
  'collections.fromTrip.button': '여행에서 추가',
  'collections.fromTrip.title': '여행에서 장소 추가',
  'collections.fromTrip.loading': '불러오는 중',
  'collections.fromTrip.tripsLoadFailed': '여행을 불러오지 못했습니다.',
  'collections.fromTrip.placesLoadFailed':
    '이 여행의 장소를 불러오지 못했습니다.',
  'collections.fromTrip.noTrips': '장소를 추가할 수 있는 여행이 아직 없습니다.',
  'collections.fromTrip.tripEmpty': '이 여행에는 추가할 장소가 없습니다.',
  'collections.fromTrip.back': '여행으로 돌아가기',
  'collections.fromTrip.placesTitle': '{trip}의 장소',
  'collections.fromTrip.alreadyIn': '이미 이 컬렉션에 있음',
  'collections.fromTrip.addNone': '장소 추가',
  'collections.fromTrip.noneTicked': '추가할 장소를 선택하세요.',
  'collections.fromTrip.privateNote':
    '이 여행은 워크스페이스와 공유되지 않으므로 메모와 설명은 복사되지 않습니다.',
  'collections.fromTrip.addedNone': '추가된 장소가 없습니다.',
  'collections.fromTrip.failed':
    '이 장소들을 추가하지 못했습니다. 아무것도 추가되지 않았습니다.',
  'collections.fromTrip.unconfirmed':
    '장소가 추가되었는지 확인하지 못했습니다. 다시 시도하기 전에 컬렉션을 확인하세요.',
  'collections.saveTo.button': '다른 컬렉션에 저장',
  'collections.saveTo.title': '다른 컬렉션에 저장',
  'collections.saveTo.loadFailed': '컬렉션을 불러오지 못했습니다.',
  'collections.saveTo.empty': '이 장소를 저장할 다른 컬렉션이 없습니다.',
  'collections.saveTo.alreadySaved': '이미 저장됨',
  'collections.saveTo.saveNone': '저장',
  'collections.saveTo.noneChecked': '저장할 컬렉션을 선택하세요.',
  'collections.saveTo.failed':
    '이 장소를 저장하지 못했습니다. 아무것도 저장되지 않았습니다.',
  'collections.saveTo.unconfirmed':
    '장소가 저장되었는지 확인하지 못했습니다. 다시 시도하기 전에 컬렉션을 확인하세요.',
  'collections.fromTrip.tripPlaces': {
    other: '장소 {count}곳',
  },
  'collections.fromTrip.capped': {
    other: '{count}곳 선택됨, 한 번에 추가할 수 있는 최대 개수입니다',
  },
  'collections.fromTrip.footer': {
    other: '장소 {count}곳이 추가됩니다',
  },
  'collections.fromTrip.add': {
    other: '장소 {count}곳 추가',
  },
  'collections.fromTrip.added': {
    other: '장소 {count}곳을 추가했습니다.',
  },
  'collections.fromTrip.alreadyThere': {
    other: '{count}곳은 이미 있었습니다.',
  },
  'collections.saveTo.cap': {
    other: '장소 하나는 한 번에 최대 {count}개의 컬렉션에 저장할 수 있습니다.',
  },
  'collections.saveTo.save': {
    other: '컬렉션 {count}개에 저장',
  },
  'collections.saveTo.saved': {
    other: '컬렉션 {count}개에 저장했습니다.',
  },
  'collections.bulk.region': '선택한 장소',
  'collections.bulk.selected': {
    other: '{count}개 선택됨',
  },
  'collections.bulk.select': '{name} 선택',
  'collections.bulk.cap': {
    other: '{count}개 선택됨 - 한 번에 처리할 수 있는 최대 개수입니다.',
  },
  'collections.bulk.status': '상태 설정',
  'collections.bulk.label': '라벨 추가',
  'collections.bulk.noLabels': '아직 라벨이 없습니다',
  'collections.bulk.labelFull': {
    other:
      '장소 {count}곳에 이미 라벨이 최대 개수로 있습니다. 변경된 내용은 없습니다.',
  },
  'collections.bulk.copy': '다른 컬렉션에 복사',
  'collections.bulk.remove': '제거',
  'collections.bulk.clear': '선택 해제',
  'collections.bulk.removeConfirm': {
    other: '이 컬렉션에서 장소 {count}곳을 제거할까요? 되돌릴 수 없습니다.',
  },
  'collections.bulk.removeConfirmButton': '제거',
  'collections.bulk.removed': {
    other: '장소 {count}곳을 제거했습니다.',
  },
  'collections.bulk.statusSet': {
    other: '장소 {count}곳의 상태를 {status}(으)로 설정했습니다.',
  },
  'collections.bulk.labelAdded': {
    other: '장소 {count}곳에 {label} 라벨을 추가했습니다.',
  },
  'collections.bulk.hiddenNow': {
    other: '장소 {count}곳이 더 이상 이 필터에 맞지 않습니다.',
  },
  'collections.bulk.removeFailed':
    '장소를 제거하지 못했습니다. 변경된 내용은 없습니다. 다시 시도할 수 있습니다.',
  'collections.bulk.statusFailed':
    '상태를 변경하지 못했습니다. 변경된 내용은 없습니다. 다시 시도할 수 있습니다.',
  'collections.bulk.labelFailed':
    '라벨을 추가하지 못했습니다. 변경된 내용은 없습니다. 다시 시도할 수 있습니다.',
  'collections.bulk.unconfirmed':
    '결과를 확인하지 못했습니다. 다시 시도하기 전에 컬렉션을 확인하세요.',
  'collections.filtered.title': '이 필터에 맞는 것이 없습니다',
  'collections.filtered.body':
    '다른 상태를 선택하거나 필터링 중인 라벨을 해제하세요.',
  'collections.filtered.reset': '필터 초기화',
  'collections.filtered.showing': { other: '표시된 저장 장소: {count}개' },
  'collections.map.label': '이 컬렉션 장소의 지도',
  'collections.map.toggle': '지도',
  'collections.map.pin': '{name}, {status}',
  'collections.map.fixFirst': '{name}에 위치 추가',
  'collections.map.openFailed': '이 장소를 열 수 없습니다.',
  'collections.list.showMore': '더 보기',
  'collections.list.loading': '장소를 더 불러오는 중',
  'collections.list.retry': '다시 시도',
  'collections.list.loadFailed': '장소를 더 불러오지 못했습니다.',
  'collections.map.empty': {
    other: '아직 위치가 없는 장소: {count}곳',
  },
  'collections.map.partial': {
    other: '지도에 없는 장소: {count}곳',
  },
  'collections.map.truncated': {
    other: '표시된 처음 핀: {count}개',
  },
  'collections.list.loaded': {
    other: '추가로 불러온 장소: {count}곳',
  },
  'collections.filters.statusGroup': '상태로 필터링',
  'collections.labels.filterGroup': '라벨로 필터링',
  'collections.labels.panel': '이 컬렉션의 라벨',
  'collections.filtered.hidden': {
    other: '필터에 의해 숨겨진 저장 장소: {count}개',
  },
  'collections.labels.manage': '라벨 관리',
  'collections.labels.count': {
    other: '라벨 {count}개',
  },
  'collections.manager.title': '라벨',
  'collections.manager.description': {
    other:
      '이 컬렉션의 장소를 묶어 보세요. 장소마다 라벨을 최대 {count}개까지 붙일 수 있습니다.',
  },
  'collections.manager.empty.title': '아직 라벨이 없습니다',
  'collections.manager.empty.body':
    '라벨은 ‘브런치’나 ‘비 오는 날’처럼 직접 정하는 단어로, 어떤 장소에든 붙일 수 있습니다.',
  'collections.manager.name': '라벨 이름',
  'collections.manager.colour': '색',
  'collections.manager.add': '라벨 추가',
  'collections.manager.rename': '{name} 이름 바꾸기',
  'collections.manager.save': '저장',
  'collections.manager.cancel': '취소',
  'collections.manager.colourOf': '{name} 색',
  'collections.manager.duplicate':
    '이 컬렉션에 같은 이름의 라벨이 이미 있습니다.',
  'collections.manager.limit': {
    other: '이 컬렉션의 라벨이 이미 최대 개수인 {count}개입니다.',
  },
  'collections.manager.deleteLabel': '{name} 삭제',
  'collections.manager.deleteBody': {
    other:
      '{name} 라벨이 붙은 저장 장소: {count}개. 삭제하면 해당 장소에서 라벨이 제거되며 장소는 그대로 남습니다.',
  },
  'collections.manager.deleteConfirm': '라벨 삭제',
  'collections.manager.deleteCancel': '라벨 유지',
  'collections.manager.saved': '라벨을 저장했습니다',
  'collections.manager.deleted': '라벨을 삭제했습니다',
  'collections.manager.error':
    '라벨 변경을 확인할 수 없습니다. 다시 시도하기 전에 라벨을 확인하세요.',
  'collections.manager.retry': '다시 시도',
  'collections.manager.nameRequired': '라벨 이름을 입력하세요.',
  'collections.manager.nameTooLong': {
    other: '라벨 이름의 최대 글자 수: {count}',
  },
  'collections.placeLabels.button': '라벨',
  'collections.placeLabels.trigger': '{place}의 라벨',
  'collections.placeLabels.hiddenNow':
    '{place}이(가) 더 이상 라벨 필터에 맞지 않아 숨겨졌습니다',
  'collections.placeLabels.none':
    '아직 라벨이 없습니다. ‘라벨 관리’에서 만드세요.',
  'collections.placeLabels.full': {
    other: '장소 하나에 라벨을 최대 {count}개까지 붙일 수 있습니다.',
  },
  'collections.placeLabels.saved': '{place}의 라벨이 업데이트되었습니다',
  'collections.placeLabels.error':
    '{place}의 라벨을 확인할 수 없습니다. 다시 시도하기 전에 확인하세요.',
  'collections.placeLabels.retry': '다시 시도',
  'collections.card.noLocation': '위치 기록 없음',
  'collections.card.noPrice': '가격 기록 없음',
  'collections.card.website': '웹사이트',
  'collections.actions.trigger': '{name}에 대한 작업',
  'collections.actions.edit': '세부 정보 수정',
  'collections.actions.delete': '컬렉션 삭제…',
  'collections.edit.title': '컬렉션 수정',
  'collections.edit.name': '이름',
  'collections.edit.description': '설명',
  'collections.edit.colour': '색',
  'collections.edit.submit': '변경 사항 저장',
  'collections.edit.saving': '저장 중',
  'collections.edit.cancel': '취소',
  'collections.edit.saved': '컬렉션이 업데이트되었습니다',
  'collections.edit.errorTitle': '저장하지 못했습니다',
  'collections.edit.error':
    '저장을 확인할 수 없습니다. 다시 시도하기 전에 컬렉션을 확인하세요.',
  'collections.edit.nameRequired': '컬렉션 이름을 입력하세요.',
  'collections.edit.nameTooLong': { other: '이름의 최대 글자 수: {count}' },
  'collections.edit.currentColour': '현재 색상',
  'collections.discard.title': '변경 사항을 버릴까요?',
  'collections.discard.confirm': '버리기',
  'collections.discard.keep': '계속 편집',
  'collections.add.button': '장소 추가',
  'collections.add.title': '장소 추가',
  'collections.add.name': '이름',
  'collections.add.city': '도시',
  'collections.add.country': '국가',
  'collections.add.address': '주소',
  'collections.add.website': '웹사이트',
  'collections.add.phone': '전화번호',
  'collections.add.notes': '메모',
  'collections.add.price': '가격',
  'collections.add.currency': '통화',
  'collections.add.position': '위치(선택)',
  'collections.add.position.hint':
    '지도에서 위치를 붙여넣으면 두 입력란이 모두 채워집니다.',
  'collections.add.latitude': '위도',
  'collections.add.longitude': '경도',
  'collections.add.position.pair':
    '위도와 경도를 모두 입력하거나 둘 다 비워 두세요.',
  'collections.add.name.required': '이름을 입력하세요.',
  'collections.add.name.tooLong': {
    other: '{count}자 이하로 입력하세요.',
  },
  'collections.add.price.invalid': '올바른 가격을 입력하세요.',
  'collections.add.currency.required': '이 가격의 통화를 선택하세요.',
  'collections.add.website.invalid':
    'https://로 시작하는 웹 주소를 입력하세요.',
  'collections.add.latitude.range': '위도는 -90에서 90 사이여야 합니다.',
  'collections.add.longitude.range': '경도는 -180에서 180 사이여야 합니다.',
  'collections.add.save': '장소 저장',
  'collections.add.saved': '{name}을(를) 이 컬렉션에 추가했습니다.',
  'collections.add.failed':
    '이 장소를 저장하지 못했습니다. 입력한 내용은 그대로 남아 있습니다.',
  'collections.add.unconfirmed':
    '이 장소가 저장되었는지 확인하지 못했습니다. 다시 추가하기 전에 컬렉션을 확인하세요.',
  'collections.sheet.close': '닫기',
  'collections.sheet.edit': '편집',
  'collections.sheet.cancelEdit': '편집 취소',
  'collections.sheet.remove': '장소 삭제',
  'collections.sheet.removeHint':
    '{owner} 또는 관리자만 장소를 삭제할 수 있습니다.',
  'collections.sheet.removeHintAdminOnly':
    '관리자만 장소를 삭제할 수 있습니다.',
  'collections.sheet.save': '변경 사항 저장',
  'collections.sheet.notes': '메모',
  'collections.sheet.noNotes': '아직 메모가 없습니다',
  'collections.sheet.phone': '전화번호',
  'collections.sheet.website': '웹사이트',
  'collections.sheet.savedBy': '{name}님이 저장함',
  'collections.sheet.provenance': '{trip}에서 저장함, {month}',
  'collections.sheet.provenance.noDate': '{trip}에서 저장함',
  'collections.sheet.provenance.unknown': '여행에서 저장함',
  'collections.sheet.saved': '변경 사항을 저장했습니다.',
  'collections.sheet.failed':
    '변경 사항을 저장하지 못했습니다. 입력한 내용은 그대로 남아 있습니다.',
  'collections.sheet.unconfirmed':
    '변경 사항이 저장되었는지 확인하지 못했습니다. 다시 시도하기 전에 장소를 확인하세요.',
  'collections.sheet.removeConfirm':
    '이 컬렉션에서 {name}을(를) 삭제할까요? 되돌릴 수 없습니다.',
  'collections.sheet.removeConfirmButton': '삭제',
  'collections.sheet.removed': '이 컬렉션에서 {name}을(를) 삭제했습니다.',
  'collections.sheet.removeFailed':
    '이 장소를 삭제하지 못했습니다. 변경된 내용은 없습니다.',
  'collections.sheet.removeUnconfirmed':
    '이 장소가 삭제되었는지 확인하지 못했습니다. 컬렉션을 확인하세요.',
  'collections.delete.title': '{name}을(를) 삭제할까요?',
  'collections.delete.loading': '컬렉션 내용 불러오는 중',
  'collections.delete.loadErrorTitle': '컬렉션을 확인하지 못했습니다',
  'collections.delete.loadError':
    '현재 컬렉션을 읽지 못했습니다. 다시 시도하세요.',
  'collections.delete.retry': '다시 시도',
  'collections.delete.places': { other: '저장한 장소: {count}개' },
  'collections.delete.labels': { other: '라벨: {count}개' },
  'collections.delete.irreversible':
    '이 작업은 되돌릴 수 없습니다. 저장한 장소와 라벨이 컬렉션과 함께 삭제됩니다. 여행 내 장소에는 영향을 주지 않습니다.',
  'collections.delete.typeName': '삭제하려면 컬렉션 이름을 입력하세요.',
  'collections.delete.nameLabel': '컬렉션 이름',
  'collections.delete.nameNeeded':
    '이 컬렉션에 저장한 장소가 추가되었습니다. 삭제하려면 이름을 입력하세요.',
  'collections.delete.confirm': '컬렉션 삭제',
  'collections.delete.deleting': '삭제 중',
  'collections.delete.cancel': '취소',
  'collections.delete.deleted': '컬렉션이 삭제되었습니다',
  'collections.delete.error':
    '삭제를 확인할 수 없습니다. 컬렉션을 확인하고 다시 시도하세요.',
  'collections.statusPicker.trigger': '{place}: 상태 {status}. 상태 변경',
  'collections.statusPicker.legend': '{place}의 상태',
  'collections.statusPicker.saved':
    '{place}: 상태가 {status}(으)로 설정되었습니다',
  'collections.statusPicker.hiddenNow':
    '{place}의 상태가 {status}(으)로 변경되어 필터에 의해 숨겨졌습니다',
  'collections.statusPicker.error':
    '{place}의 상태를 확인할 수 없습니다. 다시 시도하기 전에 현재 상태를 확인하세요.',
  'collections.statusPicker.retry': '다시 시도',

  'collections.edit.retry': '다시 시도',
  'files.readOnly.title': '읽기 전용 파일',
  'files.readOnly.role':
    '여행 소유자와 편집자만 파일을 업로드하거나 이름을 변경하거나 삭제할 수 있습니다. 다운로드는 계속할 수 있습니다.',
  'files.readOnly.archived':
    '이 여행은 보관되어 있어 파일은 읽기 전용입니다. 다운로드는 계속 할 수 있습니다. 변경하려면 여행을 복원하세요.',
  'lists.readOnly.role':
    '이 목록은 볼 수만 있습니다. 여행 소유자와 편집자만 변경할 수 있습니다.',
  'lists.readOnly.archived':
    '이 여행은 보관되어 있어 목록은 읽기 전용입니다. 변경하려면 여행을 복원하세요.',
  'vacay.kind.vacation': '휴가',
  'vacay.kind.half_day': '반일 휴가',
  'vacay.kind.sick': '병가',
  'vacay.kind.remote': '원격 근무',
  'vacay.kind.holiday': '공휴일',
  'vacay.kind.other': '기타',
  'vacay.kind.cost.full': '휴가 잔여일 1일 사용',
  'vacay.kind.cost.half': '휴가 잔여일 반일 사용',
  'vacay.kind.cost.none': '휴가 잔여일을 사용하지 않음',
  'vacay.day.clear': '이 날짜 지우기',
  'vacay.day.choose': '부재 유형 선택',
  'vacay.day.retry': '다시 시도',
  'vacay.day.title': '{date} 표시',
  'vacay.day.cleared': '{date} 지웠습니다.',
  'vacay.day.saved': '{date}: {kind}.',
  'vacay.day.blocked.weekend': '내 휴가: 이 계획에서는 주말이 차단됩니다.',
  'vacay.day.blocked.company': '내 휴가: 이 계획에서는 회사 휴일이 차단됩니다.',
  'vacay.day.failed': '{date} 저장 실패. 마지막으로 저장한 기록을 표시합니다.',
  'vacay.grid.empty': '{year}년에 표시된 날짜 없음',
  'vacay.grid.gesture': '날짜를 선택하여 부재를 표시하세요.',
  'vacay.grid.today': '오늘로 이동',
  'vacay.grid.start': '연초로 이동',
  'vacay.grid.help':
    '화살표로 일 또는 주, Page Up과 Page Down으로 월, Home과 End로 주의 경계로 이동합니다. 날짜를 선택하세요.',
  'vacay.grid.others': '다른 부재 중인 여행자: {value}',
  'vacay.legend.title': '범례',
  'vacay.legend.company': '회사 휴일',
  'vacay.legend.other': '다른 사람 부재',
  'vacay.legend.weekend': '주말',
  'collections.leave.title': '저장하지 않고 나가시겠습니까?',
  'collections.leave.body': '컬렉션 변경 사항이 사라집니다.',
  'collections.leave.stay': '머무르기',
  'collections.leave.discard': '변경 사항을 버리고 나가기',
  'lists.page.error': '목록을 불러오지 못했습니다',
  'lists.page.noItems': '아직 항목이 없습니다',
  'lists.page.packedOf': '{total}개 중 {done}개 챙김',
  'lists.stat.packed': '챙김',
  'lists.stat.ofTotal': '전체 {total}개',
  'lists.stat.nothingYet': '목록에 아직 아무것도 없습니다',
  'lists.stat.percentOfEverything': '전체의 {percent}',
  'lists.stat.lists': '목록',
  'lists.stat.sharedList': { other: '공유 목록 {count}개' },
  'lists.stat.packWeight': '짐 무게',
  'lists.stat.noWeights': '기록된 무게가 없습니다',
  'lists.stat.heaviest': '가장 무거운 목록: {name}',
  'lists.stat.stillOpen': '아직 남은 항목',
  'lists.stat.everythingPacked': '모두 챙겼습니다',
  'lists.stat.waitingToBeTicked': '체크를 기다리는 항목',
  'lists.progress.everything': '모든 목록에 걸친 전체',
} satisfies TranslationOf<typeof En>

export default messages
