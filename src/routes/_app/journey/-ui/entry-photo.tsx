/** One photograph in the story. Its placeholder stays if the image cannot be fetched. */
import * as React from 'react'
import { Camera } from 'lucide-react'

import { useTranslate } from '#/lib/i18n'

import { photoSrc } from '../-lib/entry'

export function EntryPhoto({
  id,
  caption,
}: {
  readonly id: string
  readonly caption: string | null
}) {
  const t = useTranslate()
  const [failed, setFailed] = React.useState(false)
  const name = caption ?? t('journal.photo.untitled')

  return (
    <figure className="flex min-w-0 flex-col gap-1.5">
      <div className="flex aspect-4/3 min-w-0 flex-col justify-end overflow-hidden rounded-md bg-surface-inset">
        {failed ? (
          <span className="inline-flex items-center gap-1.5 truncate p-2 text-caption text-ink-3">
            <Camera aria-hidden className="size-3.5 shrink-0 text-ink-4" />
            {name}
          </span>
        ) : (
          <img
            src={photoSrc(id)}
            alt={name}
            loading="lazy"
            onError={() => setFailed(true)}
            className="size-full object-cover"
          />
        )}
      </div>
      {caption === null || failed ? null : (
        // The image already says it; hidden here so it is not read twice.
        <figcaption
          aria-hidden="true"
          className="text-caption wrap-break-word text-ink-3"
        >
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
