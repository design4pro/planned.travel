import { Outlet, createFileRoute, useParams } from '@tanstack/react-router'

import { AppFrame } from '#/components/layout/app-frame'
import { HelpShell } from './-ui/help-sidebar'
import { HelpNotFound } from './-ui/help-states'

/**
 * The handbook: the contents beside one page of it. The articles are modules, so
 * there is no loader and no tenant data here.
 */
export const Route = createFileRoute('/_app/help')({
  notFoundComponent: HelpNotFound,
  component: HelpLayout,
})

function HelpLayout() {
  const { slug } = useParams({ strict: false })
  return (
    <AppFrame>
      <HelpShell slug={slug}>
        <Outlet />
      </HelpShell>
    </AppFrame>
  )
}
