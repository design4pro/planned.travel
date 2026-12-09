/**
 * The server-function surface for saving a list as a template. Thin wrappers over the plain
 * functions in `list-template-writes.ts`, which hold the logic and are what the tests drive.
 */
import { createServerFn } from '@tanstack/react-start'

import { appScope } from './context'
import { saveListAsTemplate, saveTemplateInput } from './list-template-writes'

import type { SaveTemplateResult } from './list-template-writes'

export type { SaveTemplateResult }

export const saveListAsTemplateFn = createServerFn({ method: 'POST' })
  .validator(saveTemplateInput)
  .handler(async ({ data }): Promise<SaveTemplateResult> => {
    const scope = await appScope()
    return saveListAsTemplate(scope, data)
  })
