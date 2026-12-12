// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'

import { decodeHeic } from '../heic'
import { isSupportedPhoto, preparePhoto } from '../photo'

// The decoder needs a Worker and a canvas jsdom does not have.
vi.mock('../heic', () => ({ decodeHeic: vi.fn() }))

const file = (name: string, type: string) => new File(['x'], name, { type })

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.mocked(decodeHeic).mockReset()
})

/** jsdom decodes no image and draws nothing, so both ends of the pipeline are stood in for. */
function stubImaging(width: number, height: number) {
  const close = vi.fn()
  vi.stubGlobal(
    'createImageBitmap',
    vi.fn(async () => ({ width, height, close })),
  )
  const drawImage = vi.fn()
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    fillRect: vi.fn(),
    drawImage,
  } as unknown as CanvasRenderingContext2D)
  const toBlob = vi
    .spyOn(HTMLCanvasElement.prototype, 'toBlob')
    .mockImplementation((done, type) => done(new Blob(['jpeg'], { type })))
  return { drawImage, toBlob, close }
}

describe('isSupportedPhoto', () => {
  it('takes JPEG, PNG, WebP, AVIF and GIF, and nothing else', () => {
    for (const type of ['jpeg', 'png', 'webp', 'avif', 'gif']) {
      expect(isSupportedPhoto(file('a', `image/${type}`))).toBe(true)
    }
    for (const type of ['image/svg+xml', 'application/pdf', '']) {
      expect(isSupportedPhoto(file('a', type))).toBe(false)
    }
  })

  // Some browsers give a HEIC file no media type at all.
  it('takes HEIC and HEIF, by media type or by name', () => {
    expect(isSupportedPhoto(file('a', 'image/heic'))).toBe(true)
    expect(isSupportedPhoto(file('a', 'image/heif'))).toBe(true)
    expect(isSupportedPhoto(file('IMG_1.HEIC', ''))).toBe(true)
    expect(isSupportedPhoto(file('img.heif', ''))).toBe(true)
  })
})

describe('preparePhoto', () => {
  it.each([
    [
      [6000, 4000],
      [2560, 1707],
    ],
    [
      [3000, 6000],
      [1280, 2560],
    ],
    [
      [800, 600],
      [800, 600],
    ],
  ])('re-encodes %j as a JPEG of %j', async ([w, h], [width, height]) => {
    const { drawImage, close } = stubImaging(w!, h!)

    const prepared = await preparePhoto(file('Beach.PNG', 'image/png'))

    expect(prepared).toMatchObject({ width, height })
    expect(prepared.file.type).toBe('image/jpeg')
    expect(prepared.file.name).toBe('Beach.jpg')
    expect(drawImage).toHaveBeenCalledWith(
      expect.anything(),
      0,
      0,
      width,
      height,
    )
    expect(close).toHaveBeenCalled()
  })

  it('decodes a HEIC photo with the converter before resizing it', async () => {
    const { close } = stubImaging(1, 1)
    vi.mocked(decodeHeic).mockResolvedValue({
      width: 4032,
      height: 3024,
      close,
    })
    const source = file('IMG_1.HEIC', '')

    const prepared = await preparePhoto(source)

    expect(decodeHeic).toHaveBeenCalledWith(source)
    expect(createImageBitmap).not.toHaveBeenCalled()
    expect(prepared).toMatchObject({ width: 2560, height: 1920 })
    expect(prepared.file.name).toBe('IMG_1.jpg')
    expect(prepared.file.type).toBe('image/jpeg')
    expect(close).toHaveBeenCalled()
  })

  it('leaves the converter alone for any other photo', async () => {
    stubImaging(10, 10)
    await preparePhoto(file('a.jpg', 'image/jpeg'))
    expect(decodeHeic).not.toHaveBeenCalled()
  })

  it('fails when the browser cannot encode it', async () => {
    const { toBlob } = stubImaging(10, 10)
    toBlob.mockImplementation((done) => done(null))
    await expect(preparePhoto(file('a.jpg', 'image/jpeg'))).rejects.toThrow()
  })
})
