import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'

import { describe, expect, it } from 'vitest'

/**
 * Rules about this directory's source that no type and no runtime assertion can
 * express, so they are read off the shipped files instead.
 *
 * `Intl.DisplayNames` is the obvious way to label a language picker and it
 * disagrees with itself across runtimes: workerd returns CLDR's lower-case
 * `polski` and `čeština`, the WebKit that Safari ships title-cases eight of the
 * twenty-three, and neither set matches the capitalised names `docs/SPEC.md` §8
 * fixed. A name that differs between the server pass and the client pass is a
 * hydration error, which fails the quality bar outright.
 *
 * `Intl.Locale.prototype.textInfo` is the obvious way to ask whether a script
 * runs right to left, and it is `undefined` in workerd, in WebKit and in
 * Chromium — so the code that reaches for it renders Arabic left to right and
 * reports no error at all.
 *
 * Both answers live in the frozen table in `../locales`.
 */

/**
 * Resolved from the project root rather than from `import.meta.url`: this file
 * runs in the jsdom project, where `import.meta.url` is an `http:` URL and
 * `fileURLToPath` refuses it.
 */
const I18N_DIR = join(process.cwd(), 'src', 'lib', 'i18n')

const BANNED: ReadonlyArray<readonly [string, string]> = [
  [
    'Intl.DisplayNames',
    'language names differ between workerd and WebKit; use the frozen table in ../locales',
  ],
  [
    'textInfo',
    'Intl.Locale.prototype.textInfo is undefined in every runtime we deploy to; direction comes from ../locales',
  ],
]

/** The eight modules that make up the runtime. */
const MODULES: ReadonlyArray<string> = [
  'catalogue.ts',
  'index.ts',
  'interpolate.ts',
  'locales.ts',
  'negotiate.ts',
  'plural.ts',
  'provider.tsx',
  'types.ts',
]

/** A line that is entirely comment: `//`, `/*` or a `*` continuation. */
const COMMENT = /^\s*(\/\/|\/\*|\*)/

function shippedSources(directory: string): Array<string> {
  const files: Array<string> = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (entry.isDirectory()) {
      // The tests themselves name the banned APIs, which is how they check.
      if (entry.name !== '__tests__') {
        files.push(...shippedSources(path))
      }
      continue
    }
    if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
      files.push(path)
    }
  }
  return files
}

/** Non-comment lines only: a doc comment may name what the code may not do. */
function codeLines(path: string): ReadonlyArray<string> {
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((line) => !COMMENT.test(line))
}

describe('the shipped i18n source', () => {
  const sources = shippedSources(I18N_DIR)

  it('covers the whole module, so the greps below mean something', () => {
    const names = sources.map((path) =>
      path.slice(I18N_DIR.length + sep.length),
    )
    for (const module of MODULES) {
      expect(names).toContain(module)
    }
    // Catalogue files live under `messages/<locale>/` and are written by other
    // items, so the count grows; the eight above are what this item ships.
    expect(names.length).toBeGreaterThanOrEqual(MODULES.length)
  })

  for (const [api, reason] of BANNED) {
    it(`never calls ${api}`, () => {
      const offenders = sources.filter((path) =>
        codeLines(path).some((line) => line.includes(api)),
      )
      expect(offenders, reason).toEqual([])
    })
  }

  /**
   * A third ban, enforced here for the same reason: the failure is a build
   * failure rather than a test failure, so nothing else in the suite would ever
   * see it. `` import(`./messages/${locale}`) `` reads better than a glob and
   * does not survive the bundle — esbuild cannot tell which files it means, so
   * wrangler tries to emit the whole source directory and the deploy fails
   * outright. `import.meta.glob` has the same requirement for the same reason:
   * its pattern must be a literal.
   */
  it('never builds an import specifier from a variable', () => {
    const offenders = sources.filter((path) =>
      codeLines(path).some((line) => /import\s*\(\s*`/.test(line)),
    )
    expect(
      offenders,
      'a template-literal import() specifier breaks the wrangler bundle; aggregate with import.meta.glob over a literal pattern',
    ).toEqual([])
  })

  it('aggregates catalogues with the glob docs/SPEC.md §8 fixes', () => {
    // The layout and the pattern are one decision. A glob one level shallower
    // matches no namespace file at all, which is how round 2 shipped a parity
    // gate that reported green over a product rendering English.
    const catalogue = codeLines(join(I18N_DIR, 'catalogue.ts')).join('\n')
    expect(catalogue).toContain(
      "import.meta.glob<NamespaceModule>('./messages/*/*.ts')",
    )
  })
})

/**
 * Trip UI copy reaches the screen only through `t()`, so the 23-locale catalogue
 * is the one place a sentence can be translated. A literal in a copy prop or a
 * bare sentence in JSX text bypasses it silently: every locale but English
 * shows the English string, and the parity test cannot see it.
 *
 * The check is a line scan, not a parser, so it is deliberately narrow: copy
 * props holding a string literal, and JSX text lines that read as a sentence.
 * Each entry in `KNOWN_UNCATALOGUED` is a literal still waiting to move; the
 * list is a ratchet, so an entry that no longer matches must be removed.
 */
const TRIP_UI_ROOT = join(process.cwd(), 'src', 'routes', '_app', 'trips')

const COPY_PROP =
  /\b(?:label|placeholder|aria-label|title|hint|alt|emptyText|description)=(?:"([^"{}]*[A-Za-z]{2}[^"{}]*)"|\{\s*(["'])([^"']*[A-Za-z]{2}[^"']*)\2\s*\})/g
const SENTENCE_TEXT = /^\s*[A-Z][a-z]+(?: [a-zA-Z'’,-]+)+[.!?]?\s*$/

/**
 * `path relative to the trips route:literal` pairs that predate the gate. Phase 2
 * of #666 (PR #1983) moves these; remove the entries when it lands.
 */
const KNOWN_UNCATALOGUED: ReadonlyArray<string> = [
  '$tripId/lists.tsx:The lists did not load',
  '$tripId/lists.tsx:Lists',
  '$tripId/lists.tsx:Packed',
  '$tripId/lists.tsx:Pack weight',
  '$tripId/lists.tsx:Still open',
  '$tripId/lists.tsx:Everything, across every list',
]

function tripUiSources(directory: string): Array<string> {
  return readdirSync(directory, { recursive: true })
    .map(String)
    .filter(
      (name) =>
        name.endsWith('.tsx') &&
        !name.includes('__tests__') &&
        !name.endsWith('.test.tsx'),
    )
    .map((name) => join(directory, name))
}

function uncataloguedCopy(): Array<string> {
  const found: Array<string> = []
  for (const path of tripUiSources(TRIP_UI_ROOT)) {
    const relative = path
      .slice(TRIP_UI_ROOT.length + 1)
      .split(sep)
      .join('/')
    const source = readFileSync(path, 'utf8').replace(
      /\/\*[\s\S]*?\*\//g,
      (block) => block.replace(/[^\n]/g, ' '),
    )
    for (const line of source.split('\n').filter((l) => !COMMENT.test(l))) {
      for (const match of line.matchAll(COPY_PROP)) {
        found.push(`${relative}:${match[1] ?? match[3]}`)
      }
      if (SENTENCE_TEXT.test(line)) found.push(`${relative}:${line.trim()}`)
    }
  }
  return found.sort()
}

describe('trip UI copy', () => {
  it('reaches the screen through the catalogue, not a literal', () => {
    const offenders = uncataloguedCopy().filter(
      (entry) => !KNOWN_UNCATALOGUED.includes(entry),
    )
    expect(
      offenders,
      'hardcoded trip copy: add the key to every locale under messages/*/trips.ts or modules.ts and render it with t()',
    ).toEqual([])
  })

  it('drops a known literal from the ratchet once it has moved', () => {
    const present = new Set(uncataloguedCopy())
    const stale = KNOWN_UNCATALOGUED.filter((entry) => !present.has(entry))
    expect(
      stale,
      'remove these entries from KNOWN_UNCATALOGUED: the copy is catalogued now',
    ).toEqual([])
  })
})
