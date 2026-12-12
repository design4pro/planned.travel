// Client-only registration: draft values stay with the mounted collection surface that holds them.
// Surfaces stack - the collection editor sits below, a place form opened over the page above it -
// and the one opened last is asked, so closing it hands the question back to the one beneath.
const confirmers: Array<() => Promise<boolean>> = []

export function registerCollectionExit(
  confirm: () => Promise<boolean>,
): () => void {
  confirmers.push(confirm)
  return () => {
    const at = confirmers.lastIndexOf(confirm)
    if (at !== -1) confirmers.splice(at, 1)
  }
}

/** Ask before mutating the session; router interception would be too late. */
export function requestCollectionExit(): Promise<boolean> {
  return confirmers.at(-1)?.() ?? Promise.resolve(true)
}
