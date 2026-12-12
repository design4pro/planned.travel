/**
 * The shapes the lists screen renders.
 *
 * Declared structurally rather than imported from the route's loader payload, so
 * these components depend on the *data they need* and not on one screen's wire
 * format. The route passes its loader data straight in; TypeScript checks the fit
 * at that boundary.
 */

export interface PersonOption {
  readonly userId: string
  readonly name: string
  readonly image: string | null
}

export interface ListItemData {
  readonly id: string
  readonly name: string
  /** The heading as a string: the mirror of the group's name, or a legacy heading. */
  readonly category: string | null
  readonly categoryId: string | null
  readonly quantity: number
  readonly weightGrams: number | null
  readonly isDone: boolean
  readonly assignedTo: string | null
  readonly priority: string
}

export interface ListCategoryData {
  readonly id: string
  readonly name: string
  /** Who the group is for: current trip members only. Absent reads as nobody. */
  readonly assigneeUserIds?: ReadonlyArray<string>
}

export interface ListData {
  readonly id: string
  readonly name: string
  readonly kind: string
  readonly colour: string | null
  readonly ownerUserId: string | null
  readonly weightLimitGrams: number | null
  /** The list's groups in display order. */
  readonly categories: ReadonlyArray<ListCategoryData>
  readonly items: ReadonlyArray<ListItemData>
}

/** A list item plus the derived done flag the rows render from. */
export type RenderedItem = ListItemData & { readonly isDone: boolean }
