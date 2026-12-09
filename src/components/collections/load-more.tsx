import { forwardRef } from 'react'

import { useTranslate } from '#/lib/i18n'
import { Alert, Button } from '#/components/ui'

export interface LoadMoreProps {
  /** A page is on its way: the control keeps focus and ignores activation. */
  readonly busy: boolean
  /** The last read failed: say so inline and keep what is on screen. */
  readonly failed: boolean
  readonly onLoad: () => void
}

/**
 * "Show more" below the list. While it loads it is `aria-disabled` and `aria-busy` and keeps focus
 * (Button's `loading`); a failed read is an inline alert with "Try again", never a replaced screen.
 */
export const LoadMore = forwardRef<HTMLButtonElement, LoadMoreProps>(
  ({ busy, failed, onLoad }, ref) => {
    const t = useTranslate()
    return (
      <div className="grid justify-items-center gap-3">
        {failed ? (
          <Alert tone="danger" className="w-full">
            {t('modules.collections.list.loadFailed')}
          </Alert>
        ) : null}
        <Button
          ref={ref}
          type="button"
          shape="pill"
          data-part="collection-show-more"
          loading={busy}
          onClick={onLoad}
        >
          {busy ? (
            <span className="sr-only">
              {t('modules.collections.list.loading')}
            </span>
          ) : null}
          {failed
            ? t('modules.collections.list.retry')
            : t('modules.collections.list.showMore')}
        </Button>
      </div>
    )
  },
)
LoadMore.displayName = 'LoadMore'
