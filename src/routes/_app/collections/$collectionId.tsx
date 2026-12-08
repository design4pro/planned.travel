import { Link, createFileRoute, useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { CollectionActions } from '#/components/collections/collection-actions'
import { CollectionAudience } from '#/components/collections/collection-audience'
import {
  matchesFilter,
  selectedLabelIds,
} from '#/components/collections/filters'
import { LabelManager } from '#/components/collections/label-manager'
import { PlaceLabelsPicker } from '#/components/collections/place-labels-picker'
import { StatusPicker } from '#/components/collections/status-picker'
import {
  COLLECTION_PLACE_STATUSES,
  STATUS_KEYS,
} from '#/components/collections/status-copy'
import type { PlaceStatus } from '#/components/collections/status-copy'
import {
  collectionDeleteSummaryFn,
  deleteCollectionFn,
  setPlaceStatusFn,
  updateCollectionFn,
  createLabelFn,
  updateLabelFn,
  deleteLabelFn,
  setPlaceLabelsFn,
  loadSharingFn,
  setCollectionSharingFn,
} from '../-server/collections'
import { Bookmark, ChevronLeft, ExternalLink, MapPin, Tag } from 'lucide-react'
import { z } from 'zod'

import { requireFound } from '#/lib/absence'
import { sharingOf } from '#/lib/collections/sharing'
import { MAX_LABELS_PER_COLLECTION } from '#/lib/collections/labels'
import { useLocale, useTranslate } from '#/lib/i18n'
import { useCountryNames } from '#/lib/atlas/country-names-context'
import { AppFrame, AppSections } from '#/components/layout/app-frame'
import { ErrorPanel } from '#/components/layout/error-state'
import { NotFoundPanel } from '#/components/layout/not-found'
import { PageHeader } from '#/components/layout/page-header'
import { Button, Card, EmptyState } from '#/components/ui'
import { loadCollectionDetail, loadCollections } from '../-server/library'
import { countryFlag, formatMoneyMinor, formatNumber } from '../-lib/format'
import {
  CardsSkeleton,
  FilterBar,
  FilterCount,
  HeaderSkeleton,
  filterLinkClass,
} from '../-ui/scaffold'

export const Route = createFileRoute('/_app/collections/$collectionId')({
  validateSearch: z.object({
    status: z.enum(COLLECTION_PLACE_STATUSES).optional(),
    // A list longer than a collection can hold is not a selection: show everything.
    labels: z
      .array(z.string().min(1).max(64))
      .max(MAX_LABELS_PER_COLLECTION)
      .optional()
      .catch(undefined),
  }),
  loader: async ({ params }) =>
    requireFound(
      await loadCollectionDetail({
        data: { collectionId: params.collectionId },
      }),
    ),
  pendingComponent: CollectionPending,
  notFoundComponent: () => (
    <AppFrame>
      <NotFoundPanel />
    </AppFrame>
  ),
  errorComponent: CollectionError,
  component: CollectionPage,
})

function CollectionPage() {
  const names = useCountryNames()
  const locale = useLocale()
  const t = useTranslate()
  const router = useRouter()
  const [announcement, setAnnouncement] = useState('')
  // The same sentence twice does not change a live region, so a repeat moves to the other one.
  const [repeats, setRepeats] = useState(0)
  // A write that may take its card out of the filter, held until the screen's data shows it.
  const [saved, setSaved] = useState<
    | ({ id: string; name: string; index: number; filter: string } & (
        | { kind: 'status'; status: PlaceStatus }
        | { kind: 'labels'; labelIds: ReadonlyArray<string> }
      ))
    | null
  >(null)
  const [managing, setManaging] = useState(false)
  const manageButton = useRef<HTMLButtonElement>(null)
  const returnTo = useRef<HTMLElement | null>(null)
  const filters = useRef<HTMLDivElement>(null)
  const announcedFilter = useRef<string | null>(null)
  const cards = useRef<HTMLUListElement>(null)
  const empty = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const { shell } = Route.useRouteContext()
  const data = Route.useLoaderData()
  const search = Route.useSearch()
  const { collectionId } = Route.useParams()

  const knownLabelIds = data.labels.map((label) => label.id)
  const selected = selectedLabelIds(search.labels, knownLabelIds)
  const matches = (place: (typeof data.places)[number]) =>
    matchesFilter(
      place,
      { status: search.status, labelIds: selected },
      knownLabelIds,
    )
  const visible = data.places.filter(matches)
  const placeCounts = new Map(
    knownLabelIds.map((id) => [
      id,
      data.places.filter((place) => place.labelIds.includes(id)).length,
    ]),
  )

  const filter = JSON.stringify([search.status ?? null, selected, locale])
  useEffect(() => {
    if (announcedFilter.current === filter) return
    announcedFilter.current = filter
    setAnnouncement(
      t('modules.collections.filtered.showing', { count: visible.length }),
    )
  }, [filter, visible.length, t])

  // At 360 px the bar scrolls sideways: bring the selection of an arriving URL into sight. A pill
  // the traveller just toggled has focus and must not move under their thumb.
  useEffect(() => {
    const bar = filters.current
    if (!bar || bar.contains(document.activeElement)) return
    const pressed = bar.querySelectorAll('[aria-pressed="true"]')
    pressed[pressed.length - 1]?.scrollIntoView?.({
      block: 'nearest',
      inline: 'nearest',
    })
  }, [filter])

  useLayoutEffect(() => {
    if (!saved) return
    const persisted = data.places.find((place) => place.id === saved.id)
    if (!persisted) return
    const landed =
      saved.kind === 'status'
        ? persisted.status === saved.status
        : persisted.labelIds.length === saved.labelIds.length &&
          saved.labelIds.every((id) => persisted.labelIds.includes(id))
    if (!landed) return
    const hidden = !matches(persisted)
    if (saved.kind === 'status') {
      setAnnouncement(
        t(
          hidden
            ? 'modules.collections.statusPicker.hiddenNow'
            : 'modules.collections.statusPicker.saved',
          { place: saved.name, status: t(STATUS_KEYS[saved.status]) },
        ),
      )
    } else {
      setAnnouncement(
        t(
          hidden
            ? 'modules.collections.placeLabels.hiddenNow'
            : 'modules.collections.placeLabels.saved',
          { place: saved.name },
        ),
      )
    }
    if (hidden && saved.filter === filter) {
      // The same control on the card that moved into this slot.
      const next = cards.current?.children
        .item(saved.index)
        ?.querySelector(
          saved.kind === 'status'
            ? '[data-part="place-status"]'
            : '[data-part="place-labels"]',
        )
      if (next instanceof HTMLElement) next.focus()
      else {
        const emptyHeading = empty.current?.querySelector('h2')
        if (emptyHeading) {
          emptyHeading.tabIndex = -1
          emptyHeading.focus()
        } else heading.current?.focus()
      }
    }
    setSaved(null)
  }, [data.places, saved, filter, t])

  function narrow(next: { status?: PlaceStatus; labels?: Array<string> }) {
    void router.navigate({
      to: '/collections/$collectionId',
      params: { collectionId },
      search: next,
      replace: true,
    })
  }

  function manageLabels(opener: HTMLElement | null) {
    returnTo.current = opener
    setManaging(true)
  }

  const countFor = (status: string): number =>
    data.byStatus.find((row) => row.status === status)?.value ?? 0

  return (
    <AppFrame>
      <AppSections>
        <PageHeader
          className="[&_h1]:min-w-0 [&_h1]:wrap-anywhere [&_p]:wrap-anywhere"
          eyebrow={t('modules.collections.page.eyebrow')}
          title={data.collection.name}
          description={
            data.collection.description ??
            t('modules.collections.page.savedPlaces', {
              count: data.collection.placeCount,
            })
          }
          actions={
            <>
              <CollectionActions
                key={JSON.stringify([
                  shell.session.user.id,
                  shell.session.organization?.id,
                  collectionId,
                  data.canManage,
                ])}
                expiresAt={shell.session.expiresAt}
                canManage={data.canManage}
                collection={data.collection}
                readCurrent={async () =>
                  requireFound(
                    await loadCollectionDetail({ data: { collectionId } }),
                  ).collection
                }
                update={(input) => updateCollectionFn({ data: input })}
                summary={(input) => collectionDeleteSummaryFn({ data: input })}
                remove={(input) => deleteCollectionFn({ data: input })}
                exists={async () =>
                  (await loadCollections()).collections.some(
                    (row) => row.id === collectionId,
                  )
                }
                onSaved={() => router.invalidate()}
                onDeleted={async () => {
                  await router.navigate({ to: '/collections' })
                  toast.success(t('modules.collections.delete.deleted'))
                }}
              />
              <Button asChild variant="ghost" size="sm" shape="pill">
                <Link to="/collections">
                  <ChevronLeft aria-hidden data-mirror-rtl />
                  {t('modules.collections.page.back')}
                </Link>
              </Button>
            </>
          }
        >
          <CollectionAudience
            key={collectionId}
            sharing={sharingOf(data.collection.visibility)}
            isOwner={data.isOwner}
            ownerName={data.ownerName}
            load={() => loadSharingFn({ data: { collectionId } })}
            save={(visibility) =>
              setCollectionSharingFn({ data: { collectionId, visibility } })
            }
            onSaved={async () => {
              const saidAlready =
                announcement === t('modules.collections.sharing.saved')
              if (saidAlready) setRepeats((count) => count + 1)
              setAnnouncement(t('modules.collections.sharing.saved'))
              await router.invalidate()
            }}
            onUnconfirmed={() => router.invalidate()}
          />
          <div ref={filters}>
            <FilterBar>
              <div
                role="group"
                aria-label={t('modules.collections.filters.statusGroup')}
                className="flex items-center gap-2"
              >
                {[undefined, ...COLLECTION_PLACE_STATUSES].map((status) => (
                  <button
                    key={status ?? 'all'}
                    type="button"
                    aria-pressed={search.status === status}
                    className={filterLinkClass(search.status === status)}
                    onClick={() => narrow({ status, labels: search.labels })}
                  >
                    {status === undefined
                      ? t('modules.collections.page.all')
                      : t(STATUS_KEYS[status])}
                    <FilterCount>
                      {formatNumber(
                        status === undefined
                          ? data.places.length
                          : countFor(status),
                        locale,
                      )}
                    </FilterCount>
                  </button>
                ))}
              </div>
              {data.labels.length === 0 ? null : (
                <>
                  <span
                    aria-hidden
                    className="mx-1 h-5 w-px shrink-0 bg-edge"
                  />
                  <div
                    role="group"
                    aria-label={t('modules.collections.labels.filterGroup')}
                    className="flex items-center gap-2"
                  >
                    {data.labels.map((label) => {
                      const on = selected.includes(label.id)
                      return (
                        <button
                          key={label.id}
                          type="button"
                          aria-pressed={on}
                          title={label.name}
                          className={filterLinkClass(on)}
                          onClick={() => {
                            const next = on
                              ? selected.filter((id) => id !== label.id)
                              : [...selected, label.id]
                            narrow({
                              status: search.status,
                              labels: next.length === 0 ? undefined : next,
                            })
                          }}
                        >
                          <span
                            aria-hidden
                            className="size-2 shrink-0 rounded-full"
                            style={{ backgroundColor: label.colour }}
                          />
                          <span className="max-w-48 truncate">
                            {label.name}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </>
              )}
            </FilterBar>
          </div>
        </PageHeader>

        {[0, 1].map((slot) => (
          <div key={slot} role="status" aria-live="polite" className="sr-only">
            {repeats % 2 === slot ? announcement : ''}
          </div>
        ))}
        {visible.length > 0 ? (
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-caption text-ink-3 focus-ring"
          >
            {t('modules.collections.filtered.showing', {
              count: visible.length,
            })}
          </h2>
        ) : null}
        {visible.length === 0 ? (
          <Card
            ref={empty}
            variant="dashed"
            padding="none"
            className="[&_h2]:focus-ring"
          >
            <EmptyState
              titleAs="h2"
              size="lg"
              tone="brand"
              icon={<Bookmark />}
              title={
                data.places.length === 0
                  ? t('modules.collections.empty.title')
                  : t('modules.collections.filtered.title')
              }
              description={
                data.places.length === 0 ? (
                  t('modules.collections.empty.body')
                ) : (
                  <>
                    <span className="block tabular-nums">
                      {t('modules.collections.filtered.hidden', {
                        count: data.places.length,
                      })}
                    </span>
                    {t('modules.collections.filtered.body')}
                  </>
                )
              }
              action={
                data.places.length === 0 ? undefined : (
                  <Button asChild variant="primary" shape="pill">
                    <Link
                      to="/collections/$collectionId"
                      params={{ collectionId }}
                      search={{}}
                      replace
                    >
                      {t('modules.collections.filtered.reset')}
                    </Link>
                  </Button>
                )
              }
            />
          </Card>
        ) : (
          <ul ref={cards} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((place) => (
              <li key={place.id} className="min-w-0">
                <Card
                  padding="none"
                  className="flex h-full flex-col overflow-hidden"
                >
                  {place.imageUrl === null ? null : (
                    <img
                      src={place.imageUrl}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-28 w-full shrink-0 object-cover"
                    />
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-2 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="min-w-0 truncate text-label font-semibold text-ink">
                        {place.name}
                      </h2>
                      <StatusPicker
                        place={place}
                        readCurrent={async () => {
                          const current = requireFound(
                            await loadCollectionDetail({
                              data: { collectionId },
                            }),
                          )
                          const stored = current.places.find(
                            (row) => row.id === place.id,
                          )
                          if (!stored) throw new Error()
                          return stored.status
                        }}
                        setStatus={(input) => setPlaceStatusFn({ data: input })}
                        onSaved={async (status) => {
                          setSaved({
                            kind: 'status',
                            id: place.id,
                            name: place.name,
                            status,
                            index: visible.findIndex(
                              (row) => row.id === place.id,
                            ),
                            filter,
                          })
                          await router.invalidate()
                        }}
                      />
                    </div>

                    <p className="inline-flex min-w-0 items-center gap-1.5 truncate text-caption text-ink-3">
                      {place.countryCode === null ? (
                        <MapPin
                          aria-hidden
                          className="size-3.5 shrink-0 text-ink-4"
                        />
                      ) : (
                        <span aria-hidden>
                          {countryFlag(place.countryCode)}
                        </span>
                      )}
                      {[
                        place.city,
                        place.countryCode === null
                          ? null
                          : names.name(place.countryCode),
                      ]
                        .filter((part) => part !== null && part !== '')
                        .join(', ') || t('modules.collections.card.noLocation')}
                    </p>

                    {place.description === null ? null : (
                      <p className="line-clamp-3 text-caption leading-relaxed text-ink-3">
                        {place.description}
                      </p>
                    )}

                    {place.labelIds.length === 0 ? null : (
                      <ul className="flex flex-wrap gap-1.5">
                        {place.labelIds.map((labelId) => {
                          const label = data.labels.find(
                            (row) => row.id === labelId,
                          )
                          if (label === undefined) {
                            return null
                          }
                          return (
                            <li
                              key={labelId}
                              className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2 py-0.5 text-caption text-ink-2"
                            >
                              <span
                                aria-hidden
                                className="size-2 rounded-full"
                                style={{ backgroundColor: label.colour }}
                              />
                              {label.name}
                            </li>
                          )
                        })}
                      </ul>
                    )}

                    <div className="mt-auto pt-2">
                      <PlaceLabelsPicker
                        place={place}
                        labels={data.labels}
                        setLabels={(input) => setPlaceLabelsFn({ data: input })}
                        onSaved={async (labelIds) => {
                          setSaved({
                            kind: 'labels',
                            id: place.id,
                            name: place.name,
                            labelIds,
                            index: visible.findIndex(
                              (row) => row.id === place.id,
                            ),
                            filter,
                          })
                          await router.invalidate()
                        }}
                        onFailed={() => {
                          setAnnouncement(
                            t('modules.collections.placeLabels.error', {
                              place: place.name,
                            }),
                          )
                          // The write may have landed: the next one sends the full set, so
                          // the boxes have to show what is stored.
                          void router.invalidate().catch(() => undefined)
                        }}
                        onManage={manageLabels}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      {place.priceMinor === null ? (
                        <span className="text-caption text-ink-4">
                          {t('modules.collections.card.noPrice')}
                        </span>
                      ) : (
                        <span className="text-caption font-semibold tabular-nums text-ink-2">
                          {formatMoneyMinor(
                            place.priceMinor,
                            place.currency ?? 'EUR',
                            locale,
                          )}
                        </span>
                      )}
                      {place.website === null ? null : (
                        <Button asChild variant="ghost" size="sm" shape="pill">
                          <a
                            href={place.website}
                            target="_blank"
                            rel="noreferrer noopener"
                          >
                            {t('modules.collections.card.website')}
                            <ExternalLink aria-hidden />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        )}

        <Card>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-micro font-semibold tracking-label uppercase text-ink-3">
              <Tag aria-hidden className="size-3.5" />
              {t('modules.collections.labels.panel')}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-caption tabular-nums text-ink-3">
                {t('modules.collections.labels.count', {
                  count: data.labels.length,
                })}
              </span>
              <Button
                ref={manageButton}
                size="sm"
                shape="pill"
                data-part="label-manager"
                onClick={() => manageLabels(manageButton.current)}
              >
                {t('modules.collections.labels.manage')}
              </Button>
            </div>
          </div>
          {data.labels.length === 0 ? null : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.labels.map((label) => (
                <li
                  key={label.id}
                  className="inline-flex min-w-0 items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-caption text-ink-2"
                >
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: label.colour }}
                  />
                  <span className="min-w-0 wrap-anywhere">{label.name}</span>
                  <span className="tabular-nums text-ink-4">
                    {formatNumber(placeCounts.get(label.id) ?? 0, locale)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        {managing ? (
          <LabelManager
            key={collectionId}
            collectionId={collectionId}
            labels={data.labels}
            placeCounts={placeCounts}
            create={(input) => createLabelFn({ data: input })}
            update={(input) => updateLabelFn({ data: input })}
            remove={(input) => deleteLabelFn({ data: input })}
            onChanged={() => router.invalidate()}
            onClose={() => setManaging(false)}
            returnFocus={() => returnTo.current?.focus()}
          />
        ) : null}
      </AppSections>
    </AppFrame>
  )
}

function CollectionPending() {
  return (
    <AppFrame>
      <AppSections>
        <HeaderSkeleton />
        <CardsSkeleton cards={6} />
      </AppSections>
    </AppFrame>
  )
}

function CollectionError({ error }: ErrorComponentProps) {
  const t = useTranslate()
  return (
    <AppFrame>
      <ErrorPanel
        error={error}
        title={t('modules.collections.page.loadErrorTitle')}
      />
    </AppFrame>
  )
}
