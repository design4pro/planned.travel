import { describe, expect, it } from 'vitest'

import { canManageJourney } from '../policy'

describe('canManageJourney', () => {
  it('lets the owner manage their journal', () => {
    expect(canManageJourney({ ownerUserId: 'ada' }, 'ada')).toBe(true)
  })

  it('refuses every other reader', () => {
    expect(canManageJourney({ ownerUserId: 'ada' }, 'ben')).toBe(false)
  })
})
