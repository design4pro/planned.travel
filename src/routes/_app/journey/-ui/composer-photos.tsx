/**
 * The composer's photographs, in the order they will show: the first is the cover. Those already
 * stored go the moment they are removed; captions, order and newly picked files wait for Save.
 */
import * as React from 'react'
import {
  ArrowDown,
  ArrowUp,
  Image as ImageIcon,
  ImagePlus,
  X,
} from 'lucide-react'

import { Badge, Button, IconButton, Input } from '#/components/ui'
import { useLocale, useTranslate } from '#/lib/i18n'

import { formatNumber } from '../../-lib/format'
import { PHOTO_ACCEPT } from '../-lib/photo'

export interface ComposerPhoto {
  readonly id: string
  readonly caption: string | null
}

export interface PickedPhoto {
  readonly key: string
  readonly file: File
  /** An object URL for the preview; absent where the browser cannot make or draw one. */
  readonly url: string | null
}

export interface PhotoTile {
  /** A stored photograph's id, or the key of a picked file. */
  readonly key: string
  readonly src: string | null
  /** Absent for a stored photograph. */
  readonly fileName: string | null
  readonly caption: string
}

type Step = -1 | 1

export function ComposerPhotos({
  tiles,
  disabled,
  onPick,
  onCaption,
  onMove,
  onRemove,
}: {
  readonly tiles: ReadonlyArray<PhotoTile>
  readonly disabled: boolean
  readonly onPick: (files: ReadonlyArray<File>) => void
  readonly onCaption: (key: string, caption: string) => void
  readonly onMove: (key: string, step: Step) => void
  readonly onRemove: (key: string) => void
}) {
  const t = useTranslate()
  const locale = useLocale()
  const input = React.useRef<HTMLInputElement>(null)
  const add = React.useRef<HTMLButtonElement>(null)
  const list = React.useRef<HTMLOListElement>(null)
  const [announced, setAnnounced] = React.useState('')
  const moved = React.useRef<{ key: string; step: Step } | null>(null)

  // Reordering moves the row, and may disable the button just pressed: keep the keyboard on it.
  React.useEffect(() => {
    const last = moved.current
    if (last === null) return
    moved.current = null
    const button = (step: Step) =>
      list.current?.querySelector<HTMLButtonElement>(
        `[data-move="${last.key}:${step}"]:not(:disabled)`,
      )
    ;(button(last.step) ?? button(last.step === 1 ? -1 : 1))?.focus()
  }, [tiles])

  function move(key: string, name: string, from: number, step: Step): void {
    moved.current = { key, step }
    onMove(key, step)
    setAnnounced(
      t('journal.composer.photoMoved', {
        name,
        position: formatNumber(from + step + 1, locale),
        total: formatNumber(tiles.length, locale),
      }),
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <span className="text-label font-medium text-ink-2">
        {t('journal.composer.photos')}
      </span>
      {tiles.length === 0 ? null : (
        <ol ref={list} className="flex flex-col gap-3">
          {tiles.map((tile, index) => {
            const position = formatNumber(index + 1, locale)
            const name =
              tile.caption.trim() ||
              tile.fileName ||
              t('journal.composer.photoAt', { position })
            return (
              <li key={tile.key} className="flex min-w-0 gap-3">
                <div className="size-20 shrink-0 overflow-hidden rounded-md bg-surface-inset">
                  {tile.src === null ? (
                    <div
                      role="img"
                      aria-label={name}
                      className="grid size-full place-items-center text-ink-4"
                    >
                      <ImageIcon aria-hidden className="size-6" />
                    </div>
                  ) : (
                    <img
                      src={tile.src}
                      alt={name}
                      className="size-full object-cover"
                    />
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <Input
                    value={tile.caption}
                    onChange={(event) =>
                      onCaption(tile.key, event.target.value)
                    }
                    aria-label={t('journal.composer.photoCaption', {
                      position,
                    })}
                    placeholder={t('journal.composer.captionPlaceholder')}
                    maxLength={200}
                    autoComplete="off"
                    disabled={disabled}
                  />
                  <div className="flex items-center gap-1">
                    {index === 0 ? (
                      <Badge tone="outline" size="sm">
                        {t('journal.composer.photoCover')}
                      </Badge>
                    ) : null}
                    <IconButton
                      size="sm"
                      className="ms-auto"
                      data-move={`${tile.key}:-1`}
                      icon={<ArrowUp />}
                      label={t('journal.composer.movePhotoEarlier', { name })}
                      disabled={disabled || index === 0}
                      onClick={() => move(tile.key, name, index, -1)}
                    />
                    <IconButton
                      size="sm"
                      data-move={`${tile.key}:1`}
                      icon={<ArrowDown />}
                      label={t('journal.composer.movePhotoLater', { name })}
                      disabled={disabled || index === tiles.length - 1}
                      onClick={() => move(tile.key, name, index, 1)}
                    />
                    <IconButton
                      size="sm"
                      icon={<X />}
                      label={t('journal.composer.removePhoto', { name })}
                      disabled={disabled}
                      onClick={() => {
                        onRemove(tile.key)
                        // The button goes with the photograph; keep the keyboard here.
                        add.current?.focus()
                      }}
                    />
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
      <span role="status" className="sr-only">
        {announced}
      </span>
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
