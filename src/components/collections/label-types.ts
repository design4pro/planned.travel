export interface CollectionLabelView {
  readonly id: string
  readonly name: string
  readonly colour: string
  /** Where it is listed; labels with the same one go by name. */
  readonly sortOrder?: number
}

export type LabelResult =
  | { readonly ok: true; readonly label: CollectionLabelView }
  | { readonly ok: false; readonly reason: 'duplicate' | 'limit' }
