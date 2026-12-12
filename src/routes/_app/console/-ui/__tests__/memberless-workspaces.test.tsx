import '#/components/ui/__tests__/test-env'

import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { I18nProvider } from '#/lib/i18n'
import { namespaceCatalogue } from '#/lib/i18n/__tests__/namespace-translate'
import Console from '#/lib/i18n/messages/en/console'
import Ui from '#/lib/i18n/messages/en/ui'
import { MemberlessWorkspaces } from '../memberless-workspaces'

import type { Catalogue } from '#/lib/i18n'

const remove = vi.hoisted(() => vi.fn(async (_: unknown) => ({})))

vi.mock('../../-server/workspaces', () => ({
  deleteMemberlessWorkspaceFn: remove,
}))

const EN: Catalogue = {
  ...namespaceCatalogue('console', Console),
  ...namespaceCatalogue('ui', Ui),
}

afterEach(cleanup)

function show(workspaces: Array<string>, canDelete = true) {
  render(
    <I18nProvider locale="en" messages={EN}>
      <MemberlessWorkspaces
        workspaces={workspaces.map((organizationId) => ({
          organizationId,
          createdAt: Date.UTC(2026, 0, 5),
          plan: null,
          status: null,
        }))}
        canDelete={canDelete}
        hasMore={false}
        onLoadMore={async () => {}}
        onDeleted={async () => {}}
      />
    </I18nProvider>,
  )
}

describe('MemberlessWorkspaces', () => {
  it('says so when there is nothing to delete', () => {
    show([])
    expect(
      screen.getByText(Console['workspaces.empty.title'] as string),
    ).toBeTruthy()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('deletes only after the id is retyped and a reference given, by keyboard', async () => {
    const user = userEvent.setup({ delay: null })
    show(['org_gone'])

    await user.tab()
    await user.keyboard('{Enter}')
    const dialog = screen.getByRole('dialog')
    expect(dialog.textContent).toContain('permanent')
    expect(dialog.textContent).toContain('files')

    const confirm = screen.getByRole('button', {
      name: Console['workspaces.delete.confirm'] as string,
    })
    const [id, reference] = screen.getAllByRole('textbox')
    await user.type(id!, 'org_gon')
    await user.type(reference!, 'TICKET-7')
    expect(confirm.hasAttribute('disabled')).toBe(true)

    await user.type(id!, 'e')
    await user.click(confirm)
    expect(remove).toHaveBeenCalledWith({
      data: {
        organizationId: 'org_gone',
        confirmOrganizationId: 'org_gone',
        requestRef: 'TICKET-7',
      },
    })
  })

  it('offers no deletion without the permission', () => {
    show(['org_gone'], false)
    expect(screen.queryByRole('button')).toBeNull()
  })
})
