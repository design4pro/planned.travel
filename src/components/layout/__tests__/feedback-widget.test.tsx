// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, render, waitFor } from '@testing-library/react'

import plShell from '#/lib/i18n/messages/pl/shell'
import plUi from '#/lib/i18n/messages/pl/ui'
import enShell from '#/lib/i18n/messages/en/shell'

import type { Locale } from '#/lib/i18n'

/**
 * What this component owns, and therefore what is worth asserting.
 *
 * The button, the form and the screenshot editor are Sentry's, inside a shadow root no test can
 * reach into and no assertion here would be about our code anyway. What is ours is the four
 * decisions the SDK cannot take for itself: that the widget is built at all, in the reader's
 * language, with the reader's theme, and that it is taken down again - on unmount and, less
 * obviously, on every language change, because the SDK reads its labels once at construction and
 * never looks at them again.
 *
 * Both the DSN guard and the labels are read at module evaluation time, so every case re-evaluates
 * the module with `vi.resetModules()` after stubbing the environment. That also means `#/lib/i18n`
 * has to be imported from inside the same reset: a provider from one module instance publishes a
 * context the hook in another instance cannot see.
 */

const { createWidget, removeFromDom, setTheme, startFeedback, notifyError } =
  vi.hoisted(() => ({
    createWidget: vi.fn(),
    removeFromDom: vi.fn(),
    setTheme: vi.fn(),
    startFeedback: vi.fn(),
    notifyError: vi.fn(),
  }))

vi.mock('#/lib/sentry-feedback', () => ({ startFeedback }))
vi.mock('sonner', () => ({ toast: { error: notifyError } }))

/** Where the router says the visitor is; the widget reads nothing else from it. */
const route = vi.hoisted(() => ({ href: '/trips' }))
vi.mock('@tanstack/react-router', () => ({
  useRouterState: ({
    select,
  }: {
    select: (state: { location: { href: string } }) => unknown
  }) => select({ location: { href: route.href } }),
}))

/** Shape only - nothing here reaches Sentry, and no key is validated. */
const DSN = 'https://public@o0.ingest.sentry.io/1'

interface MountOptions {
  readonly locale?: Locale
  readonly dsn?: string
  readonly theme?: 'light' | 'dark'
  readonly recovery?: boolean
}

async function mount({
  locale = 'pl',
  dsn = DSN,
  theme,
  recovery = false,
}: MountOptions = {}) {
  // Written before the module is evaluated: the theme store reads storage once, on first subscribe.
  if (theme !== undefined) window.localStorage.setItem('planned.theme', theme)

  vi.resetModules()
  vi.stubEnv('VITE_SENTRY_DSN', dsn)

  const [{ FeedbackWidget }, { I18nProvider, loadCatalogue }] =
    await Promise.all([import('../feedback-widget'), import('#/lib/i18n')])

  const { RECOVERY_CATALOGUES } = await import('#/lib/i18n/recovery-catalogues')
  const messages = recovery
    ? RECOVERY_CATALOGUES[locale]
    : await loadCatalogue(locale)
  const view = render(
    <I18nProvider locale={locale} messages={messages}>
      <FeedbackWidget />
    </I18nProvider>,
  )

  /** Re-render in another language, through the same module instance. */
  const speak = async (next: Locale) => {
    view.rerender(
      <I18nProvider locale={next} messages={await loadCatalogue(next)}>
        <FeedbackWidget />
      </I18nProvider>,
    )
  }

  return { ...view, speak }
}

/** The single object passed to `createWidget`, after the effect has run. */
async function widgetOptions(): Promise<Record<string, unknown>> {
  await waitFor(() => {
    expect(createWidget).toHaveBeenCalled()
  })
  return createWidget.mock.calls.at(-1)?.[0] as Record<string, unknown>
}

function installForm() {
  const host = document.createElement('div')
  document.body.appendChild(host)
  const shadow = host.attachShadow({ mode: 'open' })
  const trigger = document.createElement('button')
  shadow.append(trigger)
  const el = document.createElement('div')
  const field = document.createElement('textarea')
  el.appendChild(field)
  const sdkClose = vi.fn(() => {
    document.body.style.overflow = ''
  })
  const form = {
    el,
    appendToDom: vi.fn(() => shadow.append(el)),
    open: vi.fn(() => {
      document.body.style.overflow = 'hidden'
    }),
    close: sdkClose,
    removeFromDom: vi.fn(() => {
      el.remove()
      document.body.style.overflow = ''
    }),
  }
  const createForm = vi.fn().mockResolvedValue(form)
  createWidget.mockReturnValue({
    el: trigger,
    removeFromDom: () => trigger.remove(),
    hide: () => {
      trigger.hidden = true
    },
    show: () => {
      trigger.hidden = false
    },
  })
  startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
  return { host, shadow, trigger, field, form, createForm, sdkClose }
}

beforeEach(() => {
  // The doubles are created once, outside every case, so both their history and their behaviour
  // have to be re-established here - `restoreMocks` does neither for a bare `vi.fn()`.
  vi.clearAllMocks()
  route.href = '/trips'
  createWidget.mockImplementation(() => ({
    el: document.createElement('button'),
    removeFromDom,
    hide: vi.fn(),
    show: vi.fn(),
  }))
  startFeedback.mockReturnValue({ createWidget, setTheme })
})

afterEach(() => {
  vi.unstubAllEnvs()
  vi.resetModules()
  window.localStorage.clear()
  document.body.replaceChildren()
  document.body.style.removeProperty('overflow')
})

describe('FeedbackWidget', () => {
  it('cleans up even when the SDK close throws before its callback', async () => {
    const { trigger, form, sdkClose } = installForm()
    sdkClose.mockImplementation(() => {
      throw new Error('SDK render failed')
    })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalledOnce())
    document.body.style.setProperty('overflow', 'hidden', 'important')
    form.close()
    expect(form.removeFromDom).toHaveBeenCalledOnce()
    expect(document.body.hasAttribute('data-feedback-open')).toBe(false)
    expect(document.body.style.overflow).toBe('hidden')
    expect(document.body.style.getPropertyPriority('overflow')).toBe(
      'important',
    )
    expect(trigger.getRootNode()).toHaveProperty('activeElement', trigger)
    expect(notifyError).toHaveBeenCalledOnce()
  })

  it('recovers the actor, focus and scroll lock after opening fails', async () => {
    const { trigger, form, shadow } = installForm()
    form.open.mockImplementation(() => {
      document.body.style.overflow = 'hidden'
      throw new Error('SDK open failed')
    })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(notifyError).toHaveBeenCalledOnce())
    expect(form.removeFromDom).toHaveBeenCalledOnce()
    expect(document.body.style.overflow).toBe('')
    expect(document.body.hasAttribute('data-feedback-open')).toBe(false)
    expect(trigger.hidden).toBe(false)
    expect(shadow.activeElement).toBe(trigger)
  })

  it('reports failed form creation and allows a retry', async () => {
    const { trigger, form, createForm } = installForm()
    createForm.mockRejectedValueOnce(new Error('SDK unavailable'))
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(notifyError).toHaveBeenCalledOnce())
    expect(trigger.hidden).toBe(false)
    expect(document.body.hasAttribute('data-feedback-open')).toBe(false)
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalledOnce())
  })

  it('does not steal Escape or focus from a previously hidden modal that opens later', async () => {
    const { trigger, form, sdkClose } = installForm()
    const modal = document.createElement('div')
    modal.setAttribute('role', 'dialog')
    modal.setAttribute('aria-modal', 'true')
    modal.hidden = true
    const input = document.createElement('input')
    modal.appendChild(input)
    document.body.appendChild(modal)
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalledOnce())
    modal.hidden = false
    input.focus()
    document.body.style.overflow = 'hidden'
    const escape = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
    })
    input.dispatchEvent(escape)
    expect(escape.defaultPrevented).toBe(false)
    expect(sdkClose).not.toHaveBeenCalled()
    form.close()
    expect(document.activeElement).toBe(input)
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('cancels a pending open on Escape and permits a fresh attempt', async () => {
    const { trigger, form, createForm, shadow } = installForm()
    let resolve: (value: typeof form) => void = () => {}
    createForm.mockReturnValueOnce(
      new Promise((done) => {
        resolve = done
      }),
    )
    await mount()
    await widgetOptions()
    trigger.focus()
    trigger.click()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    resolve(form)
    await waitFor(() => expect(form.removeFromDom).toHaveBeenCalledOnce())
    expect(form.open).not.toHaveBeenCalled()
    expect(shadow.activeElement).toBe(trigger)
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalledOnce())
  })

  it('keeps the draft through a compact actor replacement and focuses the replacement on close', async () => {
    const { trigger, form, shadow, field } = installForm()
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query.includes('height'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: () => true,
    }))
    const { speak } = await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalledOnce())
    field.value = 'Keep this draft'
    const replacement = document.createElement('button')
    createWidget.mockImplementation(() => {
      shadow.append(replacement)
      return {
        el: replacement,
        removeFromDom: () => replacement.remove(),
        hide: () => {
          replacement.hidden = true
        },
        show: () => {
          replacement.hidden = false
        },
      }
    })
    route.href = '/trips/t1/plan'
    await speak('pl')
    await waitFor(() => expect(createWidget).toHaveBeenCalledTimes(2))
    expect(form.removeFromDom).not.toHaveBeenCalled()
    expect(field.value).toBe('Keep this draft')
    expect(replacement.hidden).toBe(true)
    form.close()
    expect(replacement.hidden).toBe(false)
    expect(shadow.activeElement).toBe(replacement)
  })

  it('returns focus to the trigger when the form closes', async () => {
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const createForm = vi.fn().mockResolvedValue(form)
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(createForm).toHaveBeenCalled())
    const options = createForm.mock.calls[0]?.[0] as { onFormClose: () => void }
    options.onFormClose()
    expect(document.activeElement).toBe(trigger)
    trigger.remove()
  })

  it('does not steal focus when a late form close follows another interaction', async () => {
    const trigger = document.createElement('button')
    const other = document.createElement('button')
    document.body.appendChild(trigger)
    document.body.appendChild(other)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const createForm = vi.fn().mockResolvedValue(form)
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    other.focus()
    const options = createForm.mock.calls[0]?.[0] as { onFormClose: () => void }
    options.onFormClose()
    expect(document.activeElement).toBe(other)
    trigger.remove()
    other.remove()
  })

  it('does not reveal a form that resolves after navigation to a sensitive page', async () => {
    const trigger = document.createElement('button')
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    let resolve: (value: typeof form) => void = () => {}
    const createForm = vi.fn().mockReturnValue(
      new Promise((done) => {
        resolve = done
      }),
    )
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    const { speak } = await mount()
    await widgetOptions()
    trigger.click()
    route.href = '/reset-password?token=secret'
    await speak('pl')
    resolve(form)
    await Promise.resolve()
    expect(form.open).not.toHaveBeenCalled()
    expect(form.appendToDom).not.toHaveBeenCalled()
  })

  it('focuses the main landmark when a sensitive navigation removes an open form', async () => {
    const main = document.createElement('main')
    document.body.appendChild(main)
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom: () => trigger.remove(),
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const createForm = vi.fn().mockResolvedValue(form)
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    const { speak } = await mount()
    await widgetOptions()
    trigger.focus()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    route.href = '/reset-password?token=secret'
    await speak('pl')
    expect(document.activeElement).toBe(main)
    main.remove()
  })

  it('ignores an old close callback after the form has reopened', async () => {
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const first = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const second = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const createForm = vi
      .fn()
      .mockResolvedValueOnce(first)
      .mockResolvedValueOnce(second)
    const closeSecond = second.close
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(first.open).toHaveBeenCalled())
    const old = createForm.mock.calls[0]?.[0] as { onFormClose: () => void }
    old.onFormClose()
    trigger.click()
    await waitFor(() => expect(second.open).toHaveBeenCalled())
    old.onFormClose()
    expect(closeSecond).not.toHaveBeenCalled()
    trigger.remove()
  })

  it('closes the active form on Escape and returns focus', async () => {
    const trigger = document.createElement('button')
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const sdkClose = form.close
    startFeedback.mockReturnValue({
      createWidget,
      createForm: vi.fn().mockResolvedValue(form),
      setTheme,
    })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    )
    expect(sdkClose).toHaveBeenCalledOnce()
    expect(form.removeFromDom).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(trigger)
    trigger.remove()
  })

  it('preserves an open draft when navigating between ordinary pages', async () => {
    const trigger = document.createElement('button')
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    startFeedback.mockReturnValue({
      createWidget,
      createForm: vi.fn().mockResolvedValue(form),
      setTheme,
    })
    const { speak } = await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    route.href = '/dashboard'
    await speak('pl')
    expect(form.removeFromDom).not.toHaveBeenCalled()
    expect(form.open).toHaveBeenCalledOnce()
  })

  it('uses the main landmark when the trigger is inert', async () => {
    const main = document.createElement('main')
    const trigger = document.createElement('button')
    document.body.appendChild(main)
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom,
      hide: vi.fn(),
      show: vi.fn(),
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    const createForm = vi.fn().mockResolvedValue(form)
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    await mount()
    await widgetOptions()
    trigger.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    trigger.setAttribute('inert', '')
    const options = createForm.mock.calls[0]?.[0] as { onFormClose: () => void }
    options.onFormClose()
    expect(document.activeElement).toBe(main)
    trigger.remove()
    main.remove()
  })

  it('restores a landmark when navigation interrupts form creation', async () => {
    const main = document.createElement('main')
    const trigger = document.createElement('button')
    document.body.appendChild(main)
    document.body.appendChild(trigger)
    createWidget.mockReturnValue({
      el: trigger,
      removeFromDom: () => trigger.remove(),
      hide: vi.fn(),
      show: vi.fn(),
    })
    const createForm = vi.fn().mockReturnValue(new Promise(() => {}))
    startFeedback.mockReturnValue({ createWidget, createForm, setTheme })
    const { speak } = await mount()
    await widgetOptions()
    trigger.focus()
    trigger.click()
    route.href = '/reset-password?token=secret'
    await speak('pl')
    expect(document.activeElement).toBe(main)
    main.remove()
  })

  it('returns focus to the replacement trigger after a language change', async () => {
    const main = document.createElement('main')
    document.body.appendChild(main)
    const triggers: HTMLButtonElement[] = []
    createWidget.mockImplementation(() => {
      const trigger = document.createElement('button')
      document.body.appendChild(trigger)
      triggers.push(trigger)
      return {
        el: trigger,
        removeFromDom: () => trigger.remove(),
        hide: vi.fn(),
        show: vi.fn(),
      }
    })
    const form = {
      appendToDom: vi.fn(),
      open: vi.fn(),
      close: vi.fn(),
      removeFromDom: vi.fn(),
    }
    startFeedback.mockReturnValue({
      createWidget,
      createForm: vi.fn().mockResolvedValue(form),
      setTheme,
    })
    const { speak, unmount } = await mount()
    await widgetOptions()
    triggers[0]?.focus()
    triggers[0]?.click()
    await waitFor(() => expect(form.open).toHaveBeenCalled())
    await speak('en')
    await waitFor(() => expect(triggers).toHaveLength(2))
    expect(document.activeElement).toBe(triggers[1])
    unmount()
    main.remove()
  })

  it('compacts only the short mobile planner and restores its label on resize or navigation', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    const shadow = host.attachShadow({ mode: 'open' })
    createWidget.mockImplementation(() => {
      const el = document.createElement('button')
      shadow.append(el)
      return {
        el,
        removeFromDom: () => {
          removeFromDom()
          el.remove()
        },
      }
    })
    const actor = () => shadow.querySelector('button')!
    let short = false
    const queries: EventTarget[] = []
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => {
      const events = new EventTarget()
      queries.push(events)
      return {
        get matches() {
          return query.includes('height') && short
        },
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: events.addEventListener.bind(events),
        removeEventListener: events.removeEventListener.bind(events),
        dispatchEvent: events.dispatchEvent.bind(events),
      }
    })
    route.href = '/trips/t1/plan'
    const view = await mount({ locale: 'en' })
    expect((await widgetOptions()).triggerLabel).toBe(
      enShell['feedback.triggerLabel'],
    )
    actor().focus()
    act(() => {
      short = true
      queries.forEach((query) => query.dispatchEvent(new Event('change')))
    })
    await waitFor(() => expect(createWidget).toHaveBeenCalledTimes(2))
    expect(removeFromDom).toHaveBeenCalledTimes(1)
    expect(shadow.activeElement).toBe(actor())
    expect((await widgetOptions()).triggerLabel).toBe('')
    expect((await widgetOptions()).triggerAriaLabel).toBe(
      enShell['feedback.triggerLabel'],
    )
    act(() => {
      short = false
      queries.forEach((query) => query.dispatchEvent(new Event('change')))
    })
    await waitFor(() => expect(createWidget).toHaveBeenCalledTimes(3))
    expect(shadow.activeElement).toBe(actor())
    const outside = document.createElement('button')
    document.body.appendChild(outside)
    outside.focus()
    expect((await widgetOptions()).triggerLabel).toBe(
      enShell['feedback.triggerLabel'],
    )
    act(() => {
      short = true
      queries.forEach((query) => query.dispatchEvent(new Event('change')))
    })
    await waitFor(() => expect(createWidget).toHaveBeenCalledTimes(4))
    expect(document.activeElement).toBe(outside)
    route.href = '/trips/t1/book'
    await view.speak('en')
    await waitFor(() => expect(createWidget).toHaveBeenCalledTimes(5))
    expect((await widgetOptions()).triggerLabel).toBe(
      enShell['feedback.triggerLabel'],
    )
    expect(removeFromDom).toHaveBeenCalledTimes(4)
    expect(document.activeElement).toBe(outside)
    view.unmount()
    host.remove()
    outside.remove()
    createWidget.mockReset()
  })

  it('builds the widget in the reader’s language and tags it with the locale', async () => {
    await mount({ locale: 'pl' })

    const options = await widgetOptions()
    expect(options.tags).toEqual({ locale: 'pl' })
    expect(options.triggerLabel).toBe(plShell['feedback.triggerLabel'])
    expect(options.formTitle).toBe(plShell['feedback.formTitle'])
    expect(options.submitButtonLabel).toBe(
      plShell['feedback.submitButtonLabel'],
    )
    expect(options.errorGenericText).toBe(plShell['feedback.errorGenericText'])
  })

  it('labels a highlight box with the shared primitive, not a second copy of it', async () => {
    await mount({ locale: 'pl' })

    expect((await widgetOptions()).removeHighlightText).toBe(
      plUi['action.remove'],
    )
  })

  it('keeps screenshot annotation removal translated with only root recovery messages', async () => {
    await mount({ locale: 'pl', recovery: true })

    expect((await widgetOptions()).removeHighlightText).toBe(
      plUi['action.remove'],
    )
  })

  it('leaves the accessible name and the no-client error to the SDK', async () => {
    await mount({ locale: 'pl' })

    const options = await widgetOptions()
    // Unset on purpose: the SDK falls back to `triggerLabel`, which is the visible label (WCAG
    // 2.5.3). `errorNoClientText` cannot fire here - without a client there is no widget.
    expect(options).not.toHaveProperty('triggerAriaLabel')
    expect(options).not.toHaveProperty('errorNoClientText')
  })

  it('rebuilds the widget when the language changes', async () => {
    const { speak } = await mount({ locale: 'pl' })
    await widgetOptions()

    await speak('en')

    await waitFor(() => {
      expect(createWidget).toHaveBeenCalledTimes(2)
    })
    // The old button is gone rather than left behind next to the new one.
    expect(removeFromDom).toHaveBeenCalledTimes(1)
    expect((await widgetOptions()).triggerLabel).toBe(
      enShell['feedback.triggerLabel'],
    )
  })

  it('takes the button down with the component', async () => {
    const { unmount } = await mount()
    await widgetOptions()

    unmount()

    expect(removeFromDom).toHaveBeenCalledTimes(1)
  })

  it('hands the resolved theme to the SDK', async () => {
    await mount({ theme: 'dark' })

    await waitFor(() => {
      expect(setTheme).toHaveBeenCalledWith('dark')
    })
  })

  it('loads nothing at all without a DSN', async () => {
    const { container } = await mount({ dsn: '' })

    // A microtask boundary, so a chunk that was going to load would have.
    await Promise.resolve()
    expect(startFeedback).not.toHaveBeenCalled()
    expect(container.innerHTML).toBe('')
  })

  it.each([
    '/reset-password?token=the-secret',
    '/trips/t1/plan?token=the-secret',
    '/trips/t1/plan?redirect=%252Fjoin%252Fthe-secret',
    '/login?callbackURL=%252Freset-password%253Ftoken%253Dthe-secret',
    '/join/the-secret',
    '/login?redirect=%2Fjoin%2Fthe-secret',
    '/login?callbackURL=%252Fjoin%252Fthe-secret',
  ])(
    'offers no button on %s, where a screenshot could carry the link',
    async (href) => {
      route.href = href
      await mount()

      // The theme effect still loads the SDK, so once it has run the build step has had its turn.
      await waitFor(() => {
        expect(setTheme).toHaveBeenCalled()
      })
      expect(createWidget).not.toHaveBeenCalled()
    },
  )

  it('cancels pending creation when navigation reaches a credential query', async () => {
    let resolve: (value: unknown) => void = () => {}
    startFeedback.mockReturnValue(
      new Promise((done) => {
        resolve = done
      }),
    )
    const { speak } = await mount()
    route.href = '/reset-password?token=the-secret'
    await speak('pl')
    resolve({ createWidget, setTheme })
    await waitFor(() => {
      expect(setTheme).toHaveBeenCalled()
    })
    expect(createWidget).not.toHaveBeenCalled()
    route.href = '/trips'
    await speak('pl')
    await widgetOptions()
    route.href = '/reset-password?token=the-secret'
    await speak('pl')
    expect(removeFromDom).toHaveBeenCalledOnce()
  })

  it.each(['/join/the-secret', '/reset-password?token=the-secret'])(
    'builds the button again after leaving %s',
    async (href) => {
      route.href = href
      const { speak } = await mount()
      await waitFor(() => {
        expect(setTheme).toHaveBeenCalled()
      })
      expect(createWidget).not.toHaveBeenCalled()

      route.href = '/trips'
      await speak('pl')

      await waitFor(() => {
        expect(createWidget).toHaveBeenCalledTimes(1)
      })
    },
  )
})
