import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ADD_TIMEOUT_MS, addPeople } from '../trip-people-add'

const add = vi.hoisted(() => vi.fn())

vi.mock('../../trips/$tripId/-server/people', () => ({ addTripMemberFn: add }))

const ana = { userId: 'u-ana', name: 'Ana', role: 'editor' as const }
const ben = { userId: 'u-ben', name: 'Ben', role: 'viewer' as const }

beforeEach(() => {
  add.mockReset()
})

describe('addPeople', () => {
  it('adds each person in order with the chosen role and reports nobody when all land', async () => {
    add.mockResolvedValue({ ok: true })

    expect(await addPeople('trip-1', [ana, ben])).toEqual([])

    expect(add.mock.calls).toEqual([
      [{ data: { tripId: 'trip-1', userId: 'u-ana', role: 'editor' } }],
      [{ data: { tripId: 'trip-1', userId: 'u-ben', role: 'viewer' } }],
    ])
  })

  it('names the refusals it has a sentence for and keeps going', async () => {
    add
      .mockResolvedValueOnce({ ok: false, reason: 'not-in-workspace' })
      .mockResolvedValueOnce({ ok: false, reason: 'already-on-trip' })

    expect(await addPeople('trip-1', [ana, ben])).toEqual([
      { userId: 'u-ana', name: 'Ana', reason: 'not-in-workspace' },
      { userId: 'u-ben', name: 'Ben', reason: 'already-on-trip' },
    ])
  })

  it('reports a refusal it has no sentence for as unconfirmed, not guessed at', async () => {
    add.mockResolvedValue({ ok: false, reason: 'last-owner' })

    expect(await addPeople('trip-1', [ana])).toEqual([
      { userId: 'u-ana', name: 'Ana', reason: 'unconfirmed' },
    ])
  })

  it('never throws: a call that threw may have landed, so it is unconfirmed', async () => {
    add.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce({
      ok: true,
    })

    expect(await addPeople('trip-1', [ana, ben])).toEqual([
      { userId: 'u-ana', name: 'Ana', reason: 'unconfirmed' },
    ])
    expect(add).toHaveBeenCalledTimes(2)
  })

  it('reports progress before the first call and after every one', async () => {
    add
      .mockResolvedValueOnce({ ok: true })
      .mockRejectedValueOnce(new Error('x'))
    const progress = vi.fn()

    await addPeople('trip-1', [ana, ben], progress)

    expect(progress.mock.calls).toEqual([
      [0, 2],
      [1, 2],
      [2, 2],
    ])
  })

  it('reports no progress when there is nobody to add', async () => {
    const progress = vi.fn()

    await addPeople('trip-1', [], progress)

    expect(progress).not.toHaveBeenCalled()
  })

  describe('with a call that does not answer', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })
    afterEach(() => {
      vi.useRealTimers()
    })

    it('records the person as unconfirmed after 20 seconds and moves on', async () => {
      let answerLate!: (value: unknown) => void
      add
        .mockReturnValueOnce(
          new Promise((resolve) => {
            answerLate = resolve
          }),
        )
        .mockResolvedValueOnce({ ok: true })
      const result = addPeople('trip-1', [ana, ben])

      expect(ADD_TIMEOUT_MS).toBe(20_000)
      await vi.advanceTimersByTimeAsync(ADD_TIMEOUT_MS - 1)
      expect(add).toHaveBeenCalledOnce()
      await vi.advanceTimersByTimeAsync(1)

      expect(await result).toEqual([
        { userId: 'u-ana', name: 'Ana', reason: 'unconfirmed' },
      ])
      expect(add).toHaveBeenCalledTimes(2)
      answerLate({ ok: true })
      expect(vi.getTimerCount()).toBe(0)
    })
  })
})
