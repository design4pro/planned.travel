/**
 * The server-function surface for saving a list as a template. Thin wrappers over the plain
 * functions in `list-template-writes.ts`, which hold the logic and are what the tests drive.
 */
import { createServerFn } from '@tanstack/react-start'

import { appScope } from './context'
import {
  deleteListTemplate,
  deleteTemplateInput,
  renameListTemplate,
  renameTemplateInput,
  saveListAsTemplate,
  saveTemplateInput,
} from './list-template-writes'

import type {
  DeleteTemplateResult,
  RenameTemplateResult,
  SaveTemplateResult,
} from './list-template-writes'

export type { DeleteTemplateResult, RenameTemplateResult, SaveTemplateResult }

export const saveListAsTemplateFn = createServerFn({ method: 'POST' })
  .validator(saveTemplateInput)
  .handler(async ({ data }): Promise<SaveTemplateResult> => {
    const scope = await appScope()
    return saveListAsTemplate(scope, data)
  })

export const deleteListTemplateFn = createServerFn({ method: 'POST' })
  .validator(deleteTemplateInput)
  .handler(async ({ data }): Promise<DeleteTemplateResult> => {
    const scope = await appScope()
    return deleteListTemplate(scope, data)
  })

export const renameListTemplateFn = createServerFn({ method: 'POST' })
  .validator(renameTemplateInput)
  .handler(async ({ data }): Promise<RenameTemplateResult> => {
    const scope = await appScope()
    return renameListTemplate(scope, data)
  })
