import type { ComponentProps } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import type { ErrorComponentProps } from '@tanstack/react-router'
import { Bookmark, Globe, Lock, MapPin } from 'lucide-react'

import { sharingOf } from '#/lib/collections/sharing'
import { useLocale, useTranslate } from '#/lib/i18n'
import { useCountryNames } from '#/lib/atlas/country-names-context'
import { NewCollectionDialog as CollectionDialog } from '#/components/collections'
import { AppFrame, AppSections } from '#/components/layout/app-frame'
import { ErrorPanel } from '#/components/layout/error-state'
import { PageHeader } from '#/components/layout/page-header'
import { Badge, Card, EmptyState } from '#/components/ui'
import { paintFor } from '#/lib/swatches'
import { createCollectionFn, loadCollections } from '../-server/library'
import { countryFlag, formatNumber } from '../-lib/format'
import { CardsSkeleton, HeaderSkeleton, Panel } from '../-ui/scaffold'

export const Route = createFileRoute('/_app/collections/')({
  loader: () => loadCollections(),
  pendingComponent: CollectionsPending,
  errorComponent: CollectionsError,
  component: CollectionsPage,
})

const createCollection = (
  input: Parameters<typeof createCollectionFn>[0]['data'],
) => createCollectionFn({ data: input })

function NewCollectionDialog(
  props: Omit<ComponentProps<typeof CollectionDialog>, 'create'>,
) {
  return <CollectionDialog {...props} create={createCollection} />
}

function CollectionsPage() {
  const locale = useLocale()
  const t = useTranslate()
  const names = useCountryNames()
  const data = Route.useLoaderData()
  const saved = data.collections.reduce(
    (total, row) => total + row.placeCount,
    0,
  )

  return (
    <AppFrame>
      <AppSections>
        <PageHeader
          eyebrow={t('modules.collections.index.eyebrow')}
          title={t('modules.collections.index.title')}
          description={
            data.collections.length === 0
              ? t('modules.collections.index.intro')
              : [
                  t('modules.collections.index.collectionCount', {
                    count: data.collections.length,
                  }),
                  t('modules.collections.index.savedPlaceCount', {
                    count: saved,
                  }),
                ].join(' · ')
          }
          actions={<NewCollectionDialog />}
        />

        {data.collections.length === 0 ? (
          <Card variant="dashed" padding="none">
            <EmptyState
              size="lg"
              tone="brand"
              icon={<Bookmark />}
              title={t('modules.collections.index.emptyTitle')}
              description={t('modules.collections.index.emptyBody')}
              action={<NewCollectionDialog size="md" />}
            />
          </Card>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-8">
            <ul className="grid min-w-0 gap-4 sm:grid-cols-2">
              {data.collections.map((collection) => (
                <li key={collection.id} className="min-w-0">
                  <Card
                    asChild
                    interactive
                    padding="none"
                    className="h-full overflow-hidden"
                  >
                    <Link
                      to="/collections/$collectionId"
                      params={{ collectionId: collection.id }}
                      className="flex h-full flex-col focus-ring"
                    >
                      {/* Through `paintFor`, not the stored hex: the colour is
                          a choice from the palette, and the palette's whole
                          point is that a chosen colour follows the theme the way
                          every other surface does. Painting the record paints a
                          light-theme value onto a dark card. */}
                      <span
                        aria-hidden
                        className="h-1.5 w-full shrink-0"
                        style={{ backgroundColor: paintFor(collection.colour) }}
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-2 p-5">
                        <h2 className="min-w-0 truncate font-display text-subtitle font-bold tracking-tight text-ink">
                          {collection.name}
                        </h2>
                        {collection.description === null ? null : (
                          <p className="line-clamp-2 text-caption leading-relaxed text-ink-3">
                            {collection.description}
                          </p>
                        )}
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                          <p className="inline-flex items-center gap-1.5 text-caption text-ink-3">
                            <MapPin
                              aria-hidden
                              className="size-3.5 text-ink-4"
                            />
                            <span className="tabular-nums">
                              {t('modules.collections.index.placeCount', {
                                count: collection.placeCount,
                              })}
                            </span>
                          </p>
                          {sharingOf(collection.visibility) === 'private' ? (
                            <Badge tone="outline" icon={<Lock aria-hidden />}>
                              {t('modules.collections.sharing.onlyYou')}
                            </Badge>
                          ) : null}
                        </div>
                      </div>
                    </Link>
                  </Card>
                </li>
              ))}
            </ul>

            <aside className="min-w-0">
              <Panel
                label={t('modules.collections.index.countriesTitle')}
                count={
                  data.byCountry.length === 0
                    ? undefined
                    : formatNumber(data.byCountry.length, locale)
                }
                flush
              >
                {data.byCountry.length === 0 ? (
                  <div className="px-5 py-8">
                    <EmptyState
                      size="sm"
                      icon={<Globe />}
                      title={t('modules.collections.index.noCountriesTitle')}
                      description={t(
                        'modules.collections.index.noCountriesBody',
                      )}
                    />
                  </div>
                ) : (
                  <ul>
                    {data.byCountry.map((row) => (
                      <li
                        key={row.countryCode}
                        className="flex items-center gap-3 px-5 py-2.5 not-last:border-b not-last:border-edge-faint"
                      >
                        <span
                          aria-hidden
                          className="w-6 shrink-0 text-center text-label"
                        >
                          {countryFlag(row.countryCode)}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-caption text-ink">
                          {names.name(row.countryCode)}
                        </span>
                        <span className="shrink-0 text-caption tabular-nums text-ink-4">
                          {formatNumber(row.value, locale)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Panel>
            </aside>
          </div>
        )}
      </AppSections>
    </AppFrame>
  )
}

function CollectionsPending() {
  return (
    <AppFrame>
      <AppSections>
        <HeaderSkeleton />
        <CardsSkeleton cards={4} />
      </AppSections>
    </AppFrame>
  )
}

function CollectionsError({ error }: ErrorComponentProps) {
  const t = useTranslate()
  return (
    <AppFrame>
      <ErrorPanel
        error={error}
        title={t('modules.collections.index.loadErrorTitle')}
      />
    </AppFrame>
  )
}
