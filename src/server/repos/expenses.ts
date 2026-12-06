/**
 * Money: the planned budget, what was actually spent, how each expense splits between travellers,
 * and the settlements that clear the resulting debts.
 *
 * Every amount is an integer in the minor unit of its currency (`docs/SPEC.md` §6) — there is no
 * floating point arithmetic in this module. Splits are computed here rather than in the client so
 * that the rounding remainder is distributed once, deterministically, and always sums back to the
 * expense total.
 */

import { and, asc, count, desc, eq, sql, sum } from 'drizzle-orm'
import type { SQL } from 'drizzle-orm'
import { z } from 'zod'
import { impliedRate } from '#/lib/money'
import {
  EXPENSE_CATEGORIES,
  SETTLEMENT_METHODS,
  SPLIT_METHODS,
  budgetItems,
  expenseShares,
  expenses,
  settlements,
} from '#/server/db/schema'
import {
  allOf,
  createTenantRepository,
  prepareTenantInsert,
  tenantFilter,
} from './base'
import { runAtomicBatch, runBatch } from './batch'
import { NotFoundError, RepositoryError } from './context'
import { requireTripDay } from './days'
import { requirePlaceOfTrip } from './places'
import { unlinkReservationsFromExpense } from './reservations'
import { TRIP_WRITE_ROLES } from './trip-roles'
import {
  assertExpectedTripCurrency,
  assertTripRole,
  canWritePlan,
  requireWritableTrip,
  requireTrip,
  tripMemberUserIdsInWorkspace,
} from './trips'
import {
  currencySchema,
  dateSchema,
  definedOnly,
  idSchema,
  longTextSchema,
  minorAmountSchema,
  nonNegativeIntSchema,
  shortTextSchema,
  sortOrderSchema,
  titleSchema,
} from './validation'
import type {
  BudgetItem,
  Expense,
  ExpenseShare,
  Settlement,
  Trip,
} from '#/server/db/types'
import type { TenantScope } from './base'

export const budgetItemsRepository = createTenantRepository(
  budgetItems,
  'budget item',
)
export const expensesRepository = createTenantRepository(expenses, 'expense')
export const expenseSharesRepository = createTenantRepository(
  expenseShares,
  'expense share',
)
export const settlementsRepository = createTenantRepository(
  settlements,
  'settlement',
)

/* -------------------------------------------------------------------------------------------------
 * Who writes money
 * ---------------------------------------------------------------------------------------------- */

/**
 * Trip roles that may change a trip's money: its expenses, their shares, its payments and its
 * planned budget lines. A `viewer` reads the ledger, and so does a workspace member who only sees an
 * organization-visible trip (`GLOSSARY.md`, "Trip member").
 *
 * An alias of {@link TRIP_WRITE_ROLES}, the trip's one writer-role list, read from `trip-roles.ts`
 * rather than `trips.ts` because this module is reached from `trips.ts` through an import cycle and
 * a module-scope read of `trips.ts` could find it uninitialised. Enforcement is {@link assertTripRole},
 * the trip's own guard, through {@link requireMoneyTrip}. The costs affordance delegates to
 * {@link canWritePlan}, the trip-owned predicate, through {@link canWriteMoney}.
 */
export const MONEY_WRITE_ROLES = TRIP_WRITE_ROLES

/**
 * Whether the costs screen may offer writes. Money follows the trip-owned rule for the plan:
 * an owner or editor on a trip that has not been archived.
 */
export function canWriteMoney(
  trip: Pick<Trip, 'isArchived'>,
  role: string | null,
): boolean {
  return canWritePlan(trip, role)
}

/**
 * Every money writer checks readability, then archiving, then role. The trip-owned writable
 * guard keeps inaccessible trips indistinguishable from missing ones before any archive refusal.
 */
async function requireMoneyTrip(
  scope: TenantScope,
  tripId: string,
  expectedTripCurrency?: string,
): Promise<Trip> {
  const trip = await requireWritableTrip(scope, tripId)
  await assertTripRole(scope, tripId, MONEY_WRITE_ROLES)
  assertExpectedTripCurrency(trip, expectedTripCurrency)
  return trip
}

/* -------------------------------------------------------------------------------------------------
 * Rows of the trip in the request
 * ---------------------------------------------------------------------------------------------- */

/*
 * A money writer is handed two ids: the trip the caller is working in and the row it changes. The
 * trip is checked for readability, but a row looked up by its own id alone is found wherever it
 * lives in the workspace, so someone who may read any trip could rewrite another trip's ledger -
 * a private one included. Every writer below therefore asks for the pair, after the trip itself
 * has been checked, and a row of another trip answers exactly as a row that is not there: the
 * same {@link NotFoundError}, so the refusal does not say which ids exist. The role follows the
 * trip check and precedes the row lookup, so a viewer is refused whether or not the id exists.
 */

async function requireTripExpense(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
  expectedTripCurrency?: string,
): Promise<Expense> {
  await requireMoneyTrip(scope, tripId, expectedTripCurrency)
  return requireExpenseOfTrip(scope, tripId, expenseId)
}

/**
 * The expense, when it is an expense of `tripId`: `NotFoundError` otherwise, the same answer a
 * missing id gets, so naming another trip's expense reveals nothing about it. The trip binding and
 * nothing else - no money role - for a repository that only links to an expense, like a file.
 */
export async function requireExpenseOfTrip(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
): Promise<Expense> {
  const expense = await expensesRepository.findOne(
    scope,
    allOf(eq(expenses.id, expenseId), eq(expenses.tripId, tripId)),
  )
  if (expense === null) {
    throw new NotFoundError(expensesRepository.entityName, expenseId)
  }
  return expense
}

async function requireTripBudgetItem(
  scope: TenantScope,
  tripId: string,
  budgetItemId: string,
  expectedTripCurrency?: string,
): Promise<BudgetItem> {
  await requireMoneyTrip(scope, tripId, expectedTripCurrency)
  const item = await budgetItemsRepository.findOne(
    scope,
    allOf(eq(budgetItems.id, budgetItemId), eq(budgetItems.tripId, tripId)),
  )
  if (item === null) {
    throw new NotFoundError(budgetItemsRepository.entityName, budgetItemId)
  }
  return item
}

async function requireTripShare(
  scope: TenantScope,
  tripId: string,
  shareId: string,
): Promise<ExpenseShare> {
  await requireMoneyTrip(scope, tripId)
  const share = await expenseSharesRepository.findOne(
    scope,
    allOf(eq(expenseShares.id, shareId), eq(expenseShares.tripId, tripId)),
  )
  if (share === null) {
    throw new NotFoundError(expenseSharesRepository.entityName, shareId)
  }
  return share
}

async function requireTripSettlement(
  scope: TenantScope,
  tripId: string,
  settlementId: string,
): Promise<Settlement> {
  await requireMoneyTrip(scope, tripId)
  const settlement = await settlementsRepository.findOne(
    scope,
    allOf(eq(settlements.id, settlementId), eq(settlements.tripId, tripId)),
  )
  if (settlement === null) {
    throw new NotFoundError(settlementsRepository.entityName, settlementId)
  }
  return settlement
}

/* -------------------------------------------------------------------------------------------------
 * People of the trip in the request
 * ---------------------------------------------------------------------------------------------- */

/*
 * A split, a payer and both sides of a payment are plain user ids, and `getMemberBalances` groups by
 * them without asking who is on the trip, so an id nobody checked would surface as a balance row of
 * a stranger. The people a money write may name are the trip's members who are still in the
 * workspace (`trip_members` narrowed by the `member` table, not everyone who may read the trip: an
 * organization-visible trip is readable by the whole workspace) and whoever the trip's money
 * already carries. A person who has left the workspace keeps their `trip_members` row, so without
 * the narrowing they would still count as a full member; with it they can no longer be put on new
 * money, and they are accepted again if they return (#1034). The second half is what lets a person
 * who has since left the trip or the workspace keep their expense editable and their debt payable;
 * a person the money has never seen is always refused.
 *
 * One refusal for the whole submitted set: {@link NotFoundError} prints the id it is given, so the
 * message names the request rather than any id in it, and the caller cannot tell which id was wrong.
 */

async function requireTripPeople(
  scope: TenantScope,
  tripId: string,
  userIds: ReadonlyArray<string | null | undefined>,
  alreadyOnMoney: () => Promise<ReadonlyArray<string>>,
): Promise<void> {
  const named = new Set(userIds.filter((id): id is string => !!id))
  if (named.size === 0) {
    return
  }
  const members = new Set(await tripMemberUserIdsInWorkspace(scope, tripId))
  const outsiders = [...named].filter((id) => !members.has(id))
  if (outsiders.length === 0) {
    return
  }
  const known = new Set(await alreadyOnMoney())
  if (outsiders.some((id) => !known.has(id))) {
    throw new NotFoundError('trip member', 'named in the request')
  }
}

/** Who one expense already carries: its payer and everyone it is split between. */
async function peopleOnExpense(
  scope: TenantScope,
  expense: Expense,
): Promise<Array<string>> {
  const shares = await expenseSharesRepository.findMany(scope, {
    where: eq(expenseShares.expenseId, expense.id),
  })
  return [
    ...(expense.paidBy === null ? [] : [expense.paidBy]),
    ...shares.map((share) => share.userId),
  ]
}

/** Who still has money on the trip: a balance that is not zero, whether they owe or are owed. */
async function peopleWithBalance(
  scope: TenantScope,
  tripId: string,
): Promise<Array<string>> {
  const balances = await getMemberBalances(scope, tripId)
  return balances
    .filter((row) => row.balanceMinor !== 0)
    .map((row) => row.userId)
}

/* -------------------------------------------------------------------------------------------------
 * Inputs
 * ---------------------------------------------------------------------------------------------- */

const categorySchema = z.enum(EXPENSE_CATEGORIES)
const splitMethodSchema = z.enum(SPLIT_METHODS)

export const splitParticipantInput = z.object({
  userId: idSchema,
  /** Relative weight for `shares`, ignored by the other methods. */
  weight: z.number().finite().min(0).max(1000).optional(),
  /** Exact amount for `exact`, in the expense's minor unit. */
  shareMinor: minorAmountSchema.optional(),
  /** Whole or fractional percent for `percentage`; the set must add up to 100. */
  percentage: z.number().finite().min(0).max(100).optional(),
})
export type SplitParticipantInput = z.infer<typeof splitParticipantInput>

/**
 * The currency the form was filled in under, sent by the five client-originated money writers. A
 * trip re-based since (`./trip-currency`) refuses the write with `costs.refusal.tripCurrencyChanged`
 * before anything is stored; it is a guard, never a column, and is stripped before the row is built.
 */
const expectedTripCurrency = currencySchema.optional()

export const createBudgetItemInput = z.object({
  tripId: idSchema,
  expectedTripCurrency,
  category: categorySchema.optional(),
  name: titleSchema,
  plannedAmountMinor: minorAmountSchema.optional(),
  currency: currencySchema.optional(),
  persons: nonNegativeIntSchema.max(1000).nullish(),
  days: nonNegativeIntSchema.max(1000).nullish(),
  note: shortTextSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type CreateBudgetItemInput = z.infer<typeof createBudgetItemInput>

export const updateBudgetItemInput = z.object({
  expectedTripCurrency,
  category: categorySchema.optional(),
  name: titleSchema.optional(),
  plannedAmountMinor: minorAmountSchema.optional(),
  currency: currencySchema.optional(),
  persons: nonNegativeIntSchema.max(1000).nullish(),
  days: nonNegativeIntSchema.max(1000).nullish(),
  note: shortTextSchema.nullish(),
  sortOrder: sortOrderSchema.optional(),
})
export type UpdateBudgetItemInput = z.infer<typeof updateBudgetItemInput>

/**
 * What an expense made in a currency other than the trip's own keeps beside the converted amount:
 * the sum that actually left the account, the currency it was in, and the rate frozen at the
 * moment it was recorded. A settlement keeps the first two and derives the third itself.
 */
const sourceAmountFields = {
  originalAmountMinor: minorAmountSchema.nullish(),
  originalCurrency: currencySchema.nullish(),
  exchangeRate: z.number().finite().positive().nullish(),
}

/** Compare with the stored row inside the UPDATE so an intervening edit cannot outlive its figure. */
function sourceWhenUnchanged(
  table: typeof expenses | typeof budgetItems,
  unchanged: SQL,
) {
  return {
    originalAmountMinor: sql`case when ${unchanged} then ${table.originalAmountMinor} end`,
    originalCurrency: sql`case when ${unchanged} then ${table.originalCurrency} end`,
    exchangeRate: sql`case when ${unchanged} then ${table.exchangeRate} end`,
  }
}

const expenseFields = {
  expectedTripCurrency,
  dayId: idSchema.nullish(),
  placeId: idSchema.nullish(),
  budgetItemId: idSchema.nullish(),
  category: categorySchema.optional(),
  title: titleSchema,
  amountMinor: minorAmountSchema,
  currency: currencySchema.optional(),
  ...sourceAmountFields,
  spentOn: dateSchema,
  paidBy: idSchema.nullish(),
  splitMethod: splitMethodSchema.optional(),
  notes: longTextSchema.nullish(),
}

export const createExpenseInput = z.object({
  tripId: idSchema,
  ...expenseFields,
  /** Who shares this expense. Omit for an expense that is not split. */
  participants: z.array(splitParticipantInput).max(100).optional(),
})
export type CreateExpenseInput = z.infer<typeof createExpenseInput>

export const updateExpenseInput = z.object({
  ...expenseFields,
  title: titleSchema.optional(),
  amountMinor: minorAmountSchema.optional(),
  spentOn: dateSchema.optional(),
  participants: z.array(splitParticipantInput).max(100).optional(),
})
export type UpdateExpenseInput = z.infer<typeof updateExpenseInput>

/**
 * A payment recorded against a trip.
 *
 * `amountMinor` is the sum in the trip's own currency, as the payer's statement shows it. A payment
 * made in another currency also names the sum that actually left the account and its currency;
 * {@link createSettlement} derives the rate from that pair and freezes it. The database holds no
 * `CHECK` for any of it - one would rebuild the table on SQLite - so the invariants are the
 * writer's: both source fields or neither, and a source amount that is not zero.
 *
 * There is no rate field, and the object is strict, so a client that sends one is refused as an
 * unrecognised key rather than trusted or silently dropped: a rate that disagreed with the amounts
 * printed beside it would put a lie under the row. `currency` is accepted only so a caller that
 * names the trip's own can be told apart from one that names another, which is refused.
 */
export const createSettlementInput = z.strictObject({
  tripId: idSchema,
  expectedTripCurrency,
  fromUserId: idSchema,
  toUserId: idSchema,
  amountMinor: minorAmountSchema,
  currency: currencySchema.optional(),
  originalAmountMinor: sourceAmountFields.originalAmountMinor,
  originalCurrency: sourceAmountFields.originalCurrency,
  method: z.enum(SETTLEMENT_METHODS).optional(),
  settledOn: dateSchema,
  note: shortTextSchema.nullish(),
})
export type CreateSettlementInput = z.infer<typeof createSettlementInput>

/* -------------------------------------------------------------------------------------------------
 * Split arithmetic
 * ---------------------------------------------------------------------------------------------- */

export interface ComputedShare {
  readonly userId: string
  readonly shareMinor: number
  readonly weight: number
}

/**
 * Splits `amountMinor` across `participants` by `method`. The result always sums exactly to
 * `amountMinor`: the rounding remainder is handed out one minor unit at a time, in participant order,
 * so the same input always produces the same split.
 */
export function computeShares(
  amountMinor: number,
  method: (typeof SPLIT_METHODS)[number],
  participants: ReadonlyArray<SplitParticipantInput>,
): Array<ComputedShare> {
  if (participants.length === 0) {
    return []
  }

  if (method === 'exact') {
    const total = participants.reduce(
      (sumSoFar, part) => sumSoFar + (part.shareMinor ?? 0),
      0,
    )
    if (total !== amountMinor) {
      throw new RepositoryError(
        `Exact shares must add up to the expense total (${total} vs ${amountMinor}).`,
        'SPLIT_MISMATCH',
      )
    }
    return participants.map((part) => ({
      userId: part.userId,
      shareMinor: part.shareMinor ?? 0,
      weight: 1,
    }))
  }

  const weights = participants.map((part) => {
    if (method === 'equal') {
      return 1
    }
    if (method === 'percentage') {
      return part.percentage ?? 0
    }
    return part.weight ?? 1
  })

  const weightTotal = weights.reduce((sumSoFar, weight) => sumSoFar + weight, 0)
  if (weightTotal <= 0) {
    throw new RepositoryError(
      'A split needs at least one positive weight.',
      'SPLIT_MISMATCH',
    )
  }
  if (method === 'percentage' && Math.abs(weightTotal - 100) > 0.001) {
    throw new RepositoryError(
      'Percentage shares must add up to 100.',
      'SPLIT_MISMATCH',
    )
  }

  const raw = weights.map((weight) =>
    Math.floor((amountMinor * weight) / weightTotal),
  )
  let remainder =
    amountMinor - raw.reduce((sumSoFar, value) => sumSoFar + value, 0)

  return participants.map((part, index) => {
    const extra = remainder > 0 ? 1 : 0
    remainder -= extra
    return {
      userId: part.userId,
      shareMinor: (raw[index] ?? 0) + extra,
      weight: weights[index] ?? 1,
    }
  })
}

/* -------------------------------------------------------------------------------------------------
 * Budget items
 * ---------------------------------------------------------------------------------------------- */

export async function listBudgetItems(
  scope: TenantScope,
  tripId: string,
): Promise<Array<BudgetItem>> {
  return budgetItemsRepository.findMany(scope, {
    where: eq(budgetItems.tripId, tripId),
    orderBy: [asc(budgetItems.sortOrder), asc(budgetItems.id)],
  })
}

export async function createBudgetItem(
  scope: TenantScope,
  input: CreateBudgetItemInput,
): Promise<BudgetItem> {
  const { expectedTripCurrency: expected, ...values } =
    createBudgetItemInput.parse(input)
  await requireMoneyTrip(scope, values.tripId, expected)
  return budgetItemsRepository.insert(scope, values)
}

export async function updateBudgetItem(
  scope: TenantScope,
  tripId: string,
  budgetItemId: string,
  input: UpdateBudgetItemInput,
): Promise<BudgetItem> {
  const { expectedTripCurrency: expected, ...patch } =
    updateBudgetItemInput.parse(input)
  await requireTripBudgetItem(scope, tripId, budgetItemId, expected)
  const unchanged = and(
    patch.plannedAmountMinor === undefined
      ? undefined
      : eq(budgetItems.plannedAmountMinor, patch.plannedAmountMinor),
    patch.currency === undefined
      ? undefined
      : eq(budgetItems.currency, patch.currency),
  )
  if (!unchanged) {
    return budgetItemsRepository.requireUpdate(
      scope,
      budgetItemId,
      definedOnly(patch),
    )
  }
  const [item] = await scope.db
    .update(budgetItems)
    .set({
      ...definedOnly(patch),
      ...sourceWhenUnchanged(budgetItems, unchanged),
    })
    .where(
      tenantFilter(
        scope,
        budgetItems,
        eq(budgetItems.id, budgetItemId),
        eq(budgetItems.tripId, tripId),
      ),
    )
    .returning()
  if (!item) {
    throw new NotFoundError(budgetItemsRepository.entityName, budgetItemId)
  }
  return item
}

export async function deleteBudgetItem(
  scope: TenantScope,
  tripId: string,
  budgetItemId: string,
): Promise<void> {
  await requireTripBudgetItem(scope, tripId, budgetItemId)
  await budgetItemsRepository.requireRemove(scope, budgetItemId)
}

/* -------------------------------------------------------------------------------------------------
 * Expenses
 * ---------------------------------------------------------------------------------------------- */

export async function listTripExpenses(
  scope: TenantScope,
  tripId: string,
  options: {
    readonly category?: (typeof EXPENSE_CATEGORIES)[number]
    readonly limit?: number
  } = {},
): Promise<Array<Expense>> {
  return expensesRepository.findMany(scope, {
    where: and(
      eq(expenses.tripId, tripId),
      options.category ? eq(expenses.category, options.category) : undefined,
    ),
    orderBy: [desc(expenses.spentOn), desc(expenses.id)],
    limit: options.limit,
  })
}

export async function getExpense(
  scope: TenantScope,
  expenseId: string,
): Promise<Expense | null> {
  return expensesRepository.findById(scope, expenseId)
}

export interface ExpenseWithShares {
  readonly expense: Expense
  readonly shares: ReadonlyArray<ExpenseShare>
}

/** One expense with its split rows — the expense detail sheet. */
export async function getExpenseWithShares(
  scope: TenantScope,
  expenseId: string,
): Promise<ExpenseWithShares> {
  const expense = await expensesRepository.requireById(scope, expenseId)
  const shares = await expenseSharesRepository.findMany(scope, {
    where: eq(expenseShares.expenseId, expenseId),
    orderBy: [asc(expenseShares.id)],
  })
  return { expense, shares }
}

/**
 * Parses a new expense and runs every guard that precedes its insert: the trip is readable,
 * writable and not archived, the caller holds a money role, the trip currency matches the caller's
 * expectation, and the day, place, budget line and people it names belong to the trip.
 *
 * The one place those guards live, shared by {@link createExpense} and the writer that creates a
 * booking's cost line together with its link, so the two cannot drift apart.
 */
export async function prepareExpenseInsert(
  scope: TenantScope,
  input: CreateExpenseInput,
) {
  const {
    participants,
    expectedTripCurrency: expected,
    ...values
  } = createExpenseInput.parse(input)
  await requireMoneyTrip(scope, values.tripId, expected)
  if (values.dayId) {
    await requireTripDay(scope, values.tripId, values.dayId)
  }
  if (values.placeId) {
    await requirePlaceOfTrip(scope, values.tripId, values.placeId)
  }
  if (values.budgetItemId) {
    await requireTripBudgetItem(scope, values.tripId, values.budgetItemId)
  }
  await requireTripPeople(
    scope,
    values.tripId,
    [values.paidBy, ...(participants ?? []).map((part) => part.userId)],
    async () => [],
  )
  return { values, participants }
}

/** Creates an expense and, when participants are supplied, its split rows. */
export async function createExpense(
  scope: TenantScope,
  input: CreateExpenseInput,
): Promise<ExpenseWithShares> {
  const { values, participants } = await prepareExpenseInsert(scope, input)

  const expense = await expensesRepository.insert(scope, {
    ...values,
    createdBy: scope.ctx.userId,
  })

  const shares = await writeShares(
    scope,
    expense,
    participants ?? [],
    values.splitMethod ?? 'equal',
  )
  return { expense, shares }
}

export async function updateExpense(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
  input: UpdateExpenseInput,
): Promise<ExpenseWithShares> {
  const {
    participants,
    expectedTripCurrency: expected,
    ...patch
  } = updateExpenseInput.parse(input)
  const existing = await requireTripExpense(scope, tripId, expenseId, expected)
  if (patch.dayId) {
    await requireTripDay(scope, existing.tripId, patch.dayId)
  }
  if (patch.placeId) {
    await requirePlaceOfTrip(scope, existing.tripId, patch.placeId)
  }
  if (patch.budgetItemId) {
    await requireTripBudgetItem(scope, existing.tripId, patch.budgetItemId)
  }
  await requireTripPeople(
    scope,
    existing.tripId,
    [patch.paidBy, ...(participants ?? []).map((part) => part.userId)],
    () => peopleOnExpense(scope, existing),
  )
  const expense = await expensesRepository.requireUpdate(
    scope,
    expenseId,
    definedOnly(patch),
  )

  if (participants === undefined) {
    const shares = await expenseSharesRepository.findMany(scope, {
      where: eq(expenseShares.expenseId, expenseId),
    })
    return { expense, shares }
  }

  const shares = await writeShares(
    scope,
    expense,
    participants,
    patch.splitMethod ?? expense.splitMethod,
  )
  return { expense, shares }
}

/** What a booking's price change needs from its cost line: the three figures the booking owns. */
const repriceExpenseInput = z.object({
  title: titleSchema,
  amountMinor: minorAmountSchema,
  currency: currencySchema,
})
export type RepriceExpenseInput = z.infer<typeof repriceExpenseInput>

export interface RepricedExpense extends ExpenseWithShares {
  /**
   * True when the line has shares that could not follow the new amount, so they were left as they
   * were and no longer add up to the total. The amount is saved either way.
   */
  readonly splitStale: boolean
}

/**
 * What the shares of a split line become at a new total, or `null` when they cannot be worked out
 * from what is stored.
 *
 * The stored method and weights are the split: `equal` needs no weight, `shares` hands the weight
 * back as a weight, and `percentage` hands it back as the percent it was stored as (passed as a
 * weight it would be refused). `exact` is never recomputed - a price change is not an event that
 * says how agreed figures scale - and weights {@link computeShares} refuses are not guessed at
 * either. Shares come in ascending id order, which is what makes the leftover cents land on the same
 * people every time.
 */
function recomputeShares(
  expense: Expense,
  shares: ReadonlyArray<ExpenseShare>,
  amountMinor: number,
): Array<ComputedShare> | null {
  const method = splitMethodSchema.safeParse(expense.splitMethod)
  if (!method.success || method.data === 'exact') {
    return null
  }
  const participants = shares.map((share): SplitParticipantInput => {
    if (method.data === 'percentage') {
      return { userId: share.userId, percentage: share.weight }
    }
    if (method.data === 'shares') {
      return { userId: share.userId, weight: share.weight }
    }
    return { userId: share.userId }
  })
  try {
    return computeShares(amountMinor, method.data, participants)
  } catch (cause) {
    if (cause instanceof RepositoryError && cause.code === 'SPLIT_MISMATCH') {
      return null
    }
    throw cause
  }
}

/** The shares of a line add up to this, which is what its total is supposed to be. */
function sumShares(shares: ReadonlyArray<ExpenseShare>): number {
  return shares.reduce((total, share) => total + share.shareMinor, 0)
}

/**
 * Moves an expense to a new title, amount and currency on a booking's behalf, and keeps its split
 * adding up to the new amount.
 *
 * A line with shares that no longer add up to the new amount has them recomputed in place from the
 * line's own method and weights: each share is updated by id, so ids, `is_settled`, `weight` and the
 * set of people survive, and the new amount and every share go out in one {@link runBatch} - on D1
 * one transaction, so a split cannot end up off its total because half of the writes landed. Each
 * statement carries the tenant filter and the expense and trip it belongs to. Shares that already add
 * up (a retitled booking, an unchanged price) are left alone: re-dividing them could move a leftover
 * cent between people for no reason. A line whose shares cannot be recomputed keeps them, saves the
 * amount and says so through `splitStale`; a line with none behaves as {@link updateExpense} did.
 * `splitStale` is read from the shares as they stand after the write, so a split that is off its
 * total is reported whichever way it got there.
 */
export async function repriceExpense(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
  input: RepriceExpenseInput,
): Promise<RepricedExpense> {
  const figures = repriceExpenseInput.parse(input)
  const existing = await requireTripExpense(scope, tripId, expenseId)
  const patch = {
    ...figures,
    ...sourceWhenUnchanged(
      expenses,
      allOf(
        eq(expenses.amountMinor, figures.amountMinor),
        eq(expenses.currency, figures.currency),
      ),
    ),
  }
  const shares = await expenseSharesRepository.findMany(scope, {
    where: eq(expenseShares.expenseId, expenseId),
    orderBy: [asc(expenseShares.id)],
  })

  const recomputed =
    shares.length === 0 || sumShares(shares) === patch.amountMinor
      ? null
      : recomputeShares(existing, shares, patch.amountMinor)
  if (recomputed === null) {
    const [expense] = await scope.db
      .update(expenses)
      .set(patch)
      .where(
        tenantFilter(
          scope,
          expenses,
          eq(expenses.id, expenseId),
          eq(expenses.tripId, tripId),
        ),
      )
      .returning()
    if (!expense) {
      throw new NotFoundError(expensesRepository.entityName, expenseId)
    }
    return {
      expense,
      shares,
      splitStale:
        sumShares(shares) !== expense.amountMinor && shares.length > 0,
    }
  }

  const shareMinorOf = new Map(
    recomputed.map((share) => [share.userId, share.shareMinor]),
  )
  await runBatch(scope, [
    scope.db
      .update(expenses)
      .set(patch)
      .where(
        tenantFilter(
          scope,
          expenses,
          eq(expenses.id, expenseId),
          eq(expenses.tripId, tripId),
        ),
      ),
    ...shares.map((share) =>
      scope.db
        .update(expenseShares)
        .set({ shareMinor: shareMinorOf.get(share.userId) ?? share.shareMinor })
        .where(
          tenantFilter(
            scope,
            expenseShares,
            eq(expenseShares.id, share.id),
            eq(expenseShares.expenseId, expenseId),
            eq(expenseShares.tripId, tripId),
          ),
        ),
    ),
  ])

  const expense = await expensesRepository.requireById(scope, expenseId)
  const written = await expenseSharesRepository.findMany(scope, {
    where: eq(expenseShares.expenseId, expenseId),
    orderBy: [asc(expenseShares.id)],
  })
  return {
    expense,
    shares: written,
    splitStale: sumShares(written) !== expense.amountMinor,
  }
}

/** Replaces an expense's split rows. Passing an empty participant list removes the split. */
export async function setExpenseShares(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
  participants: ReadonlyArray<SplitParticipantInput>,
  method?: (typeof SPLIT_METHODS)[number],
): Promise<Array<ExpenseShare>> {
  const expense = await requireTripExpense(scope, tripId, expenseId)
  const parsed = z
    .array(splitParticipantInput)
    .max(100)
    .parse([...participants])
  await requireTripPeople(
    scope,
    expense.tripId,
    parsed.map((part) => part.userId),
    () => peopleOnExpense(scope, expense),
  )
  return writeShares(scope, expense, parsed, method ?? expense.splitMethod)
}

/**
 * Replaces an expense's split rows in one atomic batch, so a failure leaves the previous split
 * intact instead of a line with no shares. The split is worked out first, so one that does not add
 * up is refused before anything is written. The delete and every insert carry the tenant (the
 * delete through its filter, the inserts stamped from the scope) and share a single
 * {@link runAtomicBatch}: a driver without batch support writes nothing rather than half a split.
 * Share ids and `is_settled` are reset by an edit, as they always were.
 */
async function writeShares(
  scope: TenantScope,
  expense: Expense,
  participants: ReadonlyArray<SplitParticipantInput>,
  method: string,
): Promise<Array<ExpenseShare>> {
  const computed = computeShares(
    expense.amountMinor,
    z.enum(SPLIT_METHODS).parse(method),
    participants,
  )
  await runAtomicBatch(scope, [
    scope.db
      .delete(expenseShares)
      .where(
        tenantFilter(
          scope,
          expenseShares,
          eq(expenseShares.expenseId, expense.id),
          eq(expenseShares.tripId, expense.tripId),
        ),
      ),
    ...computed.map((share) =>
      prepareTenantInsert(scope, expenseShares, {
        tripId: expense.tripId,
        expenseId: expense.id,
        userId: share.userId,
        shareMinor: share.shareMinor,
        weight: share.weight,
      }),
    ),
  ])
  if (computed.length === 0) {
    return []
  }

  // The rows are read back in no defined order, so they are handed back in participant order.
  const rows = await expenseSharesRepository.findMany(scope, {
    where: eq(expenseShares.expenseId, expense.id),
  })
  const position = new Map(
    computed.map((share, index) => [share.userId, index]),
  )
  return [...rows].sort(
    (left, right) =>
      (position.get(left.userId) ?? 0) - (position.get(right.userId) ?? 0),
  )
}

export async function markShareSettled(
  scope: TenantScope,
  tripId: string,
  shareId: string,
  isSettled: boolean,
): Promise<ExpenseShare> {
  await requireTripShare(scope, tripId, shareId)
  return expenseSharesRepository.requireUpdate(scope, shareId, { isSettled })
}

/**
 * Removes an expense, unlinking any booking that pointed at it first.
 *
 * The unlink is not a nicety: the deployed foreign key on `reservations.expense_id` is
 * `NO ACTION`, not the `set null` `schema.ts` declares, so deleting a linked expense raises
 * `FOREIGN KEY constraint failed` unless the column is cleared first. See
 * {@link unlinkReservationsFromExpense} for why the database cannot be made to do it.
 *
 * Not a transaction, because D1 gives this module none. The order is chosen so that the failure
 * modes are survivable in either direction: an unlink that succeeds and a delete that fails leaves
 * a booking with a price and no cost line, which the desk can relink; the reverse would be a
 * booking pointing at a row that is gone.
 */
export async function deleteExpense(
  scope: TenantScope,
  tripId: string,
  expenseId: string,
): Promise<void> {
  await requireTripExpense(scope, tripId, expenseId)
  await unlinkReservationsFromExpense(scope, expenseId)
  await expensesRepository.requireRemove(scope, expenseId)
}

/* -------------------------------------------------------------------------------------------------
 * Settlements
 * ---------------------------------------------------------------------------------------------- */

export async function listSettlements(
  scope: TenantScope,
  tripId: string,
): Promise<Array<Settlement>> {
  return settlementsRepository.findMany(scope, {
    where: eq(settlements.tripId, tripId),
    orderBy: [desc(settlements.settledOn), desc(settlements.id)],
  })
}

/**
 * The three source columns of a settlement, from the pair the payer typed.
 *
 * A pair in the trip's own currency is not a conversion, so it stores nothing (`JPY → JPY` would
 * make the row claim one it never had). A foreign pair freezes the rate `impliedRate` derives from
 * the two amounts; one with a missing half, or a source amount of zero, has no rate to freeze and
 * is refused, because a half-recorded conversion cannot be reproduced later.
 */
function settlementConversion(
  values: Pick<
    CreateSettlementInput,
    'amountMinor' | 'originalAmountMinor' | 'originalCurrency'
  >,
  tripCurrency: string,
): Pick<
  Settlement,
  'originalAmountMinor' | 'originalCurrency' | 'exchangeRate'
> {
  const none = {
    originalAmountMinor: null,
    originalCurrency: null,
    exchangeRate: null,
  }
  const originalAmountMinor = values.originalAmountMinor ?? null
  const originalCurrency = values.originalCurrency ?? null
  if (originalAmountMinor === null && originalCurrency === null) {
    return none
  }
  if (originalAmountMinor === null || originalCurrency === null) {
    throw conversionIncomplete()
  }
  if (originalAmountMinor === 0) {
    throw conversionIncomplete()
  }
  if (originalCurrency.toUpperCase() === tripCurrency.toUpperCase()) {
    return none
  }
  const exchangeRate = impliedRate({
    originalAmountMinor,
    originalCurrency,
    amountMinor: values.amountMinor,
    currency: tripCurrency,
  })
  if (exchangeRate === null) {
    throw conversionIncomplete()
  }
  return { originalAmountMinor, originalCurrency, exchangeRate }
}

function conversionIncomplete(): RepositoryError {
  return new RepositoryError(
    'A payment in another currency needs the amount that was sent and a converted amount above zero.',
    'CONVERSION_INCOMPLETE',
  )
}

export async function createSettlement(
  scope: TenantScope,
  input: CreateSettlementInput,
): Promise<Settlement> {
  const {
    currency,
    expectedTripCurrency: expected,
    ...values
  } = createSettlementInput.parse(input)
  if (values.fromUserId === values.toUserId) {
    throw new RepositoryError(
      'A settlement needs two different people.',
      'INVALID_SETTLEMENT',
    )
  }
  const trip = await requireMoneyTrip(scope, values.tripId, expected)
  if (currency !== undefined && currency !== trip.currency) {
    throw new RepositoryError(
      'A settlement is recorded in the trip’s own currency.',
      'INVALID_SETTLEMENT',
    )
  }
  const conversion = settlementConversion(values, trip.currency)
  await requireTripPeople(
    scope,
    values.tripId,
    [values.fromUserId, values.toUserId],
    () => peopleWithBalance(scope, values.tripId),
  )
  return settlementsRepository.insert(scope, {
    ...values,
    ...conversion,
    currency: trip.currency,
    createdBy: scope.ctx.userId,
  })
}

/**
 * Removes a payment of the trip, for good, and hands back the row it removed so the caller can
 * record what was deleted: the row is gone once this returns, and the audit entry names its amount.
 */
export async function deleteSettlement(
  scope: TenantScope,
  tripId: string,
  settlementId: string,
): Promise<Settlement> {
  const settlement = await requireTripSettlement(scope, tripId, settlementId)
  await settlementsRepository.requireRemove(scope, settlementId)
  return settlement
}

/* -------------------------------------------------------------------------------------------------
 * Aggregates
 * ---------------------------------------------------------------------------------------------- */

export interface CategoryTotal {
  readonly category: (typeof EXPENSE_CATEGORIES)[number]
  readonly plannedMinor: number
  readonly spentMinor: number
  readonly expenseCount: number
}

export interface TripSpendSummary {
  readonly currency: string
  readonly plannedMinor: number
  readonly spentMinor: number
  readonly budgetTargetMinor: number | null
  readonly expenseCount: number
  readonly byCategory: ReadonlyArray<CategoryTotal>
}

/** Planned versus actual for a trip, overall and per category — the costs screen header. */
export async function getTripSpendSummary(
  scope: TenantScope,
  tripId: string,
): Promise<TripSpendSummary> {
  const trip = await requireTrip(scope, tripId)

  const [plannedRows, spentRows] = await Promise.all([
    scope.db
      .select({
        category: budgetItems.category,
        planned: sum(budgetItems.plannedAmountMinor),
      })
      .from(budgetItems)
      .where(tenantFilter(scope, budgetItems, eq(budgetItems.tripId, tripId)))
      .groupBy(budgetItems.category),
    scope.db
      .select({
        category: expenses.category,
        spent: sum(expenses.amountMinor),
        expenseCount: count(),
      })
      .from(expenses)
      .where(tenantFilter(scope, expenses, eq(expenses.tripId, tripId)))
      .groupBy(expenses.category),
  ])

  const planned = new Map(
    plannedRows.map((row) => [row.category, Number(row.planned ?? 0)]),
  )
  const spent = new Map(
    spentRows.map((row) => [row.category, Number(row.spent ?? 0)]),
  )
  const counts = new Map(
    spentRows.map((row) => [row.category, row.expenseCount]),
  )

  const byCategory = EXPENSE_CATEGORIES.map((category) => ({
    category,
    plannedMinor: planned.get(category) ?? 0,
    spentMinor: spent.get(category) ?? 0,
    expenseCount: counts.get(category) ?? 0,
  }))

  return {
    currency: trip.currency,
    plannedMinor: byCategory.reduce(
      (total, row) => total + row.plannedMinor,
      0,
    ),
    spentMinor: byCategory.reduce((total, row) => total + row.spentMinor, 0),
    budgetTargetMinor: trip.budgetTargetMinor,
    expenseCount: byCategory.reduce(
      (total, row) => total + row.expenseCount,
      0,
    ),
    byCategory,
  }
}

export interface MemberBalance {
  readonly userId: string
  /** What this member put on their own card. */
  readonly paidMinor: number
  /** What this member is responsible for after the splits. */
  readonly shareMinor: number
  readonly settledOutMinor: number
  readonly settledInMinor: number
  /** Positive: the trip owes them. Negative: they owe the trip. */
  readonly balanceMinor: number
}

/**
 * Per-member balance for a trip: `paid − share + settlements sent − settlements received`. Four
 * grouped reads, no per-member queries, and every member who appears anywhere in the money gets a row
 * even when one side of their ledger is empty.
 */
export async function getMemberBalances(
  scope: TenantScope,
  tripId: string,
): Promise<Array<MemberBalance>> {
  await requireTrip(scope, tripId)

  const [paidRows, shareRows, sentRows, receivedRows] = await Promise.all([
    scope.db
      .select({ userId: expenses.paidBy, total: sum(expenses.amountMinor) })
      .from(expenses)
      .where(tenantFilter(scope, expenses, eq(expenses.tripId, tripId)))
      .groupBy(expenses.paidBy),
    scope.db
      .select({
        userId: expenseShares.userId,
        total: sum(expenseShares.shareMinor),
      })
      .from(expenseShares)
      .where(
        tenantFilter(scope, expenseShares, eq(expenseShares.tripId, tripId)),
      )
      .groupBy(expenseShares.userId),
    scope.db
      .select({
        userId: settlements.fromUserId,
        total: sum(settlements.amountMinor),
      })
      .from(settlements)
      .where(tenantFilter(scope, settlements, eq(settlements.tripId, tripId)))
      .groupBy(settlements.fromUserId),
    scope.db
      .select({
        userId: settlements.toUserId,
        total: sum(settlements.amountMinor),
      })
      .from(settlements)
      .where(tenantFilter(scope, settlements, eq(settlements.tripId, tripId)))
      .groupBy(settlements.toUserId),
  ])

  const paid = toTotals(paidRows)
  const share = toTotals(shareRows)
  const sent = toTotals(sentRows)
  const received = toTotals(receivedRows)

  const userIds = [
    ...new Set([
      ...paid.keys(),
      ...share.keys(),
      ...sent.keys(),
      ...received.keys(),
    ]),
  ]

  return userIds
    .map((userId) => {
      const paidMinor = paid.get(userId) ?? 0
      const shareMinor = share.get(userId) ?? 0
      const settledOutMinor = sent.get(userId) ?? 0
      const settledInMinor = received.get(userId) ?? 0
      return {
        userId,
        paidMinor,
        shareMinor,
        settledOutMinor,
        settledInMinor,
        balanceMinor: paidMinor - shareMinor + settledOutMinor - settledInMinor,
      }
    })
    .sort((left, right) => right.balanceMinor - left.balanceMinor)
}

function toTotals(
  rows: ReadonlyArray<{ userId: string | null; total: string | null }>,
): Map<string, number> {
  const totals = new Map<string, number>()
  for (const row of rows) {
    if (row.userId === null) {
      continue
    }
    totals.set(
      row.userId,
      (totals.get(row.userId) ?? 0) + Number(row.total ?? 0),
    )
  }
  return totals
}

export interface SettlementSuggestion {
  readonly fromUserId: string
  readonly toUserId: string
  readonly amountMinor: number
}

/**
 * The shortest set of transfers that clears a set of balances: greedily match the biggest debtor
 * against the biggest creditor until every balance is zero. At most `members − 1` transfers.
 *
 * Pure, so the settlement suggestions and the preview of a budget-currency change (which names the
 * debts a rounding would leave behind) read one matching rule. `balances` must already be ordered
 * biggest creditor first, as {@link getMemberBalances} returns them.
 */
export function settlementsFromBalances(
  balances: ReadonlyArray<{
    readonly userId: string
    readonly balanceMinor: number
  }>,
): Array<SettlementSuggestion> {
  const creditors = balances
    .filter((row) => row.balanceMinor > 0)
    .map((row) => ({ userId: row.userId, amount: row.balanceMinor }))
  const debtors = balances
    .filter((row) => row.balanceMinor < 0)
    .map((row) => ({ userId: row.userId, amount: -row.balanceMinor }))

  const suggestions: Array<SettlementSuggestion> = []
  let creditorIndex = 0
  let debtorIndex = 0

  while (creditorIndex < creditors.length && debtorIndex < debtors.length) {
    const creditor = creditors.at(creditorIndex)
    const debtor = debtors.at(debtorIndex)
    if (creditor === undefined || debtor === undefined) {
      break
    }
    const amountMinor = Math.min(creditor.amount, debtor.amount)
    if (amountMinor > 0) {
      suggestions.push({
        fromUserId: debtor.userId,
        toUserId: creditor.userId,
        amountMinor,
      })
    }
    creditor.amount -= amountMinor
    debtor.amount -= amountMinor
    if (creditor.amount === 0) {
      creditorIndex += 1
    }
    if (debtor.amount === 0) {
      debtorIndex += 1
    }
  }

  return suggestions
}

/** The shortest set of transfers that clears the trip. */
export async function suggestSettlements(
  scope: TenantScope,
  tripId: string,
): Promise<Array<SettlementSuggestion>> {
  return settlementsFromBalances(await getMemberBalances(scope, tripId))
}

/** Daily spend for a trip, oldest first — the costs sparkline. */
export async function listDailySpend(
  scope: TenantScope,
  tripId: string,
): Promise<Array<{ readonly spentOn: string; readonly spentMinor: number }>> {
  const rows = await scope.db
    .select({ spentOn: expenses.spentOn, total: sum(expenses.amountMinor) })
    .from(expenses)
    .where(tenantFilter(scope, expenses, eq(expenses.tripId, tripId)))
    .groupBy(expenses.spentOn)
    .orderBy(asc(expenses.spentOn))
  return rows.map((row) => ({
    spentOn: row.spentOn,
    spentMinor: Number(row.total ?? 0),
  }))
}
