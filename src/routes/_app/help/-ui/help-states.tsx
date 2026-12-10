import { Link } from '@tanstack/react-router'
import { BookOpen } from 'lucide-react'

import { AppFrame } from '#/components/layout/app-frame'
import { ErrorPanel } from '#/components/layout/error-state'
import { Button, EmptyState, Skeleton } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'

export function HelpOverviewPending() {
  const t = useTranslate()
  return (
    <div aria-busy="true" className="flex flex-col gap-3">
      <span className="sr-only">{t('ui.status.loading')}</span>
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-22" radius="lg" />
      ))}
    </div>
  )
}

export function HelpArticlePending() {
  const t = useTranslate()
  return (
    <div aria-busy="true" className="flex max-w-[68ch] flex-col gap-4">
      <span className="sr-only">{t('ui.status.loading')}</span>
      <Skeleton className="h-10 w-2/3" radius="sm" />
      {Array.from({ length: 3 }, (_, index) => (
        <Skeleton key={index} className="h-18" radius="md" />
      ))}
    </div>
  )
}

export function HelpError({ error }: { error: unknown }) {
  const t = useTranslate()
  return <ErrorPanel error={error} title={t('settings.help.error')} />
}

export function HelpNotFound() {
  const t = useTranslate()
  return (
    <AppFrame>
      <EmptyState
        data-part="help-not-found"
        variant="filled"
        size="lg"
        titleAs="h1"
        icon={<BookOpen />}
        title={t('settings.help.notFound.title')}
        description={t('settings.help.notFound.body')}
        action={
          <Button asChild variant="primary" shape="pill">
            <Link to="/help">{t('settings.help.notFound.back')}</Link>
          </Button>
        }
      />
    </AppFrame>
  )
}
