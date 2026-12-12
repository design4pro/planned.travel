/**
 * The HEIC decoder (`heic-to`, LGPL-3.0, ADR 0056). `?url` publishes the package's own file as it
 * came, so it stays a separate, unmodified and replaceable chunk that nothing downloads until a
 * HEIC photograph is saved. The `csp` build needs no `eval` and no WebAssembly.
 */
import type * as HeicTo from 'heic-to/csp'

/** Decoded with the photograph's own rotation applied. */
export async function decodeHeic(source: Blob): Promise<ImageBitmap> {
  // Without this the server build would carry 3 MB it can never run.
  if (import.meta.env.SSR) throw new Error('HEIC is decoded in the browser.')
  const { default: url } = await import('heic-to/csp?url')
  const { heicTo } = (await import(/* @vite-ignore */ url)) as typeof HeicTo
  return heicTo({ blob: source, type: 'bitmap' })
}
