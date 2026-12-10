import { Fragment, useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from '@tanstack/react-router'
import { ArrowRight, Check, Link2 } from 'lucide-react'

import { Alert, Card, Kbd } from '#/components/ui'
import { cn } from '#/lib/cn'
import { useTranslate } from '#/lib/i18n'

import type { MouseEvent, ReactNode } from 'react'
import type { HelpArticle, HelpBlock } from '../-content'

const COPIED_MS = 2000

/**
 * Everything focusable in an article stops below the sticky chrome, so neither a
 * deep link nor Shift+Tab parks it underneath.
 */
const CLEARS_CHROME =
  'scroll-mt-[calc(var(--nav-h)+var(--impersonation-h)+var(--help-contents-h,0rem)+0.75rem)]'

type Heading = Extract<HelpBlock, { kind: 'heading' }>

function SectionHeading({
  block,
  copied,
  onCopy,
}: {
  block: Heading
  copied: boolean
  onCopy: (event: MouseEvent, anchor: string) => void
}) {
  const t = useTranslate()
  const text = t(block.text)
  const Tag = block.level === 2 ? 'h2' : 'h3'
  const Icon = copied ? Check : Link2

  return (
    <div className="group flex items-center gap-2 pt-2">
      <Tag
        id={block.anchor}
        tabIndex={-1}
        className={cn(
          'rounded-sm font-display text-ink focus-ring',
          block.level === 2 ? 'text-title' : 'text-subtitle',
          CLEARS_CHROME,
        )}
      >
        {text}
      </Tag>
      {/* Beside the heading, so a list of headings reads only the heading. */}
      <a
        href={`#${block.anchor}`}
        data-part={`help-anchor-${block.anchor}`}
        aria-label={t('settings.help.anchor.copy', { section: text })}
        onClick={(event) => onCopy(event, block.anchor)}
        className={cn(
          'inline-flex size-7 shrink-0 items-center justify-center rounded-md text-ink-4 focus-ring',
          'transition-[opacity,background-color,color] duration-base ease-out-quint',
          'hover:bg-surface-2 hover:text-ink active:bg-surface-inset',
          // Hidden at rest only where there is a pointer to reveal it with.
          'lg:[@media(hover:hover)]:opacity-0 group-hover:!opacity-100 focus-visible:!opacity-100',
          copied && '!opacity-100 text-success',
          CLEARS_CHROME,
        )}
      >
        <Icon aria-hidden className="size-4" />
      </a>
    </div>
  )
}

function Block({ block }: { block: Exclude<HelpBlock, Heading> }) {
  const t = useTranslate()

  switch (block.kind) {
    case 'paragraph':
      return <p className="leading-relaxed text-ink-2">{t(block.text)}</p>
    case 'list': {
      const Tag = block.ordered ? 'ol' : 'ul'
      return (
        <Tag
          className={cn(
            'flex flex-col gap-2 ps-5 leading-relaxed text-ink-2 marker:text-ink-4',
            block.ordered ? 'list-decimal' : 'list-disc',
          )}
        >
          {block.items.map((item) => (
            <li key={item}>{t(item)}</li>
          ))}
        </Tag>
      )
    }
    case 'steps':
      return (
        <ol className="flex flex-col gap-4">
          {block.items.map((item, index) => (
            <li key={item.title} className="flex gap-3">
              <span
                aria-hidden
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-subtle text-label font-semibold text-brand tabular-nums"
              >
                {index + 1}
              </span>
              <span className="min-w-0">
                <span className="block font-semibold text-ink">
                  {t(item.title)}
                </span>
                <span className="block leading-relaxed text-ink-2">
                  {t(item.detail)}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )
    case 'callout':
      // A note, not a live region: an article arriving must not be read out.
      return (
        <Alert
          tone={block.tone}
          role="note"
          aria-live="off"
          title={t(block.title)}
        >
          {t(block.text)}
        </Alert>
      )
    case 'shortcut':
      // Key names stay text; `KbdSequence` would turn them into bare glyphs.
      return (
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-2">
          <span className="inline-flex items-center gap-1">
            {block.keys.map((key, index) => (
              <Fragment key={key}>
                {index > 0 ? <span className="text-ink-4">+</span> : null}
                <Kbd>{key}</Kbd>
              </Fragment>
            ))}
          </span>
          <span>{t(block.description)}</span>
        </p>
      )
    case 'link': {
      const body: ReactNode = (
        <>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-ink">
              {t(block.label)}
            </span>
            <span className="block text-label text-ink-3">
              {t(block.description)}
            </span>
          </span>
          <ArrowRight
            aria-hidden
            data-mirror-rtl
            className="size-4 shrink-0 text-ink-4"
          />
        </>
      )
      const className = cn(
        'flex items-center gap-3 rounded-lg focus-ring',
        CLEARS_CHROME,
      )
      return (
        <Card
          padding="none"
          className="transition-colors duration-base ease-out-quint hover:bg-surface-2 active:bg-surface-inset"
        >
          {typeof block.to === 'string' ? (
            <Link to={block.to} className={cn(className, 'p-4')}>
              {body}
            </Link>
          ) : (
            <Link
              to="/help/$slug"
              params={{ slug: block.to.article }}
              hash={block.to.anchor}
              className={cn(className, 'p-4')}
            >
              {body}
            </Link>
          )}
        </Card>
      )
    }
  }
}

/**
 * One article, its title the page's only `<h1>`. Opening it at `#anchor` moves
 * focus to that heading.
 */
export function ArticleBody({
  article,
  next,
}: {
  article: HelpArticle
  next?: HelpArticle | undefined
}) {
  const t = useTranslate()
  const navigate = useNavigate()
  const hash = useLocation({ select: (location) => location.hash })
  const root = useRef<HTMLElement>(null)
  /** The fragment this component set itself, which keeps focus where it is. */
  const selfSet = useRef<string | null>(null)
  const [copied, setCopied] = useState<string | null>(null)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    if (hash === '' || hash === selfSet.current) return
    const heading = root.current?.querySelector<HTMLElement>(
      `[id="${CSS.escape(hash)}"]`,
    )
    if (!heading) return
    heading.scrollIntoView()
    heading.focus({ preventScroll: true })
  }, [hash, article.slug])

  useEffect(() => {
    if (copied === null) return
    const timer = setTimeout(() => setCopied(null), COPIED_MS)
    return () => clearTimeout(timer)
  }, [copied])

  async function copyLink(event: MouseEvent, anchor: string): Promise<void> {
    // A modified click opens the link elsewhere, as it would anywhere.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    selfSet.current = anchor
    await navigate({
      to: '/help/$slug',
      params: { slug: article.slug },
      hash: anchor,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    })
    const url = new URL(window.location.href)
    url.hash = anchor
    setAnnouncement('')
    try {
      await navigator.clipboard.writeText(url.href)
      setCopied(anchor)
      setAnnouncement(t('settings.help.anchor.copied'))
    } catch {
      setAnnouncement(t('settings.help.anchor.failed'))
    }
  }

  return (
    <article
      ref={root}
      data-part="help-article"
      className="flex max-w-[68ch] animate-[pt-fade-in_220ms_var(--ease-out-quint)] flex-col gap-4 font-ui"
    >
      <h1
        tabIndex={-1}
        data-part="help-article-title"
        className={cn(
          'rounded-sm font-display text-display text-ink focus-ring',
          CLEARS_CHROME,
        )}
      >
        {t(article.title)}
      </h1>

      {article.blocks.map((block, index) =>
        block.kind === 'heading' ? (
          <SectionHeading
            key={block.anchor}
            block={block}
            copied={copied === block.anchor}
            onCopy={(event, anchor) => void copyLink(event, anchor)}
          />
        ) : (
          <Block key={index} block={block} />
        ),
      )}

      {next ? (
        <Link
          to="/help/$slug"
          params={{ slug: next.slug }}
          data-part="help-next"
          className={cn(
            'mt-4 inline-flex items-center gap-2 self-end rounded-md py-1 font-semibold text-brand focus-ring hover:underline',
            CLEARS_CHROME,
          )}
        >
          {t('settings.help.next', { title: t(next.title) })}
          <ArrowRight aria-hidden data-mirror-rtl className="size-4" />
        </Link>
      ) : null}

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </article>
  )
}
