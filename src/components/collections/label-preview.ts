import type { CollectionLabelView } from './label-types'

/** A write on its way that will move something once the screen reads the labels again. */
export type LabelChange =
  | { readonly kind: 'create'; readonly name: string; readonly colour: string }
  | { readonly kind: 'rename'; readonly id: string; readonly name: string }
  | { readonly kind: 'delete'; readonly id: string }

/** A change drawn over `base`, the stored labels at the time it was sent. */
export interface LabelPreview {
  readonly change: LabelChange
  readonly base: ReadonlyArray<CollectionLabelView>
}

const PENDING_ID = 'pending-label'

/** The order the server lists labels in: its sort order, then the name by code point. */
function listed(a: CollectionLabelView, b: CollectionLabelView): number {
  const order = (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
  if (order !== 0) return order
  return a.name < b.name ? -1 : a.name > b.name ? 1 : 0
}

/**
 * The labels as they will be listed once the previewed change has landed.
 *
 * Drawn while the write is out, so the layout moves with the input that asked for it and not
 * whenever the answer happens to arrive (SPEC §2, no layout shift). It gives way by itself when
 * the stored labels are read again: clearing it when the write returns would be too early, since
 * the router reports the reload done before the new labels are on screen.
 */
export function previewLabels(
  labels: ReadonlyArray<CollectionLabelView>,
  preview: LabelPreview | null,
): ReadonlyArray<CollectionLabelView> {
  if (preview === null || preview.base !== labels) return labels
  const { change } = preview
  if (change.kind === 'delete')
    return labels.filter((label) => label.id !== change.id)
  if (change.kind === 'rename')
    return labels
      .map((label) =>
        label.id === change.id ? { ...label, name: change.name } : label,
      )
      .sort(listed)
  const { name, colour } = change
  // A new label is stored with no sort order of its own.
  return [...labels, { id: PENDING_ID, name, colour, sortOrder: 0 }].sort(
    listed,
  )
}
