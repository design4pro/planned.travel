/** A forwarder: `#/server/fns/console/workspaces` owns the guard, the query and the deletion. */
import { createServerFn } from '@tanstack/react-start'

import {
  deleteMemberlessWorkspace,
  deleteMemberlessWorkspaceInput,
  memberlessWorkspacesInput,
  readMemberlessWorkspaces,
} from '#/server/fns/console/workspaces'

import type { MemberlessWorkspacesPage } from '#/server/fns/console/workspaces'

export type { MemberlessWorkspacesPage }

export const loadMemberlessWorkspaces = createServerFn({ method: 'GET' })
  .inputValidator((input: unknown) => memberlessWorkspacesInput.parse(input))
  .handler(async ({ data }): Promise<MemberlessWorkspacesPage> =>
    readMemberlessWorkspaces(data),
  )

export const deleteMemberlessWorkspaceFn = createServerFn({ method: 'POST' })
  .inputValidator((input: unknown) =>
    deleteMemberlessWorkspaceInput.parse(input),
  )
  .handler(async ({ data }) => deleteMemberlessWorkspace(data))
