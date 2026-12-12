import { Link, createFileRoute, useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { CollectionActions } from '#/components/collections/collection-actions'
import { AddPlaceDialog } from '#/components/collections/add-place-dialog'
import { FromTripDialog } from '#/components/collections/from-trip-dialog'
import { CollectionAudience } from '#/components/collections/collection-audience'
import { selectedLabelIds } from '#/components/collections/filters'
import { CollectionMap } from '#/components/collections/collection-map'
import { LoadMore } from '#/components/collections/load-more'
import { CollectionExitGuard } from '#/components/collections/collection-exit-guard'
import { PlaceSheet } from '#/components/collections/place-sheet'
import { BulkBar } from '#/components/collections/bulk-bar'
import { LabelManager } from '#/components/collections/label-manager'
import { previewLabels } from '#/components/collections/label-preview'
import type { LabelPreview } from '#/components/collections/label-preview'
import { PlaceLabelsPicker } from '#/components/collections/place-labels-picker'
import { StatusPicker } from '#/components/collections/status-picker'
import {
  COLLECTION_PLACE_STATUSES,
  STATUS_KEYS,
} from '#/components/collections/status-copy'
import type { PlaceStatus } from '#/components/collections/status-copy'
import {
  addFromTripFn,
  addPlaceFn,
  collectionDeleteSummaryFn,
  deletePlaceFn,
  updatePlaceFn,
  deleteCollectionFn,
  setPlaceStatusFn,
  updateCollectionFn,
  createLabelFn,
  updateLabelFn,
  deleteLabelFn,
  setPlaceLabelsFn,
  loadSharingFn,
  setCollectionSharingFn,
  loadCollectionPlacesFn,
  loadPlaceFn,
  loadPlaceListsFn,
  loadTripOptionsFn,
  loadTripPlacesFn,
  savePlaceToCollectionsFn,
  setPlacesStatusFn,
  addLabelToPlacesFn,
  copyPlacesFn,
  deletePlacesFn,
} from '../-server/collections'
import { Bookmark, ChevronLeft, ExternalLink, MapPin, Tag } from 'lucide-react'
import { z } from 'zod'

import { requireFound } from '#/lib/absence'
import { sharingOf } from '#/lib/collections/sharing'
import { MAX_LABELS_PER_COLLECTION } from '#/lib/collections/labels'
import { MAX_BULK_PLACES } from '#/lib/collections/bulk'
import {
  EMPTY_SELECTION,
  actionable,
  atCap,
  prune,
  toggle,
  without,
} from '#/lib/collections/selection'
import type { Selection } from '#/lib/collections/selection'
import { useLocale, useTranslate } from '#/lib/i18n'
import { useCountryNames } from '#/lib/atlas/country-names-context'
import { AppFrame, AppSections } from '#/components/layout/app-frame'
import { ErrorPanel } from '#/components/layout/error-state'
import { NotFoundPanel } from '#/components/layout/not-found'
import { PageHeader } from '#/components/layout/page-header'
import { Button, Card, Checkbox, EmptyState } from '#/components/ui'
import { loadCollectionDetail, loadCollections } from '../-server/library'
import type { SavedPlaceRow } from '../-server/library'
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
  // The filter is the loader's input: changing it re-runs the page and the pins together.
  loaderDeps: ({ search }) => ({
    status: search.status,
    labels: search.labels,
  }),
  loader: async ({ params, deps }) =>
    requireFound(
      await loadCollectionDetail({
        data: {
          collectionId: params.collectionId,
          status: deps.status,
          labels: deps.labels,
        },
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
    | ({
        id: string
        name: string
        index: number
        filter: string
        source: unknown
      } & (
        | { kind: 'status'; status: PlaceStatus }
        | { kind: 'labels'; labelIds: ReadonlyArray<string> }
      ))
    | null
  >(null)
  const [managing, setManaging] = useState(false)
  const [labelPreview, setLabelPreview] = useState<LabelPreview | null>(null)
  const [adding, setAdding] = useState(false)
  const [addingFromTrip, setAddingFromTrip] = useState(false)
  const [openId, setOpenId] = useState<string | null>(null)
  // A place just added, until the screen's data carries it.
  const [justAdded, setJustAdded] = useState<SavedPlaceRow | null>(null)
  const [surfaceDirty, setSurfaceDirty] = useState(false)
  const [surfaceBusy, setSurfaceBusy] = useState(false)
  // Pages appended by "Show more", tied to the loader result they were read against.
  const [more, setMore] = useState<{
    source: unknown
    places: ReadonlyArray<SavedPlaceRow>
    next: string | null
    people: ReadonlyArray<{
      userId: string
      name: string
      image: string | null
    }>
    busy: boolean
    failed: boolean
  } | null>(null)
  // A place a pin named that no loaded page holds.
  const [fetched, setFetched] = useState<{
    place: SavedPlaceRow
    people: ReadonlyArray<{
      userId: string
      name: string
      image: string | null
    }>
  } | null>(null)
  const [startInEdit, setStartInEdit] = useState(false)
  // The places chosen for a bulk action, and the checkbox toggled last (where focus returns).
  const [selection, setSelection] = useState<Selection>(EMPTY_SELECTION)
  const lastToggled = useRef<string | null>(null)
  const focusAfterLoad = useRef<string | null>(null)
  const showMore = useRef<HTMLButtonElement>(null)
  const addButton = useRef<HTMLButtonElement>(null)
  const fromTripButton = useRef<HTMLButtonElement>(null)
  const returnTarget = useRef<HTMLElement | null>(null)
  const removal = useRef<{ removedId: string; nextId: string | null } | null>(
    null,
  )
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
  // What the screen draws: the stored labels, plus the change the manager is still writing.
  const labels = previewLabels(data.labels, labelPreview)
  const selected = selectedLabelIds(search.labels, knownLabelIds)

  // The loader's first page, then whatever "Show more" appended since this data arrived. A new
  // loader result (a filter change, a write) is a new `data`, so the appended pages fall away.
  const appended = more !== null && more.source === data ? more : null
  const visible = appended
    ? [...data.page.places, ...appended.places]
    : data.page.places
  const nextCursor = appended ? appended.next : data.page.next
  const people = appended
    ? [
        ...data.people,
        ...appended.people.filter(
          (person) =>
            !data.people.some((known) => known.userId === person.userId),
        ),
      ]
    : data.people
  // Every match, loaded or not: the server's count, from the predicate the list and the pins read.
  const matchCount = data.pins.total
  const placeTotal = data.collection.placeCount
  const openedPlace =
    openId === null
      ? undefined
      : (visible.find((place) => place.id === openId) ??
        (justAdded?.id === openId ? justAdded : undefined) ??
        (fetched?.place.id === openId ? fetched.place : undefined))
  const placeCounts = new Map(
    data.labels.map((label) => [label.id, label.placeCount]),
  )
  const hasMap = data.pins.items.length > 0

  const filter = JSON.stringify([search.status ?? null, selected, locale])
  useEffect(() => {
    if (announcedFilter.current === filter) return
    announcedFilter.current = filter
    setAnnouncement(
      t('modules.collections.filtered.showing', { count: matchCount }),
    )
  }, [filter, matchCount, t])

  // A filter change prunes the selection to what is still visible, and says what is left.
  const visibleKey = visible.map((place) => place.id).join(',')
  const selectionFilter = useRef(filter)
  useEffect(() => {
    const visibleIds = visible.map((place) => place.id)
    const kept = prune(selection, visibleIds)
    if (kept === selection) {
      selectionFilter.current = filter
      return
    }
    setSelection(kept)
    if (selectionFilter.current !== filter && kept.length > 0) {
      announce(t('modules.collections.bulk.selected', { count: kept.length }))
    }
    selectionFilter.current = filter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleKey, filter])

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
    // Wait for the loader result that follows the write: the old one cannot show it.
    if (data === saved.source) return
    const persisted = visible.find((place) => place.id === saved.id)
    // The server narrowed the list. A place that is no longer in a list that is whole has left the
    // filter; one missing from a first page that has more behind it may simply be further down.
    const hidden = !persisted && nextCursor === null
    if (!persisted && !hidden) {
      setSaved(null)
      return
    }
    if (persisted) {
      const landed =
        saved.kind === 'status'
          ? persisted.status === saved.status
          : persisted.labelIds.length === saved.labelIds.length &&
            saved.labelIds.every((id) => persisted.labelIds.includes(id))
      if (!landed) return
    }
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
  }, [data, visible, nextCursor, saved, filter, t])

  function narrow(next: { status?: PlaceStatus; labels?: Array<string> }) {
    void router.navigate({
      to: '/collections/$collectionId',
      params: { collectionId },
      search: next,
      replace: true,
    })
  }

  function announce(text: string) {
    if (announcement === text) setRepeats((count) => count + 1)
    setAnnouncement(text)
  }

  function returnFocus() {
    const target = returnTarget.current
    if (target?.isConnected) target.focus()
    else addButton.current?.focus()
  }

  function openAdd(opener: HTMLElement | null) {
    returnTarget.current = opener
    setAdding(true)
  }

  function openFromTrip(opener: HTMLElement | null) {
    returnTarget.current = opener
    setAddingFromTrip(true)
  }

  function openPlace(id: string, opener: HTMLElement | null) {
    returnTarget.current = opener
    setStartInEdit(false)
    setOpenId(id)
  }

  // A pin names a place that may sit on a page nobody has loaded: read it, then open it.
  async function openFromPin(
    id: string,
    opener: HTMLElement | null = null,
    edit = false,
  ) {
    const loaded = visible.find((place) => place.id === id)
    if (!loaded && fetched?.place.id !== id) {
      try {
        setFetched(await loadPlaceFn({ data: { collectionPlaceId: id } }))
      } catch {
        announce(t('modules.collections.map.openFailed'))
        return
      }
    }
    returnTarget.current =
      opener ??
      cards.current?.querySelector<HTMLElement>(
        `[data-part="collection-place-open"][data-place-id="${CSS.escape(id)}"]`,
      ) ??
      null
    setStartInEdit(edit)
    setOpenId(id)
  }

  async function loadMore() {
    if (nextCursor === null || appended?.busy === true) return
    const base = appended ?? {
      source: data,
      places: [] as ReadonlyArray<SavedPlaceRow>,
      next: nextCursor,
      people: [] as ReadonlyArray<{
        userId: string
        name: string
        image: string | null
      }>,
      busy: false,
      failed: false,
    }
    setMore({ ...base, busy: true, failed: false })
    try {
      const page = await loadCollectionPlacesFn({
        data: {
          collectionId,
          status: search.status,
          labels: selected.length === 0 ? undefined : selected,
          cursor: nextCursor,
        },
      })
      const have = new Set(visible.map((place) => place.id))
      const fresh = page.places.filter((place) => !have.has(place.id))
      focusAfterLoad.current = fresh[0]?.id ?? null
      setMore({
        source: data,
        places: [...base.places, ...fresh],
        next: page.next,
        people: [
          ...base.people,
          ...page.people.filter(
            (person) => !base.people.some((p) => p.userId === person.userId),
          ),
        ],
        busy: false,
        failed: false,
      })
      announce(t('modules.collections.list.loaded', { count: fresh.length }))
    } catch {
      setMore({ ...base, busy: false, failed: true })
    }
  }

  // After "Show more" the focus goes to the first appended card, which the traveller has not seen.
  useLayoutEffect(() => {
    const id = focusAfterLoad.current
    if (id === null) return
    const button = cards.current?.querySelector<HTMLElement>(
      `[data-part="collection-place-open"][data-place-id="${CSS.escape(id)}"]`,
    )
    if (!button) return
    focusAfterLoad.current = null
    button.focus()
  }, [visible])

  function closeSurfaces() {
    setAdding(false)
    setAddingFromTrip(false)
    setOpenId(null)
    setJustAdded(null)
    setSurfaceDirty(false)
    setSurfaceBusy(false)
  }

  // After a removal the focus goes to the next card's open button, else the previous one, else
  // the "Add a place" action: the card that had it is gone.
  useLayoutEffect(() => {
    const done = removal.current
    if (!done || visible.some((place) => place.id === done.removedId)) return
    removal.current = null
    const next =
      done.nextId === null
        ? null
        : cards.current?.querySelector<HTMLElement>(
            `[data-part="collection-place-open"][data-place-id="${CSS.escape(done.nextId)}"]`,
          )
    returnTarget.current = next ?? addButton.current
    returnFocus()
  }, [visible])

  function readStatusOf(placeId: string) {
    return async () => {
      return (await loadPlaceFn({ data: { collectionPlaceId: placeId } })).place
        .status
    }
  }

  async function statusSaved(
    place: { id: string; name: string },
    status: PlaceStatus,
  ) {
    setSaved({
      kind: 'status',
      id: place.id,
      name: place.name,
      status,
      index: visible.findIndex((row) => row.id === place.id),
      filter,
      source: data,
    })
    await router.invalidate()
  }

  function manageLabels(opener: HTMLElement | null) {
    returnTo.current = opener
    setManaging(true)
  }

  const visibleIds = visible.map((place) => place.id)
  const chosen = actionable(selection, visibleIds)
  const selectionFull = atCap(selection)

  function toggleSelected(id: string) {
    lastToggled.current = id
    setSelection((current) => toggle(current, id))
  }

  function clearSelection() {
    setSelection(EMPTY_SELECTION)
    const id = lastToggled.current
    if (id === null) return
    queueMicrotask(() =>
      cards.current
        ?.querySelector<HTMLElement>(
          `[data-part="collection-place-select"][data-place-id="${CSS.escape(id)}"]`,
        )
        ?.focus(),
    )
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
              <Button
                ref={addButton}
                size="sm"
                shape="pill"
                variant="primary"
                data-part="collection-add-place"
                onClick={() => openAdd(addButton.current)}
              >
                {t('modules.collections.add.button')}
              </Button>
              <Button
                ref={fromTripButton}
                size="sm"
                shape="pill"
                variant="secondary"
                data-part="collection-add-from-trip"
                onClick={() => openFromTrip(fromTripButton.current)}
              >
                {t('modules.collections.fromTrip.button')}
              </Button>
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
                        status === undefined ? placeTotal : countFor(status),
                        locale,
                      )}
                    </FilterCount>
                  </button>
                ))}
              </div>
              {labels.length === 0 ? null : (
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
                    {labels.map((label) => {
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
        {matchCount > 0 ? (
          <h2
            ref={heading}
            tabIndex={-1}
            className="text-caption text-ink-3 focus-ring"
          >
            {t('modules.collections.filtered.showing', {
              count: matchCount,
            })}
          </h2>
        ) : null}
        <div
          className={
            hasMap
              ? 'grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_28rem] xl:items-start xl:gap-6'
              : 'grid min-w-0 gap-4'
          }
        >
          {hasMap || matchCount > 0 ? (
            <div className="min-w-0 xl:col-start-2 xl:row-start-1 xl:sticky xl:top-20">
              <CollectionMap
                pins={data.pins.items}
                total={data.pins.total}
                unmapped={data.pins.unmapped}
                first={
                  visible[0] === undefined
                    ? null
                    : { id: visible[0].id, name: visible[0].name }
                }
                highlightedId={openId}
                onSelectPin={(id) => void openFromPin(id)}
                onFixPosition={(id, opener) =>
                  void openFromPin(id, opener, true)
                }
              />
            </div>
          ) : null}
          <div className="grid min-w-0 gap-4 xl:col-start-1 xl:row-start-1">
            {matchCount === 0 ? (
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
                    placeTotal === 0
                      ? t('modules.collections.empty.title')
                      : t('modules.collections.filtered.title')
                  }
                  description={
                    placeTotal === 0 ? (
                      t('modules.collections.empty.body')
                    ) : (
                      <>
                        <span className="block tabular-nums">
                          {t('modules.collections.filtered.hidden', {
                            count: placeTotal,
                          })}
                        </span>
                        {t('modules.collections.filtered.body')}
                      </>
                    )
                  }
                  action={
                    placeTotal === 0 ? (
                      <div className="flex flex-wrap justify-center gap-2">
                        <Button
                          variant="primary"
                          shape="pill"
                          data-part="collection-add-place-empty"
                          onClick={(event) => openAdd(event.currentTarget)}
                        >
                          {t('modules.collections.add.button')}
                        </Button>
                        <Button
                          variant="secondary"
                          shape="pill"
                          data-part="collection-add-from-trip-empty"
                          onClick={(event) => openFromTrip(event.currentTarget)}
                        >
                          {t('modules.collections.fromTrip.button')}
                        </Button>
                      </div>
                    ) : (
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
              <ul
                ref={cards}
                className={
                  hasMap
                    ? 'grid gap-4 sm:grid-cols-2 2xl:grid-cols-2'
                    : 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'
                }
              >
                {visible.map((place) => (
                  <li key={place.id} className="min-w-0">
                    <Card
                      padding="none"
                      className="relative flex h-full flex-col overflow-hidden"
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
                          <label
                            className="relative z-10 grid min-size-6 shrink-0 place-items-center"
                            aria-busy={undefined}
                          >
                            <Checkbox
                              checked={selection.includes(place.id)}
                              aria-label={t('modules.collections.bulk.select', {
                                name: place.name,
                              })}
                              aria-disabled={
                                selectionFull && !selection.includes(place.id)
                              }
                              aria-describedby={
                                selectionFull && !selection.includes(place.id)
                                  ? 'bulk-cap-reason'
                                  : undefined
                              }
                              data-part="collection-place-select"
                              data-place-id={place.id}
                              onCheckedChange={() => toggleSelected(place.id)}
                            />
                          </label>
                          <h2 className="min-w-0 flex-1 text-label font-semibold text-ink">
                            <button
                              type="button"
                              data-part="collection-place-open"
                              data-place-id={place.id}
                              className="focus-ring block max-w-full truncate rounded-sm text-start after:absolute after:inset-0"
                              onClick={(event) =>
                                openPlace(place.id, event.currentTarget)
                              }
                            >
                              {place.name}
                            </button>
                          </h2>
                          <div className="relative z-10">
                            <StatusPicker
                              place={place}
                              readCurrent={readStatusOf(place.id)}
                              setStatus={(input) =>
                                setPlaceStatusFn({ data: input })
                              }
                              onSaved={(status) => statusSaved(place, status)}
                            />
                          </div>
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
                            .join(', ') ||
                            t('modules.collections.card.noLocation')}
                        </p>

                        {place.description === null ? null : (
                          <p className="line-clamp-3 text-caption leading-relaxed text-ink-3">
                            {place.description}
                          </p>
                        )}

                        {/* One chip line is held for the labels, so a card does not grow, and push the rows below it, when its first label is saved. */}
                        <div className="min-h-6">
                          {place.labelIds.length === 0 ? null : (
                            <ul className="flex flex-wrap gap-1.5">
                              {place.labelIds.map((labelId) => {
                                const label = labels.find(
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
                        </div>

                        <div className="relative z-10 mt-auto pt-2">
                          <PlaceLabelsPicker
                            place={place}
                            labels={labels}
                            setLabels={(input) =>
                              setPlaceLabelsFn({ data: input })
                            }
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
                                source: data,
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
                            <Button
                              asChild
                              variant="ghost"
                              size="sm"
                              shape="pill"
                              className="relative z-10"
                            >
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
            {selectionFull ? (
              <p id="bulk-cap-reason" className="text-caption text-ink-3">
                {t('modules.collections.bulk.cap', {
                  count: MAX_BULK_PLACES,
                })}
              </p>
            ) : null}
            {nextCursor === null ? null : (
              <LoadMore
                ref={showMore}
                busy={appended?.busy === true}
                failed={appended?.failed === true}
                onLoad={() => void loadMore()}
              />
            )}
          </div>
        </div>

        {chosen.length === 0 ? null : (
          <BulkBar
            count={chosen.length}
            canManage={data.canManage}
            labels={labels}
            setStatus={(status) =>
              setPlacesStatusFn({
                data: { collectionPlaceIds: chosen, status },
              })
            }
            addLabel={async (labelId) => {
              const result = await addLabelToPlacesFn({
                data: { collectionPlaceIds: chosen, labelId },
              })
              return result.ok
                ? { ok: true }
                : { ok: false, places: result.places }
            }}
            remove={() =>
              deletePlacesFn({ data: { collectionPlaceIds: chosen } })
            }
            copy={{
              load: async () => {
                const lists = await loadPlaceListsFn({
                  data: { collectionPlaceId: chosen[0]! },
                })
                return {
                  collections: lists.collections.filter(
                    (row) => row.id !== collectionId,
                  ),
                }
              },
              save: (collectionIds) =>
                copyPlacesFn({
                  data: { collectionPlaceIds: chosen, collectionIds },
                }),
              onSaved: () => void router.invalidate(),
            }}
            onStatusSet={(status) => {
              if (search.status !== undefined && search.status !== status) {
                announce(
                  t('modules.collections.bulk.hiddenNow', {
                    count: chosen.length,
                  }),
                )
              }
              void router.invalidate()
            }}
            onLabelAdded={() => void router.invalidate()}
            onRemoved={() => {
              const first = visible.findIndex((row) => chosen.includes(row.id))
              const next =
                visible.find(
                  (row, index) => index > first && !chosen.includes(row.id),
                ) ??
                [...visible].reverse().find((row) => !chosen.includes(row.id))
              setSelection((current) => without(current, chosen))
              removal.current = {
                removedId: chosen[0]!,
                nextId: next?.id ?? null,
              }
              void router.invalidate()
            }}
            onClear={clearSelection}
            onAnnounce={announce}
            reread={() => router.invalidate()}
          />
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
                  count: labels.length,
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
          {labels.length === 0 ? null : (
            <ul className="mt-3 flex flex-wrap gap-2">
              {labels.map((label) => (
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
            onPreview={setLabelPreview}
            onClose={() => setManaging(false)}
            returnFocus={() => returnTo.current?.focus()}
          />
        ) : null}
        {adding ? (
          <AddPlaceDialog
            add={(values) => addPlaceFn({ data: { collectionId, ...values } })}
            onAdded={(row) => {
              closeSurfaces()
              announce(t('modules.collections.add.saved', { name: row.name }))
              // The new place sorts last and may be off the first screen: show it.
              setJustAdded(row)
              setOpenId(row.id)
              void router.invalidate()
            }}
            onClose={closeSurfaces}
            onBusyChange={setSurfaceBusy}
            onDirtyChange={setSurfaceDirty}
            reread={() => router.invalidate()}
            returnFocus={returnFocus}
          />
        ) : null}
        {addingFromTrip ? (
          <FromTripDialog
            sharing={sharingOf(data.collection.visibility)}
            loadTrips={() => loadTripOptionsFn({ data: {} })}
            loadPlaces={({ tripId }) =>
              loadTripPlacesFn({ data: { tripId, collectionId } })
            }
            add={({ tripId, placeIds }) =>
              addFromTripFn({ data: { collectionId, tripId, placeIds } })
            }
            onAdded={() => router.invalidate()}
            onAnnounce={announce}
            onClose={closeSurfaces}
            onBusyChange={setSurfaceBusy}
            onDirtyChange={setSurfaceDirty}
            reread={() => router.invalidate()}
            returnFocus={returnFocus}
          />
        ) : null}
        {openedPlace === undefined ? null : (
          <PlaceSheet
            key={openedPlace.id}
            place={openedPlace}
            labels={data.labels}
            savedByName={
              [...people, ...(fetched?.people ?? [])].find(
                (person) => person.userId === openedPlace.savedBy,
              )?.name ?? null
            }
            canManage={data.canManage}
            ownerName={data.ownerName}
            update={(values) =>
              updatePlaceFn({
                data: { collectionPlaceId: openedPlace.id, ...values },
              })
            }
            remove={() =>
              deletePlaceFn({ data: { collectionPlaceId: openedPlace.id } })
            }
            setStatus={(input) => setPlaceStatusFn({ data: input })}
            readStatus={readStatusOf(openedPlace.id)}
            onStatusSaved={(status) => statusSaved(openedPlace, status)}
            onSaved={() => router.invalidate()}
            onRemoved={() => {
              const at = visible.findIndex((row) => row.id === openedPlace.id)
              const next = visible[at + 1] ?? visible[at - 1]
              removal.current = {
                removedId: openedPlace.id,
                nextId: next?.id ?? null,
              }
              closeSurfaces()
              void router.invalidate()
            }}
            onClose={closeSurfaces}
            onAnnounce={announce}
            onBusyChange={setSurfaceBusy}
            onDirtyChange={setSurfaceDirty}
            reread={() => router.invalidate()}
            returnFocus={returnFocus}
            startInEdit={startInEdit}
            saveTo={{
              load: () =>
                loadPlaceListsFn({
                  data: { collectionPlaceId: openedPlace.id },
                }),
              save: (collectionIds) =>
                savePlaceToCollectionsFn({
                  data: { collectionPlaceId: openedPlace.id, collectionIds },
                }),
              onSaved: () => router.invalidate(),
            }}
          />
        )}
        {adding || addingFromTrip || openedPlace !== undefined ? (
          <CollectionExitGuard
            collectionId={collectionId}
            expiresAt={shell.session.expiresAt}
            dirty={surfaceDirty}
            busy={surfaceBusy}
            onDiscard={closeSurfaces}
            returnFocus={returnFocus}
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
