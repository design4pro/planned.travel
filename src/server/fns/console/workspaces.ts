/**
 * The memberless-workspace screen's server surface: a read-only list, and one deletion at a time.
 *
 * Both start at `openConsoleCall`, `workspace:list` and `workspace:delete`. Nothing here builds a
 * tenant scope and nothing here deletes: the deletion is recorded in the workspace-deletion ledger
 * and handed to the shared driver over the queue, keyed by that row. The driver re-checks the
 * members, invitations and subscription at run time and writes the `platform.workspace.deleted` row.
 */
import { z } from 'zod'
import {
  admitMemberlessWorkspaceDeletion,
  listMemberlessWorkspaces,
  memberlessWorkspaceCursor,
} from '#/server/catalog/memberless-workspaces'
import { enqueueTask, SYSTEM_ORG_ID } from '#/server/queue/jobs'
import { countWorkspaceObjects } from '#/server/storage/workspace-objects'
import { platformDb, workspaceDeletionBindings } from './bindings'
import { openConsoleCall } from './context'
import { ConsoleActionError } from './errors'
import type { MemberlessDeletionRefusal } from '#/server/catalog/memberless-workspaces'
import type { ConsoleRefusalCode } from './errors'

export const memberlessWorkspacesInput = z.strictObject({
  cursor: memberlessWorkspaceCursor.nullable(),
})
export type MemberlessWorkspacesInput = z.infer<
  typeof memberlessWorkspacesInput
>

export async function readMemberlessWorkspaces(
  input: MemberlessWorkspacesInput,
) {
  await openConsoleCall({ workspace: ['list'] })
  const { cursor } = memberlessWorkspacesInput.parse(input)
  return listMemberlessWorkspaces(platformDb(), cursor)
}
export type MemberlessWorkspacesPage = Awaited<
  ReturnType<typeof readMemberlessWorkspaces>
>

const organizationId = z
  .string()
  .trim()
  .regex(/^[A-Za-z0-9_-]{1,64}$/)

export const deleteMemberlessWorkspaceInput = z
  .strictObject({
    organizationId,
    confirmOrganizationId: organizationId,
    /** Never personal data; an address is the one shape of it that can be refused mechanically. */
    requestRef: z
      .string()
      .trim()
      .min(1)
      .max(280)
      .refine((value) => !value.includes('@'), {
        message: 'A request reference never holds an email address.',
      }),
  })
  .refine((input) => input.organizationId === input.confirmOrganizationId, {
    path: ['confirmOrganizationId'],
    message: 'The typed id does not match the workspace.',
  })
export type DeleteMemberlessWorkspaceInput = z.infer<
  typeof deleteMemberlessWorkspaceInput
>

const REFUSALS: Record<
  MemberlessDeletionRefusal,
  { code: ConsoleRefusalCode; message: (id: string) => string }
> = {
  'not-found': {
    code: 'target-not-found',
    message: (id) => `Workspace ${id} no longer exists.`,
  },
  'has-members': {
    code: 'workspace-has-members',
    message: (id) =>
      `Workspace ${id} has a member, so it is not memberless. Nothing was deleted.`,
  },
  'pending-invitation': {
    code: 'workspace-invited',
    message: (id) =>
      `Workspace ${id} has an invitation that can still be accepted. Nothing was deleted - try again once it expires.`,
  },
  'live-subscription': {
    code: 'workspace-live-subscription',
    message: (id) =>
      `Workspace ${id} has a live paid subscription. Nothing was deleted, cancelled or refunded.`,
  },
  'already-deleting': {
    code: 'workspace-already-deleting',
    message: (id) => `Another deletion of workspace ${id} is already running.`,
  },
}

export async function deleteMemberlessWorkspace(
  input: DeleteMemberlessWorkspaceInput,
): Promise<{ deletionId: string }> {
  const call = await openConsoleCall({ workspace: ['delete'] })
  const values = deleteMemberlessWorkspaceInput.parse(input)
  const bindings = workspaceDeletionBindings()
  // The same release latch as the owner's deletion (docs/DEPLOY.md): no producer before it opens.
  if (!bindings.activated) {
    throw new ConsoleActionError(
      'workspace-deletion-inactive',
      'Workspace deletion is not switched on yet. Nothing was deleted.',
    )
  }

  const admission = await admitMemberlessWorkspaceDeletion(platformDb(), {
    organizationId: values.organizationId,
    operatorUserId: call.session.user.id,
    operatorRole: call.actor.role,
    requestRef: values.requestRef,
    objects: await countWorkspaceObjects(bindings.files, values.organizationId),
  })
  if (!admission.ok) {
    const refusal = REFUSALS[admission.reason]
    throw new ConsoleActionError(
      refusal.code,
      refusal.message(values.organizationId),
    )
  }

  // If this send fails the recorded row stays: the cron picks it up, and so does a second press.
  await enqueueTask(bindings.tasks, {
    kind: 'workspace-deletion',
    orgId: SYSTEM_ORG_ID,
    payload: { deletionId: admission.deletionId },
    id: `workspace-deletion:${admission.deletionId}:${crypto.randomUUID()}`,
  })
  call.logger.info('console workspace deletion requested', {
    entityId: values.organizationId,
    deletionId: admission.deletionId,
    actorUserId: call.actor.userId,
  })
  return { deletionId: admission.deletionId }
}
