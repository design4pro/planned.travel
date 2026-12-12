import { render } from '@testing-library/react'
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Settings from '#/lib/i18n/messages/en/settings'
import Shell from '#/lib/i18n/messages/en/shell'
import Ui from '#/lib/i18n/messages/en/ui'

import type { ReactNode } from 'react'

/** A router with the handbook's two paths, rendering whatever the test gives. */
export function renderHandbook(
  page: (slug: string | undefined) => ReactNode,
  path = '/help/getting-started',
) {
  const root = createRootRoute({ component: Outlet })
  const index = createRoute({
    getParentRoute: () => root,
    path: '/help',
    component: () => page(undefined),
  })
  const article = createRoute({
    getParentRoute: () => root,
    path: '/help/$slug',
    component: function Article() {
      return page((article.useParams() as { slug: string }).slug)
    },
  })
  const router = createRouter({
    routeTree: root.addChildren([index, article]),
    history: createMemoryHistory({ initialEntries: [path] }),
    isServer: false,
  })
  return {
    router,
    ...render(
      <I18nProvider
        locale="en"
        messages={{
          ...namespaceCatalogue('settings', Settings),
          ...namespaceCatalogue('shell', Shell),
          ...namespaceCatalogue('ui', Ui),
        }}
      >
        <RouterProvider router={router} />
      </I18nProvider>,
    ),
  }
}
