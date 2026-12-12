/**
 * The trip tabs' own copy, in ko.
 *
 * Authored from `../en/trips.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **복수형.** 한국어는 `other` 한 분기만 사용한다.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/trips'

const messages = {
  'plan.placeDetail.unscheduled': '아직 일정에 없음',
  'gallery.publish.submit': '검토를 위해 제출',
  'gallery.publish.loadFailed': '게시 정보를 불러오지 못했습니다.',
  'gallery.publish.dialogTitle': '이 여행을 커뮤니티와 공유',
  'gallery.publish.neverShared': '아직 공유하지 않음',
  'gallery.publish.inReview': '검토 중',
  'gallery.publish.preparing': '검토 준비 중',
  'gallery.publish.preparationFailed': '준비 실패',
  'gallery.publish.preparingUpdate':
    '버전 {live}은 공개 중이며 버전 {pending}은 검토 준비 중입니다.',
  'gallery.publish.failedUpdate':
    '버전 {live}은 공개 중이며 버전 {pending}의 준비에 실패했습니다.',
  'gallery.publish.changesRequested': '변경 요청됨',
  'gallery.publish.published': '게시됨',
  'gallery.publish.withdrawn': '철회됨',
  'gallery.publish.liveAndPending':
    '버전 {live}은 공개 중이며 버전 {pending}은 검토 중입니다.',
  'gallery.publish.stalePreview':
    '여행이 변경되었거나 미리보기가 만료되었습니다. 제출 전에 새 미리보기를 확인하세요.',
  'gallery.publish.quotaExceeded':
    '게시 한도에 도달했습니다. 다른 게시물을 철회하여 자리를 확보하세요.',
  'gallery.publish.storageFull':
    '이 게시물을 준비할 워크스페이스 저장 공간이 부족합니다.',
  'gallery.publish.submitFailed':
    '여행을 제출하지 못했습니다. 다시 시도하세요.',
  'gallery.publish.saved': '게시 정보가 업데이트되었습니다.',
  'gallery.publish.retry': '다시 시도',
  'gallery.publish.submitted': '제출일',
  'gallery.publish.curatorNote': '편집자 메모',
  'gallery.publish.copyLink': '링크 복사',
  'gallery.publish.linkCopied': '링크가 복사됨',
  'gallery.publish.copyFailed': '링크를 복사하지 못했습니다. 다시 시도하세요.',
  'gallery.publish.adminOnly':
    '워크스페이스 관리자가 여행을 제출할 수 있습니다.',
  'gallery.publish.update': '업데이트 게시',
  'gallery.publish.withdraw': '철회',
  'gallery.publish.withdrawConfirm':
    '철회하면 새 독자의 접근이 차단됩니다. 저장, 다운로드 또는 캐시된 사본은 회수할 수 없습니다.',
  'gallery.publish.confirmWithdrawal': '철회 확인',
  'gallery.publish.cancel': '취소',
  'gallery.publish.saving': '저장 중…',

  'gallery.publish.expired':
    '이 미리보기는 만료되었습니다. 확인하기 전에 새 미리보기를 생성하세요.',
  'gallery.publish.title': '갤러리 미리보기',
  'gallery.publish.publicTitle': '공개 제목',
  'gallery.publish.attribution': '표시 이름',
  /** `{value}` is the inclusive maximum; `count` picks the branch. */
  'gallery.publish.maxLength': {
    other: '최대 {value}자까지.',
  },
  'gallery.publish.showDates': '여행 날짜 포함',
  'gallery.publish.preview': '공유할 내용 미리보기',
  'gallery.publish.confirm': '이 미리보기 확인',
  'gallery.publish.captureFailed':
    '미리보기를 준비하지 못했습니다. 입력 내용을 확인하고 다시 시도하세요.',
  'gallery.publish.tooLarge': '여행이 너무 커서 미리 볼 수 없습니다.',
  'gallery.publish.empty': '비어 있음',
  'gallery.publish.version': '버전',
  'gallery.publish.countries': '국가 코드',
  'gallery.publish.days': '일정',
  'gallery.publish.places': '장소',
  'gallery.publish.order': '순서',
  'gallery.publish.yes': '예',
  'gallery.publish.no': '아니요',
  'gallery.publish.publicFields':
    '제목, 요약, 표시 이름, 국가 코드, 일정 제목, 장소 이름과 카테고리, 좌표가 공개될 수 있습니다. 날짜는 선택한 경우에만 포함됩니다.',
  'gallery.publish.privateFields':
    '여행자, 메모, 파일, 비용, 예약은 포함되지 않습니다.',
  'gallery.publish.freeTextWarning':
    '확인하기 전에 제목, 요약, 표시 이름, 일정 제목, 장소 이름에 개인정보가 있는지 확인하세요.',

  'plan.photo.edit': '이미지 편집',
  'plan.photo.unavailable':
    '이미지 업로드 및 편집을 사용할 수 없습니다. 현재 이미지는 유지됩니다.',
  'collab.readOnly.archived':
    '이 여행은 보관되었습니다. 공동 작업은 읽기 전용입니다.',
  'collab.readOnly.role':
    '여행 소유자와 편집자만 대화, 메모 및 설문을 변경할 수 있습니다.',
  'notFound.title': '이 여행을 찾을 수 없어요',
  'notFound.body':
    '현재 워크스페이스에서 열 수 있는 여행에 포함되어 있지 않아요. 삭제되었거나 접근 권한이 없을 수 있어요.',
  // Coordinate examples keep decimal points because the inputs accept that notation.
  'plan.editor.latitudeExample': '34.9671',
  'plan.editor.longitudeExample': '135.7727',
  /* Place and timing editors; option labels are resolved at render time. */
  'plan.editor.createTitle': '이 여행에 장소 추가',
  'plan.editor.editTitle': '이 장소 수정',
  'plan.editor.createDescription':
    '이름을 먼저 정하고 위치는 나중에 지정하세요. 계획하지 않은 장소는 날짜에 배정할 때까지 장소 패널에 남습니다.',
  'plan.editor.editDescription':
    '변경 사항은 지도, 배정된 모든 날짜, 여행의 장소 목록에 반영됩니다.',
  'plan.editor.nameRequired': '장소 이름이 필요합니다',
  'plan.editor.nameExample': '예: 후시미 이나리 타이샤',
  'plan.editor.city': '도시',
  'plan.editor.cityExample': '예: 교토',
  'plan.editor.addressExample': '예: 후카쿠사 야부노우치초 68',
  'plan.editor.duration': '머무는 시간',
  'plan.editor.rating': '추천 정도',
  'plan.editor.latitude': '위도',
  'plan.editor.longitude': '경도',
  'plan.editor.positionHint': '또는 닫고 지도에서 지점을 선택하세요.',
  'plan.editor.latitudeError': '-90에서 90 사이',
  'plan.editor.longitudeError': '-180에서 180 사이',
  'plan.editor.positionError': '위치에는 두 숫자가 모두 필요합니다',
  'plan.editor.day': '날짜에 배정',
  'plan.editor.dayHint': '비워 두면 장소 패널에 남습니다.',
  'plan.editor.unplanned': '계획하지 않은 상태로 두기',
  'plan.editor.dayNamed': '{day}일차 · {title}',
  'plan.editor.stopFallback': '이 경유지',
  'plan.editor.dayNumber': '{day}일차',
  'plan.editor.visited': '방문함',
  'plan.editor.visitedHint': '핀에 체크 표시를 합니다.',
  'plan.editor.saving': '장소 저장 중',
  'plan.editor.save': '변경 사항 저장',
  'plan.editor.noCategory': '카테고리 없음',
  'plan.editor.arrive': '도착',
  'plan.editor.leave': '출발',
  'plan.editor.timeError': '출발은 도착보다 늦어야 합니다',
  'plan.editor.booking': '예약',
  'plan.editor.note': '이 경유지의 메모',
  'plan.editor.noteExample':
    '일찍 가세요. 오전 9시 이후에는 한 시간 기다려야 합니다.',
  'plan.editor.savingTimes': '시간 저장 중',
  'plan.editor.saveTimes': '저장',
  'plan.editor.duration0': '정해진 시간 없음',
  'plan.editor.duration30': '30분',
  'plan.editor.duration45': '45분',
  'plan.editor.duration60': '1시간',
  'plan.editor.duration90': '1시간 반',
  'plan.editor.duration120': '2시간',
  'plan.editor.duration180': '3시간',
  'plan.editor.duration240': '반나절',
  'plan.editor.duration480': '하루 종일',
  'plan.editor.rating0': '평가 없음',
  'plan.editor.rating1': '★ 1 - 건너뛰기',
  'plan.editor.rating2': '★ 2 - 시간이 있다면',
  'plan.editor.rating3': '★ 3 - 갈 만함',
  'plan.editor.rating4': '★ 4 - 매우 좋음',
  'plan.editor.rating5': '★ 5 - 놓치지 마세요',
  'plan.editor.bookingNone': '예약 불필요',
  'plan.editor.bookingPending': '예약 필요',
  'plan.editor.bookingConfirmed': '예약 및 확인 완료',
  'plan.editor.bookingCompleted': '방문 완료',
  'plan.editor.bookingCancelled': '취소됨',
  /* ------------------------------------------ when a tab fails to load */
  'error.trip': '이 여행을 불러오지 못했습니다',
  'error.plan': '일정을 불러오지 못했습니다',
  'error.costs': '비용을 불러오지 못했습니다',
  'error.collab': '대화를 불러오지 못했습니다',
  'error.book': '예약을 불러오지 못했습니다',
  'error.transports': '이동을 불러오지 못했습니다',
  'error.people': '참여자를 불러오지 못했습니다',
  'header.length': {
    other: '{days}일',
  },
  'header.planned': {
    other: '{days}일 계획됨',
  },
  /* ------------------------------------------------- the itinerary tab */
  'plan.title': '일정',
  'plan.places': '장소',
  'plan.readOnly.archived': '이 여행은 보관되어 있어 일정은 읽기 전용입니다.',
  'plan.readOnly.role':
    '이 일정은 볼 수만 있습니다. 여행 소유자와 편집자만 변경할 수 있습니다.',
  'plan.day.empty':
    '아직 일정이 없습니다. 장소나 메모를 여기로 끌어다 놓으세요',
  'plan.move.refused.duplicate': '{name}은(는) 이미 그날에 있습니다',
  'plan.move.refused.duplicateBody':
    '한 장소는 하루에 한 번만 넣을 수 있습니다. 다른 날로 옮겨 보세요.',
  'plan.move.refused.notInIdeas': '메모는 그날 안에 남습니다',
  'plan.move.refused.notInIdeasBody':
    '아이디어는 날짜를 기다리는 장소입니다. 메모는 항상 특정한 날에 속합니다.',
  'plan.move.refused.journeyNotInIdeas': '이동은 그날 안에 남습니다',
  'plan.move.refused.journeyNotInIdeasBody':
    '아이디어는 날짜를 기다리는 장소입니다. 이동은 그것이 일어나는 날에 속합니다.',
  'plan.move.refused.journeyNotInAnotherDay': '이동은 자기 날에 남습니다',
  'plan.move.refused.journeyNotInAnotherDayBody':
    '이동의 날은 그 날짜에서 정해집니다. 이동 탭에서 바꾸세요.',
  'plan.move.refused.journeyTimed': '{name}은(는) {time}에 출발합니다',
  'plan.move.refused.journeyTimedBody':
    '출발 시각은 시간표의 것이지 계획의 것이 아닙니다. 시계가 가리키는 자리에 이동을 두세요.',
  'plan.move.spoken.duplicate':
    '{name}은(는) 이동하지 않았습니다. 그날에는 이미 있습니다.',
  'plan.move.spoken.notInIdeas':
    '{name}은(는) 이동하지 않았습니다. 메모는 그날 안에 남습니다.',
  'plan.move.spoken.timed':
    '{name}에는 {time}이(가) 있습니다. 시간을 지울지 묻습니다.',
  'plan.move.spoken.journeyNotInIdeas':
    '{name}은(는) 이동하지 않았습니다. 이동은 그날 안에 남습니다.',
  'plan.move.spoken.journeyNotInAnotherDay':
    '{name}은(는) 이동하지 않았습니다. 이동은 자기 날에 남습니다.',
  'plan.move.spoken.journeyTimed':
    '{name}은(는) 이동하지 않았습니다. {time}에 출발합니다.',
  'plan.move.spoken.accepted':
    '{name} 항목을 {destination}(으)로 이동했습니다. 저장 중입니다.',
  'plan.move.error.save': '이동을 저장하지 못했습니다',
  'plan.move.error.retry': '잠시 후 다시 시도해 주세요.',
  'plan.move.dropTime.title': '{name}을(를) 옮기고 {time}을(를) 지울까요?',
  'plan.move.dropTime.body':
    '이 자리는 지정된 시간과 맞지 않습니다. 여기로 옮기면 시간이 지워지고, 새 순서와 지워진 시간이 함께 저장됩니다.',
  'plan.move.dropTime.confirm': '옮기고 시간 지우기',
  'plan.move.dropTime.cancel': '그대로 두기',
  /* ------------------------------------------- a stop's menu and its delete */
  'plan.stop.menu.editPlace': '장소 수정',
  'plan.stop.menu.setTime': '시간 설정',
  'plan.stop.menu.placeOnMap': '지도에 배치',
  'plan.stop.menu.movePin': '핀 옮기기',
  'plan.stop.menu.moveToDay': '다른 날로 이동',
  'plan.stop.menu.backToUnplanned': '미계획으로 되돌리기',
  'plan.stop.menu.delete': '여행에서 삭제',
  'plan.stop.visited': '방문함',
  'plan.delete.title': '{name}을(를) 삭제할까요?',
  'plan.delete.titleUnnamed': '이 장소를 삭제할까요?',
  'plan.delete.bodyUnplanned':
    '이 여행의 장소에서 완전히 사라집니다. 이 작업은 되돌릴 수 없습니다.',
  'plan.delete.bodyOnDays': {
    other:
      '이 여행의 {count}일 동안 들어 있으며 해당하는 날에서도 삭제됩니다. 이 작업은 되돌릴 수 없습니다.',
  },
  'plan.delete.error': '삭제하지 못했습니다',
  'plan.delete.confirm': '장소 삭제',
  'plan.delete.deleting': '장소를 삭제하는 중',
  /* --------------------------------------------------- a day's own notes */
  'plan.note.add': '메모 추가',
  'plan.note.addForDay': '메모 추가 — {day}',
  'plan.addPlace.label': '장소 추가',
  'plan.addPlace.more': '장소를 추가하는 다른 방법',
  'plan.addPlace.option.map': '지도에 배치',
  'plan.addPlace.forDayNamed': '장소 추가 — {day}',
  'plan.addPlace.quota':
    '요금제의 장소 한도에 도달했습니다. 더 추가하려면 요금제를 업그레이드하세요.',
  'plan.addPlace.quotaAction': '요금제 보기 (새 탭에서 열림)',
  'plan.stay.checkIn': '체크인',
  'plan.stay.checkOut': '체크아웃',
  'plan.day.addStay': '숙소 추가 — {day}',
  'plan.day.addStayShort': '숙소 추가',
  'plan.handoff.stop': '{service}에서 {place} 열기(새 탭에서 열림)',
  'plan.handoff.day.directions': '{service}에서 길찾기',
  'plan.handoff.day.directionsName':
    '{service}에서 길찾기: {day}(새 탭에서 열림)',
  'plan.handoff.day.directionsPartial':
    '방문지: 처음 {carried}곳 / 전체 {total}곳',
  'plan.handoff.day.directionsPartialName':
    '{service}에서 길찾기: {day}, 방문지: 처음 {carried}곳 / 전체 {total}곳(새 탭에서 열림)',
  'plan.handoff.day.point': '{service}에서 보기',
  'plan.handoff.day.pointName':
    '{service}에서 보기: {day}에서 위치가 있는 유일한 방문지(새 탭에서 열림)',
  'plan.handoff.day.part': '{count}개 중 {n}번째 부분',
  'plan.handoff.day.directionsPartName':
    '{service}에서 길찾기, {count}개 중 {n}번째 부분, {day}(새 탭에서 열림)',
  'plan.handoff.day.directionsPartialPartName':
    '{service}에서 길찾기, {count}개 중 {n}번째 부분, 방문지: 처음 {carried}곳 / 전체 {total}곳, {day}(새 탭에서 열림)',
  'plan.handoff.day.pointPartName':
    '{service}에서 보기, {count}개 중 {n}번째 부분, {day}(새 탭에서 열림)',
  'plan.drop.hint':
    '지도를 마우스 오른쪽 버튼으로 클릭하거나 길게 누르면 바로 그 위치에 장소가 추가됩니다.',
  'plan.drop.armed':
    '놓을 위치의 지도를 클릭하거나, 지도를 움직인 뒤 Enter 키를 누르면 가운데에 놓입니다.',
  'plan.drop.stop': '새 핀 배치 중단',
  'plan.drop.pin': '새 장소',
  'plan.drop.lookingUp': '주소를 찾는 중…',
  'plan.drop.error': '핀을 놓지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'plan.place.pastedPosition': '위도 {lat}, 경도 {lng}(으)로 읽었습니다',
  'plan.note.showMore': '더 보기',
  'plan.note.showLess': '접기',
  'plan.note.moveUp': '위로 이동',
  'plan.note.moveDown': '아래로 이동',
  'plan.note.moveToDay': '다른 날로 이동',
  'plan.note.drag': '메모 순서 바꾸기',
  'plan.note.edit': '메모 편집',
  'plan.note.delete': '메모 삭제',
  /* ----------------------------------------------------- the note editor */
  'plan.note.dialog.createTitle': '메모 추가',
  'plan.note.dialog.editTitle': '메모 편집',
  'plan.note.field.body': '메모',
  'plan.note.field.bodyHint': '한 줄만. 일정에 표시되는 내용입니다.',
  'plan.note.field.detail': '세부 내용',
  'plan.note.field.detailHint':
    '제목, 목록, 링크, 인용, 코드, 표를 쓸 수 있습니다.',
  'plan.note.field.time': '시각',
  'plan.note.field.timeHint': '선택 사항, 24시간 형식.',
  'plan.note.field.icon': '아이콘',
  'plan.note.tab.write': '작성',
  'plan.note.tab.preview': '미리보기',
  'plan.note.previewEmpty': '아직 미리 볼 내용이 없습니다',
  'plan.note.save': '메모 저장',
  'plan.note.cancel': '취소',
  'plan.note.confirmDelete': '이 메모를 삭제할까요?',
  'plan.note.confirmDeleteBody': '메모와 세부 내용이 이 날짜에서 사라집니다.',
  /* --------------------------------------------- what happened to a note */
  'plan.note.toast.created': '메모를 추가했습니다',
  'plan.note.toast.updated': '메모를 저장했습니다',
  'plan.note.toast.deleted': '메모를 삭제했습니다',
  'plan.note.error.save': '메모를 저장하지 못했습니다',
  'plan.note.error.delete': '메모를 삭제하지 못했습니다',
  'plan.note.error.retry': '잠시 후 다시 시도해 주세요.',
  /* ------------------------------------------------- the icon vocabulary */
  'plan.note.icon.alarmClock': '알림',
  'plan.note.icon.clock': '시각',
  'plan.note.icon.flashlight': '손전등',
  'plan.note.icon.footprints': '도보',
  'plan.note.icon.info': '안내',
  'plan.note.icon.luggage': '짐',
  'plan.note.icon.package': '소포',
  'plan.note.icon.ticket': '티켓',
  'plan.note.icon.trainFront': '기차',
  'plan.note.icon.wifi': '인터넷',
  'plan.note.icon.stickyNote': '메모',
  'plan.note.icon.utensils': '식사',
  'plan.note.icon.bus': '이동',
  'plan.note.icon.bedDouble': '숙박',
  'plan.note.icon.camera': '사진',
  'plan.note.icon.mapPin': '장소',
  'plan.note.icon.wallet': '돈',
  'plan.note.icon.umbrella': '비',
  'plan.note.icon.triangleAlert': '경고',
  'plan.transport.phase.flight.departing': '출발',
  'plan.transport.phase.flight.travelling': '비행 중',
  'plan.transport.phase.flight.arriving': '착륙',
  'plan.transport.phase.hire.departing': '인수',
  'plan.transport.phase.hire.travelling': '대여 중',
  'plan.transport.phase.hire.arriving': '반납',
  'plan.transport.phase.journey.departing': '시작',
  'plan.transport.phase.journey.travelling': '이동 중',
  'plan.transport.phase.journey.arriving': '종료',
  'plan.transport.label': '{from}에서 {to}까지',
  'plan.transport.drag': '순서 바꾸기 — {journey}',
  /* ---------------------------------------------------- the collab tab */
  'collab.title': '함께',
  'collab.empty': '아직 공유된 것이 없습니다',
  'collab.conversation': '대화',
  'collab.count.messages': {
    other: '메시지 {messages}개',
  },
  'collab.count.notes': {
    other: '메모 {notes}개',
  },
  'collab.count.polls': {
    other: '투표 {polls}개',
  },
  /* -------------------------------------------------- the bookings tab */
  'book.title': '예약',
  'book.empty': '아직 예약이 없습니다',
  'book.count.bookings': {
    other: '예약 {bookings}건',
  },
  'book.count.confirmed': {
    other: '{confirmed}건 확정',
  },
  'book.progressLabel': {
    other: '{total}건 중 {confirmed}건 예약 확정',
  },
  'book.ofTotal': '/ {total}',
  'book.confirmed': '확정',
  'book.awaiting': '확인 대기',
  'book.nothingHanging': '대기 중인 것 없음',
  'book.chase': '출발 전에 확인하세요',
  'book.committed': '확정 금액',
  'book.committedCaption': '이 여행의 모든 예약 기준',
  'book.onItinerary': '일정에 등록',
  'book.pinnedCaption': '일정의 특정 날짜에 고정됨',
  'book.readOnly.archived':
    '이 여행은 보관되어 있어 예약과 숙박은 읽기 전용입니다. 변경하려면 여행을 복원하세요.',
  'book.readOnly.role':
    '이 예약과 숙박은 볼 수만 있습니다. 여행 소유자와 편집자만 변경할 수 있습니다.',
  /* ---------------------------------------------- the transports tab */
  'transports.recovery.refused':
    '이 변경은 거부되었습니다. 추가 변경 전에 현재 여행 상태를 확인하세요.',
  'transports.recovery.failed':
    '여행을 새로 불러오지 못했습니다. 변경하기 전에 다시 시도하세요.',
  'transports.readOnly.archived':
    '이 여행은 보관되었습니다. 교통편을 변경하려면 복원하세요.',
  'transports.readOnly.role':
    '이 교통편은 볼 수만 있습니다. 여행 소유자와 편집자만 변경할 수 있습니다.',
  'transports.title': '이동',
  'transports.empty': '아직 기록된 것이 없습니다',
  'transports.count.transports': {
    other: '이동 {transports}건',
  },
  'transports.distance': '이동 거리',
  'transports.equator': '≈ 적도 {times}바퀴',
  'transports.noGrouping': '아직 묶인 것이 없습니다',
  'transports.mostly': '주로 {mode}',
  'transports.confirmed': '확정',
  'transports.stillPending': {
    other: '{pending}건 대기 중',
  },
  'transports.spent': '이동에 쓴 비용',
  'transports.noPrices': '기록된 가격이 없습니다',
  'transports.priced': {
    other: '가격이 있는 이동 {priced}건 기준',
  },
  'people.title': '참여자',
  'people.description': '이 여행에 누가 있고, 누가 찾을 수 있는지',
  'people.members.title': '이 여행의 참여자',
  'people.members.empty':
    '이 여행의 참여자 중 이 워크스페이스에 남은 사람이 없습니다',
  'people.role.label': '역할',
  'people.role.owner': '소유자',
  'people.role.editor': '편집자',
  'people.role.viewer': '뷰어',
  'people.you': '나',
  'people.owner.hint': '여행에는 항상 소유자가 한 명 이상 있습니다',
  'people.remove.action': '{name} 님을 이 여행에서 제외',
  'people.remove.title': '{name} 님을 이 여행에서 제외할까요?',
  'people.remove.body':
    '바로 일정에 접근할 수 없게 됩니다. 추가한 내용은 여행에 남습니다.',
  'people.remove.confirm': '제외',
  'people.leave.action': '이 여행에서 나가기',
  'people.leave.title': '이 여행에서 나갈까요?',
  'people.leave.body':
    '여행에 있는 누군가가 다시 추가할 때까지 일정을 볼 수 없습니다.',
  'people.leave.confirm': '나가기',
  'people.cancel': '취소',
  'people.invite.title': '사람 추가',
  'people.invite.placeholder': '이 워크스페이스의 사람 검색',
  'people.invite.action': '여행에 추가',
  'people.invite.role': '참여 역할',
  'people.invite.empty':
    '이 워크스페이스의 모든 사람이 이미 이 여행에 있습니다',
  'people.invite.emptyHint':
    '설정에서 새로운 사람이 워크스페이스에 먼저 들어옵니다',
  'people.visibility.title': '이 여행을 찾을 수 있는 사람',
  'people.visibility.switch': '워크스페이스의 모두에게 보이기',
  'people.visibility.private': '여기 있는 사람만 이 여행을 볼 수 있습니다',
  'people.visibility.organization':
    '이 워크스페이스의 누구나 이 여행을 열 수 있습니다',
  'people.visibility.public': '이 여행은 공개 링크로 공유되어 있습니다',
  'people.error.lastOwner':
    '여행에는 소유자가 한 명 이상 있어야 합니다. 먼저 다른 사람을 소유자로 지정하세요.',
  'people.error.notInWorkspace': '그 사람은 이 워크스페이스에 없습니다',
  'people.error.alreadyOnTrip': '그 사람은 이미 이 여행에 있습니다',
  'people.guests.title': '함께 여행하는 사람',
  'people.guests.description': '이 여행에서 계정이 없는 사람',
  'people.guests.empty': '아직 없음',
  'people.guests.emptyHint':
    '게스트는 계정 없이 함께 여행하는 사람입니다. 이름으로 추가하세요.',
  'people.guest.badge': '게스트',
  'people.guest.add.label': '이름',
  'people.guest.add.placeholder': '지민',
  'people.guest.add.action': '게스트 추가',
  'people.guest.rename.action': '{name} 이름 바꾸기',
  'people.guest.rename.title': '{name} 이름 바꾸기',
  'people.guest.rename.confirm': '이름 바꾸기',
  'people.guest.remove.action': '이 여행에서 {name} 제외',
  'people.guest.remove.title': '이 여행에서 {name}님을 제외할까요?',
  'people.guest.remove.body':
    '게스트가 제외됩니다. 여행의 다른 내용은 바뀌지 않습니다.',
  'people.guest.remove.confirm': '제외',
  'people.guest.merge.action': '{name}님은 이제…',
  'people.guest.merge.title': '{name}님을 이 여행의 멤버로 합치기',
  'people.guest.merge.body':
    '{name}님에게 배정된 모든 항목이 선택한 사람에게 옮겨지고 게스트는 제외됩니다. 되돌릴 수 없습니다.',
  'people.guest.merge.inherits':
    '{name}에게 배정된 모든 항목을 {member}님이 이어받습니다.',
  'people.guest.merge.placeholder': '이 여행에 있는 사람 선택',
  'people.guest.merge.confirm': '병합',
  'people.guest.merge.done': '{name}님은 이제 {member}님입니다',
  'people.guest.merge.nothingMoved': '아직 배정된 항목이 없었습니다',
  'people.error.guestNameTaken':
    '이 여행에 이미 {name}(이)라는 게스트가 있습니다',
  'people.error.guestLimit':
    '여행 한 건에 게스트는 최대 {limit}명입니다. 목록이 더 길면 참가자 선택과 비용 분담을 읽기 어려워지기 때문입니다',
  'people.error.guestMergeTarget': '이미 이 여행에 있는 사람을 선택하세요',
  'plan.weather.badge.forecast':
    '예보: {figures}, {condition} (최고 {max}, 최저 {min})',
  'plan.weather.badge.forecastNoCondition':
    '예보: {figures} (최고 {max}, 최저 {min})',
  'plan.weather.badge.unavailable': '이 날의 날씨를 불러올 수 없습니다',
  'plan.weather.badge.loading': '날씨 불러오는 중',
  'plan.weather.badge.recordedLabel': '관측',
  'plan.weather.badge.recorded': '관측: 최고 {max}, 최저 {min}',
  'plan.weather.badge.recordedHigh': '관측: 최고 {max}',
  'plan.weather.badge.recordedLow': '관측: 최저 {min}',
  'plan.weather.badge.estimate': '추정: 평년 최고 {max}, 최저 {min}',
  'plan.weather.badge.estimateHigh': '추정: 평년 최고 {max}',
  'plan.weather.badge.estimateLow': '추정: 평년 최저 {min}',
  'plan.weather.badge.notYetRecorded': '아직 관측되지 않음',
  'plan.weather.condition.clear': '맑음',
  'plan.weather.condition.fair': '대체로 맑음',
  'plan.weather.condition.partlyCloudy': '구름 조금',
  'plan.weather.condition.cloudy': '흐림',
  'plan.weather.condition.fog': '안개',
  'plan.weather.condition.rain': '비',
  'plan.weather.condition.heavyRain': '폭우',
  'plan.weather.condition.sleet': '진눈깨비',
  'plan.weather.condition.snow': '눈',
  'plan.weather.condition.thunder': '뇌우',
  'plan.weather.panel.title': '{date} 날씨',
  'plan.weather.panel.temperature': '최고 / 최저',
  'plan.weather.panel.precipitation': '강수량',
  'plan.weather.panel.precipitationTypical': '평년 일평균 강수량',
  'plan.weather.panel.probability': '강수 확률 {percent}',
  'plan.weather.panel.maximumWind': '최대 풍속',
  'plan.weather.panel.meanWind': '평균 풍속',
  'plan.weather.panel.sunrise': '일출',
  'plan.weather.panel.sunset': '일몰',
  'plan.weather.panel.noSunrise': '일출 없음',
  'plan.weather.panel.noSunset': '일몰 없음',
  'plan.weather.panel.sunsetNextDay': '(다음 날)',
  'plan.weather.panel.slots': '시간대별',
  'plan.weather.panel.slot.night': '새벽',
  'plan.weather.panel.slot.morning': '오전',
  'plan.weather.panel.slot.afternoon': '오후',
  'plan.weather.panel.slot.evening': '저녁',
  'plan.weather.panel.high': '최고',
  'plan.weather.panel.low': '최저',
  'plan.weather.panel.recordedNote': '이 날의 관측값입니다.',
  'plan.weather.panel.temperatureTypical': '평년 최고 / 최저',
  'plan.weather.panel.typicalHigh': '평년 최고',
  'plan.weather.panel.typicalLow': '평년 최저',
  'plan.weather.panel.estimateNote': '이 달의 장기 평균이며 예보가 아닙니다.',
  'plan.weather.attribution.metNorway': '예보 데이터: MET Norway, CC BY 4.0',
  'plan.weather.attribution.nasaPower':
    '데이터: NASA Langley Research Center POWER Project',
  'plan.emptyDays.title': '아직 날짜가 없습니다',
  'plan.emptyDays.body':
    '{trip}의 출발일과 귀국일을 입력하면 모은 장소를 담을 날짜별 열이 여기에 나타납니다.',
  'plan.picking.lead': '지도를 탭해서 핀 놓기',
  'plan.picking.stop': '이 핀 놓기 중지',
  'plan.pinsHint': '핀은 속한 날짜를 따릅니다. 행을 끌어서 옮기세요.',
  'plan.route.direct': '직선거리 {distance}',
  'plan.route.road': '{time}, 도로 {distance}',
  'plan.mapLabel': '{trip} 지도',
  'plan.workspace.resizeItinerary': '일정 너비 조절',
  'plan.workspace.resizePlaces': '장소 너비 조절',
  'plan.workspace.toggleDay': '{day} 펼치기 또는 접기',
  'plan.workspace.days': '일정',
  'plan.workspace.showPanel': '{label} 패널 표시',
  'plan.workspace.hidePanel': '{label} 패널 숨기기',
  'plan.workspace.narrowPanel': '{label} 너비 줄이기',
  'plan.workspace.widenPanel': '{label} 너비 늘리기',
  'collab.sections.tabsLabel': '협업 섹션',
  'collab.sections.trigger': '섹션 선택',
  'collab.sections.menuLabel': '이 여행의 모든 참여자에게 표시',
  'collab.sections.keepOne': '최소 하나의 섹션은 켜져 있어야 합니다.',
  'collab.sections.failed': '변경 사항이 저장되지 않았습니다',
  'collab.sections.failedBody': '메뉴에 현재 저장된 상태가 표시됩니다.',
  'collab.sections.someHidden': '이 여행에서 일부 섹션이 숨겨져 있습니다.',
  'collab.sections.turnedOff':
    '이 섹션이 여행 전체에서 꺼졌습니다. 작성 중인 내용을 보내거나 지우면 닫힙니다.',
  'collab.sections.changed': '이 여행의 섹션이 변경되었습니다.',
  'collab.sections.savedHidden':
    '저장되었습니다. 이 섹션은 여행 전체에서 숨겨져 있어 지금 닫힙니다.',
  'plan.place.error.save':
    '장소를 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'plan.stop.error.saveTimes':
    '경유지 시간을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'plan.place.error.delete':
    '장소를 삭제하지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'plan.pin.error.move': '핀을 옮기지 못했습니다. 잠시 후 다시 시도해 주세요.',
  'plan.place.toast.created': '장소 추가됨',
  'plan.place.toast.updated': '장소 업데이트됨',
  'plan.stop.toast.timesSaved': '경유지 시간 저장됨',
  'plan.place.toast.deleted': '장소 삭제됨',
  'plan.pin.toast.moved': '{name}에 핀을 놓았습니다',
  'join.page.title': '여행 초대 링크',
  'join.page.description':
    '이 링크를 열어 planned.travel의 공유 여행에 참여하세요.',
  'join.title.invited': '{inviter}님이 여행에 초대했어요',
  'join.requirement':
    '이 링크는 이미 {inviter}님의 워크스페이스에 있는 사람에게 사용할 수 있어요.',
  'join.newHere':
    '처음이신가요? 먼저 {inviter}님에게 워크스페이스에 추가해 달라고 요청하세요.',
  'join.trip.label': '여행',
  'join.role.label': '참여하게 될 역할',
  'join.dates.label': '일정',
  'join.destination.label': '목적지',
  'join.action.signIn': '로그인',
  'join.action.join': '여행에 참여하기',
  'join.action.joining': '여행에 참여하는 중',
  'join.action.open': '여행 열기',
  'join.action.openIn': '여행을 열고 워크스페이스 전환',
  'join.action.openIn.pending': '워크스페이스를 전환하는 중',
  'join.loading': '초대를 불러오는 중',
  'join.joined.title': '여행에 참여했어요',
  'join.joined.body': '열어서 계획을 확인해 보세요.',
  'join.member.title': '이미 이 여행에 참여하고 있어요',
  'join.needsWorkspace.title':
    '이 여행은 내가 속해 있지 않은 워크스페이스에 있어요',
  'join.needsWorkspace.body':
    '먼저 {inviter}님에게 워크스페이스에 추가해 달라고 요청한 다음, 이 링크를 다시 열어 주세요.',
  'join.needsWorkspace.signedInAs':
    '{email} 계정으로 로그인했어요. {inviter}님에게 이 주소를 사용하라고 알려 주세요.',
  'join.needsWorkspace.acceptFirst':
    '이미 워크스페이스 초대 이메일이 있다면 먼저 수락한 다음, 이 링크를 다시 열어 주세요.',
  'join.needsWorkspace.otherAccount': '다른 계정으로 로그인',
  'join.unavailable.title': '이 초대 링크를 사용할 수 없어요',
  'join.unavailable.body':
    '링크가 교체되었거나 꺼졌을 수 있어요. 링크를 보낸 사람에게 새 링크를 요청하세요.',
  'join.unavailable.signIn': '로그인',
  'join.unavailable.trips': '내 여행으로 이동',
  'join.error.title': '이 초대 링크를 불러오지 못했어요',
  'join.error.retry': '다시 시도',
  'join.error.busy': '지금 이 페이지가 바빠요. 1분 뒤에 다시 시도해 주세요.',
  'join.error.join':
    '참여하지 못했어요. 링크는 계속 사용할 수 있으니 다시 시도해 주세요.',
  'join.error.switch': '워크스페이스를 전환하지 못했어요. 다시 시도해 주세요.',

  'invite.title': '초대 링크',
  'invite.description':
    '이 워크스페이스의 누구든 링크를 열면 여행에 참여합니다.',
  'invite.empty.title': '아직 초대 링크가 없습니다',
  'invite.empty.body':
    '링크를 만들어 그룹 채팅에 공유하면 이 워크스페이스의 사람들이 참여할 수 있습니다.',
  'invite.action.create': '링크 만들기',
  'invite.link.label': '초대 링크',
  'invite.copy': '링크 복사',
  'invite.copied': '링크를 복사했습니다',
  'invite.copyFailed': '복사하지 못했습니다. 링크를 선택해 직접 복사하세요.',
  'invite.switch.label':
    '이 워크스페이스에서 링크를 가진 누구나 참여할 수 있습니다',
  'invite.switch.onHint':
    '끄면 이미 보낸 사본을 포함하여 모든 사람이 링크를 사용할 수 없게 됩니다.',
  'invite.switch.offHint':
    '다시 켜면 새 링크가 생성됩니다. 이전 링크는 계속 사용할 수 없습니다.',
  'invite.off.body': '링크가 꺼져 있습니다. 이 링크로는 참여할 수 없습니다.',
  'invite.uses': { other: '이 링크로 참여한 사람: {count}' },
  'invite.uses.never': '아직 이 링크로 참여한 사람이 없습니다.',
  'invite.lastUsed': '마지막 참여: {when}',
  'invite.role.upgrade.title': '편집 권한을 부여할까요?',
  'invite.role.upgrade.body':
    '이미 보낸 모든 사본과 지금부터 참여하는 사람에게 적용됩니다.',
  'invite.role.upgrade.confirm': '편집 권한 부여',
  'invite.replace.action': '링크 교체',
  'invite.replace.title': '이 링크를 교체할까요?',
  'invite.replace.body':
    '기존 링크는 즉시 모든 사람에게 무효가 됩니다. 이미 참여한 사람은 여행에 남습니다. 필요하면 아래 목록에서 삭제하세요.',
  'invite.replace.deadBody':
    '기존 링크는 더 이상 작동하지 않습니다. 이미 참여한 사람은 여행에 남습니다.',
  'invite.replace.confirm': '링크 교체',
  'invite.replace.pending': '링크 교체 중',
  'invite.stale': '이 링크는 더 이상 작동하지 않습니다. 교체하세요.',
  'invite.creatorGone':
    '만든 사람이 더 이상 소유자가 아니므로 링크가 작동하지 않습니다. 교체하세요.',
  'invite.archived':
    '보관된 여행입니다. 여행을 복원하면 링크가 다시 작동합니다.',
  'invite.announce.created': '초대 링크를 만들었습니다',
  'invite.announce.roleEditor': '새로 참여하는 사람은 편집자가 됩니다',
  'invite.announce.off': '초대 링크를 껐습니다',
  'invite.announce.newLink':
    '새 초대 링크가 준비되었습니다. 복사해서 다시 보내세요.',
  'invite.announce.roleViewer': '새로 참여하는 사람은 열람자가 됩니다',
  'invite.error.title': '초대 링크를 불러오지 못했습니다',
  'invite.error.retry': '다시 시도',
  'invite.refusal.archived': '보관된 여행입니다.',
  'invite.refusal.notOwner': '여행 소유자만 초대 링크를 변경할 수 있습니다.',
  'invite.refusal.changed':
    '다른 사람이 링크를 변경했습니다. 현재 링크를 표시합니다.',
  'invite.announce.recovered':
    '현재 링크 설정을 표시합니다. 다음 변경 전에 확인하세요.',
  'plan.dayDetail.label': '{day} 상세 정보',
  'plan.dayDetail.minimise': '일자 상세 정보 최소화',
  'plan.dayDetail.expand': '일자 상세 정보 펼치기',
  'plan.dayDetail.close': '일자 상세 정보 닫기',
  'plan.dayDetail.undated': '날짜 미설정',
  'plan.dayDetail.stays': '숙박',
  'plan.dayDetail.addStay': '숙박 추가',
  'plan.dayDetail.noStay': '이 날의 숙박이 없습니다',
  'plan.dayDetail.noConfirmation': '확인 번호 없음',
  'plan.dayDetail.notes': '메모',
  'plan.dayDetail.noNotes': '이 날의 메모가 없습니다',
  'plan.dayDetail.reservations': '예약',
  'plan.dayDetail.noReservations': '이 날의 예약이 없습니다',
  'plan.dayDetail.readError': '예약 상세 정보를 불러오지 못했습니다.',
  'plan.dayDetail.retry': '다시 시도',
  'plan.dayDetail.gone': '이 날짜는 더 이상 사용할 수 없습니다.',
} satisfies TranslationOf<typeof En>

export default messages
