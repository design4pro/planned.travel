import { createFileRoute, redirect, useRouter } from '@tanstack/react-router'
import { useCallback, useState } from 'react'

import { ErrorPanel } from '#/components/layout/error-state'
import { readConsoleFailureDetail } from '#/components/console'
import { useTranslate } from '#/lib/i18n'
import { loadMemberlessWorkspaces } from './-server/workspaces'
import { MemberlessWorkspaces } from './-ui/memberless-workspaces'
import { RowsSkeleton } from '../-ui/scaffold'

import type { MemberlessWorkspacesPage } from './-server/workspaces'
import type { ErrorComponentProps } from '@tanstack/react-router'

/** Workspaces nobody belongs to. `admin` only (docs/ACCESS.md §2.3d). */
export const Route = createFileRoute('/_app/console/workspaces')({
  beforeLoad: ({ context }) => {
    if (!context.consoleAccess.canSeeWorkspaces) {
      throw redirect({ to: '/console' })
    }
  },
  loader: async (): Promise<MemberlessWorkspacesPage> =>
    await loadMemberlessWorkspaces({ data: { cursor: null } }),
  pendingComponent: () => <RowsSkeleton rows={5} />,
  errorComponent: WorkspacesError,
  component: WorkspacesPage,
})

function WorkspacesError({ error }: ErrorComponentProps) {
  const t = useTranslate()
  return (
    <ErrorPanel
      error={error}
      detail={readConsoleFailureDetail(error, t('console.failure.fallback'))}
      title={t('console.workspaces.error.title')}
    />
  )
}

function WorkspacesPage() {
  const first = Route.useLoaderData()
  const { canDeleteWorkspaces } = Route.useRouteContext().consoleAccess
  const router = useRouter()
  const [more, setMore] = useState<{
    from: MemberlessWorkspacesPage
    pages: Array<MemberlessWorkspacesPage>
  }>({ from: first, pages: [] })
  // A reloaded first page drops the later ones: their cursor belonged to the old list.
  const pages = more.from === first ? more.pages : []
  const last = pages.at(-1) ?? first

  const loadMore = useCallback(async () => {
    if (!last.nextCursor) return
    const next = await loadMemberlessWorkspaces({
      data: { cursor: last.nextCursor },
    })
    setMore({ from: first, pages: [...pages, next] })
  }, [first, last, pages])

  return (
    <MemberlessWorkspaces
      workspaces={[first, ...pages].flatMap((page) => page.workspaces)}
      canDelete={canDeleteWorkspaces}
      hasMore={last.nextCursor !== null}
      onLoadMore={loadMore}
      onDeleted={async () => {
        await router.invalidate()
      }}
    />
  )
}
