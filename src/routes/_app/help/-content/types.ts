import type { MessageKey } from '#/lib/i18n'

/**
 * The handbook's content model. An article is typed data rather than markdown,
 * and a block carries a message key rather than a sentence, so every article is
 * translated by the ordinary mechanism and a mistyped key fails to compile.
 */
/** Article copy only: none of it takes a parameter, so `t(key)` is enough. */
export type HelpKey = Extract<MessageKey, `settings.help.article.${string}`>

export type HelpSlug =
  | 'getting-started'
  | 'planning-a-trip-day-by-day'
  | 'money-and-who-owes-what'
  | 'packing-lists'
  | 'sharing-a-trip'
  | 'your-account-and-security'
  | 'keyboard-shortcuts'
  | 'plans-and-billing'

/** Param-free screens an article may point at. */
export type HelpRoute = '/trips' | '/settings'

export type HelpLinkTarget = HelpRoute | { article: HelpSlug; anchor?: string }

export type HelpBlock =
  | { kind: 'paragraph'; text: HelpKey }
  | { kind: 'heading'; level: 2 | 3; text: HelpKey; anchor: string }
  | { kind: 'list'; ordered: boolean; items: ReadonlyArray<HelpKey> }
  | {
      kind: 'steps'
      items: ReadonlyArray<{ title: HelpKey; detail: HelpKey }>
    }
  | { kind: 'callout'; tone: 'info' | 'warning'; title: HelpKey; text: HelpKey }
  /** `keys` are what is printed on the caps, so they are not translated. */
  | { kind: 'shortcut'; keys: ReadonlyArray<string>; description: HelpKey }
  | { kind: 'link'; to: HelpLinkTarget; label: HelpKey; description: HelpKey }

export interface HelpArticle {
  readonly slug: HelpSlug
  readonly title: HelpKey
  readonly summary: HelpKey
  readonly blocks: ReadonlyArray<HelpBlock>
}
