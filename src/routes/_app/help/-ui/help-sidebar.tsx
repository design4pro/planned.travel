import {
  createContext,
  use,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Link } from '@tanstack/react-router'
import { List, Search } from 'lucide-react'

import { AppSections } from '#/components/layout/app-frame'
import { PageHeader } from '#/components/layout/page-header'
import {
  Button,
  EmptyState,
  Input,
  Sheet,
  SheetBody,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  useSheetDirection,
} from '#/components/ui'
import { cn } from '#/lib/cn'
import { useLocale, useTranslate } from '#/lib/i18n'
import { ARTICLES, filterByTitle } from '../-content'

import type { ReactNode, RefObject } from 'react'
import type { HelpArticle } from '../-content'

const DEBOUNCE_MS = 150
/** Rows after the eighth appear with it, so the stagger stays under 400ms. */
const STAGGER_CAP = 7

interface HelpFilter {
  readonly query: string
  readonly matches: ReadonlyArray<HelpArticle>
  /** `null` until the reader has typed, so nothing is announced on arrival. */
  readonly announced: number | null
  readonly setQuery: (query: string) => void
  /** Empties the filter at once and puts focus back in its input. */
  readonly clear: () => void
  readonly inputRef: RefObject<HTMLInputElement | null>
}

const HelpFilterContext = createContext<HelpFilter | null>(null)

export function useHelpFilter(): HelpFilter {
  const filter = use(HelpFilterContext)
  if (filter === null) throw new Error('useHelpFilter needs <HelpShell>')
  return filter
}

function useHelpFilterState(): HelpFilter {
  const t = useTranslate()
  const locale = useLocale()
  const [query, setQuery] = useState('')
  const [applied, setApplied] = useState('')
  const [touched, setTouched] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const timer = setTimeout(() => setApplied(query), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [query])

  const matches = useMemo(
    () =>
      filterByTitle(ARTICLES, applied, locale, (article) => t(article.title)),
    [applied, locale, t],
  )

  return {
    query,
    matches,
    announced: touched ? matches.length : null,
    setQuery: (next) => {
      setTouched(true)
      setQuery(next)
    },
    clear: () => {
      setQuery('')
      setApplied('')
      inputRef.current?.focus()
    },
    inputRef,
  }
}

/** Shown where the list would be when nothing matches. */
export function HelpNoMatch() {
  const t = useTranslate()
  const { clear } = useHelpFilter()
  return (
    <EmptyState
      data-part="help-no-match"
      variant="filled"
      size="sm"
      icon={<Search />}
      title={t('settings.help.empty.title')}
      description={t('settings.help.empty.body')}
      action={
        <Button variant="secondary" shape="pill" size="sm" onClick={clear}>
          {t('settings.help.search.clear')}
        </Button>
      }
    />
  )
}

function HelpSearch() {
  const t = useTranslate()
  const id = useId()
  const { query, setQuery, clear, announced, inputRef } = useHelpFilter()

  return (
    <div role="search">
      <label htmlFor={id} className="mb-1.5 block text-label text-ink-2">
        {t('settings.help.search.label')}
      </label>
      <Input
        ref={inputRef}
        id={id}
        data-part="help-filter"
        value={query}
        placeholder={t('settings.help.search.placeholder')}
        autoComplete="off"
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || query === '') return
          event.preventDefault()
          clear()
        }}
      />
      {/* Mounted before it has anything to say, so its first change is announced. */}
      <p aria-live="polite" className="sr-only" data-part="help-count">
        {announced === null
          ? ''
          : t('settings.help.search.count', { count: announced })}
      </p>
    </div>
  )
}

function HelpList({
  current,
  onChoose,
}: {
  current: string | undefined
  onChoose?: () => void
}) {
  const t = useTranslate()
  const { matches } = useHelpFilter()

  return (
    <nav aria-label={t('settings.help.contents.label')}>
      <ol className="flex flex-col gap-1">
        {matches.map((article, index) => (
          <li
            key={article.slug}
            data-motion-transform
            className="animate-[pt-rise_160ms_var(--ease-out-quint)_both]"
            style={{
              animationDelay: `${Math.min(index, STAGGER_CAP) * 20}ms`,
            }}
          >
            <Link
              to="/help/$slug"
              params={{ slug: article.slug }}
              onClick={onChoose}
              aria-current={article.slug === current ? 'page' : undefined}
              className={cn(
                'block rounded-md px-3 py-2 text-label focus-ring',
                'transition-colors duration-base ease-out-quint',
                article.slug === current
                  ? 'bg-brand-subtle font-semibold text-brand'
                  : 'text-ink-2 hover:bg-surface-2 hover:text-ink active:bg-surface-inset',
              )}
            >
              {t(article.title)}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** The contents on a narrow screen: a sticky button that opens a sheet. */
function ContentsSheet({ current }: { current: string }) {
  const t = useTranslate()
  const filter = useHelpFilter()
  const direction = useSheetDirection('start')
  const [open, setOpen] = useState(false)
  const chose = useRef(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const sheetFilter: HelpFilter = {
    ...filter,
    inputRef,
    clear: () => {
      filter.clear()
      inputRef.current?.focus()
    },
  }

  return (
    <div
      data-part="help-contents-bar"
      className="sticky top-nav z-nav -my-3 flex h-(--help-contents-h) items-center bg-canvas lg:hidden"
    >
      <Sheet open={open} onOpenChange={setOpen} direction={direction}>
        <SheetTrigger asChild>
          <Button variant="secondary" shape="pill" icon={<List aria-hidden />}>
            {t('settings.help.contents')}
          </Button>
        </SheetTrigger>
        <SheetContent
          side="start"
          aria-describedby={undefined}
          onEscapeKeyDown={(event) => {
            // Radix hears Escape before the input does, so the sheet decides:
            // the first press empties the filter, the next closes the sheet.
            if (filter.query === '') return
            event.preventDefault()
            sheetFilter.clear()
          }}
          onCloseAutoFocus={(event) => {
            if (!chose.current) return
            chose.current = false
            event.preventDefault()
            document
              .querySelector<HTMLElement>('[data-part="help-article-title"]')
              ?.focus()
          }}
        >
          <SheetHeader>
            <SheetTitle>{t('settings.help.contents')}</SheetTitle>
          </SheetHeader>
          <SheetBody className="flex flex-col gap-4">
            <HelpFilterContext value={sheetFilter}>
              <HelpSearch />
              {filter.matches.length === 0 ? (
                <HelpNoMatch />
              ) : (
                <HelpList
                  current={current}
                  onChoose={() => {
                    chose.current = true
                    setOpen(false)
                  }}
                />
              )}
            </HelpFilterContext>
          </SheetBody>
        </SheetContent>
      </Sheet>
    </div>
  )
}

/**
 * The handbook's frame. `slug` is the open article; without one this is the
 * overview, which carries the page header and needs no contents button.
 */
export function HelpShell({
  slug,
  children,
}: {
  slug: string | undefined
  children: ReactNode
}) {
  const t = useTranslate()
  const filter = useHelpFilterState()
  const onArticle = slug !== undefined

  return (
    <HelpFilterContext value={filter}>
      <AppSections
        className={
          onArticle
            ? '[--help-contents-h:3.5rem] lg:[--help-contents-h:0rem]'
            : undefined
        }
      >
        {onArticle ? (
          <ContentsSheet current={slug} />
        ) : (
          <PageHeader
            eyebrow={t('settings.help.eyebrow')}
            title={t('settings.help.title')}
            description={t('settings.help.description')}
          />
        )}

        <div className="grid gap-6 lg:grid-cols-[15.5rem_minmax(0,1fr)] lg:gap-8">
          <div
            data-part="help-sidebar"
            className={cn(
              'flex flex-col gap-4 lg:sticky lg:top-[calc(var(--nav-h)+var(--impersonation-h)+1.5rem)] lg:self-start',
              onArticle && 'max-lg:hidden',
            )}
          >
            <HelpSearch />
            {filter.matches.length > 0 ? (
              <div className={cn(!onArticle && 'max-lg:hidden')}>
                <HelpList current={slug} />
              </div>
            ) : onArticle ? (
              <HelpNoMatch />
            ) : null}
          </div>
          <div className="min-w-0">{children}</div>
        </div>
      </AppSections>
    </HelpFilterContext>
  )
}
