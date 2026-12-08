export interface CollectionLabelView {
  readonly id: string
  readonly name: string
  readonly colour: string
}

export type LabelResult =
  | { readonly ok: true; readonly label: CollectionLabelView }
  | { readonly ok: false; readonly reason: 'duplicate' | 'limit' }
