// @vitest-environment node
import { describe, expect, it } from 'vitest'

import type { NamespaceModule } from '../catalogue'

/**
 * `shell.newTrip.coverRetryOnly` sits beside a list of people who were not added and retries the
 * cover alone. These translations once read as "try again, this time with the cover", which a
 * person takes as retrying everything.
 */

const modules = import.meta.glob<NamespaceModule>('../messages/*/shell.ts', {
  eager: true,
})

describe('the cover-only retry label', () => {
  it.each([
    ['pl', 'Spróbuj ponownie z okładką', 'okładkę'],
    ['cs', 'Zkusit znovu s titulním obrázkem', 'titulní obrázek'],
    ['ru', 'Повторить с обложкой', 'обложку'],
    ['uk', 'Повторити з обкладинкою', 'обкладинку'],
    ['sv', 'Försök med omslaget igen', 'omslaget'],
  ])('names the cover as the only thing retried in %s', (locale, old, noun) => {
    const label = String(
      modules[`../messages/${locale}/shell.ts`]?.default[
        'newTrip.coverRetryOnly'
      ],
    )

    expect(label).not.toBe(old)
    expect(label).toContain(noun)
  })
})
