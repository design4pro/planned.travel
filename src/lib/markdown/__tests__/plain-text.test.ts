import { describe, expect, it } from 'vitest'

import { plainText } from '../plain-text'

describe('plainText', () => {
  it('keeps the words and drops the marks', () => {
    expect(
      plainText(
        '# Arrival\n\nWe **walked** to [the harbour](https://example.com) and _ate_.\n\n- `tarts`\n- coffee\n\n> twice',
      ),
    ).toBe('Arrival We walked to the harbour and ate. tarts coffee twice')
  })

  it('reads the cells of a table and the lines of a fence', () => {
    expect(plainText('| a | b |\n| - | - |\n| c | d |\n\n```\ne\nf\n```')).toBe(
      'a b c d e f',
    )
  })

  it('is empty for nothing to say', () => {
    expect(plainText('---')).toBe('')
  })
})
