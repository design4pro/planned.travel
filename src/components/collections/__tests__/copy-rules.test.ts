// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const files = [
  ...readdirSync('src/components/collections')
    .filter((name) => name.endsWith('.tsx'))
    .map((name) => `src/components/collections/${name}`),
  'src/routes/_app/collections/$collectionId.tsx',
  'src/routes/_app/collections/index.tsx',
]

// TypeScript 7 ships no parser API, so these read the source text.
const SPOKEN_LITERAL =
  /\b(?:alt|aria-label|closeLabel|description|eyebrow|label|legend|placeholder|title)="[^"]*\p{L}[^"]*"/gu
const TEXT_LITERAL = /(?<![=-])>[^<>{}()=;]*\p{L}[^<>{}()=;]*<\//gu

function literals(file: string): Array<string> {
  const source = readFileSync(file, 'utf8')
  return [
    ...(source.match(SPOKEN_LITERAL) ?? []),
    ...(source.match(TEXT_LITERAL) ?? []),
  ]
}

describe('collection copy rules', () => {
  it.each(files)('%s carries no literal text', (file) => {
    expect(literals(file)).toEqual([])
  })
  it.each(files)('%s uses logical properties', (file) => {
    expect(
      readFileSync(file, 'utf8').match(
        /(?<=[\s'"`:])-?(?:ml|mr|pl|pr|left|right)-[\w[]|text-(?:left|right)\b/g,
      ),
    ).toBeNull()
  })
  it.each(files)('%s mirrors its directional icons', (file) => {
    const icons =
      readFileSync(file, 'utf8').match(
        /<(?:Arrow|Chevron)(?:Left|Right)\w*\b[^>]*>/g,
      ) ?? []
    expect(icons.filter((icon) => !icon.includes('data-mirror-rtl'))).toEqual(
      [],
    )
  })
  it('would catch a literal', () => {
    expect('<p>Hello</p>'.match(TEXT_LITERAL)).not.toBeNull()
    expect('<Field label="Name" />'.match(SPOKEN_LITERAL)).not.toBeNull()
  })
})
