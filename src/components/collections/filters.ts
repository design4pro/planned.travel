/**
 * The selection of labels in the URL, less ids that are not labels of this collection and repeats
 * of one. This is the whole of the client's part in narrowing: the predicate itself exists once, on
 * the server (`collectionPlaceFilter`), and the list and the map both read it.
 */
export function selectedLabelIds(
  labelIds: ReadonlyArray<string> | undefined,
  knownLabelIds: ReadonlyArray<string>,
): Array<string> {
  return knownLabelIds.filter((id) => labelIds?.includes(id))
}
