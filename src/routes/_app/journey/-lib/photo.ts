/**
 * What happens to a photograph in the browser before it is uploaded: it is resized and re-encoded as
 * a JPEG. Drawing it onto a canvas keeps the pixels and nothing else, so the location and the other
 * metadata the camera wrote never leave the device; the orientation is applied to the pixels first.
 * A GIF becomes its first frame. HEIC and HEIF are decoded first, by a converter of their own.
 */
import { JOURNAL_PHOTO_MAX_EDGE } from '../../-server/journal-wire'
import { decodeHeic } from './heic'

const PHOTO_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/gif',
]

const HEIC_TYPES = ['image/heic', 'image/heif']
const HEIC_EXTENSIONS = ['.heic', '.heif']

/** For the file picker, so a phone offers its library in a format listed here. */
export const PHOTO_ACCEPT = [
  ...PHOTO_TYPES,
  ...HEIC_TYPES,
  ...HEIC_EXTENSIONS,
].join(',')

/** By name too: some browsers give a HEIC file no media type. */
export function isHeicPhoto(file: File): boolean {
  const name = file.name.toLowerCase()
  return (
    HEIC_TYPES.includes(file.type) ||
    HEIC_EXTENSIONS.some((extension) => name.endsWith(extension))
  )
}

export function isSupportedPhoto(file: File): boolean {
  return PHOTO_TYPES.includes(file.type) || isHeicPhoto(file)
}

export interface PreparedPhoto {
  readonly file: File
  readonly width: number
  readonly height: number
}

export async function preparePhoto(source: File): Promise<PreparedPhoto> {
  const bitmap = isHeicPhoto(source)
    ? await decodeHeic(source)
    : await createImageBitmap(source, { imageOrientation: 'from-image' })
  try {
    const scale = Math.min(
      1,
      JOURNAL_PHOTO_MAX_EDGE / Math.max(bitmap.width, bitmap.height),
    )
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const context = canvas.getContext('2d')
    if (context === null) throw new Error('This browser cannot draw images.')
    // JPEG has no transparency; without this a transparent PNG turns black.
    context.fillStyle = '#fff'
    context.fillRect(0, 0, width, height)
    context.drawImage(bitmap, 0, 0, width, height)
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.85),
    )
    if (blob === null) throw new Error('This browser cannot encode images.')
    const name = `${source.name.replace(/\.[^.]*$/, '')}.jpg`
    return {
      file: new File([blob], name, { type: 'image/jpeg' }),
      width,
      height,
    }
  } finally {
    bitmap.close()
  }
}
