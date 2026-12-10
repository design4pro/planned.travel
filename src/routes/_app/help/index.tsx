import { Link, createFileRoute } from '@tanstack/react-router'

import { Card } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { helpPageMeta } from './-content/page-title'
import { HelpNoMatch, useHelpFilter } from './-ui/help-sidebar'
import { HelpError, HelpOverviewPending } from './-ui/help-states'

export const Route = createFileRoute('/_app/help/')({
  head: ({ matches }) => ({
    meta: helpPageMeta(matches, 'settings.help.title'),
  }),
  pendingComponent: HelpOverviewPending,
  errorComponent: HelpError,
  component: HelpOverview,
})

function HelpOverview() {
  const t = useTranslate()
  const { matches } = useHelpFilter()

  if (matches.length === 0) return <HelpNoMatch />

  return (
    <ul className="flex flex-col gap-3" data-part="help-overview">
      {matches.map((article) => (
        <li key={article.slug}>
          <Card
            padding="none"
            className="transition-colors duration-base ease-out-quint hover:bg-surface-2 active:bg-surface-inset"
          >
            <Link
              to="/help/$slug"
              params={{ slug: article.slug }}
              className="block rounded-lg p-5 focus-ring"
            >
              <h2 className="font-display text-subtitle text-ink">
                {t(article.title)}
              </h2>
              <p className="mt-1 text-label text-ink-3">{t(article.summary)}</p>
            </Link>
          </Card>
        </li>
      ))}
    </ul>
  )
}
