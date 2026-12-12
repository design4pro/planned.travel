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
  'entry.move.up': 'Naikkan {name}',
  'entry.move.down': 'Turunkan {name}',
  'entry.move.done':
    '{name} sekarang nomor {position} dari {total} pada hari ini.',
  'entry.move.failed': '{name} tidak dipindahkan. Coba lagi.',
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
  'composer.photos': 'Foto',
  'composer.addPhotos': 'Tambah foto',
  'composer.photoFormats':
    'JPEG, PNG, WebP, AVIF, HEIC, atau GIF. GIF disimpan sebagai gambar diam.',
  'composer.photoUnsupported':
    '{names} tidak dapat ditambahkan. Gunakan JPEG, PNG, WebP, AVIF, HEIC, atau GIF.',
  'composer.removePhoto': 'Hapus {name}',
  'composer.photoRemoveError': 'Foto tidak terhapus',
  'composer.photosFailedTitle': 'Entri tersimpan, tetapi tidak semua foto',
  'composer.photosFailed':
    'Belum terunggah: {names}. Simpan lagi untuk mencoba ulang.',
  'composer.photoCaption': 'Keterangan untuk foto {position}',
  'composer.captionPlaceholder': 'Keterangan (opsional)',
  'composer.photoAt': 'Foto {position}',
  'composer.movePhotoEarlier': 'Pindahkan {name} ke depan',
  'composer.movePhotoLater': 'Pindahkan {name} ke belakang',
  'composer.photoMoved':
    '{name} dipindahkan ke posisi {position} dari {total}.',
  'composer.photoCover': 'Sampul',
  'composer.photosArrangeError': 'Keterangan dan urutan foto tidak tersimpan',
  'composer.photoQuota': 'Ruang penyimpanan di ruang kerja ini sudah habis.',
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
  'delete.placeBody':
    'Yang ditulis tentang tempat ini, termasuk foto, dihapus untuk semua orang. Tempatnya tetap ada di jurnal. Tindakan ini tidak bisa dibatalkan.',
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
  'actions.edit': 'Edit detail',
  'actions.delete': 'Hapus...',
  'edit.title': 'Edit jurnal',
  'edit.submit': 'Simpan perubahan',
  'edit.saving': 'Menyimpan',
  'edit.saved': 'Jurnal diperbarui',
  'edit.errorTitle': 'Tidak dapat menyimpan',
  'edit.error': 'Tidak tersimpan. Tidak ada yang berubah.',
  'edit.retry': 'Coba lagi',
  'edit.cancel': 'Batal',
  'journalDelete.title': 'Hapus {title}?',
  'journalDelete.entries': {
    other: '{count} entri',
  },
  'journalDelete.places': {
    other: '{count} tempat',
  },
  'journalDelete.photos': {
    other: '{count} foto',
  },
  'journalDelete.irreversible':
    'Tindakan ini tidak bisa dibatalkan. Arsipkan saja jika mungkin ingin mengembalikannya.',
  'journalDelete.typeTitle': 'Ketik {title} untuk menghapusnya.',
  'journalDelete.confirm': 'Hapus jurnal',
  'journalDelete.deleting': 'Menghapus',
  'journalDelete.deleted': 'Jurnal dihapus',
  'journalDelete.error': 'Jurnal tidak terhapus. Tidak ada yang dibuang.',
  'journalDelete.cancel': 'Batal',
  'journalDelete.loading': 'Memuat isi jurnal',
  'journalDelete.loadErrorTitle': 'Tidak dapat memeriksa jurnal',
  'journalDelete.loadError': 'Tidak ada yang dihapus. Coba lagi.',
  'journalDelete.retry': 'Coba lagi',
  'journalDelete.titleLabel': 'Judul jurnal',
  'journalDelete.summary':
    'Jurnal ini berisi {entries}, {places}, dan {photos}.',
  'figure.places': 'Tempat',
  'card.places': {
    other: '{count} tempat',
  },
  'trips.label': 'Perjalanan',
  'trips.empty.title': 'Jurnal ini belum terhubung ke perjalanan',
  'trips.empty.body':
    'Jangkar adalah tempat dari suatu perjalanan yang bisa Anda tulis.',
  'trips.import': 'Impor tempat dari perjalanan',
  'trips.dialog.title': 'Impor tempat dari perjalanan',
  'trips.dialog.description':
    'Setiap tempat menjadi jangkar di jurnal ini. Tempat yang sudah ada dilewati.',
  'trips.pick': 'Perjalanan',
  'trips.pickPlaceholder': 'Pilih perjalanan',
  'trips.willAdd': {
    other:
      'Menambahkan {count} tempat sebagai jangkar; yang sudah ada dilewati.',
  },
  'trips.audience.workspace':
    'Semua orang di ruang kerja ini akan melihat tempat-tempat ini.',
  'trips.audience.trip':
    'Semua orang yang bisa membuka {trip} akan melihat tempat-tempat ini.',
  'trips.audience.owner': 'Hanya Anda yang akan melihat tempat-tempat ini.',
  'trips.audience.stays':
    'Salinannya tetap ada meskipun perjalanan nanti diubah atau dihapus.',
  'trips.submit': 'Impor tempat',
  'trips.importing': 'Mengimpor',
  'trips.progress': {
    other: '{count} tempat ditambahkan sejauh ini',
  },
  'trips.added': {
    other: '{count} tempat ditambahkan',
  },
  'trips.partial':
    '{added} dari {total} ditambahkan. Impor lagi untuk sisanya.',
  'trips.none': 'Semua tempat dari perjalanan itu sudah ada di sini',
  'trips.error': 'Tempat tidak diimpor. Tidak ada yang ditambahkan dua kali.',
  'trips.cancel': 'Batal',
  'trips.loading': 'Memuat perjalanan Anda',
  'trips.loadErrorTitle': 'Perjalanan Anda tidak bisa dimuat',
  'trips.loadError': 'Tidak ada yang diimpor. Coba lagi.',
  'trips.retry': 'Coba lagi',
  'trips.noneToImport.title': 'Tidak ada perjalanan untuk diimpor',
  'trips.noneToImport.body':
    'Perjalanan pribadi tidak bisa ditambahkan ke jurnal yang dapat dibaca orang lain.',
} satisfies TranslationOf<typeof En>

export default messages
