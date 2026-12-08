import { describe, expect, it } from 'vitest'
import {
  MAX_LABELS_PER_COLLECTION,
  MAX_LABELS_PER_PLACE,
  foldLabelName,
} from '../labels'

describe('collection label rules', () => {
  it('treats case, outer spaces and Unicode form as the same name', () => {
    expect(foldLabelName('  Café ')).toBe(foldLabelName('café'))
    expect(foldLabelName('BRUNCH')).toBe(foldLabelName('brunch'))
    expect(foldLabelName('Cafe')).not.toBe(foldLabelName('Café'))
  })
  it('caps a collection at 30 labels and a place at 16', () => {
    expect(MAX_LABELS_PER_COLLECTION).toBe(30)
    expect(MAX_LABELS_PER_PLACE).toBe(16)
  })
})
