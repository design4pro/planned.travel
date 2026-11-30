import { useEffect, useRef, useState } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { toast } from 'sonner'

import { createFeedbackForm } from '#/components/layout/feedback-form'
import { MEDIA_LG_UP, MEDIA_SHORT_HEIGHT } from '#/lib/breakpoints'
import { useLocale, useTranslate } from '#/lib/i18n'
import { holdsSensitiveLocation } from '#/lib/sentry-scrub'
import { useTheme } from '#/lib/theme'

import type { Feedback } from '#/lib/sentry-feedback'

/**
 * "Report a problem", on every screen.
 *
 * The counterpart to `FailureFeedback`, which is offered only once something has already thrown.
 * Most of what is worth hearing about never throws: a price that reads wrong, a button that does
 * nothing, a sentence that means the opposite in Polish. None of that reaches Sentry on its own,
 * and none of it has an error panel to hang a report off.
 *
 * Not on a credential-query or join location, including nested redirects: a screenshot is an
 * attachment no scrub can read, and a window capture shows the address bar. The same rule as the
 * session replay (`src/lib/sentry-replay.ts`), and the button comes back when the visitor leaves.
 *
 * What the widget adds over a textarea is the screenshot. The capture is a real `getDisplayMedia`
 * screen share - the browser asks first, and the SDK hides the button on mobile, where the API is
 * implemented but does not work - and once captured it can be cropped, marked with a Highlight box
 * ("this is the bit that is wrong") and masked with a Hide box. That is the whole of the editor:
 * three rectangles, no freehand drawing.
 *
 * The button and the form are Sentry's own, rendered into a shadow DOM the page cannot reach into.
 * What this component owns is when they are created, what they say, and where they sit - see
 * `src/lib/sentry-feedback.ts` for why that requires `autoInject: false`.
 */

/**
 * Whether the browser half of the reporting was configured at build time.
 *
 * Deliberately a second copy of the constant in `error-state.tsx` rather than a shared export. The
 * value of this guard is that it folds to a literal in *this* module, so a build without a DSN
 * drops the `import()` below and the whole feedback chunk with it. Reading it across a module
 * boundary makes that depend on cross-module constant propagation instead of on the replacement
 * Vite has already done, and the failure is silent - a chunk nobody notices, shipped to everyone.
 */
const REPORTING_ENABLED =
  typeof import.meta.env.VITE_SENTRY_DSN === 'string' &&
  import.meta.env.VITE_SENTRY_DSN.length > 0

/** The chunk, in flight or resolved. */
let loading: Promise<Feedback> | undefined

/**
 * The integration, loaded once and handed to both effects below.
 *
 * One `import()` rather than one per effect: the theme has to reach the same instance the widget
 * was built from, and that is a property of this function rather than of two module resolutions
 * agreeing. The chunk itself is fetched on first call - mounting the component costs nothing until
 * one of the effects asks for it.
 */
function feedback(): Promise<Feedback> {
  loading ??= import('#/lib/sentry-feedback').then(({ startFeedback }) =>
    startFeedback(),
  )
  return loading
}

export function FeedbackWidget() {
  const t = useTranslate()
  const locale = useLocale()
  const { resolved } = useTheme()
  const href = useRouterState({ select: ({ location }) => location.href })
  const offered = !holdsSensitiveLocation(href)
  const planner = /^\/trips\/[^/]+\/plan\/?$/.test(href.split(/[?#]/)[0] ?? '')
  const [short, setShort] = useState(false)
  useEffect(() => {
    if (!REPORTING_ENABLED) return
    // Match PlanWorkspace's lg: rails; the SDK owns the corresponding actor markup.
    const wide = window.matchMedia(MEDIA_LG_UP)
    const height = window.matchMedia(MEDIA_SHORT_HEIGHT)
    const read = () => setShort(!wide.matches && height.matches)
    read()
    for (const query of [wide, height]) query.addEventListener('change', read)
    return () => {
      for (const query of [wide, height])
        query.removeEventListener('change', read)
    }
  }, [])
  const compact = planner && short
  const widget = useRef<ReturnType<Feedback['createWidget']> | undefined>(
    undefined,
  )
  const form = useRef<ReturnType<typeof createFeedbackForm> | undefined>(
    undefined,
  )
  const replacementFocus = useRef<HTMLElement | null>(null)
  useEffect(
    () => () => {
      const previous = document.activeElement
      form.current?.dispose()
      form.current = undefined
      const main = document.querySelector<HTMLElement>('main')
      replacementFocus.current =
        main && main !== previous && main === document.activeElement
          ? main
          : null
    },
    [locale, t, offered],
  )
  useEffect(
    () => () => {
      widget.current?.removeFromDom()
      widget.current = undefined
    },
    [],
  )

  /**
   * Labels and actor width are read at construction. Rebuild on locale or dock changes,
   * preserving the same SDK form and the cancellation guard for its lazy import.
   */
  useEffect(() => {
    if (!REPORTING_ENABLED || !offered) {
      widget.current?.removeFromDom()
      widget.current = undefined
      return
    }

    let cancelled = false
    let cleanup: (() => void) | undefined

    void feedback().then((integration) => {
      if (cancelled) return
      const restoreFocus =
        widget.current?.el.matches(':focus') ||
        (replacementFocus.current !== null &&
          replacementFocus.current === document.activeElement)
      replacementFocus.current = null
      widget.current?.removeFromDom()
      const triggerLabel = t('shell.feedback.triggerLabel')
      const options = {
        tags: { locale },
        // Keep the native actor in its side lane beside the short planner dock.
        triggerLabel: compact ? '' : triggerLabel,
        ...(compact ? { triggerAriaLabel: triggerLabel } : {}),
        formTitle: t('shell.feedback.formTitle'),
        messageLabel: t('shell.feedback.messageLabel'),
        messagePlaceholder: t('shell.feedback.messagePlaceholder'),
        emailLabel: t('shell.feedback.emailLabel'),
        emailPlaceholder: t('shell.feedback.emailPlaceholder'),
        isRequiredLabel: t('shell.feedback.isRequiredLabel'),
        submitButtonLabel: t('shell.feedback.submitButtonLabel'),
        cancelButtonLabel: t('shell.feedback.cancelButtonLabel'),
        confirmButtonLabel: t('shell.feedback.confirmButtonLabel'),
        addScreenshotButtonLabel: t('shell.feedback.addScreenshotButtonLabel'),
        removeScreenshotButtonLabel: t(
          'shell.feedback.removeScreenshotButtonLabel',
        ),
        highlightToolText: t('shell.feedback.highlightToolText'),
        hideToolText: t('shell.feedback.hideToolText'),
        // The label on a highlight/hide box's own delete control - the `ui`
        // primitive, not a second copy of "Remove" for the same twenty-three
        // translators to keep in step (`__tests__/copy-rules.test.ts`).
        removeHighlightText: t('ui.action.remove'),
        successMessageText: t('shell.feedback.successMessageText'),
        // The four sentences below are the ones the SDK prints when the report itself fails to
        // send. Left untranslated they arrive in English at the exact moment something has already
        // gone wrong for this reader, which is the worst place in the product to switch language.
        // `errorNoClientText` is not among them: it fires when there is no Sentry client, and this
        // component only mounts a widget when there is one.
        errorEmptyMessageText: t('shell.feedback.errorEmptyMessageText'),
        errorTimeoutText: t('shell.feedback.errorTimeoutText'),
        errorForbiddenText: t('shell.feedback.errorForbiddenText'),
        errorGenericText: t('shell.feedback.errorGenericText'),
      }
      form.current ??= createFeedbackForm(
        integration,
        options,
        () => widget.current,
        () => toast.error(t('shell.feedback.errorGenericText')),
      )
      widget.current = integration.createWidget(options)
      const actor = widget.current
      // The SDK fixes the actor to the viewport inside its shadow root.
      // Allow the host stylesheet to put it in flow without moving the dialog.
      actor.el.style.position = 'var(--pt-feedback-actor-position, fixed)'
      const currentForm = form.current
      if (currentForm?.isOpen) actor.hide()
      if (restoreFocus) actor.el.focus({ preventScroll: true })
      if (currentForm)
        actor.el.addEventListener('click', currentForm.open, true)
      cleanup = () => {
        if (currentForm)
          actor.el.removeEventListener('click', currentForm.open, true)
      }
    })

    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [locale, t, offered, compact])

  /**
   * Colour comes from our tokens through the custom properties in `styles.css`, which flip with the
   * theme on their own. This is for `color-scheme` alone - the native scrollbars and the file
   * picker inside the shadow root, which no variable of ours reaches.
   */
  useEffect(() => {
    if (!REPORTING_ENABLED) return
    void feedback().then((integration) => {
      integration.setTheme(resolved)
    })
  }, [resolved])

  return null
}
