import type { Feedback } from '#/lib/sentry-feedback'

type Form = Awaited<ReturnType<Feedback['createForm']>>

function available(element: HTMLElement): boolean {
  const root = element.getRootNode()
  return (
    element.isConnected &&
    !element.closest('[inert], [hidden]') &&
    (!(root instanceof ShadowRoot) ||
      !(root.host instanceof HTMLElement) ||
      available(root.host)) &&
    (typeof element.checkVisibility !== 'function' ||
      element.checkVisibility({ visibilityProperty: true }))
  )
}

function applicationModalOpen(): boolean {
  return Array.from(
    document.querySelectorAll<HTMLElement>(
      'dialog[open], [aria-modal="true"][role="dialog"], [aria-modal="true"][role="alertdialog"]',
    ),
  ).some(available)
}

/**
 * Sentry writes body overflow in open, close and removeFromDom. Keep those writes
 * inside each call; our CSS lock must not overwrite a different modal's lock.
 */
function preserveOverflow<T>(operation: () => T): T {
  const { style } = document.body
  const value = style.getPropertyValue('overflow')
  const priority = style.getPropertyPriority('overflow')
  try {
    return operation()
  } finally {
    if (value) style.setProperty('overflow', value, priority)
    else style.removeProperty('overflow')
  }
}

export function createFeedbackForm(
  integration: Feedback,
  options: Parameters<Feedback['createForm']>[0],
  actor: () => ReturnType<Feedback['createWidget']> | undefined,
  notifyError: () => void,
) {
  let form: Form | undefined
  let pending = false
  let generation = 0
  let disposed = false

  const ownsFocus = () => {
    if (applicationModalOpen()) return false
    const active = document.activeElement
    const trigger = actor()?.el
    const element = form?.el instanceof HTMLElement ? form.el : undefined
    const root = (element ?? trigger)?.getRootNode()
    return (
      active === null ||
      active === document.body ||
      active === trigger ||
      (root instanceof ShadowRoot && active === root.host) ||
      (active instanceof Node && !!element?.contains(active))
    )
  }
  const restoreFocus = (toActor: boolean) => {
    if (!ownsFocus()) return
    const trigger = actor()?.el
    if (toActor && trigger && available(trigger)) {
      trigger.focus({ preventScroll: true })
      return
    }
    const main = document.querySelector<HTMLElement>('main')
    if (main && available(main)) {
      main.tabIndex = -1
      main.focus({ preventScroll: true })
    }
  }
  const finish = (target: Form, close: () => void, toActor = true) => {
    if (form !== target) return
    const restore = ownsFocus()
    form = undefined
    try {
      preserveOverflow(close)
    } finally {
      try {
        preserveOverflow(() => target.removeFromDom())
      } finally {
        document.body.removeAttribute('data-feedback-open')
        actor()?.show()
        if (restore) restoreFocus(toActor)
      }
    }
  }
  let closeForm: ((toActor?: boolean) => void) | undefined
  const close = (toActor = true) => {
    generation++
    const restore = pending && ownsFocus()
    pending = false
    try {
      closeForm?.(toActor)
    } catch {
      notifyError()
    }
    if (restore) restoreFocus(toActor)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || (!form && !pending) || !ownsFocus()) return
    event.preventDefault()
    event.stopImmediatePropagation()
    close()
  }
  document.addEventListener('keydown', onKeyDown, true)

  return {
    get isOpen() {
      return !!form
    },
    open(event: Event) {
      event.stopImmediatePropagation()
      if (disposed || form || pending || applicationModalOpen()) return
      pending = true
      const attempt = ++generation
      let createdForm: Form | undefined
      void integration
        .createForm({
          ...options,
          onFormClose: () => createdForm?.close(),
          onFormSubmitted: () => createdForm?.close(),
        })
        .then((created) => {
          if (disposed || attempt !== generation || !ownsFocus()) {
            preserveOverflow(() => created.removeFromDom())
            return
          }
          pending = false
          createdForm = created
          form = created
          const sdkClose = created.close.bind(created)
          const finishCreated = (toActor = true) =>
            finish(created, sdkClose, toActor)
          closeForm = finishCreated
          // The SDK calls dialog.close() before onFormClose. Wrap that boundary
          // so a rendering exception cannot bypass DOM, scroll and focus cleanup.
          created.close = () => {
            try {
              finishCreated()
            } catch {
              notifyError()
            }
          }
          actor()?.hide()
          document.body.setAttribute('data-feedback-open', '')
          created.appendToDom()
          preserveOverflow(() => created.open())
          if (created.el instanceof HTMLElement)
            created.el
              .querySelector<HTMLElement>('textarea, input, button')
              ?.focus()
        })
        .catch(() => {
          if (disposed || attempt !== generation) return
          close()
          notifyError()
        })
        .finally(() => {
          if (attempt === generation) pending = false
        })
    },
    dispose() {
      disposed = true
      document.removeEventListener('keydown', onKeyDown, true)
      close(false)
    },
  }
}
