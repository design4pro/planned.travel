/**
 * What the server-rendered auth forms do before React has hydrated them. `onSubmit` is not attached
 * yet, so the browser submits them itself: without `method="post"` that is a GET with the password,
 * the one-time code or the email address in the query string. The markup under test is therefore the server's.
 */
import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'

import { I18nProvider } from '#/lib/i18n'
import Auth from '#/lib/i18n/messages/en/auth'
import Ui from '#/lib/i18n/messages/en/ui'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import { Route as ForgotPasswordRoute } from '../../forgot-password'
import { Route as LoginRoute } from '../../login'
import { Route as RegisterRoute } from '../../register'
import { Route as ResetPasswordRoute } from '../../reset-password'
import { Route as TwoFactorRoute } from '../../two-factor'
import { Route as VerifyEmailRoute } from '../../verify-email'

import type { Catalogue } from '#/lib/i18n'
import type { ComponentType, ReactNode } from 'react'

const EN: Catalogue = {
  ...namespaceCatalogue('auth', Auth),
  ...namespaceCatalogue('ui', Ui),
}

vi.mock('#/components/layout/visitor-language-switcher', () => ({
  VisitorLanguageSwitcher: () => null,
}))
vi.mock('@tanstack/react-router', async (importOriginal) => ({
  useHydrated: (await importOriginal<{ useHydrated: () => boolean }>())
    .useHydrated,
  createFileRoute: () => (options: object) => ({
    options,
    useSearch: () => ({ token: 'reset-token' }),
    useLoaderData: () => ({ signedIn: false, verified: false, email: null }),
    useRouteContext: () => ({
      config: { socialProviders: [], signedIn: false, email: null },
    }),
  }),
  redirect: vi.fn(),
  Link: ({
    to,
    search: _search,
    children,
    ...rest
  }: {
    to: string
    search?: unknown
    children?: ReactNode
  }) => (
    <a href={to} {...rest}>
      {children}
    </a>
  ),
}))
vi.mock('../../-server/config', () => ({
  loadAuthConfig: vi.fn(),
  loadVerificationState: vi.fn(),
}))

afterEach(cleanup)

function page(route: unknown) {
  const Page = (route as { options: { component: ComponentType } }).options
    .component
  return (
    <I18nProvider locale="en" messages={EN}>
      <Page />
    </I18nProvider>
  )
}

function expectPost(root: HTMLElement): HTMLButtonElement {
  const form = root.querySelector('form')
  expect(form?.getAttribute('method')).toBe('post')
  const submit = form?.querySelector<HTMLButtonElement>('button[type="submit"]')
  if (!submit) throw new Error('the form has no submit button')
  return submit
}

describe.each([
  ['login', LoginRoute],
  ['register', RegisterRoute],
  ['reset-password', ResetPasswordRoute],
  ['two-factor', TwoFactorRoute],
  ['forgot-password', ForgotPasswordRoute],
  ['verify-email', VerifyEmailRoute],
])('%s before and after hydration', (_name, route) => {
  it('is server-rendered as a POST that cannot be submitted yet', () => {
    const server = document.createElement('div')
    server.innerHTML = renderToString(page(route))
    expect(expectPost(server).disabled).toBe(true)
  })

  it('can be submitted once React is running', () => {
    const { container } = render(page(route))
    expect(expectPost(container).disabled).toBe(false)
  })
})

describe('two-factor: the backup-code form', () => {
  it('is a POST too', async () => {
    const { container } = render(page(TwoFactorRoute))
    await userEvent.setup().click(
      screen.getByRole('tab', {
        name: Auth['twoFactor.backup.tab'] as string,
      }),
    )
    expectPost(container)
  })
})
