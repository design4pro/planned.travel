/**
 * A switch started while a route is still loading: the Back or Forward the reader just made has
 * not reached its loader yet, so the call that loader makes would be cancelled by the switch and
 * rendered - and logged - as that screen's error.
 */
import { afterEach, expect, it, vi } from 'vitest'
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'

import { useWorkspaceSwitch } from '#/components/layout/workspace-switcher'
import { I18nProvider } from '#/lib/i18n'
import { readWorkspaceShell } from '../room-refresh'
import {
  resetWorkspaceClaim,
  workspaceResyncToken,
  workspaceSwitchFetch,
} from '../workspace-claim-store'

type Handler = (ctx: {
  fetch?: typeof globalThis.fetch
  next: () => Promise<unknown>
}) => Promise<unknown>
vi.mock('@tanstack/react-start', () => ({
  createMiddleware: () => ({ client: (handler: Handler) => handler }),
}))

const setActive = vi.hoisted(() => vi.fn())
vi.mock('#/lib/auth/client', () => ({
  authClient: { organization: { setActive } },
  toAuthFailure: vi.fn(),
  thrownToAuthFailure: vi.fn(),
}))

afterEach(() => {
  cleanup()
  resetWorkspaceClaim()
  vi.restoreAllMocks()
})

function deferred() {
  let release = () => {}
  const promise = new Promise<void>((resolve) => {
    release = resolve
  })
  return { promise, release: () => release() }
}

it.each([
  ['a screen the router has cached', true],
  ['a screen read for the first time', false],
])(
  'waits for %s to finish loading before it takes the tab',
  async (_, cached) => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { workspaceClaimMiddleware } =
      await import('../workspace-claim-middleware')
    const call = workspaceClaimMiddleware as unknown as Handler
    let session = 'org_a'
    let held: ReturnType<typeof deferred> | undefined
    let shellReads = 0
    let auditReads = 0
    // The activation is a network round trip, long enough for the router to publish a failure.
    const activation = deferred()
    setActive.mockImplementation(async () => {
      await activation.promise
      session = 'org_b'
      return { error: null }
    })

    function Frame() {
      const { switchTo } = useWorkspaceSwitch({
        activeId: 'org_a',
        organizations: [{ id: 'org_b', name: 'B', slug: 'b' }],
        onSettled: () => {},
      })
      return (
        <>
          <button onClick={() => switchTo('org_b')}>Switch</button>
          <Outlet />
        </>
      )
    }
    const root = createRootRoute({ component: Outlet })
    const app = createRoute({
      getParentRoute: () => root,
      id: '_app',
      component: Frame,
      beforeLoad: async ({ abortController, preload }) => {
        const shell = await readWorkspaceShell(
          abortController,
          preload,
          async (_preserve, fetch) => {
            await call({
              fetch,
              next: async () => {
                shellReads += 1
                await held?.promise
              },
            })
            return { session: { organization: { id: session } } }
          },
        )
        return {
          shell,
          workspaceTransition: workspaceResyncToken(abortController),
        }
      },
    })
    const audit = createRoute({
      getParentRoute: () => app,
      path: 'audit',
      loader: async () => {
        await call({ next: async () => (auditReads += 1) })
      },
      component: () => <h1>Audit</h1>,
      errorComponent: () => <h1>Audit failed</h1>,
    })
    const dashboard = createRoute({
      getParentRoute: () => app,
      path: 'dashboard',
      loader: async ({ context }) => {
        await call({
          fetch: workspaceSwitchFetch(context.workspaceTransition),
          next: async () => 'dashboard',
        })
      },
      component: () => <h1>Dashboard</h1>,
    })
    const members = createRoute({
      getParentRoute: () => app,
      path: 'members',
      component: () => <h1>Members</h1>,
    })
    const router = createRouter({
      routeTree: root.addChildren([
        app.addChildren([audit, dashboard, members]),
      ]),
      history: createMemoryHistory({
        initialEntries: [cached ? '/audit' : '/members'],
      }),
    })
    await router.load()
    render(
      <I18nProvider locale="en" messages={{}}>
        <RouterProvider router={router} />
      </I18nProvider>,
    )
    await screen.findByRole('button', { name: 'Switch' })
    if (cached) {
      act(() => router.history.push('/members'))
      await screen.findByRole('heading', { name: 'Members' })
    }
    const readsBefore = auditReads

    held = deferred()
    const started = shellReads
    act(() => router.history.push('/audit'))
    await waitFor(() => expect(shellReads).toBe(started + 1))
    fireEvent.click(screen.getByRole('button', { name: 'Switch' }))
    const inFlight = held
    held = undefined
    await act(async () => inFlight.release())

    await waitFor(() => expect(setActive).toHaveBeenCalled())
    await act(() => new Promise((resolve) => setTimeout(resolve, 20)))
    expect(logged.mock.calls).toEqual([])
    await act(async () => activation.release())
    await screen.findByRole('heading', { name: 'Dashboard' })
    expect(auditReads).toBe(readsBefore + 1)
  },
)
