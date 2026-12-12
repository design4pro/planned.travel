import * as React from 'react'
import { Link, createFileRoute, useRouter } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import {
  Camera,
  ChevronLeft,
  CloudSun,
  MapPin,
  NotebookPen,
  Pencil,
  Plus,
  Thermometer,
  Trash2,
} from 'lucide-react'

import {
  JourneyActions,
  JourneyTrips,
  focusPageHeading,
} from '#/components/journey'
import { AppFrame, AppSections } from '#/components/layout/app-frame'
import { ErrorPanel } from '#/components/layout/error-state'
import { NotFoundPanel } from '#/components/layout/not-found'
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  IconButton,
  Skeleton,
  isoDay,
  staggerDelay,
} from '#/components/ui'
import { requireFound } from '#/lib/absence'
import { cn } from '#/lib/cn'
import { isAnchor } from '#/lib/journal/anchors'
import { useLocale, useTranslate } from '#/lib/i18n'
import { Markdown } from '#/lib/markdown/render'
import {
  arrangeJournalPhotosFn,
  createJournalEntryFn,
  deleteJournalEntryFn,
  deleteJournalPhotoFn,
  moveJournalEntryFn,
  updateJournalEntryFn,
  uploadJournalPhotoFn,
} from '../-server/journal'
import { loadJourneyStory } from '../-server/library'
import {
  formatDate,
  formatDateRange,
  formatNumber,
  formatTime,
  humaniseToken,
} from '../-lib/format'
import { JOURNEY_STATUS_TONE, toneFor } from '../-lib/tone'
import { HeaderSkeleton, Panel } from '../-ui/scaffold'
import { moodName } from './-lib/entry'
import { preparePhoto } from './-lib/photo'
import { journalWrites, tripLinkWrites } from './-lib/writes'
import { EntryComposer, EntryDeleteDialog } from './-ui/entry-composer'
import { EntryOrder } from './-ui/entry-order'
import { EntryPhoto } from './-ui/entry-photo'

import type { JourneyEntryCard, JourneyStoryPayload } from '../-server/library'

export const Route = createFileRoute('/_app/journey/$journeyId')({
  loader: async ({ params }) =>
    requireFound(
      await loadJourneyStory({ data: { journeyId: params.journeyId } }),
    ),
  pendingComponent: StoryPending,
  notFoundComponent: () => (
    <AppFrame>
      <NotFoundPanel />
    </AppFrame>
  ),
  errorComponent: StoryError,
  component: StoryPage,
})

function StoryError({ error }: ErrorComponentProps) {
  const t = useTranslate()

  return (
    <AppFrame>
      <ErrorPanel error={error} title={t('journal.story.error')} />
    </AppFrame>
  )
}

function StoryPage() {
  const t = useTranslate()
  const locale = useLocale()
  const data = Route.useLoaderData()
  const { journey } = data
  const range = formatDateRange(journey.startedOn, journey.endedOn, locale)
  const router = useRouter()
  /** `'new'`, the entry being changed, or nothing open. */
  const [composing, setComposing] = React.useState<
    JourneyEntryCard | 'new' | null
  >(null)
  const [deleting, setDeleting] = React.useState<JourneyEntryCard | null>(null)
  /** The entries on screen before an import, so what it brought can be told apart. */
  const [beforeImport, setBeforeImport] =
    React.useState<ReadonlySet<string> | null>(null)
  const newEntry = React.useRef<HTMLButtonElement>(null)

  const newEntryButton = data.canWrite ? (
    <Button
      ref={newEntry}
      variant="primary"
      shape="pill"
      size="sm"
      icon={<Plus aria-hidden strokeWidth={2.5} />}
      onClick={() => setComposing('new')}
    >
      {t('journal.entry.new')}
    </Button>
  ) : null

  const arrived = new Set(
    beforeImport === null
      ? []
      : data.entries
          .filter((entry) => isAnchor(entry) && !beforeImport.has(entry.id))
          .map((entry) => entry.id),
  )

  /** Each day's entry ids in order, which is what an entry moves within. */
  const days = new Map<string, Array<string>>()
  for (const entry of data.entries) {
    const day = days.get(entry.entryDate)
    if (day) day.push(entry.id)
    else days.set(entry.entryDate, [entry.id])
  }

  return (
    <AppFrame>
      <AppSections>
        <Card
          variant="inverse"
          padding="none"
          className="relative isolate overflow-hidden"
        >
          {journey.coverImageUrl === null ? (
            <span
              aria-hidden
              className="pointer-events-none absolute -top-32 -end-20 size-80 rounded-full bg-brand/30 blur-3xl"
            />
          ) : (
            <>
              <img
                src={journey.coverImageUrl}
                alt=""
                fetchPriority="high"
                className="absolute inset-0 -z-10 size-full object-cover opacity-40"
              />
              <span
                aria-hidden
                className="absolute inset-0 -z-10 bg-inverse/60"
              />
            </>
          )}

          <div className="relative flex flex-col gap-6 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Button asChild variant="inverse" size="sm" shape="pill">
                <Link to="/journey">
                  <ChevronLeft aria-hidden />
                  {t('journal.story.back')}
                </Link>
              </Button>
              <div className="flex items-center gap-3">
                <Badge
                  tone={toneFor(JOURNEY_STATUS_TONE, journey.status)}
                  size="sm"
                >
                  {humaniseToken(journey.status)}
                </Badge>
                {journey.canManage ? (
                  <JourneyActions
                    journey={journey}
                    writes={journalWrites}
                    whenDeleted={() => async () => {
                      // The cached index still lists what was just deleted.
                      router.clearCache()
                      await router.navigate({ to: '/journey' })
                      window.setTimeout(focusPageHeading, 0)
                    }}
                    variant="inverse"
                  />
                ) : null}
              </div>
            </div>

            <div className="min-w-0">
              <h1 className="font-display text-[clamp(2rem,6vw,3.75rem)] leading-[0.95] font-extrabold tracking-tighter text-inverse-on">
                {journey.title}
              </h1>
              {journey.subtitle === null ? null : (
                <p className="mt-3 max-w-2xl text-body leading-relaxed text-inverse-muted">
                  {journey.subtitle}
                </p>
              )}
            </div>

            <dl className="flex flex-wrap gap-x-8 gap-y-3">
              <CoverFigure
                label={t('journal.figure.entries')}
                value={formatNumber(journey.entryCount, locale)}
              />
              <CoverFigure
                label={t('journal.figure.places')}
                value={formatNumber(journey.placeCount, locale)}
              />
              <CoverFigure
                label={t('journal.figure.photos')}
                value={formatNumber(journey.photoCount, locale)}
              />
              <CoverFigure
                label={t('journal.figure.dates')}
                value={range ?? t('journal.value.notSet')}
              />
              <CoverFigure
                label={t('journal.figure.visibility')}
                value={humaniseToken(journey.visibility)}
              />
            </dl>
          </div>
        </Card>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-8">
          <div className="min-w-0">
            {data.entries.length === 0 ? (
              <Card variant="dashed" padding="none">
                <EmptyState
                  size="lg"
                  tone="brand"
                  icon={<NotebookPen />}
                  title={t('journal.entries.empty.title')}
                  description={
                    data.canWrite
                      ? t('journal.entries.empty.body')
                      : t('journal.entries.empty.readOnly')
                  }
                  action={newEntryButton}
                />
              </Card>
            ) : (
              <div className="flex flex-col gap-5">
                {newEntryButton === null ? null : (
                  <div className="flex justify-end">{newEntryButton}</div>
                )}
                <ol className="flex flex-col gap-5">
                  {data.entries.map((entry) => (
                    <li
                      key={entry.id}
                      className={cn(
                        'min-w-0',
                        arrived.has(entry.id) &&
                          'animate-anchor-in motion-reduce:animate-overlay-in',
                      )}
                      style={
                        arrived.has(entry.id)
                          ? {
                              animationDelay: staggerDelay(
                                [...arrived].indexOf(entry.id),
                              ),
                            }
                          : undefined
                      }
                    >
                      <EntryCard
                        entry={entry}
                        data={data}
                        onEdit={() => setComposing(entry)}
                        onDelete={() => setDeleting(entry)}
                        day={days.get(entry.entryDate)!}
                        onMove={async (direction) => {
                          const landed = await moveJournalEntryFn({
                            data: { entryId: entry.id, direction },
                          })
                          // Stored: a failing refresh is not a failed move.
                          void router.invalidate()
                          return landed
                        }}
                      />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>

          <aside className="flex min-w-0 flex-col gap-6">
            <Panel label={t('journal.side.label')}>
              <dl className="flex flex-col gap-3">
                <SideRow
                  label={t('journal.side.status')}
                  value={humaniseToken(journey.status)}
                />
                <SideRow
                  label={t('journal.side.started')}
                  value={
                    formatDate(journey.startedOn, locale) ??
                    t('journal.value.notSet')
                  }
                />
                <SideRow
                  label={t('journal.side.ended')}
                  value={
                    formatDate(journey.endedOn, locale) ??
                    t('journal.value.notSet')
                  }
                />
              </dl>
            </Panel>

            {data.trips.length === 0 && !journey.canManage ? null : (
              <Panel label={t('journal.trips.label')}>
                <JourneyTrips
                  journeyId={journey.id}
                  trips={data.trips}
                  canManage={journey.canManage}
                  writes={tripLinkWrites}
                  onImported={async () => {
                    setBeforeImport(
                      new Set(data.entries.map((entry) => entry.id)),
                    )
                    await router.invalidate()
                  }}
                />
              </Panel>
            )}

            {data.moods.length === 0 ? null : (
              <Panel
                label={t('journal.moods.label')}
                count={formatNumber(data.moods.length, locale)}
              >
                <ul className="flex flex-wrap gap-2">
                  {data.moods.map((mood) => (
                    <li
                      key={mood.id}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-1 text-caption text-ink-2"
                    >
                      <span aria-hidden>{mood.emoji}</span>
                      {moodName(mood, t)}
                    </li>
                  ))}
                </ul>
              </Panel>
            )}

            {data.people.length === 0 ? null : (
              <Panel
                label={t('journal.authors.label')}
                count={t('journal.authors.count', {
                  count: data.people.length,
                  authors: formatNumber(data.people.length, locale),
                })}
              >
                <ul className="flex flex-col gap-2.5">
                  {data.people.map((person) => (
                    <li
                      key={person.userId}
                      className="flex items-center gap-2.5"
                    >
                      <Avatar name={person.name} src={person.image} size="sm" />
                      <span className="min-w-0 truncate text-caption text-ink-2">
                        {person.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </Panel>
            )}
          </aside>
        </div>
      </AppSections>

      {composing === null ? null : (
        <EntryComposer
          mode={composing === 'new' ? 'create' : 'edit'}
          initial={
            composing === 'new'
              ? {
                  // The writer's own today, not the server's: it is their diary.
                  entryDate: isoDay(new Date()),
                  entryTime: '',
                  title: '',
                  body: '',
                  moodId: '',
                }
              : {
                  entryDate: composing.entryDate,
                  // An `<input type="time">` takes `HH:MM` and ignores anything longer.
                  entryTime: composing.entryTime?.slice(0, 5) ?? '',
                  title: composing.title ?? '',
                  body: composing.body ?? '',
                  moodId: composing.mood?.id ?? '',
                }
          }
          moods={data.moods}
          entryId={composing === 'new' ? null : composing.id}
          savedPhotos={(entryId) =>
            data.entries.find((entry) => entry.id === entryId)?.photos ?? []
          }
          onSave={async (draft, entryId) => {
            if (entryId === null) {
              const created = await createJournalEntryFn({
                data: { journeyId: journey.id, ...draft },
              })
              return created.entryId
            }
            await updateJournalEntryFn({ data: { entryId, ...draft } })
            return entryId
          }}
          onUploadPhoto={async (entryId, file) => {
            const photo = await preparePhoto(file).catch(() => {
              // The browser's own words name no file and are not translated.
              throw new Error('')
            })
            const form = new FormData()
            form.set('entryId', entryId)
            form.set('width', String(photo.width))
            form.set('height', String(photo.height))
            form.set('file', photo.file)
            const result = await uploadJournalPhotoFn({ data: form })
            if (!result.ok) throw new Error(t('journal.composer.photoQuota'))
            return result.photoId
          }}
          onArrangePhotos={(entryId, photos) =>
            arrangeJournalPhotosFn({ data: { entryId, photos: [...photos] } })
          }
          onRemovePhoto={(photoId) =>
            deleteJournalPhotoFn({ data: { photoId } })
          }
          // Stored: a failing refresh must not offer to save the same entry twice.
          onStored={() => void router.invalidate()}
          onClose={() => setComposing(null)}
        />
      )}

      {deleting === null ? null : (
        <EntryDeleteDialog
          keepsPlace={deleting.keepsPlaceOnDelete}
          onDelete={async () => {
            await deleteJournalEntryFn({ data: { entryId: deleting.id } })
            await router.invalidate()
            // The button that opened the question went with the entry.
            window.setTimeout(() => newEntry.current?.focus(), 0)
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </AppFrame>
  )
}

function CoverFigure({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <dt className="mb-1 text-micro font-semibold tracking-label uppercase text-inverse-muted">
        {label}
      </dt>
      <dd className="truncate font-display text-subtitle font-bold tabular-nums text-inverse-on">
        {value}
      </dd>
    </div>
  )
}

function SideRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-label text-ink-3">{label}</dt>
      <dd className="text-label font-semibold tabular-nums text-ink">
        {value}
      </dd>
    </div>
  )
}

function EntryCard({
  entry,
  data,
  onEdit,
  onDelete,
  day,
  onMove,
}: {
  entry: JourneyEntryCard
  data: JourneyStoryPayload
  onEdit: () => void
  onDelete: () => void
  /** The ids of every entry on this one's day, this one included. */
  day: ReadonlyArray<string>
  onMove: React.ComponentProps<typeof EntryOrder>['onMove']
}) {
  const t = useTranslate()
  const locale = useLocale()
  const author = data.people.find(
    (person) => person.userId === entry.authorUserId,
  )
  const heading =
    entry.title ??
    // A place emptied by a delete has no title of its own left (#2148).
    (isAnchor(entry) ? entry.locationName : null) ??
    (entry.type === 'note'
      ? t('journal.entry.untitled')
      : humaniseToken(entry.type))
  /** What tells two entries' buttons apart when neither has a title. */
  const name = entry.title ?? formatDate(entry.entryDate, locale) ?? heading
  const canMove = data.canWrite && day.length > 1

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-edge-faint bg-surface-2/60 px-5 py-3">
        <span className="flex flex-col items-center justify-center rounded-md bg-inverse px-2.5 py-1 text-inverse-on">
          <span className="font-display text-label leading-none font-bold tabular-nums">
            {entry.entryDate.slice(8, 10)}
          </span>
          <span className="text-micro font-semibold tracking-label uppercase">
            {formatDate(entry.entryDate, locale)?.split(' ')[1] ?? ''}
          </span>
        </span>
        {/* A basis, so on a phone the chip and the buttons wrap instead of squeezing the title. */}
        <div className="min-w-0 flex-1 basis-40">
          <h2 className="truncate text-label font-semibold text-ink">
            {heading}
          </h2>
          <p className="truncate text-caption text-ink-3">
            {[
              formatDate(entry.entryDate, locale),
              formatTime(entry.entryTime),
              entry.locationName,
              author?.name,
            ]
              .filter(
                (part) => part !== null && part !== undefined && part !== '',
              )
              .join(' · ')}
          </p>
        </div>
        {entry.mood === null ? null : (
          <span
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-caption text-ink-2"
            style={{ borderColor: entry.mood.colour, borderWidth: '1px' }}
          >
            <span aria-hidden>{entry.mood.emoji}</span>
            {moodName(entry.mood, t)}
          </span>
        )}
        {canMove || entry.canEdit || entry.canDelete ? (
          <div className="ms-auto flex shrink-0 flex-wrap justify-end gap-1">
            {canMove ? (
              <EntryOrder
                name={name}
                position={day.indexOf(entry.id) + 1}
                count={day.length}
                onMove={onMove}
              />
            ) : null}
            {entry.canEdit ? (
              <IconButton
                size="sm"
                icon={<Pencil />}
                label={t('journal.entry.edit', { name })}
                onClick={onEdit}
              />
            ) : null}
            {entry.canDelete ? (
              <IconButton
                size="sm"
                icon={<Trash2 />}
                label={t('journal.entry.delete', { name })}
                onClick={onDelete}
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 p-5">
        {entry.body === null ? null : <Markdown text={entry.body} />}

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {entry.locationName === null ? null : (
            <span className="inline-flex items-center gap-1.5 text-caption text-ink-3">
              <MapPin aria-hidden className="size-3.5 text-ink-4" />
              {entry.locationName}
            </span>
          )}
          {entry.weather === null ? null : (
            <span className="inline-flex items-center gap-1.5 text-caption text-ink-3">
              <CloudSun aria-hidden className="size-3.5 text-ink-4" />
              {entry.weather}
            </span>
          )}
          {entry.temperatureCelsius === null ? null : (
            <span className="inline-flex items-center gap-1.5 text-caption tabular-nums text-ink-3">
              <Thermometer aria-hidden className="size-3.5 text-ink-4" />
              {Math.round(entry.temperatureCelsius)}°C
            </span>
          )}
          {entry.photos.length === 0 ? null : (
            <span className="inline-flex items-center gap-1.5 text-caption tabular-nums text-ink-3">
              <Camera aria-hidden className="size-3.5 text-ink-4" />
              {t('journal.entry.photos.count', {
                count: entry.photos.length,
                photos: formatNumber(entry.photos.length, locale),
              })}
            </span>
          )}
        </div>

        {entry.tags.length === 0 ? null : (
          <ul className="flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <li key={tag}>
                <Badge tone="outline" size="sm">
                  {tag}
                </Badge>
              </li>
            ))}
          </ul>
        )}

        {entry.photos.length === 0 ? null : (
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {entry.photos.map((photo) => (
              <li key={photo.id} className="min-w-0">
                <EntryPhoto id={photo.id} caption={photo.caption} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </Card>
  )
}

function StoryPending() {
  const t = useTranslate()

  return (
    <AppFrame>
      <AppSections>
        <Card variant="inverse" className="space-y-5">
          <span className="sr-only">{t('journal.story.loading')}</span>
          <Skeleton className="h-3 w-24 bg-inverse-surface" radius="sm" />
          <Skeleton className="h-12 w-3/5 bg-inverse-surface" radius="sm" />
          <Skeleton className="h-3 w-2/5 bg-inverse-surface" radius="sm" />
        </Card>
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-8">
          <div className="flex flex-col gap-5">
            {Array.from({ length: 3 }, (_, index) => (
              <Card key={index} className="space-y-3">
                <Skeleton className="h-4 w-2/5" radius="sm" />
                <Skeleton className="h-3 w-full" radius="sm" />
                <Skeleton className="h-3 w-11/12" radius="sm" />
                <Skeleton className="h-3 w-3/5" radius="sm" />
              </Card>
            ))}
          </div>
          <HeaderSkeleton />
        </div>
      </AppSections>
    </AppFrame>
  )
}
