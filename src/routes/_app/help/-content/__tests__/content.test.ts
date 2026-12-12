import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

import Settings from '#/lib/i18n/messages/en/settings'
import {
  ARTICLES,
  anchorFor,
  filterByTitle,
  findArticle,
  foldForSearch,
  nextArticle,
} from '..'

import type { HelpArticle, HelpBlock, HelpKey } from '..'

const messages = Settings as Record<string, unknown>
const english = (key: HelpKey): unknown =>
  messages[key.slice('settings.'.length)]

function keysOf(block: HelpBlock): Array<HelpKey> {
  switch (block.kind) {
    case 'paragraph':
    case 'heading':
      return [block.text]
    case 'list':
      return [...block.items]
    case 'steps':
      return block.items.flatMap((item) => [item.title, item.detail])
    case 'callout':
      return [block.title, block.text]
    case 'shortcut':
      return [block.description]
    case 'link':
      return [block.label, block.description]
  }
}

const headings = (article: HelpArticle) =>
  article.blocks.filter((block) => block.kind === 'heading')

describe('the handbook contents', () => {
  it('lists each slug once and finds every article by it', () => {
    const slugs = ARTICLES.map((article) => article.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const article of ARTICLES) {
      expect(findArticle(article.slug)).toBe(article)
    }
    expect(findArticle('nope')).toBeUndefined()
  })

  it('names the article that follows, and none after the last', () => {
    const [first] = ARTICLES
    const two = [first!, { ...first!, slug: 'second' as never }]
    expect(nextArticle(first!.slug, two)).toBe(two[1])
    expect(nextArticle('second', two)).toBeUndefined()
    expect(nextArticle('nope', two)).toBeUndefined()
  })

  it.each(ARTICLES)('$slug has content and a sound outline', (article) => {
    expect(article.blocks.length).toBeGreaterThan(0)
    const levels = headings(article).map((heading) => heading.level)
    expect(levels[0]).toBe(2)
    const anchors = headings(article).map((heading) => heading.anchor)
    expect(new Set(anchors).size).toBe(anchors.length)
  })

  it.each(ARTICLES)('$slug derives each anchor from its English', (article) => {
    for (const heading of headings(article)) {
      expect(heading.anchor).toBe(anchorFor(english(heading.text) as string))
    }
  })

  it.each(ARTICLES)(
    '$slug links only to what exists in the handbook',
    (article) => {
      for (const block of article.blocks) {
        if (block.kind !== 'link' || typeof block.to === 'string') continue
        const target = findArticle(block.to.article)
        expect(target).toBeDefined()
        if (block.to.anchor !== undefined) {
          expect(headings(target!).map((h) => h.anchor)).toContain(
            block.to.anchor,
          )
        }
      }
    },
  )

  it.each(ARTICLES)(
    '$slug names only messages that say something',
    (article) => {
      const keys = [
        article.title,
        article.summary,
        ...article.blocks.flatMap(keysOf),
      ]
      for (const key of keys) {
        expect(english(key), key).toBeTruthy()
      }
    },
  )

  it('leaves no handbook message without a reader', () => {
    const root = join(process.cwd(), 'src')
    const source = (readdirSync(root, { recursive: true }) as Array<string>)
      .filter(
        (path) =>
          /\.tsx?$/.test(path) &&
          !path.includes('__tests__') &&
          !path.includes(join('i18n', 'messages')),
      )
      .map((path) => readFileSync(join(root, path), 'utf8'))
      .join('\n')
    const unread = Object.keys(Settings)
      .filter((key) => key.startsWith('help.'))
      .filter((key) => !source.includes(`'settings.${key}'`))
    expect(unread).toEqual([])
  })
})

describe('searching by title', () => {
  const titles: Record<string, string> = {
    a: 'Über die Reise',
    b: 'İstanbul',
    c: 'التَّخطيط للرحلة',
  }
  const articles = Object.keys(titles).map(
    (slug) => ({ ...ARTICLES[0]!, slug: slug as never }) as HelpArticle,
  )
  const find = (query: string, locale: 'de' | 'tr' | 'ar' | 'en') =>
    filterByTitle(articles, query, locale, (a) => titles[a.slug]!).map(
      (a) => a.slug as string,
    )

  it('ignores case and diacritics', () => {
    expect(find('uber', 'de')).toEqual(['a'])
    expect(find('ÜBER', 'de')).toEqual(['a'])
    expect(find('istanbul', 'en')).toEqual(['b'])
    expect(find('التخطيط', 'ar')).toEqual(['c'])
  })

  it("follows the locale's own lower case", () => {
    expect(foldForSearch('I', 'tr')).toBe('ı')
    expect(foldForSearch('İ', 'tr')).toBe('i')
    expect(find('İSTANBUL', 'tr')).toEqual(['b'])
  })

  it('treats a blank query as no filter and can match nothing', () => {
    expect(find('   ', 'en')).toEqual(['a', 'b', 'c'])
    expect(find('zzz', 'en')).toEqual([])
  })
})
