import { createFileRoute, notFound } from '@tanstack/react-router'

import { findArticle, nextArticle } from './-content'
import { helpPageMeta } from './-content/page-title'
import { ArticleBody } from './-ui/article-body'
import { HelpArticlePending, HelpError } from './-ui/help-states'

export const Route = createFileRoute('/_app/help/$slug')({
  // An arbitrary string must never render an empty article.
  loader: ({ params }) => {
    if (findArticle(params.slug) === undefined) throw notFound()
  },
  head: ({ matches, params }) => {
    const article = findArticle(params.slug)
    return { meta: article ? helpPageMeta(matches, article.title) : [] }
  },
  pendingComponent: HelpArticlePending,
  errorComponent: HelpError,
  component: HelpArticlePage,
})

function HelpArticlePage() {
  const { slug } = Route.useParams()
  const article = findArticle(slug)
  if (article === undefined) return null
  return (
    <ArticleBody
      key={article.slug}
      article={article}
      next={nextArticle(article.slug)}
    />
  )
}
