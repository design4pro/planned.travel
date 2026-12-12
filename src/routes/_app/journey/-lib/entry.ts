import type { Translate } from '#/lib/i18n'

/** The moods every workspace starts with, whose names are the product's and so are translated. */
const DEFAULT_MOOD_NAMES = {
  radiant: 'journal.mood.radiant',
  calm: 'journal.mood.calm',
  awed: 'journal.mood.awed',
  weary: 'journal.mood.weary',
  hungry: 'journal.mood.hungry',
} as const

/** A default mood in the reader's language; any other mood is the workspace's own words. */
export function moodName(
  mood: { readonly key: string; readonly label: string },
  t: Translate,
): string {
  return Object.hasOwn(DEFAULT_MOOD_NAMES, mood.key)
    ? t(DEFAULT_MOOD_NAMES[mood.key as keyof typeof DEFAULT_MOOD_NAMES])
    : mood.label
}

/** Where a stored photograph is served from, to whoever can read its journal. */
export function photoSrc(photoId: string): string {
  return `/api/journal/photos/${photoId}`
}
