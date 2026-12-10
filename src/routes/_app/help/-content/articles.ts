import type { HelpArticle } from './types'

/**
 * The articles in the order the contents show them. Every key is spelled as a
 * whole literal: the catalogue coverage test counts that as the key's reader.
 *
 * An article describes only what the product does today. An `anchor` is the slug
 * of the heading's English text, stored so a shared link survives translation.
 */
export const ARTICLES: ReadonlyArray<HelpArticle> = [
  {
    slug: 'getting-started',
    title: 'settings.help.article.getting-started.title',
    summary: 'settings.help.article.getting-started.summary',
    blocks: [
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.intro',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.workspace.heading',
        anchor: 'your-workspace-and-your-trips',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.workspace.body',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.workspace.switch',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.trip.heading',
        anchor: 'starting-a-trip',
      },
      {
        kind: 'steps',
        items: [
          {
            title: 'settings.help.article.getting-started.trip.open.title',
            detail: 'settings.help.article.getting-started.trip.open.detail',
          },
          {
            title: 'settings.help.article.getting-started.trip.new.title',
            detail: 'settings.help.article.getting-started.trip.new.detail',
          },
          {
            title: 'settings.help.article.getting-started.trip.create.title',
            detail: 'settings.help.article.getting-started.trip.create.detail',
          },
        ],
      },
      {
        kind: 'callout',
        tone: 'info',
        title: 'settings.help.article.getting-started.trip.undated.title',
        text: 'settings.help.article.getting-started.trip.undated.body',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.around.heading',
        anchor: 'finding-your-way-around',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.body',
      },
      {
        kind: 'list',
        ordered: false,
        items: [
          'settings.help.article.getting-started.around.trips',
          'settings.help.article.getting-started.around.vacay',
          'settings.help.article.getting-started.around.atlas',
          'settings.help.article.getting-started.around.journey',
        ],
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.tabs',
      },
      {
        kind: 'paragraph',
        text: 'settings.help.article.getting-started.around.menu',
      },

      {
        kind: 'heading',
        level: 2,
        text: 'settings.help.article.getting-started.next.heading',
        anchor: 'where-to-go-next',
      },
      {
        kind: 'link',
        to: '/trips',
        label: 'settings.help.article.getting-started.next.trips.label',
        description:
          'settings.help.article.getting-started.next.trips.description',
      },
      {
        kind: 'link',
        to: '/settings',
        label: 'settings.help.article.getting-started.next.settings.label',
        description:
          'settings.help.article.getting-started.next.settings.description',
      },
    ],
  },
]
