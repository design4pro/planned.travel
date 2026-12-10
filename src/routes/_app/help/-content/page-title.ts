import { createTranslator } from '#/lib/i18n'

import type { Catalogue, Locale } from '#/lib/i18n'
import type { HelpKey } from './types'

/**
 * The document title in the reader's language, from the catalogue the root
 * loader already holds. No meta at all when that loader had nothing to give.
 */
export function helpPageMeta(
  matches: ReadonlyArray<{ loaderData?: unknown }>,
  key: HelpKey | 'settings.help.title',
): Array<{ title: string }> {
  const root = matches[0]?.loaderData as
    { locale: Locale; messages: Partial<Catalogue> } | undefined
  if (root?.messages[key] === undefined) return []
  const t = createTranslator(root.locale, root.messages as Catalogue)
  return [{ title: `${t(key)} · planned.travel` }]
}
