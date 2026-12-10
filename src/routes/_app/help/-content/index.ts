import { ARTICLES } from './articles'

import type { Locale } from '#/lib/i18n'
import type { HelpArticle } from './types'

export { ARTICLES }
export type * from './types'

export function findArticle(slug: string): HelpArticle | undefined {
  return ARTICLES.find((article) => article.slug === slug)
}

/** The article that follows in contents order, when one does. */
export function nextArticle(
  slug: string,
  articles: ReadonlyArray<HelpArticle> = ARTICLES,
): HelpArticle | undefined {
  const index = articles.findIndex((article) => article.slug === slug)
  return index === -1 ? undefined : articles[index + 1]
}

/** A heading's URL fragment, derived from its English text. */
export function anchorFor(english: string): string {
  return english
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/** Lower-cased the way the locale does it, with combining marks removed. */
export function foldForSearch(text: string, locale: Locale): string {
  return text.toLocaleLowerCase(locale).normalize('NFD').replace(/\p{M}/gu, '')
}

/** The articles whose rendered title contains the query. Blank matches all. */
export function filterByTitle(
  articles: ReadonlyArray<HelpArticle>,
  query: string,
  locale: Locale,
  titleOf: (article: HelpArticle) => string,
): ReadonlyArray<HelpArticle> {
  const needle = foldForSearch(query.trim(), locale)
  if (needle === '') return articles
  return articles.filter((article) =>
    foldForSearch(titleOf(article), locale).includes(needle),
  )
}
