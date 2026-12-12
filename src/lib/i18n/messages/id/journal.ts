/**
 * The travel journal's copy, in id.
 *
 * Authored from `../en/journal.ts`, never from another product's catalogue
 * (`docs/SPEC.md` §1, §8.9). The English file is the schema:
 * `TranslationOf<typeof En>` makes a missing or invented key a compile error,
 * and `__tests__/parity.test.ts` checks the placeholders and the plural
 * branches.
 *
 * **Jamak.** Bahasa Indonesia hanya punya cabang `other`.
 */

import type { TranslationOf } from '../../types'
import type En from '../en/journal'

const messages = {
  /* ----------------------------------------------------- shared values */
  'value.notSet': 'Belum diatur',
  /* -------------------------------------------------- the journey page */
  'story.error': 'Perjalanan ini tidak dapat dimuat',
  'story.back': 'Semua perjalanan',
  'story.loading': 'Memuat',
  /* ------------------------------------------------- the cover figures */
  'figure.entries': 'Catatan',
  'figure.photos': 'Foto',
  'figure.dates': 'Tanggal',
  'figure.visibility': 'Visibilitas',
  /* ----------------------------------------------------------- entries */
  'entries.empty.title': 'Perjalanan ini belum punya catatan',
  'entries.empty.body':
    'Setiap catatan adalah satu momen: sebuah tanggal, beberapa baris, sebuah tempat, dan foto yang kamu ambil di sana. Tulis yang pertama selagi kamu masih ingat aromanya.',
  'entry.new': 'Entri baru',
  'entry.edit': 'Edit {name}',
  'entry.delete': 'Hapus {name}',
  'entry.untitled': 'Entri tanpa judul',
  'entries.empty.readOnly': 'Belum ada yang ditulis di sini.',
  'composer.createTitle': 'Entri baru',
  'composer.editTitle': 'Edit entri',
  'composer.description': 'Hanya tanggal yang wajib diisi.',
  'composer.write': 'Tulis',
  'composer.preview': 'Pratinjau',
  'composer.previewEmpty': 'Belum ada yang bisa dipratinjau.',
  'composer.save': 'Simpan entri',
  'composer.cancel': 'Batal',
  'composer.saveError': 'Entri tidak tersimpan',
  'field.date': 'Tanggal',
  'field.time': 'Waktu',
  'field.title': 'Judul',
  'field.text': 'Teks',
  'field.textHint':
    'Markdown bisa dipakai: **tebal**, _miring_, daftar, dan tautan.',
  'field.mood': 'Suasana hati',
  'mood.none': 'Tanpa suasana hati',
  'mood.radiant': 'Berseri',
  'mood.calm': 'Tenang',
  'mood.awed': 'Takjub',
  'mood.weary': 'Lelah',
  'mood.hungry': 'Lapar',
  'discard.title': 'Buang perubahan?',
  'discard.body': 'Yang Anda ketik di sini belum disimpan.',
  'discard.keep': 'Lanjut mengedit',
  'discard.confirm': 'Buang perubahan',
  'delete.title': 'Hapus entri ini?',
  'delete.body':
    'Entri dihapus untuk semua orang yang bisa membaca jurnal. Tindakan ini tidak bisa dibatalkan.',
  'delete.confirm': 'Hapus entri',
  'delete.error': 'Entri tidak terhapus',
  'entry.photos.count': {
    other: '{photos} foto',
  },
  'photo.untitled': 'Foto tanpa keterangan',
  /* ---------------------------------------------------- the side panel */
  'side.label': 'Perjalanan ini',
  'side.status': 'Keadaan',
  'side.started': 'Mulai',
  'side.ended': 'Selesai',
  'side.loosePhotos': 'Foto lepas',
  'moods.label': 'Suasana hati',
  'authors.label': 'Ditulis oleh',
  'authors.count': {
    other: '{authors} penulis',
  },
  'actions.trigger': 'Tindakan untuk {title}',
  'actions.archive': 'Arsipkan',
  'actions.archiveHint':
    'Disimpan ke samping. Tetap dihitung dalam batas perjalanan paket Anda.',
  'actions.restore': 'Pulihkan',
  'status.archived': 'Diarsipkan',
  'status.archivedBody': 'Tetap dihitung dalam batas perjalanan paket Anda.',
  'status.restored': 'Dipulihkan sebagai draf',
  'status.error': 'Tidak berubah. Coba lagi.',
  'index.archived': {
    other: 'Diarsipkan ({count})',
  },
} satisfies TranslationOf<typeof En>

export default messages
