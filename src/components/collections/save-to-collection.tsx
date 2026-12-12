import { useEffect, useId, useRef, useState } from 'react'
import { useTranslate } from '#/lib/i18n'
import { Alert, Button, Checkbox, Skeleton } from '#/components/ui'
import { maxCopyTargets } from '#/lib/collections/bulk'
import { PlaceWriteAlert, placeWriteFailure } from './place-write'
import type { PlaceWriteFailure } from './place-write'

export interface PlaceListChoice {
  readonly id: string
  readonly name: string
  readonly colour: string | null
  readonly alreadyIn: boolean
}

export interface SaveOutcome {
  readonly added: number
  readonly skipped: number
}

/**
 * The collections a saved place can also go to. A collection that already holds it is checked and
 * unselectable; the number a single place may be saved to at once is capped. It knows nothing about
 * where it is mounted: the caller supplies the collections and what saving does.
 */
export function SaveToCollection({
  collections,
  onSave,
  onSaved,
  onAnnounce,
  reread,
  placeCount = 1,
}: {
  collections: ReadonlyArray<PlaceListChoice>
  onSave: (collectionIds: Array<string>) => Promise<SaveOutcome>
  onSaved: (outcome: SaveOutcome) => void
  onAnnounce: (text: string) => void
  reread: () => Promise<unknown>
  /** How many places go at once: `places x collections` may not pass the row ceiling. */
  placeCount?: number
}) {
  const t = useTranslate()
  const ids = useId()
  const cap = maxCopyTargets(placeCount)
  const [chosen, setChosen] = useState<ReadonlyArray<string>>([])
  const [busy, setBusy] = useState(false)
  const [failure, setFailure] = useState<PlaceWriteFailure | null>(null)
  const lock = useRef(false)
  const alive = useRef(true)
  const alert = useRef<HTMLDivElement>(null)
  const capped = chosen.length >= cap
  const hintId = `${ids}-hint`

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (failure !== null) alert.current?.focus()
  }, [failure])

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (lock.current || chosen.length === 0) return
    lock.current = true
    setBusy(true)
    setFailure(null)
    try {
      const outcome = await onSave([...chosen])
      if (!alive.current) return
      const sentences = [
        outcome.added === 0
          ? t('modules.collections.fromTrip.addedNone')
          : t('modules.collections.saveTo.saved', { count: outcome.added }),
      ]
      if (outcome.skipped > 0) {
        sentences.push(
          t('modules.collections.fromTrip.alreadyThere', {
            count: outcome.skipped,
          }),
        )
      }
      onAnnounce(sentences.join(' '))
      onSaved(outcome)
    } catch (cause) {
      if (!alive.current) return
      const next = placeWriteFailure(cause, {
        quota: t('trips.plan.addPlace.quota'),
        seePlans: t('trips.plan.addPlace.quotaAction'),
      })
      setFailure(next)
      if (next.kind === 'unconfirmed') void reread().catch(() => undefined)
    } finally {
      lock.current = false
      if (alive.current) setBusy(false)
    }
  }

  if (collections.length === 0) {
    return (
      <p className="text-caption text-ink-2" data-part="save-to-collection">
        {t('modules.collections.saveTo.empty')}
      </p>
    )
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-busy={busy}
      className="space-y-3"
      data-part="save-to-collection"
    >
      {failure === null ? null : (
        <PlaceWriteAlert
          alertRef={alert}
          failure={failure}
          failed={t('modules.collections.saveTo.failed')}
          unconfirmed={t('modules.collections.saveTo.unconfirmed')}
        />
      )}
      <ul className="space-y-1">
        {collections.map((collection) => {
          const on = collection.alreadyIn || chosen.includes(collection.id)
          const blocked = collection.alreadyIn || (capped && !on)
          const reasonId = `${ids}-${collection.id}`
          return (
            <li key={collection.id}>
              <label className="flex min-h-6 items-start gap-3 rounded-md px-2 py-2 hover:bg-surface-2">
                <Checkbox
                  checked={on}
                  aria-disabled={blocked || busy}
                  aria-describedby={blocked ? reasonId : undefined}
                  onCheckedChange={(next) => {
                    if (blocked || busy) return
                    setChosen((current) =>
                      next === true
                        ? [...current, collection.id]
                        : current.filter((id) => id !== collection.id),
                    )
                  }}
                />
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  {collection.colour === null ? null : (
                    <span
                      aria-hidden
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: collection.colour }}
                    />
                  )}
                  <span className="min-w-0 text-label text-ink wrap-anywhere">
                    {collection.name}
                  </span>
                </span>
                {blocked ? (
                  <span
                    id={reasonId}
                    className="shrink-0 text-caption text-ink-3"
                  >
                    {collection.alreadyIn
                      ? t('modules.collections.saveTo.alreadySaved')
                      : t('modules.collections.saveTo.cap', { count: cap })}
                  </span>
                ) : null}
              </label>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <p id={hintId} className="me-auto text-caption text-ink-3 tabular-nums">
          {chosen.length === 0
            ? t('modules.collections.saveTo.noneChecked')
            : null}
        </p>
        <Button
          type="submit"
          aria-disabled={busy || chosen.length === 0}
          aria-busy={busy}
          aria-describedby={chosen.length === 0 ? hintId : undefined}
          className="tabular-nums"
          data-part="save-to-submit"
        >
          {busy
            ? t('modules.collections.edit.saving')
            : chosen.length === 0
              ? t('modules.collections.saveTo.saveNone')
              : t('modules.collections.saveTo.save', {
                  count: chosen.length,
                })}
        </Button>
      </div>
    </form>
  )
}

/** Reads the collections a place can go to, then shows them: a skeleton, or an alert with retry. */
export function SaveToCollectionPanel({
  load,
  onSave,
  onSaved,
  onAnnounce,
  reread,
  placeCount = 1,
}: {
  load: () => Promise<{ collections: ReadonlyArray<PlaceListChoice> }>
  onSave: (collectionIds: Array<string>) => Promise<SaveOutcome>
  onSaved: (outcome: SaveOutcome) => void
  onAnnounce: (text: string) => void
  reread: () => Promise<unknown>
  placeCount?: number
}) {
  const t = useTranslate()
  const [state, setState] = useState<
    | { status: 'loading' }
    | { status: 'failed' }
    | {
        status: 'ready'
        collections: ReadonlyArray<PlaceListChoice>
      }
  >({ status: 'loading' })
  const alive = useRef(true)
  const heading = useRef<HTMLHeadingElement>(null)

  function read() {
    setState({ status: 'loading' })
    load().then(
      (result) => {
        if (alive.current) {
          setState({ status: 'ready', collections: result.collections })
        }
      },
      () => {
        if (alive.current) setState({ status: 'failed' })
      },
    )
  }
  useEffect(() => {
    alive.current = true
    heading.current?.focus()
    read()
    return () => {
      alive.current = false
    }
  }, [])

  return (
    <section className="space-y-3" data-part="save-to-panel">
      <h3
        ref={heading}
        tabIndex={-1}
        className="text-micro font-semibold tracking-label uppercase text-ink-3 outline-none"
      >
        {t('modules.collections.saveTo.title')}
      </h3>
      {state.status === 'loading' ? (
        <div aria-busy="true" className="space-y-2">
          <span className="sr-only">
            {t('modules.collections.fromTrip.loading')}
          </span>
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-2/3" />
        </div>
      ) : state.status === 'failed' ? (
        <Alert
          tone="danger"
          actions={
            <Button type="button" variant="secondary" size="sm" onClick={read}>
              {t('modules.collections.list.retry')}
            </Button>
          }
        >
          {t('modules.collections.saveTo.loadFailed')}
        </Alert>
      ) : (
        <SaveToCollection
          collections={state.collections}
          onSave={onSave}
          onSaved={onSaved}
          onAnnounce={onAnnounce}
          reread={reread}
          placeCount={placeCount}
        />
      )}
    </section>
  )
}
