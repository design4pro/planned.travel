// @vitest-environment node
import { readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const files = readdirSync('src/components/journey')
  .filter((name) => name.endsWith('.tsx'))
  .map((name) => `src/components/journey/${name}`)

// TypeScript 7 ships no parser API, so these read the source text.
const SPOKEN_LITERAL =
  /\b(?:alt|aria-label|closeLabel|description|eyebrow|label|legend|placeholder|title)="[^"]*\p{L}[^"]*"/gu
const TEXT_LITERAL = /(?<![=-])>[^<>{}()=;]*\p{L}[^<>{}()=;]*<\//gu

describe('journal component copy rules', () => {
  it.each(files)('%s carries no literal text', (file) => {
    const source = readFileSync(file, 'utf8')
    expect([
      ...(source.match(SPOKEN_LITERAL) ?? []),
      ...(source.match(TEXT_LITERAL) ?? []),
    ]).toEqual([])
  })
  it.each(files)('%s uses logical properties', (file) => {
    expect(
      readFileSync(file, 'utf8').match(
        /(?<=[\s'"`:])-?(?:ml|mr|pl|pr|left|right)-[\w[]|text-(?:left|right)\b/g,
      ),
    ).toBeNull()
  })
})
