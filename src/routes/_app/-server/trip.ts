/**
 * Reads for one trip: the workspace header, and one handler per module tab.
 *
 * Every handler starts from `requireTrip`, so a trip id from another tenant
 * becomes a 404 before any child row is touched — the repository layer's
 * guarantee, surfaced at the route boundary.
 */
import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

import {
  NotFoundError,
  getMemberBalances,
  countTripPlaces,
  getStorageUsage,
  getTripItinerary,
  getTripSpendSummary,
  getTripStorageBytes,
  listBudgetItems,
  listCategories,
  ensureDefaultCategories,
  listSettlements,
  listTripDayNotes,
  listTripDays,
  listTripExpenses,
  listTripFiles,
  listCategoryAssignees,
  listTripCategories,
  listTripListsWithProgress,
  listTripMembers,
  tripRoleFor,
  listTripPlacesWithTags,
  listUnscheduledPlaces,
  canWritePlan,
  listUserProfiles,
  requireTrip,
  resolveQuotas,
  listItems,
} from '#/server/repos'
import { serverToday } from '#/server/clock'
import { ABSENT } from '#/lib/absence'
import { nullWhenMissing } from '#/server/fns/-lib/absence'
import { appScope } from './context'
import { isoOfRequired } from '#/server/serialise'

import type { OrAbsent } from '#/lib/absence'
import type { TenantScope } from '#/server/repos'
import type { DayNote } from '#/server/db/types'

export const tripInput = z.object({ tripId: z.string().trim().min(1).max(64) })

/* ------------------------------------------------------------------ shapes */

export interface PersonChip {
  readonly userId: string
  readonly name: string
  readonly email: string
  readonly image: string | null
  readonly role: string
}

export interface TripDetail {
  readonly id: string
  readonly title: string
  readonly slug: string
  readonly summary: string | null
  readonly description: string | null
  readonly destination: string | null
  readonly status: string
  readonly visibility: string
  readonly startDate: string | null
  readonly endDate: string | null
  readonly timezone: string | null
  readonly currency: string
  readonly countryCodes: ReadonlyArray<string>
  readonly coverImageUrl: string | null
  readonly accentColour: string | null
  readonly budgetTargetMinor: number | null
  readonly isArchived: boolean
}

export interface TripHeaderPayload {
  readonly today: string
  readonly trip: TripDetail
  readonly people: ReadonlyArray<PersonChip>
  readonly dayCount: number
}

type TripHeaderResult =
  { readonly found: false } | ({ readonly found: true } & TripHeaderPayload)

/* ------------------------------------------------------------------ header */

export async function loadPeople(
  tripId: string,
  scope: TenantScope,
): Promise<Array<PersonChip>> {
  const members = await listTripMembers(scope, tripId)
  const profiles = await listUserProfiles(
    scope,
    members.map((row) => row.userId),
  )
  const byUser = new Map(profiles.map((row) => [row.userId, row]))

  return members.map((row) => {
    const profile = byUser.get(row.userId)
    return {
      userId: row.userId,
      name: profile?.name ?? 'Removed traveller',
      email: profile?.email ?? '',
      image: profile?.image ?? null,
      role: row.role,
    }
  })
}

export const loadTripHeader = createServerFn({ method: 'GET' })
  .validator(tripInput)
  .handler(async ({ data }): Promise<TripHeaderResult> => {
    const scope = await appScope()
    let trip
    try {
      trip = await requireTrip(scope, data.tripId)
    } catch (error) {
      if (error instanceof NotFoundError) return { found: false }
      throw error
    }

    const [people, days] = await Promise.all([
      loadPeople(trip.id, scope),
      listTripDays(scope, trip.id),
    ])

    return {
      found: true,
      today: serverToday(),
      dayCount: days.length,
      people,
      trip: {
        id: trip.id,
        title: trip.title,
        slug: trip.slug,
        summary: trip.summary,
        description: trip.description,
        destination: trip.destination,
        status: trip.status,
        visibility: trip.visibility,
        startDate: trip.startDate,
        endDate: trip.endDate,
        timezone: trip.timezone,
        currency: trip.currency,
        countryCodes: trip.countryCodes ?? [],
        coverImageUrl: trip.coverImageUrl,
        accentColour: trip.accentColour,
        budgetTargetMinor: trip.budgetTargetMinor,
        isArchived: trip.isArchived,
      },
    }
  })

/* -------------------------------------------------------------------- plan */

export interface PlanStop {
  readonly assignmentId: string
  readonly placeId: string
  readonly name: string
  readonly address: string | null
  readonly city: string | null
  readonly categoryId: string | null
  readonly startTime: string | null
  readonly endTime: string | null
  readonly durationMinutes: number | null
  readonly reservationStatus: string
  readonly transportMode: string | null
  readonly notes: string | null
  readonly participantUserIds: ReadonlyArray<string>
}

export interface PlanDay {
  readonly dayId: string
  readonly dayNumber: number
  readonly date: string | null
  readonly title: string | null
  readonly stops: ReadonlyArray<PlanStop>
  readonly notes: ReadonlyArray<{
    readonly id: string
    readonly body: string
    readonly time: string | null
  }>
  readonly accommodations: ReadonlyArray<{
    readonly id: string
    readonly name: string
    readonly address: string | null
    readonly checkInTime: string | null
    readonly checkOutTime: string | null
  }>
}

export interface PlanPlace {
  readonly id: string
  readonly name: string
  readonly city: string | null
  readonly address: string | null
  readonly categoryId: string | null
  readonly durationMinutes: number
  readonly isVisited: boolean
  readonly lat: number | null
  readonly lng: number | null
  readonly tags: ReadonlyArray<{ readonly id: string; readonly name: string }>
}

export interface CategoryChip {
  readonly id: string
  readonly name: string
  readonly colour: string
  readonly slug: string
  /** `lucide-react` icon name in kebab case, e.g. `bed-double`. */
  readonly icon: string
}

export interface PlanPayload {
  readonly days: ReadonlyArray<PlanDay>
  readonly unscheduled: ReadonlyArray<PlanPlace>
  readonly inventory: ReadonlyArray<PlanPlace>
  readonly categories: ReadonlyArray<CategoryChip>
  readonly scheduledCount: number
}

export const loadTripPlan = createServerFn({ method: 'GET' })
  .validator(tripInput)
  .handler(async ({ data }): Promise<PlanPayload> => {
    const scope = await appScope()
    const trip = await requireTrip(scope, data.tripId)
    await ensureDefaultCategories(scope)

    // The notes come from their own read rather than from the itinerary: this is the only handler
    // that renders them, and `getTripItinerary`'s other two callers discard them (#393).
    const [itinerary, notes, unscheduled, inventory, categories] =
      await Promise.all([
        getTripItinerary(scope, trip.id),
        listTripDayNotes(scope, trip.id),
        listUnscheduledPlaces(scope, trip.id),
        listTripPlacesWithTags(scope, trip.id),
        listCategories(scope),
      ])

    const tagsByPlace = new Map(
      inventory.map((place) => [
        place.id,
        place.tags.map((tag) => ({ id: tag.id, name: tag.name })),
      ]),
    )

    const notesByDay = new Map<string, Array<DayNote>>()
    for (const note of notes) {
      const bucket = notesByDay.get(note.dayId)
      if (bucket) {
        bucket.push(note)
      } else {
        notesByDay.set(note.dayId, [note])
      }
    }

    const days: Array<PlanDay> = itinerary.map((entry) => ({
      dayId: entry.day.id,
      dayNumber: entry.day.dayNumber,
      date: entry.day.date,
      title: entry.day.title,
      stops: entry.stops.map((stop) => ({
        assignmentId: stop.assignment.id,
        placeId: stop.place.id,
        name: stop.place.name,
        address: stop.place.address,
        city: stop.place.city,
        categoryId: stop.place.categoryId,
        startTime: stop.assignment.startTime,
        endTime: stop.assignment.endTime,
        durationMinutes: stop.assignment.durationMinutes,
        reservationStatus: stop.assignment.reservationStatus,
        transportMode: stop.assignment.transportMode,
        notes: stop.assignment.notes,
        participantUserIds: stop.participantUserIds,
      })),
      notes: (notesByDay.get(entry.day.id) ?? []).map((note) => ({
        id: note.id,
        body: note.body,
        time: note.time,
      })),
      accommodations: entry.accommodations.map((stay) => ({
        id: stay.id,
        name: stay.name,
        address: stay.address,
        checkInTime: stay.checkInTime,
        checkOutTime: stay.checkOutTime,
      })),
    }))

    return {
      days,
      categories: categories.map((row) => ({
        id: row.id,
        name: row.name,
        colour: row.colour,
        slug: row.slug,
        icon: row.icon,
      })),
      scheduledCount: days.reduce((total, day) => total + day.stops.length, 0),
      unscheduled: unscheduled.map((place) => ({
        id: place.id,
        name: place.name,
        city: place.city,
        address: place.address,
        categoryId: place.categoryId,
        durationMinutes: place.durationMinutes,
        isVisited: place.isVisited,
        lat: place.lat,
        lng: place.lng,
        tags: tagsByPlace.get(place.id) ?? [],
      })),
      inventory: inventory.map((place) => ({
        id: place.id,
        name: place.name,
        city: place.city,
        address: place.address,
        categoryId: place.categoryId,
        durationMinutes: place.durationMinutes,
        isVisited: place.isVisited,
        lat: place.lat,
        lng: place.lng,
        tags: place.tags.map((tag) => ({ id: tag.id, name: tag.name })),
      })),
    }
  })

/* ------------------------------------------------------------------ lists */

export interface ListItemRow {
  readonly id: string
  readonly name: string
  readonly category: string | null
  readonly categoryId: string | null
  readonly quantity: number
  readonly weightGrams: number | null
  readonly isDone: boolean
  readonly assignedTo: string | null
  readonly dueDate: string | null
  readonly priority: string
}

export interface ListCategoryRow {
  readonly id: string
  readonly name: string
  /** Who the group is for: people who are still on the trip. */
  readonly assigneeUserIds: ReadonlyArray<string>
}

export interface ListCard {
  readonly id: string
  readonly name: string
  readonly kind: string
  readonly colour: string | null
  readonly ownerUserId: string | null
  readonly weightLimitGrams: number | null
  readonly itemCount: number
  readonly doneCount: number
  readonly weightGrams: number
  readonly categories: ReadonlyArray<ListCategoryRow>
  readonly items: ReadonlyArray<ListItemRow>
}

export interface ListsPayload {
  /** `canWritePlan`: an archived trip is read-only for an owner and an editor too. */
  readonly canWrite: boolean
  /** The reason a writer is refused, for the notice: an archived trip says to restore it. */
  readonly archived: boolean
  readonly lists: ReadonlyArray<ListCard>
  readonly people: ReadonlyArray<PersonChip>
  readonly itemCount: number
  readonly doneCount: number
}

export const loadTripLists = createServerFn({ method: 'GET' })
  .validator(tripInput)
  .handler(async ({ data }): Promise<OrAbsent<ListsPayload>> => {
    const scope = await appScope()
    const trip = await nullWhenMissing(() => requireTrip(scope, data.tripId))
    if (trip === null) return ABSENT

    const [progress, categories, assignees, people, role] = await Promise.all([
      listTripListsWithProgress(scope, trip.id),
      listTripCategories(scope, trip.id),
      listCategoryAssignees(scope, trip.id),
      loadPeople(trip.id, scope),
      tripRoleFor(scope, trip.id, scope.ctx.userId),
    ])

    const items = await Promise.all(
      progress.map((list) => listItems(scope, list.id)),
    )

    const lists: Array<ListCard> = progress.map((list, index) => ({
      id: list.id,
      name: list.name,
      kind: list.kind,
      colour: list.colour,
      ownerUserId: list.ownerUserId,
      weightLimitGrams: list.weightLimitGrams,
      itemCount: list.itemCount,
      doneCount: list.doneCount,
      weightGrams: list.weightGrams,
      categories: categories
        .filter((group) => group.listId === list.id)
        .map(({ id, name }) => ({
          id,
          name,
          assigneeUserIds: assignees.get(id) ?? [],
        })),
      items: (items[index] ?? []).map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        categoryId: item.categoryId,
        quantity: item.quantity,
        weightGrams: item.weightGrams,
        isDone: item.isDone,
        assignedTo: item.assignedTo,
        dueDate: item.dueDate,
        priority: item.priority,
      })),
    }))

    return {
      found: true,
      canWrite: canWritePlan(trip, role),
      archived: trip.isArchived,
      lists,
      people,
      itemCount: lists.reduce((total, list) => total + list.itemCount, 0),
      doneCount: lists.reduce((total, list) => total + list.doneCount, 0),
    }
  })

/* ------------------------------------------------------------------ costs */

export interface ExpenseRow {
  readonly id: string
  readonly title: string
  readonly category: string
  readonly amountMinor: number
  readonly currency: string
  readonly originalAmountMinor: number | null
  readonly originalCurrency: string | null
  readonly spentOn: string
  readonly paidBy: string | null
  readonly splitMethod: string
  readonly notes: string | null
}

export interface BalanceRow {
  readonly userId: string
  readonly paidMinor: number
  readonly shareMinor: number
  readonly balanceMinor: number
}

export interface CostsPayload {
  readonly currency: string
  readonly plannedMinor: number
  readonly spentMinor: number
  readonly budgetTargetMinor: number | null
  readonly expenseCount: number
  readonly byCategory: ReadonlyArray<{
    readonly category: string
    readonly plannedMinor: number
    readonly spentMinor: number
    readonly expenseCount: number
  }>
  readonly expenses: ReadonlyArray<ExpenseRow>
  readonly balances: ReadonlyArray<BalanceRow>
  readonly settlements: ReadonlyArray<{
    readonly id: string
    readonly fromUserId: string
    readonly toUserId: string
    readonly amountMinor: number
    readonly currency: string
    readonly method: string
    readonly settledOn: string
  }>
  readonly budgetItems: ReadonlyArray<{
    readonly id: string
    readonly name: string
    readonly category: string
    readonly plannedAmountMinor: number
    readonly currency: string
  }>
  readonly people: ReadonlyArray<PersonChip>
  readonly viewerUserId: string
}

export const loadTripCosts = createServerFn({ method: 'GET' })
  .validator(tripInput)
  .handler(async ({ data }): Promise<CostsPayload> => {
    const scope = await appScope()
    const trip = await requireTrip(scope, data.tripId)

    const [summary, expenses, balances, settlements, budget, people] =
      await Promise.all([
        getTripSpendSummary(scope, trip.id),
        listTripExpenses(scope, trip.id),
        getMemberBalances(scope, trip.id),
        listSettlements(scope, trip.id),
        listBudgetItems(scope, trip.id),
        loadPeople(trip.id, scope),
      ])

    return {
      currency: summary.currency,
      plannedMinor: summary.plannedMinor,
      spentMinor: summary.spentMinor,
      budgetTargetMinor: summary.budgetTargetMinor,
      expenseCount: summary.expenseCount,
      byCategory: summary.byCategory,
      people,
      viewerUserId: scope.ctx.userId,
      expenses: expenses.map((row) => ({
        id: row.id,
        title: row.title,
        category: row.category,
        amountMinor: row.amountMinor,
        currency: row.currency,
        originalAmountMinor: row.originalAmountMinor,
        originalCurrency: row.originalCurrency,
        spentOn: row.spentOn,
        paidBy: row.paidBy,
        splitMethod: row.splitMethod,
        notes: row.notes,
      })),
      balances: balances.map((row) => ({
        userId: row.userId,
        paidMinor: row.paidMinor,
        shareMinor: row.shareMinor,
        balanceMinor: row.balanceMinor,
      })),
      settlements: settlements.map((row) => ({
        id: row.id,
        fromUserId: row.fromUserId,
        toUserId: row.toUserId,
        amountMinor: row.amountMinor,
        currency: row.currency,
        method: row.method,
        settledOn: row.settledOn,
      })),
      budgetItems: budget.map((row) => ({
        id: row.id,
        name: row.name,
        category: row.category,
        plannedAmountMinor: row.plannedAmountMinor,
        currency: row.currency,
      })),
    }
  })

/* ------------------------------------------------------------------ files */

export interface FileRow {
  readonly id: string
  readonly filename: string
  readonly contentType: string
  readonly sizeBytes: number
  readonly kind: string
  readonly description: string | null
  readonly uploadedBy: string
  readonly createdAt: string
}

export interface FilesPayload {
  /** `canWritePlan`: an archived trip is read-only for an owner and an editor too. */
  readonly canWrite: boolean
  /** The reason a writer is refused, for the notice: an archived trip says to restore it. */
  readonly archived: boolean
  readonly hasPlaces: boolean
  readonly files: ReadonlyArray<FileRow>
  readonly tripBytes: number
  readonly workspaceBytes: number
  readonly limitBytes: number
  readonly byKind: ReadonlyArray<{
    readonly kind: string
    readonly fileCount: number
    readonly bytes: number
  }>
  readonly people: ReadonlyArray<PersonChip>
  /** Whether the trip has a start date: the calendar file has no trip event without one. */
  readonly hasDates: boolean
}

export const loadTripFiles = createServerFn({ method: 'GET' })
  .validator(tripInput)
  .handler(async ({ data }): Promise<OrAbsent<FilesPayload>> => {
    const scope = await appScope()
    const trip = await nullWhenMissing(() => requireTrip(scope, data.tripId))
    if (trip === null) return ABSENT

    const [files, tripBytes, usage, quotas, people, placeCount, role] =
      await Promise.all([
        listTripFiles(scope, trip.id),
        getTripStorageBytes(scope, trip.id),
        getStorageUsage(scope),
        resolveQuotas(scope),
        loadPeople(trip.id, scope),
        countTripPlaces(scope, trip.id),
        tripRoleFor(scope, trip.id, scope.ctx.userId),
      ])

    return {
      found: true,
      canWrite: canWritePlan(trip, role),
      archived: trip.isArchived,
      hasPlaces: placeCount > 0,
      tripBytes,
      people,
      hasDates: trip.startDate !== null,
      workspaceBytes: usage.bytes,
      limitBytes: quotas.limits.storage_bytes,
      byKind: usage.byKind,
      files: files.map((row) => ({
        id: row.id,
        filename: row.filename,
        contentType: row.contentType,
        sizeBytes: row.sizeBytes,
        kind: row.kind,
        description: row.description,
        uploadedBy: row.uploadedBy,
        createdAt: isoOfRequired(row.createdAt),
      })),
    }
  })
