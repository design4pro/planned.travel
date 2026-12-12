/**
 * The travel journal's copy, in ko.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **복수형.** 한국어는 `other` 한 분기만 사용하고, 수량은 “장”과 “명”으로 센다.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': '설정되지 않음',
  /* -------------------------------------------------- the journey page */
  'story.error': '이 여행을 불러오지 못했습니다',
  'story.back': '모든 여행',
  'story.loading': '불러오는 중',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': '기록',
  'figure.photos': '사진',
  'figure.dates': '날짜',
  'figure.visibility': '공개 범위',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': '이 여행에는 아직 기록이 없습니다',
  'entries.empty.body':
    '기록은 하나의 순간입니다. 날짜, 몇 줄의 글, 장소, 그곳에서 찍은 사진. 아직 냄새가 기억날 때 첫 기록을 남기세요.',
  'entry.new': '새 기록',
  'entry.edit': '{name} 수정',
  'entry.delete': '{name} 삭제',
  'entry.untitled': '제목 없는 기록',
  'entry.move.up': '{name} 위로 이동',
  'entry.move.down': '{name} 아래로 이동',
  'entry.move.done':
    '{name} 항목이 이 날짜의 {total}개 중 {position}번째가 되었습니다.',
  'entry.move.failed': '{name} 항목을 이동하지 못했습니다. 다시 시도하세요.',
  'entries.empty.readOnly': '아직 여기에 작성된 내용이 없습니다.',
  'composer.createTitle': '새 기록',
  'composer.editTitle': '기록 수정',
  'composer.description': '날짜만 필수입니다.',
  'composer.write': '작성',
  'composer.preview': '미리보기',
  'composer.previewEmpty': '아직 미리 볼 내용이 없습니다.',
  'composer.save': '기록 저장',
  'composer.cancel': '취소',
  'composer.saveError': '기록을 저장하지 못했습니다',
  'composer.photos': '사진',
  'composer.addPhotos': '사진 추가',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC 또는 GIF. GIF는 정지 이미지로 저장됩니다.',
  'composer.photoUnsupported':
    '{names}은(는) 추가할 수 없습니다. JPEG, PNG, WebP, AVIF, HEIC 또는 GIF를 사용하세요.',
  'composer.removePhoto': '{name} 제거',
  'composer.photoRemoveError': '사진을 제거하지 못했습니다',
  'composer.photosFailedTitle':
    '기록은 저장되었지만 일부 사진은 저장되지 않았습니다',
  'composer.photosFailed':
    '업로드되지 않음: {names}. 다시 저장하면 재시도합니다.',
  'composer.photoCaption': '{position}번 사진 설명',
  'composer.captionPlaceholder': '설명(선택 사항)',
  'composer.photoAt': '사진 {position}',
  'composer.movePhotoEarlier': '{name} 앞으로 이동',
  'composer.movePhotoLater': '{name} 뒤로 이동',
  'composer.photoMoved':
    '{name}을(를) {total}개 중 {position}번째로 옮겼습니다.',
  'composer.photoCover': '표지',
  'composer.photosArrangeError': '사진 설명과 순서가 저장되지 않았습니다',
  'composer.photoQuota': '이 워크스페이스에 남은 저장 공간이 없습니다.',
  'field.date': '날짜',
  'field.time': '시간',
  'field.title': '제목',
  'field.text': '본문',
  'field.textHint':
    'Markdown을 사용할 수 있습니다: **굵게**, _기울임_, 목록, 링크.',
  'field.mood': '기분',
  'mood.none': '기분 없음',
  'mood.radiant': '눈부심',
  'mood.calm': '평온함',
  'mood.awed': '감탄',
  'mood.weary': '지침',
  'mood.hungry': '배고픔',
  'discard.title': '변경 사항을 버릴까요?',
  'discard.body': '여기에 입력한 내용은 저장되지 않았습니다.',
  'discard.keep': '계속 수정',
  'discard.confirm': '변경 사항 버리기',
  'delete.title': '이 기록을 삭제할까요?',
  'delete.body':
    '일지를 읽을 수 있는 모든 사람에게서 삭제됩니다. 되돌릴 수 없습니다.',
  'delete.placeBody':
    '이 장소에 대해 작성한 내용은 사진을 포함해 모든 사람에게서 삭제됩니다. 장소는 일지에 남습니다. 되돌릴 수 없습니다.',
  'delete.confirm': '기록 삭제',
  'delete.error': '기록을 삭제하지 못했습니다',
  'entry.photos.count': {
    other: '사진 {photos}장',
  },
  'photo.untitled': '설명 없는 사진',
  /* ---------------------------------------------------- the side panel */
  'side.label': '이 여행',
  'side.status': '상태',
  'side.started': '시작',
  'side.ended': '종료',
  'moods.label': '기분',
  'authors.label': '작성자',
  'authors.count': {
    other: '{authors}명',
  },
  'actions.trigger': '{title} 작업',
  'actions.archive': '보관',
  'actions.archiveHint':
    '따로 치워 둡니다. 요금제의 여행 한도에는 계속 포함됩니다.',
  'actions.restore': '복원',
  'status.archived': '보관했습니다',
  'status.archivedBody': '요금제의 여행 한도에는 계속 포함됩니다.',
  'status.restored': '초안으로 복원했습니다',
  'status.error': '변경하지 못했습니다. 다시 시도하세요.',
  'index.archived': {
    other: '보관됨({count})',
  },
  'actions.edit': '세부 정보 수정',
  'actions.delete': '삭제...',
  'edit.title': '일지 수정',
  'edit.submit': '변경 사항 저장',
  'edit.saving': '저장 중',
  'edit.saved': '일지를 업데이트했습니다',
  'edit.errorTitle': '저장할 수 없습니다',
  'edit.error': '저장되지 않았습니다. 변경된 내용이 없습니다.',
  'edit.retry': '다시 시도',
  'edit.cancel': '취소',
  'journalDelete.title': '{title}을(를) 삭제할까요?',
  'journalDelete.entries': {
    other: '기록 {count}개',
  },
  'journalDelete.places': {
    other: '장소 {count}곳',
  },
  'journalDelete.photos': {
    other: '사진 {count}장',
  },
  'journalDelete.irreversible':
    '되돌릴 수 없습니다. 다시 필요할 수 있다면 보관하세요.',
  'journalDelete.typeTitle': '삭제하려면 {title}을(를) 입력하세요.',
  'journalDelete.confirm': '일지 삭제',
  'journalDelete.deleting': '삭제 중',
  'journalDelete.deleted': '일지를 삭제했습니다',
  'journalDelete.error':
    '일지를 삭제하지 못했습니다. 아무것도 제거되지 않았습니다.',
  'journalDelete.cancel': '취소',
  'journalDelete.loading': '일지 내용을 불러오는 중',
  'journalDelete.loadErrorTitle': '일지를 확인할 수 없습니다',
  'journalDelete.loadError': '삭제된 항목이 없습니다. 다시 시도하세요.',
  'journalDelete.retry': '다시 시도',
  'journalDelete.titleLabel': '일지 제목',
  'journalDelete.summary':
    '이 일지에는 {entries}, {places}, {photos}이(가) 있습니다.',
  'figure.places': '장소',
  'card.places': {
    other: '장소 {count}곳',
  },
  'trips.label': '여행',
  'trips.empty.title': '이 일지는 아직 여행과 연결되지 않았습니다',
  'trips.empty.body': '앵커는 여행의 장소로, 그 위에 글을 쓸 수 있습니다.',
  'trips.import': '여행 장소 가져오기',
  'trips.dialog.title': '여행 장소 가져오기',
  'trips.dialog.description':
    '각 장소는 이 일지의 앵커가 됩니다. 이미 있는 장소는 건너뜁니다.',
  'trips.pick': '여행',
  'trips.pickPlaceholder': '여행 선택',
  'trips.willAdd': {
    other: '장소 {count}곳을 앵커로 추가합니다. 이미 있는 장소는 건너뜁니다.',
  },
  'trips.audience.workspace':
    '이 워크스페이스의 모든 사람이 이 장소를 보게 됩니다.',
  'trips.audience.trip':
    '{trip} 여행을 열 수 있는 모든 사람이 이 장소를 보게 됩니다.',
  'trips.audience.owner': '이 장소는 회원님만 볼 수 있습니다.',
  'trips.audience.stays':
    '나중에 여행이 변경되거나 삭제되어도 사본은 남습니다.',
  'trips.submit': '장소 가져오기',
  'trips.importing': '가져오는 중',
  'trips.progress': {
    other: '지금까지 장소 {count}곳 추가',
  },
  'trips.added': {
    other: '장소 {count}곳을 추가했습니다',
  },
  'trips.partial':
    '{total}곳 중 {added}곳을 추가했습니다. 나머지는 다시 가져오세요.',
  'trips.none': '해당 여행의 모든 장소가 이미 있습니다',
  'trips.error': '장소를 가져오지 못했습니다. 중복 추가된 항목은 없습니다.',
  'trips.cancel': '취소',
  'trips.loading': '여행을 불러오는 중',
  'trips.loadErrorTitle': '여행을 불러올 수 없습니다',
  'trips.loadError': '가져온 항목이 없습니다. 다시 시도하세요.',
  'trips.retry': '다시 시도',
  'trips.noneToImport.title': '가져올 여행이 없습니다',
  'trips.noneToImport.body':
    '비공개 여행은 다른 사람이 읽을 수 있는 일지에 추가할 수 없습니다.',
} satisfies TranslationOf<typeof En>

export default messages
