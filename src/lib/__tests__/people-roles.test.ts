import { describe, expect, it } from 'vitest'

import {
  STARTING_ROLES,
  TRIP_ROLES,
  TRIP_ROLE_COPY,
  canInviteToWorkspace,
} from '../people-roles'
import { ORGANIZATION_ROLES } from '#/server/db/auth-schema'
import { TRIP_INVITE_ROLES, TRIP_MEMBER_ROLES } from '#/server/db/schema'

describe('trip roles', () => {
  it('lists all three, most able first', () => {
    expect(TRIP_ROLES).toEqual(['owner', 'editor', 'viewer'])
    expect([...TRIP_ROLES]).toEqual([...TRIP_MEMBER_ROLES])
  })

  it('never starts a person as the owner', () => {
    expect(STARTING_ROLES).toEqual(['editor', 'viewer'])
    expect([...STARTING_ROLES]).toEqual([...TRIP_INVITE_ROLES])
  })

  it('names every role from the catalogue', () => {
    expect(TRIP_ROLE_COPY).toEqual({
      owner: 'trips.people.role.owner',
      editor: 'trips.people.role.editor',
      viewer: 'trips.people.role.viewer',
    })
  })
})

describe('canInviteToWorkspace', () => {
  const expected = { owner: true, admin: true, member: false } as const

  it.each(ORGANIZATION_ROLES)('answers for a workspace %s', (role) => {
    expect(canInviteToWorkspace(role)).toBe(expected[role])
  })
})
