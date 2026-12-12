/** One photograph in the story. Its placeholder stays if the image cannot be fetched. */
import * as React from 'react'
import { Camera } from 'lucide-react'

import { photoSrc } from '../-lib/entry'

export function EntryPhoto({
  id,
  name,
}: {
  readonly id: string
  readonly name: string
}) {
  const [failed, setFailed] = React.useState(false)

  return (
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
  )
}
