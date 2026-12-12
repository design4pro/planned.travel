/**
 * The composer's photographs: those already stored, which go the moment they are removed, and those
 * picked but not yet uploaded, which wait for Save.
 */
import * as React from 'react'
import { ImagePlus, X } from 'lucide-react'

import { Button, IconButton } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'

import { photoSrc } from '../-lib/entry'
import { PHOTO_ACCEPT } from '../-lib/photo'

export interface ComposerPhoto {
  readonly id: string
  readonly caption: string | null
}

export interface PickedPhoto {
  readonly key: string
  readonly file: File
  /** An object URL for the preview; absent where the browser cannot make one. */
  readonly url: string | null
}

export function ComposerPhotos({
  saved,
  picked,
  disabled,
  onPick,
  onDrop,
  onRemove,
}: {
  readonly saved: ReadonlyArray<ComposerPhoto>
  readonly picked: ReadonlyArray<PickedPhoto>
  readonly disabled: boolean
  readonly onPick: (files: ReadonlyArray<File>) => void
  readonly onDrop: (key: string) => void
  readonly onRemove: (photoId: string) => void
}) {
  const t = useTranslate()
  const input = React.useRef<HTMLInputElement>(null)
  const add = React.useRef<HTMLButtonElement>(null)
  const tiles = [
    ...saved.map((photo) => ({
      key: photo.id,
      src: photoSrc(photo.id),
      name: photo.caption ?? t('journal.photo.untitled'),
      remove: () => onRemove(photo.id),
    })),
    ...picked.map((photo) => ({
      key: photo.key,
      src: photo.url,
      name: photo.file.name,
      remove: () => onDrop(photo.key),
    })),
  ]

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label font-medium text-ink-2">
        {t('journal.composer.photos')}
      </span>
      {tiles.length === 0 ? null : (
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {tiles.map((tile) => (
            <li
              key={tile.key}
              className="relative aspect-square min-w-0 overflow-hidden rounded-md bg-surface-inset"
            >
              {tile.src === null ? null : (
                <img
                  src={tile.src}
                  alt={tile.name}
                  className="size-full object-cover"
                />
              )}
              <IconButton
                size="sm"
                variant="secondary"
                className="absolute end-1 top-1"
                icon={<X />}
                label={t('journal.composer.removePhoto', { name: tile.name })}
                disabled={disabled}
                onClick={() => {
                  tile.remove()
                  // The button goes with the photograph; keep the keyboard here.
                  add.current?.focus()
                }}
              />
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          ref={add}
          type="button"
          variant="secondary"
          shape="pill"
          size="sm"
          icon={<ImagePlus aria-hidden />}
          disabled={disabled}
          onClick={() => input.current?.click()}
        >
          {t('journal.composer.addPhotos')}
        </Button>
        <span className="text-caption text-ink-3">
          {t('journal.composer.photoFormats')}
        </span>
      </div>
      <input
        ref={input}
        type="file"
        multiple
        accept={PHOTO_ACCEPT}
        aria-label={t('journal.composer.addPhotos')}
        tabIndex={-1}
        className="sr-only"
        onChange={(event) => {
          onPick([...(event.target.files ?? [])])
          // So picking the same file again is a change.
          event.target.value = ''
        }}
      />
    </div>
  )
}
