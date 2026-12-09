/**
 * The starter set's button and its one-line preview, shown in the empty state of a packing list. The
 * set is catalogue keys: resolving them here, in the reader's language, keeps the preview and the
 * insert one source, and the server only ever receives names and quantities.
 */
import { useRouter } from '@tanstack/react-router'

import { Button } from '#/components/ui'
import { useTranslate } from '#/lib/i18n'
import { STARTER_ITEM_COUNT, resolveStarterSet } from '#/lib/lists/starter-set'
import { seedStarterSetFn } from '#/server/fns/lists'
import { useAction } from '../shared'

export function StarterSetAction({
  tripId,
  listId,
}: {
  readonly tripId: string
  readonly listId: string
}) {
  const t = useTranslate()
  const router = useRouter()
  const action = useAction(seedStarterSetFn, {
    success: t('modules.lists.starter.toast'),
    failure: t('modules.lists.starter.failed'),
    // A loser of a race meets the winner's set after the revalidation, not a stale empty state.
    onError: () => void router.invalidate(),
  })

  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        variant="subtle"
        size="sm"
        shape="pill"
        disabled={action.pending}
        onClick={() =>
          void action.run({
            data: {
              tripId,
              listId,
              groups: resolveStarterSet((key) => t(key as never)),
            },
          })
        }
      >
        {t('modules.lists.starter.action')}
      </Button>
      <p className="text-caption text-ink-3">
        {t('modules.lists.starter.preview', { count: STARTER_ITEM_COUNT })}
      </p>
    </div>
  )
}
