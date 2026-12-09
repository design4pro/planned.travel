/**
 * Saving a list as a template, as plain functions taking an explicit tenant scope.
 *
 * They live apart from the server functions in `list-templates.ts` for the reason `stay-writes.ts`
 * gives: a client build of a server-function module keeps what it exports, so a plain function
 * exported beside a server function would drag `./context` and `cloudflare:workers` into the browser,
 * and outside a Start build a server function discards its answer, so these are what the tests drive.
 *
 * Nothing here wakes the trip's live room: a template is workspace state read when the library opens,
 * not trip state a peer renders.
 */
import { z } from 'zod'

import {
  ForbiddenError,
  NotFoundError,
  TRIP_WRITE_ROLES,
  TemplateLimitError,
  TripRoleError,
  assertTripRole,
  createTemplateFromList,
  deleteTemplate,
  hasAtLeastRole,
  isUniqueConstraintViolation,
  listTemplates,
  listTripLists,
  requireTrip,
} from '#/server/repos'

import type { TenantScope } from '#/server/repos'

/** The longest template name, shared with the dialog's `maxLength`. */
export const TEMPLATE_NAME_MAX = 120

const rowId = z.string().trim().min(1).max(64)

export const saveTemplateInput = z.strictObject({
  tripId: rowId,
  listId: rowId,
  name: z.string().trim().min(1).max(TEMPLATE_NAME_MAX),
  mode: z.enum(['new', 'copy']).default('new'),
})
export type SaveTemplateInput = z.input<typeof saveTemplateInput>

export type SaveTemplateResult =
  | {
      readonly status: 'saved'
      readonly templateId: string
      readonly name: string
    }
  | {
      readonly status: 'conflict'
      readonly name: string
      readonly suggestedName: string
    }
  | {
      readonly status: 'limit'
      readonly limit: 'templates' | 'items'
      readonly max: number
    }
  | { readonly status: 'forbidden' }

/** A name as the clash rule sees it: SQLite's unique index is case-sensitive, a traveller's eye is not. */
function fold(name: string): string {
  return name.trim().toLowerCase()
}

/**
 * The first free `<name> <n>` for `n >= 2`, cut so the whole stays within the ceiling, and trimmed
 * again after the cut so the suffix never follows a space.
 */
function suggestName(name: string, taken: ReadonlySet<string>): string {
  for (let n = 2; ; n += 1) {
    const suffix = ` ${n}`
    const candidate = `${name.slice(0, TEMPLATE_NAME_MAX - suffix.length).trim()}${suffix}`
    if (!taken.has(fold(candidate))) {
      return candidate
    }
  }
}

async function takenNames(scope: TenantScope): Promise<Set<string>> {
  return new Set((await listTemplates(scope)).map((row) => fold(row.name)))
}

export async function saveListAsTemplate(
  scope: TenantScope,
  input: SaveTemplateInput,
): Promise<SaveTemplateResult> {
  const data = saveTemplateInput.parse(input)

  await requireTrip(scope, data.tripId)
  try {
    await assertTripRole(scope, data.tripId, TRIP_WRITE_ROLES)
  } catch (error) {
    if (error instanceof TripRoleError) {
      return { status: 'forbidden' }
    }
    throw error
  }

  // The list must be on this trip: the writer below re-reads it with a workspace-only check, so
  // without this a member who can open one trip could publish a list of a private trip they cannot.
  const lists = await listTripLists(scope, data.tripId)
  if (!lists.some((list) => list.id === data.listId)) {
    throw new NotFoundError('list', data.listId)
  }

  const taken = await takenNames(scope)
  const clashes = taken.has(fold(data.name))
  if (clashes && data.mode === 'new') {
    return {
      status: 'conflict',
      name: data.name,
      suggestedName: suggestName(data.name, taken),
    }
  }
  const resolved = clashes ? suggestName(data.name, taken) : data.name

  try {
    const template = await createTemplateFromList(scope, data.listId, resolved)
    return { status: 'saved', templateId: template.id, name: template.name }
  } catch (error) {
    if (error instanceof TemplateLimitError) {
      return { status: 'limit', limit: error.limit, max: error.max }
    }
    if (isUniqueConstraintViolation(error)) {
      // A concurrent save of the same name won the index: a result, never a thrown error.
      return {
        status: 'conflict',
        name: data.name,
        suggestedName: suggestName(data.name, await takenNames(scope)),
      }
    }
    throw error
  }
}

export const deleteTemplateInput = z.strictObject({ templateId: rowId })
export type DeleteTemplateInput = z.input<typeof deleteTemplateInput>

export type DeleteTemplateResult =
  | { readonly status: 'deleted'; readonly templateId: string }
  | { readonly status: 'forbidden' }

/**
 * Deletes a template. A refusal by the author rule is a result, so the dialog can tell "you may not"
 * from "it failed". A template that is already gone, or belongs to another workspace, answers
 * `deleted`: the delete is idempotent (a colleague's earlier delete or a retry after a lost response
 * must not read as a connection problem) and one answer for both leaks nothing. The repository
 * still deletes nothing across workspaces. Any other error propagates.
 */
export async function deleteListTemplate(
  scope: TenantScope,
  input: DeleteTemplateInput,
): Promise<DeleteTemplateResult> {
  const { templateId } = deleteTemplateInput.parse(input)
  try {
    await deleteTemplate(scope, templateId)
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return { status: 'forbidden' }
    }
    if (!(error instanceof NotFoundError)) {
      throw error
    }
  }
  return { status: 'deleted', templateId }
}

/**
 * Whether the reader may delete a template: its author, or a workspace admin or owner. The same rule
 * as `deleteTemplate`'s, so the library offers Delete only where the repository would allow it; the
 * repository's refusal is the rule and a hidden button a courtesy.
 */
export function canDeleteTemplate(
  scope: TenantScope,
  template: { readonly createdBy: string | null },
): boolean {
  return (
    template.createdBy === scope.ctx.userId ||
    hasAtLeastRole(scope.ctx, 'admin')
  )
}
