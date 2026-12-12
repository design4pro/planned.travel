import { expect, browserTest } from '../driver/test'
import type { Page } from '@playwright/test'
import {
  visit,
  watchConsole,
  unblockCrossOriginFonts,
} from '../helpers/console.ts'
import { PINNED_YEAR } from '../helpers/routes.ts'
import type { RouteCase } from '../helpers/routes.ts'
import { DEMO_EMAIL, hasSession, useSession } from '../helpers/session.ts'
import { settle } from '../helpers/settle.ts'

const test = browserTest()

/**
 * Polls, because a closing dialog returns focus from a timer after it has left the DOM, so one read
 * can still find `<body>`. Focus that stays there fails at the assertion timeout.
 */
const expectFocusOffBody = (page: Page) =>
  expect
    .poll(() => page.evaluate(() => document.activeElement === document.body))
    .toBe(false)

/**
 * `08-S1` - a traveller sets their own allowance on the leave planner (plan stage 08-S1, ticket
 * 08-S1a).
 *
 * The walk is the whole keyboard story of the "Days" tile: open it, refuse a value the field cannot
 * hold, cancel, save with Enter and find the figure changed after the reload. Chromium only and
 * serial, because it writes the demo member's allowance row for the pinned year; the walk puts the
 * figure back in its `finally`, so a failed run leaves the fixture as it found it.
 * `e2e.browser.config.ts` serializes all fixture writers with one worker.
 *
 * `08-S1b` adds the carried-over tile to the same describe: the demo traveller has rows for the
 * year before the pinned one and for the pinned one, so the pinned year's "Carried" is calculated
 * and the earlier year's is an opening balance that can be typed. The walk edits that opening
 * balance and puts it back in its `finally`.
 *
 * `08-S1c` adds the plan's own settings dialog to it: the walk switches carry-over off and on and
 * compares the pinned year's "Carried" figure before and after (no seeded literal), changes the
 * default allowance and reads it on a year the traveller has no row for, and puts both back in its
 * `finally`.
 */
const VACAY: RouteCase = {
  name: 'vacay',
  path: `/vacay?year=${PINNED_YEAR}`,
  ready: 'main',
}

/** A year the demo traveller has no allowance row for, so the tile shows the plan default. */
const UNSET_YEAR = 2031
const UNSET: RouteCase = {
  name: 'vacay-unset-year',
  path: `/vacay?year=${UNSET_YEAR}`,
  ready: 'main',
}

/** The demo traveller's first year in the planner: no row before it, so its carried figure is typed. */
const OPENING_YEAR = PINNED_YEAR - 1
const OPENING: RouteCase = {
  name: 'vacay-opening-balance',
  path: `/vacay?year=${OPENING_YEAR}`,
  ready: 'main',
}

const WIDE = 2560

const TILE = /^Edit days, currently \d+$/

/**
 * Settle a collection's detail page. It draws a live map only when some place
 * has a position, so the declaration follows what the page rendered.
 */
async function settleDetail(page: Page, route: RouteCase) {
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const mapped = (await page.locator('[data-map-ready]').count()) > 0
  await settle(page, mapped ? { ...route, map: true } : route)
}

function tile(page: Page) {
  return page.getByRole('button', { name: TILE })
}

function field(page: Page) {
  return page.getByRole('textbox', { name: /^Days/ })
}

function carriedTile(page: Page) {
  return page.getByRole('button', {
    name: /^Edit carried days, currently \d+$/,
  })
}

/** The figure under the "Carried" label, whether it is a button or plain text. */
function carriedFigure(page: Page) {
  return page
    .locator('dt')
    .filter({ hasText: /^Carried$/ })
    .locator('xpath=following-sibling::dd')
}

/**
 * Whether every tile label of the allowance panel sits on one line inside its tile. A label that
 * breaks mid-word ("CARRIE" over "D") makes its tile taller than the others and reads as a typo.
 */
async function tileLabelsFit(page: Page): Promise<boolean> {
  return page.locator('dl dt').evaluateAll((labels) =>
    labels.slice(0, 3).every((label) => {
      const { height } = label.getBoundingClientRect()
      return (
        label.scrollWidth <= label.clientWidth &&
        height < 1.6 * Number.parseFloat(getComputedStyle(label).lineHeight)
      )
    }),
  )
}

function settingsButton(page: Page) {
  return page.getByRole('button', { name: 'Leave plan settings' })
}

function settingsDialog(page: Page) {
  return page.getByRole('dialog', { name: 'Leave plan settings' })
}

function carryOverBox(page: Page) {
  return settingsDialog(page).getByRole('checkbox', {
    name: 'Carry unused days into the next year',
  })
}

function defaultField(page: Page) {
  return settingsDialog(page).getByRole('textbox', {
    name: 'Default allowance (days per year)',
  })
}

function saveSettings(page: Page) {
  return settingsDialog(page).getByRole('button', { name: 'Save settings' })
}

/**
 * Changes the plan settings the way a reader does and waits for the dialog to close onto its
 * button. Used to put them back, so it names no figure of its own.
 */
async function changeSettings(
  page: Page,
  settings: { carryOver?: boolean; defaultDays?: number },
): Promise<void> {
  await settingsButton(page).click()
  if (settings.carryOver !== undefined) {
    const box = carryOverBox(page)
    if ((await box.isChecked()) !== settings.carryOver) await box.click()
  }
  if (settings.defaultDays !== undefined) {
    await defaultField(page).fill(String(settings.defaultDays))
  }
  await defaultField(page).press('Enter')
  await expect(settingsDialog(page)).toHaveCount(0)
  await expect(settingsButton(page)).toBeFocused()
}

/** The plan's default allowance, read from the tile of a year the traveller has no row for. */
async function planDefault(page: Page): Promise<number> {
  await visit(page, UNSET, 'light')
  return figure(page)
}

/** The two widths the spec names: the phone column and the three-column planner. */
const WIDTHS = [360, 1280] as const

/** True when something in the document is wider than the viewport. */
async function overflowsHorizontally(page: Page): Promise<boolean> {
  return page.evaluate(
    () =>
      document.documentElement.scrollWidth >
      document.documentElement.clientWidth,
  )
}

/** The figure the tile shows, read from its accessible name. */
async function figure(page: Page): Promise<number> {
  const name = (await tile(page).getAttribute('aria-label')) ?? ''
  return Number(/(\d+)$/.exec(name)?.[1])
}

/** Sets the allowance through the editor, the way a reader does. */
async function setAllowance(page: Page, days: number): Promise<void> {
  await tile(page).click()
  await field(page).fill(String(days))
  await field(page).press('Enter')
  await expect(field(page)).toHaveCount(0)
  await expect(tile(page)).toHaveAttribute(
    'aria-label',
    `Edit days, currently ${days}`,
  )
}

test.describe('08-S1 - a traveller sets their own allowance', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'the walk writes the demo member’s allowance row, which two projects would count against each other',
  )

  /** Ordered: the walk reads the figure first and puts it back last, and only one test may hold it. */
  test.describe.configure({ mode: 'serial' })

  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(
      !(await hasSession(page)),
      `${DEMO_EMAIL} has no session - run \`node scripts/seed/seed.mjs\` to provision the demo account`,
    ).toBe(false)
  })

  test(
    '08-S5b follows a Sunday-first workspace @chromium-only',
    { timeout: 90_000 },
    async ({ page }) => {
      await unblockCrossOriginFonts(page)
      const selectWeek = async (value: string) => {
        await page
          .getByRole('combobox', { name: 'Week starts on', exact: true })
          .click()
        await page.getByRole('option', { name: value, exact: true }).click()
        const written = page.waitForResponse(
          (response) =>
            response.request().method() === 'POST' &&
            response.url().includes('/_serverFn/'),
        )
        await page
          .getByRole('button', { name: 'Save changes', exact: true })
          .click()
        expect((await written).ok()).toBe(true)
      }
      await page.goto('/settings/organization', { waitUntil: 'networkidle' })
      const workspace = page.getByRole('combobox', {
        name: 'Week starts on',
        exact: true,
      })
      const originalWorkspace = (await workspace.innerText()).trim()
      await page.goto('/settings', { waitUntil: 'networkidle' })
      const originalUser = (
        await page
          .getByRole('combobox', { name: 'Week starts on', exact: true })
          .innerText()
      ).trim()
      try {
        if (!originalUser.startsWith('Workspace default'))
          await selectWeek('Workspace default — ' + originalWorkspace)
        await page.goto('/settings/organization', { waitUntil: 'networkidle' })
        if (originalWorkspace !== 'Sunday') await selectWeek('Sunday')
        await page.goto('/vacay?year=2026', { waitUntil: 'networkidle' })
        const january = page.getByRole('grid', {
          name: 'January 2026',
          exact: true,
        })
        await expect(january.getByRole('columnheader').first()).toHaveAttribute(
          'abbr',
          'Sunday',
        )
        const first = january.getByRole('button', { name: /^1 Jan 2026/ })
        await expect(
          first.locator('xpath=../preceding-sibling::td'),
        ).toHaveCount(4)
        const august = page.getByRole('grid', {
          name: 'August 2026',
          exact: true,
        })
        const fifth = august.getByRole('button', { name: /^5 Aug 2026/ })
        await fifth.focus()
        await fifth.press('Home')
        await expect(
          august.getByRole('button', { name: /^2 Aug 2026/ }),
        ).toBeFocused()
        await page.keyboard.press('End')
        await expect(
          august.getByRole('button', { name: /^8 Aug 2026/ }),
        ).toBeFocused()
        for (const day of [1, 2, 8, 9]) {
          await expect(
            august.getByRole('button', {
              name: new RegExp(`^${day} Aug 2026`),
            }),
          ).toHaveClass(/bg-surface-inset/)
        }
      } finally {
        await page.goto('/settings/organization', { waitUntil: 'networkidle' })
        if (originalWorkspace !== 'Sunday') await selectWeek(originalWorkspace)
        if (!originalUser.startsWith('Workspace default')) {
          await page.goto('/settings', { waitUntil: 'networkidle' })
          await selectWeek(originalUser)
        }
      }
    },
  )

  test(
    '08-S5a logs and clears a day with the keyboard @chromium-only',
    { timeout: 60_000 },
    async ({ page }) => {
      const watched = watchConsole(page, UNSET)
      await unblockCrossOriginFonts(page)
      await page.emulateMedia({ colorScheme: 'light' })
      await page.goto(UNSET.path, { waitUntil: 'networkidle' })
      const grid = page.locator('[data-part="vacay-year"]')
      const cell = grid.getByRole('button', { name: /^4 Dec 2031/ })
      await expect(grid.locator('table button[tabindex="0"]')).toHaveCount(1)
      const jan31 = grid.getByRole('button', { name: /^31 Jan 2031/ })
      await jan31.focus()
      await jan31.press('ArrowRight')
      await expect(
        grid.getByRole('button', { name: /^1 Feb 2031/ }),
      ).toBeFocused()
      await cell.focus()
      await cell.press('Enter')
      await expect(
        page.getByRole('dialog', { name: 'Mark 4 Dec 2031' }),
      ).toBeVisible()
      await page
        .getByRole('button', { name: /^Half day of leave/ })
        .press('Enter')
      await expect(cell).toBeFocused()
      await expect(cell).toHaveAttribute('aria-label', /Half day of leave/)
      await expect(
        page.locator('[data-part="vacay-bottom-region"]').getByRole('status'),
      ).toContainText('days left')
      await page.reload({ waitUntil: 'networkidle' })
      await expect(cell).toHaveAttribute('aria-label', /Half day of leave/)
      expect(watched().fatal).toEqual([])
      await cell.click()
      await expect(page.getByRole('dialog')).toBeVisible()
      const clear = page.getByRole('button', { name: 'Clear this day' })
      await clear.click()
      await expect(cell).not.toHaveAttribute('aria-label', /Half day of leave/)
    },
  )

  for (const width of WIDTHS) {
    test(`08-S5a failure recovery at ${width}px @chromium-only`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 800 })
      await unblockCrossOriginFonts(page)
      await page.emulateMedia({ colorScheme: 'dark' })
      await page.goto(UNSET.path, { waitUntil: 'networkidle' })
      const cell = page
        .locator('[data-part="vacay-year"]')
        .getByRole('button', { name: /^4 Dec 2031/ })
      await page.route('**/_serverFn/**', (route) =>
        route.request().method() === 'POST'
          ? route.abort('failed')
          : route.continue(),
      )
      try {
        await cell.click()
        await page.getByRole('button', { name: /^Leave\s*Uses/ }).click()
        await expect(page.getByRole('alert')).toContainText('4 Dec 2031')
        await expect(cell).toBeFocused()
        const retry = page.getByRole('button', { name: 'Try again' })
        await expect(retry).toBeVisible()
        const box = await retry.boundingBox()
        expect(box).not.toBeNull()
        expect((box?.y ?? 800) + (box?.height ?? 0)).toBeLessThan(800 - 100)
        await expect(cell).not.toHaveAttribute('aria-label', /Leave/)
      } finally {
        await page.unroute('**/_serverFn/**')
      }
    })
  }

  for (const locale of ['ar', 'pl', 'vi', 'zh-Hans']) {
    test(
      `08-S5a month headings fit in ${locale} @chromium-only`,
      { timeout: 60_000 },
      async ({ page }) => {
        await unblockCrossOriginFonts(page)
        await page.setViewportSize({ width: 1280, height: 900 })
        try {
          await page.goto('/settings/language', { waitUntil: 'networkidle' })
          const chip = page.getByTestId(`locale-chip-${locale}`)
          await chip.scrollIntoViewIfNeeded()
          if ((await chip.getAttribute('data-selected')) === null) {
            const saved = page.waitForResponse(
              (response) =>
                response.request().method() === 'POST' &&
                response.url().includes('/_serverFn/'),
            )
            await chip.click()
            await saved
          }
          await expect(page.locator('html')).toHaveAttribute('lang', locale)
          await page.goto(UNSET.path, { waitUntil: 'networkidle' })
          const headings = page.locator('[id^="vacay-month-"]')
          await expect(headings).toHaveCount(12)
          expect(
            await headings.evaluateAll((nodes) =>
              nodes
                .filter((node) => node.scrollWidth > node.clientWidth + 1)
                .map((node) => node.textContent),
            ),
          ).toEqual([])
        } finally {
          await page.goto('/settings/language', { waitUntil: 'networkidle' })
          const reset = page.getByTestId('locale-chip-workspace')
          await reset.scrollIntoViewIfNeeded()
          if ((await reset.getAttribute('data-selected')) === null) {
            const saved = page.waitForResponse(
              (response) =>
                response.request().method() === 'POST' &&
                response.url().includes('/_serverFn/'),
            )
            await reset.click()
            await saved
          }
          await expect(page.locator('html')).toHaveAttribute('lang', 'en')
        }
      },
    )
  }

  test('opens the editor, refuses a bad value, cancels, saves with Enter and puts the figure back', async ({
    page,
  }) => {
    const watched = watchConsole(page, VACAY)
    await visit(page, VACAY, 'light')

    await expect(
      page.getByRole('heading', { level: 2, name: `Allowance ${PINNED_YEAR}` }),
    ).toBeVisible()
    const original = await figure(page)
    const next = original === 21 ? 22 : 21

    try {
      // Escape cancels and writes nothing; focus is back on the tile.
      await tile(page).click()
      await expect(field(page)).toBeFocused()
      await field(page).fill(String(next))
      await field(page).press('Escape')
      await expect(field(page)).toHaveCount(0)
      await expect(tile(page)).toBeFocused()
      expect(await figure(page)).toBe(original)

      // A value the field cannot hold keeps the editor open, flagged and described.
      await tile(page).click()
      await field(page).fill('400')
      await field(page).press('Enter')
      await expect(field(page)).toHaveAttribute('aria-invalid', 'true')
      await expect(field(page)).toBeFocused()
      await expect(
        page.getByText('Enter a whole number from 0 to 365.'),
      ).toBeVisible()

      // The open editor with its message fits both widths.
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 })
        expect(
          await overflowsHorizontally(page),
          `the open editor must not overflow at ${width}px`,
        ).toBe(false)
      }
      await field(page).press('Escape')

      // Enter saves, the screen reloads with the new figure and the live region says so.
      await tile(page).click()
      await field(page).fill(String(next))
      await field(page).press('Enter')
      await expect(field(page)).toHaveCount(0)
      await expect(tile(page)).toHaveAttribute(
        'aria-label',
        `Edit days, currently ${next}`,
      )
      await expect(tile(page)).toBeFocused()
      await expect(
        page.getByRole('status').filter({ hasText: 'Allowance saved.' }),
      ).toHaveCount(1)

      // It is the server's figure, not a local one: a reload shows the same.
      // Settled, not just loaded: the `finally` below clicks the tile, and a click on the server-
      // rendered button before hydration opens nothing.
      await page.reload({ waitUntil: 'domcontentloaded' })
      await settle(page, VACAY)
      await expect(tile(page)).toHaveAttribute(
        'aria-label',
        `Edit days, currently ${next}`,
      )
    } finally {
      await setAllowance(page, original)
    }

    const output = watched()
    expect(
      output.fatal,
      'the console must be clean once the page settled',
    ).toEqual([])
    if (output.tolerated.length > 0) {
      test.info().annotations.push({
        type: 'tolerated console output',
        description: `${VACAY.path}: ${output.tolerated.join('\n')}`,
      })
    }
  })

  test('opens and cancels in the dark theme without overflowing, and writes nothing', async ({
    page,
  }) => {
    await visit(page, VACAY, 'dark')
    const original = await figure(page)

    await tile(page).click()
    await expect(field(page)).toBeFocused()
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      expect(
        await overflowsHorizontally(page),
        `the open editor must not overflow at ${width}px in the dark theme`,
      ).toBe(false)
    }
    await page.getByRole('button', { name: 'Cancel' }).click()
    await expect(field(page)).toHaveCount(0)
    await expect(tile(page)).toBeFocused()
    expect(await figure(page)).toBe(original)
  })

  test('shows the default caption full width, and a failed write keeps the value and offers a retry', async ({
    page,
  }) => {
    await visit(page, UNSET, 'light')
    const caption = page.getByText('Default allowance. Select to set your own.')
    await expect(caption).toBeVisible()

    // The first state a new traveller sees fits both widths, with and without the editor.
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      expect(
        await overflowsHorizontally(page),
        `the default state must not overflow at ${width}px`,
      ).toBe(false)
    }

    // Failing only the write: the re-read that follows is a GET and still succeeds, so a retry is
    // offered. Nothing reaches the database, so the fixture is untouched.
    await page.route('**/_serverFn/**', (route) =>
      route.request().method() === 'POST'
        ? route.abort('failed')
        : route.continue(),
    )
    await tile(page).click()
    await field(page).fill('30')
    await field(page).press('Enter')

    await expect(
      page.getByRole('alert').filter({ hasText: 'could not be saved' }),
    ).toBeVisible()
    await expect(field(page)).toHaveValue('30')
    await expect(field(page)).toBeFocused()
    await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible()
    await expect(
      page.getByRole('status').filter({ hasText: 'Allowance saved.' }),
    ).toHaveCount(0)
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 })
      expect(
        await overflowsHorizontally(page),
        `the failed-write state must not overflow at ${width}px`,
      ).toBe(false)
    }

    await page.getByRole('button', { name: 'Cancel' }).click()
    await expect(field(page)).toHaveCount(0)
  })
  test('shows the pinned year’s carried figure as the previous year’s leftover, in plain text', async ({
    page,
  }) => {
    await visit(page, VACAY, 'light')

    await expect(page.getByText(`Carried from ${OPENING_YEAR}`)).toBeVisible()
    await expect(carriedTile(page)).toHaveCount(0)
    // Nothing was used in the earlier year, so all 28 days of its allowance carry in.
    await expect(carriedFigure(page)).toHaveText('28')
    expect(await tileLabelsFit(page), 'the tile labels fit their tiles').toBe(
      true,
    )
  })

  test('edits the opening balance, sees the next year follow it, and puts it back', async ({
    page,
  }) => {
    await visit(page, OPENING, 'light')
    await expect(
      page.getByText(`Brought in from before ${OPENING_YEAR}. Select to edit.`),
    ).toBeVisible()
    expect(await tileLabelsFit(page), 'the tile labels fit their tiles').toBe(
      true,
    )
    const original = Number(
      /(\d+)$/.exec(
        (await carriedTile(page).getAttribute('aria-label')) ?? '',
      )?.[1],
    )
    const next = original + 4

    try {
      await carriedTile(page).click()
      const carriedField = page.getByRole('textbox', { name: /^Carried/ })
      await expect(carriedField).toBeFocused()
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 })
        expect(
          await overflowsHorizontally(page),
          `the open carried editor must not overflow at ${width}px`,
        ).toBe(false)
      }
      await carriedField.fill(String(next))
      await carriedField.press('Enter')
      await expect(carriedField).toHaveCount(0)
      await expect(carriedTile(page)).toHaveAttribute(
        'aria-label',
        `Edit carried days, currently ${next}`,
      )
      await expect(carriedTile(page)).toBeFocused()

      // The year after it was rewritten in the same request, not on the next visit.
      await visit(page, VACAY, 'light')
      await expect(carriedFigure(page)).toHaveText(String(28 + next))
    } finally {
      await visit(page, OPENING, 'light')
      await carriedTile(page).click()
      const carriedField = page.getByRole('textbox', { name: /^Carried/ })
      await carriedField.fill(String(original))
      await carriedField.press('Enter')
      await expect(carriedTile(page)).toHaveAttribute(
        'aria-label',
        `Edit carried days, currently ${original}`,
      )
    }
  })

  test('shows a year without a row the leftover of the year before', async ({
    page,
  }) => {
    // 2027 has no row; 2026 has one, so 2027 shows what 2026 leaves: a year the traveller never
    // saved still carries into the next.
    const next: RouteCase = {
      name: 'vacay-row-less-year',
      path: `/vacay?year=${PINNED_YEAR + 1}`,
      ready: 'main',
    }
    await visit(page, next, 'light')

    await expect(page.getByText(`Carried from ${PINNED_YEAR}`)).toBeVisible()
    await expect(carriedTile(page)).toHaveCount(0)
    await expect(
      page.getByText('Default allowance. Select to set your own.'),
    ).toBeVisible()
  })

  test('switches carry-over off and on without losing the carried figure, and puts the settings back', async ({
    page,
  }) => {
    const watched = watchConsole(page, VACAY)
    await visit(page, VACAY, 'light')
    const carried = await carriedFigure(page).innerText()
    expect(
      Number(carried),
      'the pinned year carries something',
    ).toBeGreaterThan(0)

    try {
      // The dialog opens on the plan's values, named by its title, with the hints linked to it.
      await settingsButton(page).click()
      await expect(settingsDialog(page)).toBeVisible()
      await expect(carryOverBox(page)).toBeChecked()
      await expect(defaultField(page)).toHaveValue(/^\d+$/)

      // Saving with nothing changed closes without a request and returns focus to the button.
      let writes = 0
      await page.route('**/_serverFn/**', (route) => {
        if (route.request().method() === 'POST') writes += 1
        return route.continue()
      })
      await saveSettings(page).click()
      await expect(settingsDialog(page)).toHaveCount(0)
      await expect(settingsButton(page)).toBeFocused()
      expect(writes, 'an empty change makes no call').toBe(0)
      await page.unroute('**/_serverFn/**')

      // Off: the figure is hidden, not erased; on: it comes back, with no recompute in between.
      await changeSettings(page, { carryOver: false })
      await expect(carriedFigure(page)).toHaveText('0')
      await expect(page.getByText('Carry-over is off')).toBeVisible()
      await expect(
        page
          .getByRole('status')
          .filter({ hasText: 'Leave plan settings saved.' }),
      ).toHaveCount(1)

      await changeSettings(page, { carryOver: true })
      await expect(carriedFigure(page)).toHaveText(carried)
    } finally {
      await changeSettings(page, { carryOver: true })
    }

    expect(watched().fatal, 'the console must be clean').toEqual([])
  })

  test(
    'changes the default allowance for a year without a row, and puts it back',
    { slow: true },
    async ({ page }) => {
      // Four cold page loads against the dev server: more than the default budget.

      const original = await planDefault(page)
      const next = original === 30 ? 31 : 30

      try {
        await visit(page, VACAY, 'light')
        await changeSettings(page, { defaultDays: next })

        await visit(page, UNSET, 'light')
        await expect(tile(page)).toHaveAttribute(
          'aria-label',
          `Edit days, currently ${next}`,
        )
        await expect(
          page.getByText('Default allowance. Select to set your own.'),
        ).toBeVisible()
      } finally {
        await visit(page, VACAY, 'light')
        await changeSettings(page, { defaultDays: original })
      }
    },
  )

  test('refuses an invalid default, keeps the dialog open and lands on the field', async ({
    page,
  }) => {
    await visit(page, VACAY, 'light')
    await settingsButton(page).click()

    await defaultField(page).fill('400')
    await defaultField(page).press('Enter')

    await expect(settingsDialog(page)).toBeVisible()
    await expect(defaultField(page)).toHaveAttribute('aria-invalid', 'true')
    await expect(defaultField(page)).toBeFocused()
    // The field's own message and the hidden alert that announces it say the same words.
    await expect(
      settingsDialog(page)
        .getByText('Enter a whole number from 0 to 365.')
        .first(),
    ).toBeVisible()
    await expect(settingsDialog(page).getByRole('alert')).toHaveText(
      'Enter a whole number from 0 to 365.',
    )

    await page.keyboard.press('Escape')
    await expect(settingsDialog(page)).toHaveCount(0)
    await expect(settingsButton(page)).toBeFocused()
  })

  test('keeps the settings button tall enough to touch at 360px, and Save in view with the keyboard up', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await visit(page, VACAY, 'light')

    const box = await settingsButton(page).boundingBox()
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44)

    // The header wraps at this width; the year switcher must move as one group, never split.
    const previous = await page
      .getByRole('link', { name: 'Previous year' })
      .boundingBox()
    const next = await page
      .getByRole('link', { name: 'Next year' })
      .boundingBox()
    expect(previous && next && Math.abs(previous.y - next.y) < 2).toBe(true)

    // 360x500 stands in for a phone with its keyboard up: the visible area is short.
    await page.setViewportSize({ width: 360, height: 500 })
    await settingsButton(page).click()
    await defaultField(page).focus()
    const inView = await saveSettings(page).evaluate((button) => {
      const { top, bottom } = button.getBoundingClientRect()
      const height = window.visualViewport?.height ?? window.innerHeight
      return top >= 0 && bottom <= height
    })
    expect(inView, 'Save stays inside the visual viewport').toBe(true)
    expect(await overflowsHorizontally(page)).toBe(false)
    await page.keyboard.press('Escape')
    await expect(settingsDialog(page)).toHaveCount(0)
  })

  test('opens the dialog in both themes at 360, 1280 and 2560 without overflowing, and writes nothing', async ({
    page,
  }) => {
    for (const theme of ['light', 'dark'] as const) {
      await visit(page, VACAY, theme)
      for (const width of [...WIDTHS, WIDE]) {
        await page.setViewportSize({ width, height: 900 })
        await settingsButton(page).click()
        await expect(settingsDialog(page)).toBeVisible()
        expect(
          await overflowsHorizontally(page),
          `the open dialog must not overflow at ${width}px in the ${theme} theme`,
        ).toBe(false)
        await page.keyboard.press('Escape')
        await expect(settingsDialog(page)).toHaveCount(0)
        await expect(settingsButton(page)).toBeFocused()
      }
    }
  })

  test('keeps the dialog open with the values on a failed save and moves focus to the alert', async ({
    page,
  }) => {
    await visit(page, VACAY, 'light')
    await settingsButton(page).click()
    await carryOverBox(page).click()

    // Failing only the write: nothing reaches the database, so the fixture is untouched.
    await page.route('**/_serverFn/**', (route) =>
      route.request().method() === 'POST'
        ? route.abort('failed')
        : route.continue(),
    )
    await saveSettings(page).click()

    const alert = settingsDialog(page).getByRole('alert')
    await expect(alert).toContainText('could not be saved')
    await expect(alert).toBeFocused()
    await expect(settingsDialog(page)).toBeVisible()
    await expect(carryOverBox(page)).not.toBeChecked()
    await page.unroute('**/_serverFn/**')
    await page.keyboard.press('Escape')
    await expect(settingsDialog(page)).toHaveCount(0)
  })
  // Reuses the Chromium-only serial fixture harness above.
  test(
    '1442 - protects collection drafts across Back, reload and logout',
    { timeout: 90_000 },
    async ({ page }, testInfo) => {
      const routeCase: RouteCase = {
        name: 'collection-exits',
        path: '/collections',
        ready: 'main',
      }
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const detail = new URL(page.url()).pathname
      const original = await page.getByRole('heading', { level: 1 }).innerText()
      async function openEditor() {
        await page.getByRole('button', { name: /^Actions for / }).click()
        await page.getByRole('menuitem', { name: 'Edit details' }).click()
      }
      await openEditor()
      await page
        .getByRole('textbox', { name: 'Name', exact: true })
        .fill(original + ' draft')
      await page.keyboard.press('Escape')
      // A filter replaces the history entry and preserves the mounted draft, so one Back leaves.
      await page
        .getByRole('group', { name: 'Filter by status' })
        .getByRole('button')
        .nth(1)
        .click()
      await expect(page).toHaveURL(/status=/)
      await expect(page.getByRole('dialog')).toHaveCount(0)
      await page.evaluate(() => history.back())
      const warning = page.getByRole('dialog', {
        name: 'Leave without saving?',
      })
      await expect(warning).toBeVisible()
      await expect(
        warning.getByRole('button', { name: 'Stay', exact: true }),
      ).toBeFocused()
      await page.setViewportSize({ width: 360, height: 780 })
      await page.evaluate(() => {
        document.documentElement.dir = 'rtl'
      })
      await page.screenshot({
        path: testInfo.outputPath('collection-warning-rtl-mobile.png'),
      })
      await page.keyboard.press('Escape')
      await expect(warning).toHaveCount(0)
      await expect(page).toHaveURL(new RegExp(detail + '\\?status=\\w+$'))
      page.once('dialog', (dialog) => {
        expect(dialog.type()).toBe('beforeunload')
        void dialog.dismiss()
      })
      await page.reload().catch(() => undefined)
      await openEditor()
      await expect(
        page.getByRole('textbox', { name: 'Name', exact: true }),
      ).toHaveValue(original + ' draft')
      await page.keyboard.press('Escape')
      let signOuts = 0
      await page.route('**/api/auth/sign-out', async (route) => {
        signOuts++
        await route.fulfill({ status: 500, body: '{}' })
      })
      await page.getByRole('button', { name: /account menu/i }).click()
      await page
        .getByRole('menuitem', { name: 'Sign out', exact: true })
        .click()
      await expect(warning).toBeVisible()
      expect(signOuts).toBe(0)
      await warning.getByRole('button', { name: 'Stay', exact: true }).click()
      expect(signOuts).toBe(0)
      await page.keyboard.press('Escape')
      await page.evaluate(() => {
        document.documentElement.dir = 'ltr'
      })
      await page.getByRole('link', { name: 'All collections' }).click()
      await warning.getByRole('button', { name: 'Discard and leave' }).click()
      await expect(page).toHaveURL(/\/collections$/)
      await page.goto(detail)
      await settleDetail(page, { ...routeCase, path: detail })
      await openEditor()
      await expect(
        page.getByRole('textbox', { name: 'Name', exact: true }),
      ).toHaveValue(original)
      await page.getByRole('button', { name: 'Cancel', exact: true }).click()
      await openEditor()
      await page
        .getByRole('textbox', { name: 'Name', exact: true })
        .fill(original + ' reload draft')
      page.once('dialog', (dialog) => {
        void dialog.accept()
      })
      await page.reload()
      await settleDetail(page, { ...routeCase, path: detail })
      await openEditor()
      await expect(
        page.getByRole('textbox', { name: 'Name', exact: true }),
      ).toHaveValue(original)
      await page.getByRole('button', { name: 'Cancel', exact: true }).click()
    },
  )

  test(
    '1442 - closed collection draft survives Stay and is discarded by a workspace switch',
    { timeout: 90_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-workspace-exit',
        path: '/collections',
        ready: 'main',
      }
      await visit(page, routeCase, 'light')
      const session = async () => {
        const response = await page.request.get('/api/auth/get-session')
        expect(response.ok()).toBe(true)
        return response.json()
      }
      const originalSession = await session()
      const originalId = originalSession.session.activeOrganizationId
      const response = await page.request.get('/api/auth/organization/list')
      expect(response.ok()).toBe(true)
      const organizations: Array<{ id: string; name: string }> =
        await response.json()
      const originalWorkspace = organizations.find(
        (row) => row.id === originalId,
      )!
      const destination = organizations.find((row) => row.id !== originalId)!
      expect(destination, 'seed provides a second workspace').toBeTruthy()
      let activations = 0
      page.on('request', (request) => {
        if (
          new URL(request.url()).pathname ===
          '/api/auth/organization/set-active'
        )
          activations++
      })
      async function choose(name: string) {
        await page.getByRole('button', { name: /account menu/i }).click()
        await page.getByRole('menuitemradio', { name, exact: true }).click()
      }
      async function openEditor() {
        await page.getByRole('button', { name: /^Actions for / }).click()
        await page.getByRole('menuitem', { name: 'Edit details' }).click()
      }
      try {
        await page.locator('main a[href^="/collections/"]').first().click()
        await expect(
          page.getByRole('button', { name: /^Actions for / }),
        ).toBeVisible()
        const detail = new URL(page.url()).pathname
        const original = await page
          .getByRole('heading', { level: 1 })
          .innerText()
        await openEditor()
        await page
          .getByRole('textbox', { name: 'Name', exact: true })
          .fill(original + ' workspace draft')
        await page.keyboard.press('Escape')
        await expect(page.getByRole('dialog')).toHaveCount(0)
        await choose(destination.name)
        const warning = page.getByRole('dialog', {
          name: 'Leave without saving?',
        })
        await expect(warning).toBeVisible()
        expect(activations).toBe(0)
        await warning.getByRole('button', { name: 'Stay', exact: true }).click()
        expect(activations).toBe(0)
        const stayed = await session()
        expect(stayed.session.activeOrganizationId).toBe(originalId)
        expect(stayed.user.id).toBe(originalSession.user.id)
        await expect(page).toHaveURL(new RegExp(detail + '$'))
        await page.keyboard.press('Escape')
        await openEditor()
        await expect(
          page.getByRole('textbox', { name: 'Name', exact: true }),
        ).toHaveValue(original + ' workspace draft')
        await page.keyboard.press('Escape')
        await choose(destination.name)
        await warning.getByRole('button', { name: 'Discard and leave' }).click()
        await expect(page).toHaveURL(/\/dashboard$/)
        await expect
          .poll(async () => (await session()).session.activeOrganizationId)
          .toBe(destination.id)
        expect(activations).toBe(1)
        await choose(originalWorkspace.name)
        await expect
          .poll(async () => (await session()).session.activeOrganizationId)
          .toBe(originalId)
        await expect(page.getByRole('dialog')).toHaveCount(0)
        await page.goto(detail)
        await settleDetail(page, { ...routeCase, path: detail })
        await openEditor()
        await expect(
          page.getByRole('textbox', { name: 'Name', exact: true }),
        ).toHaveValue(original)
        await page.getByRole('button', { name: 'Cancel', exact: true }).click()
      } finally {
        // Restore the shared fixture's active workspace even if an assertion fails mid-switch.
        const restored = await page.request.post(
          '/api/auth/organization/set-active',
          {
            data: { organizationId: originalId },
            headers: { origin: new URL(page.url()).origin },
          },
        )
        expect(restored.ok()).toBe(true)
      }
    },
  )

  test(
    '08-S4a - renames a collection and changes a saved place status, then restores both',
    { timeout: 60_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-management',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const heading = page.getByRole('heading', { level: 1 })
      const originalName = await heading.innerText()
      const nextName = originalName + ' - edited'
      const firstCard = page
        .locator('main li')
        .filter({
          has: page.getByRole('button', { name: /: status .*Change status/ }),
        })
        .first()
      const statusTrigger = firstCard.getByRole('button', {
        name: /: status .*Change status/,
      })
      const originalStatus = (await statusTrigger.innerText()).trim()
      const nextStatus = originalStatus === 'Visited' ? 'Idea' : 'Visited'
      const detailPath = new URL(page.url()).pathname
      async function rename(name: string) {
        await page.getByRole('button', { name: /^Actions for / }).click()
        await page.getByRole('menuitem', { name: 'Edit details' }).click()
        const dialog = page.getByRole('dialog')
        await dialog
          .getByRole('textbox', { name: 'Name', exact: true })
          .fill(name)
        await dialog.getByRole('button', { name: 'Save changes' }).click()
        await expect(dialog).toHaveCount(0)
        await expect(heading).toHaveText(name)
      }
      async function status(name: string) {
        await statusTrigger.click()
        await page.getByRole('menuitemradio', { name, exact: true }).click()
        await expect(statusTrigger).toHaveText(name)
      }
      try {
        await rename(nextName)
        await status(nextStatus)
        await rename(originalName)
        await status(originalStatus)
        await page
          .getByRole('group', { name: 'Filter by status' })
          .getByRole('button', { name: new RegExp('^' + originalStatus) })
          .click()
        const filteredTriggers = page.getByRole('button', {
          name: /: status .*Change status/,
        })
        await expect
          .poll(async () => {
            const statuses = await filteredTriggers.allTextContents()
            return (
              statuses.length > 0 &&
              statuses.every((value) => value.trim() === originalStatus)
            )
          })
          .toBe(true)
        const nextTriggerName =
          (await filteredTriggers.count()) > 1
            ? await filteredTriggers.nth(1).getAttribute('aria-label')
            : null
        const changedPlace = await statusTrigger.getAttribute('aria-label')
        await statusTrigger.click()
        await page
          .getByRole('menuitemradio', { name: nextStatus, exact: true })
          .click()
        await expect(
          page.getByRole('button', { name: changedPlace ?? '', exact: true }),
        ).toHaveCount(0)
        if (nextTriggerName) {
          await expect(
            page.getByRole('button', { name: nextTriggerName, exact: true }),
          ).toBeFocused()
        } else {
          await expect(
            page.getByRole('heading', { name: 'Nothing matches that filter' }),
          ).toBeFocused()
        }
        await expect(
          page.getByRole('status').filter({ hasText: 'hidden by the filter' }),
        ).toContainText(nextStatus)
        await page.goto(detailPath)
        await settleDetail(page, {
          name: 'collection-detail',
          path: detailPath,
          ready: 'main',
        })
        await status(originalStatus)
      } finally {
        await page.keyboard.press('Escape')
        await page.goto(detailPath)
        await settleDetail(page, {
          name: 'collection-detail',
          path: detailPath,
          ready: 'main',
        })
        if ((await heading.innerText()) !== originalName)
          await rename(originalName)
        if ((await statusTrigger.innerText()).trim() !== originalStatus)
          await status(originalStatus)
      }
      expect(watched().fatal).toEqual([])
    },
  )

  test(
    '1133 - adds a place by hand, reads it in its sheet and removes it',
    { timeout: 90_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-add-place',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const detailPath = new URL(page.url()).pathname
      const name = `e2e by hand ${Date.now()}`

      const add = page.locator('[data-part="collection-add-place"]')
      await add.click()
      const dialog = page.getByRole('dialog')
      await expect(dialog.getByRole('textbox', { name: /^Name/ })).toBeFocused()
      // An empty name is named, not swallowed.
      await dialog.getByRole('button', { name: 'Save place' }).click()
      await expect(dialog.getByText('Enter a name.')).toBeVisible()
      await dialog.getByRole('textbox', { name: /^Name/ }).fill(name)
      await dialog.getByRole('textbox', { name: 'City' }).fill('Kyoto')
      // A pasted position fills both halves.
      await dialog.getByRole('textbox', { name: 'Latitude' }).fill('35.0116')
      await dialog.getByRole('textbox', { name: 'Longitude' }).fill('135.7681')
      await dialog.getByRole('button', { name: 'Save place' }).click()

      // The dialog closes and the new place's sheet opens.
      const sheet = page.locator('[data-part="place-sheet"]')
      await expect(sheet).toBeVisible()
      await expect(sheet.getByRole('heading', { name })).toBeVisible()
      await expect(
        page
          .getByRole('status')
          .filter({ hasText: `${name} added to this collection.` }),
      ).toHaveCount(1)
      await expectFocusOffBody(page)

      try {
        await page.keyboard.press('Escape')
        await expect(sheet).toHaveCount(0)
        await expectFocusOffBody(page)

        // The card's name opens the same sheet.
        const open = page
          .locator('[data-part="collection-place-open"]')
          .filter({ hasText: name })
        await open.click()
        await expect(sheet).toBeVisible()
        await sheet.getByRole('button', { name: 'Remove place' }).click()
        await page
          .getByRole('dialog')
          .getByRole('button', { name: 'Remove', exact: true })
          .click()
        await expect(sheet).toHaveCount(0)
        await expect(open).toHaveCount(0)
        await expectFocusOffBody(page)
      } finally {
        await page.goto(detailPath)
        await settleDetail(page, {
          name: 'collection-detail',
          path: detailPath,
          ready: 'main',
        })
        const leftover = page
          .locator('[data-part="collection-place-open"]')
          .filter({ hasText: name })
        if ((await leftover.count()) > 0) {
          await leftover.click()
          await page
            .locator('[data-part="place-sheet"]')
            .getByRole('button', { name: 'Remove place' })
            .click()
          await page
            .getByRole('dialog')
            .getByRole('button', { name: 'Remove', exact: true })
            .click()
        }
      }
      expect(watched().fatal).toEqual([])
    },
  )

  test(
    '1134 - adds places from a trip, then saves one to another collection',
    { timeout: 120_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-from-trip',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const detailPath = new URL(page.url()).pathname
      const status = (text: string | RegExp) =>
        page.getByRole('status').filter({ hasText: text })

      await page.locator('[data-part="collection-add-from-trip"]').click()
      const dialog = page.getByRole('dialog')
      const trips = dialog.locator('[data-part="from-trip-trips"] button')
      await expect(trips.first()).toBeVisible()
      // A trip with no places is listed but cannot be chosen; take the first that can.
      const trip = dialog
        .locator(
          '[data-part="from-trip-trips"] button:not([aria-disabled="true"])',
        )
        .first()
      await trip.click()
      await expect(
        dialog.getByRole('heading', { name: /^Places in / }),
      ).toBeFocused()
      const boxes = dialog.locator(
        '[data-part="from-trip-place"] [role="checkbox"]:not([aria-disabled="true"])',
      )
      // Everything may already be here from an earlier run: then there is nothing to add.
      if ((await boxes.count()) === 0) {
        await page.keyboard.press('Escape')
        await expect(dialog).toHaveCount(0)
        await expectFocusOffBody(page)
        expect(watched().fatal).toEqual([])
        return
      }
      await boxes.first().click()
      const add = dialog.locator('[data-part="from-trip-add"]')
      await expect(add).toHaveText(/Add 1 place/)
      await add.click()
      await expect(dialog).toHaveCount(0)
      await expect(status(/1 place added\./)).toHaveCount(1)
      await expectFocusOffBody(page)

      // Save a card to another collection from its sheet.
      await page.locator('[data-part="collection-place-open"]').first().click()
      const sheet = page.locator('[data-part="place-sheet"]')
      await expect(sheet).toBeVisible()
      await sheet.locator('[data-part="place-save-to"]').click()
      const choices = sheet.locator(
        '[data-part="save-to-collection"] [role="checkbox"]:not([aria-disabled="true"])',
      )
      await expect(sheet.locator('[data-part="save-to-panel"]')).toBeVisible()
      if ((await choices.count()) > 0) {
        await choices.first().click()
        await sheet.locator('[data-part="save-to-submit"]').click()
        await expect(status(/Saved to 1 collection\./)).toHaveCount(1)
        await expectFocusOffBody(page)
      }
      await page.keyboard.press('Escape')
      await expect(sheet).toHaveCount(0)
      await expectFocusOffBody(page)
      await page.goto(detailPath)
      expect(watched().fatal).toEqual([])
    },
  )

  test(
    '1136 - selects two saved places and copies them to another collection',
    { timeout: 90_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-bulk',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const status = (text: string | RegExp) =>
        page.getByRole('status').filter({ hasText: text })
      const boxes = page.locator('[data-part="collection-place-select"]')
      const bar = page.locator('[data-part="collection-bulk-bar"]')

      // Fewer than two saved places leaves nothing to select across: the journey needs two.
      if ((await boxes.count()) < 2) {
        expect(watched().fatal).toEqual([])
        return
      }
      await expect(bar).toHaveCount(0)
      await boxes.nth(0).click()
      await boxes.nth(1).click()
      await expect(bar).toBeVisible()
      await expect(
        bar.locator('[data-part="collection-bulk-count"]'),
      ).toHaveText(/^2 selected/)
      await expectFocusOffBody(page)

      await bar.locator('[data-part="collection-bulk-copy"]').click()
      const choices = page.locator(
        '[data-part="save-to-collection"] [role="checkbox"]:not([aria-disabled="true"])',
      )
      await expect(page.locator('[data-part="save-to-panel"]')).toBeVisible()
      if ((await choices.count()) > 0) {
        await choices.first().click()
        await page.locator('[data-part="save-to-submit"]').click()
        await expect(status(/collection/)).not.toHaveCount(0)
        await expectFocusOffBody(page)
      } else {
        await page.keyboard.press('Escape')
      }

      // Clearing leaves the keyboard on a card's checkbox, not on the page body.
      await bar.locator('[data-part="collection-bulk-clear"]').click()
      await expect(bar).toHaveCount(0)
      await expectFocusOffBody(page)
      expect(watched().fatal, 'the console must be clean').toEqual([])
    },
  )

  test(
    '1132 - the owner stops sharing a collection and shares it again',
    { timeout: 60_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-sharing',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      const card = page.locator('main a[href^="/collections/"]').first()
      const detail = (await card.getAttribute('href'))!
      await card.click()
      const audience = page.getByRole('button', {
        name: /^(Everyone in this workspace|Only you)$/,
      })
      await expect(audience).toHaveText('Everyone in this workspace')
      async function share(choice: string) {
        await audience.click()
        const dialog = page.getByRole('dialog', {
          name: 'Who can see this collection',
        })
        await dialog
          .getByRole('radio', { name: new RegExp(`^${choice}`) })
          .click()
        await dialog.getByRole('button', { name: 'Save', exact: true }).click()
        await expect(dialog).toHaveCount(0)
        await expect(audience).toHaveText(choice)
        await expect(audience).toBeFocused()
        await expect(
          page.getByRole('status').filter({ hasText: 'Sharing updated.' }),
        ).toHaveCount(1)
      }
      try {
        await share('Only you')
        await page.getByRole('link', { name: 'All collections' }).click()
        await expect(
          page.locator(`main a[href="${detail}"]`).getByText('Only you'),
        ).toBeVisible()
        await page.locator(`main a[href="${detail}"]`).click()
        await share('Everyone in this workspace')
      } finally {
        await page.goto(detail)
        await settleDetail(page, {
          name: 'collection-detail',
          path: detail,
          ready: 'main',
        })
        if ((await audience.innerText()).trim() === 'Only you')
          await share('Everyone in this workspace')
      }
      expect(watched().fatal, 'the console must be clean').toEqual([])
    },
  )

  test(
    '08-S5 - the collection list and its map agree and stay still',
    { timeout: 90_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'collection-map',
        path: '/collections',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      await page.locator('main a[href^="/collections/"]').first().click()
      await expect(
        page.getByRole('button', { name: /^Actions for / }),
      ).toBeVisible()
      const opens = page.locator('[data-part="collection-place-open"]')
      await expect.poll(() => opens.count()).toBeGreaterThan(0)
      const map = page.locator('[data-part="collection-map"]')
      const empty = page.locator('[data-part="collection-map-empty"]')
      // A collection with nothing placed says so in words instead of an empty map.
      await expect(map.or(empty)).toBeVisible()
      if ((await map.count()) > 0) {
        await expect(map.locator('[data-map-ready]')).toHaveAttribute(
          'data-map-ready',
          'true',
          { timeout: 30_000 },
        )
      }
      const shifts = await page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            let total = 0
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries() as unknown as Array<{
                value: number
                hadRecentInput: boolean
              }>)
                if (!entry.hadRecentInput) total += entry.value
            }).observe({ type: 'layout-shift', buffered: true })
            setTimeout(() => resolve(total), 1000)
          }),
      )
      expect(
        shifts,
        'the map and the list must not shift once drawn',
      ).toBeLessThan(0.1)
      expect(watched().fatal, 'the console must be clean').toEqual([])
    },
  )

  for (const theme of ['light', 'dark'] as const) {
    test(
      `08-S4b - creates, assigns, filters by two and removes labels (${theme})`,
      { timeout: 90_000 },
      async ({ page }) => {
        const routeCase: RouteCase = {
          name: 'collection-labels',
          path: '/collections',
          ready: 'main',
        }
        const watched = watchConsole(page, routeCase)
        await visit(page, routeCase, theme)
        await page.locator('main a[href^="/collections/"]').first().click()
        await expect(
          page.getByRole('button', { name: /^Actions for / }),
        ).toBeVisible()
        const detailPath = new URL(page.url()).pathname
        const names = [`e2e ${theme} one`, `e2e ${theme} two`]
        const manage = page.locator('[data-part="label-manager"]')
        const triggers = page.locator('[data-part="place-labels"]')
        const dialog = page.getByRole('dialog')
        await expect.poll(() => triggers.count()).toBeGreaterThan(1)
        const places = [
          (await triggers.nth(0).getAttribute('aria-label'))!,
          (await triggers.nth(1).getAttribute('aria-label'))!,
        ]
        const total = await triggers.count()

        /** Shifts nobody asked for, counted from the moment this is called. */
        const watchShifts = () =>
          page.evaluate(() => {
            const held = window as unknown as {
              shifts: number
              sources: Array<string>
            }
            held.shifts = 0
            held.sources = []
            new PerformanceObserver((list) => {
              for (const entry of list.getEntries() as unknown as Array<{
                value: number
                hadRecentInput: boolean
                sources?: Array<{ node: Node | null }>
              }>) {
                if (entry.hadRecentInput) continue
                held.shifts += entry.value
                for (const source of entry.sources ?? []) {
                  const node = source.node
                  if (node instanceof Element)
                    held.sources.push(
                      `${entry.value.toFixed(4)} ${node.tagName.toLowerCase()}[${node.getAttribute('data-part') ?? node.className.toString().slice(0, 60)}]`,
                    )
                }
              }
            }).observe({ type: 'layout-shift' })
          })
        const shifts = () =>
          page.evaluate(() => (window as unknown as { shifts: number }).shifts)
        const shiftSources = () =>
          page.evaluate(() =>
            (window as unknown as { sources: Array<string> }).sources.join(
              '; ',
            ),
          )

        async function assign(place: string, label: string, on: boolean) {
          await page.getByRole('button', { name: place, exact: true }).click()
          const box = page.getByRole('checkbox', { name: label, exact: true })
          await box.click()
          await expect(box).toHaveAttribute('aria-checked', String(on))
          await expect(box).toHaveAttribute('aria-disabled', 'false')
          await page.keyboard.press('Escape')
          await expect(box).toHaveCount(0)
        }
        async function removeLabels() {
          await manage.click()
          for (const name of names) {
            const remove = dialog.getByRole('button', {
              name: `Delete ${name}`,
              exact: true,
            })
            if ((await remove.count()) === 0) continue
            await remove.click()
            const confirm = dialog.getByRole('button', { name: 'Delete label' })
            if ((await confirm.count()) > 0) await confirm.click()
            await expect(remove).toHaveCount(0)
            await expect(dialog.getByRole('status')).toHaveText('Label deleted')
          }
          await page.keyboard.press('Escape')
          await expect(dialog).toHaveCount(0)
          await expect(manage).toBeFocused()
        }

        // Later than the 500 ms in which a shift is excused as the answer to input.
        await page.route('**/_serverFn/**', async (route) => {
          if (route.request().method() === 'POST')
            await new Promise((resolve) => setTimeout(resolve, 900))
          await route.fallback()
        })

        try {
          await manage.click()
          await expect(dialog).toBeVisible()
          const field = dialog
            .getByRole('textbox', { name: 'Label name' })
            .last()
          for (const name of names) {
            await field.fill(name)
            await field.press('Enter')
            await expect(
              dialog.getByRole('button', {
                name: `Rename ${name}`,
                exact: true,
              }),
            ).toBeVisible()
            await expect(field).toHaveValue('')
            // The dialog refuses to close until the write has settled.
            await expect(dialog.getByRole('status')).toHaveText('Label saved')
          }
          // Rename and rename back, so the cleanup below still finds it.
          for (const [from, to] of [
            [names[0]!, `${names[0]} renamed`],
            [`${names[0]} renamed`, names[0]!],
          ]) {
            await dialog
              .getByRole('button', { name: `Rename ${from}`, exact: true })
              .click()
            const editor = dialog.locator('[data-label-edit] input')
            await editor.fill(to!)
            await editor.press('Enter')
            await expect(editor).toHaveCount(0)
            await expect(
              dialog.getByRole('button', { name: `Rename ${to}`, exact: true }),
            ).toBeFocused()
            // The row is redrawn at once; the dialog refuses to close until the write settles.
            await expect(dialog.getByRole('status')).toHaveText('Label saved')
          }
          await page.keyboard.press('Escape')
          await expect(manage).toBeFocused()

          // The manager is not measured: creating or renaming a label resizes its list, and a
          // write that answers over 500ms after the keypress counts that as a shift (#2081).
          // Assigning must move nothing, so every write is held past that window.
          const holdWrites = '**/_serverFn/**'
          await page.route(holdWrites, async (route) => {
            if (route.request().method() === 'POST')
              await new Promise((done) => setTimeout(done, 700))
            await route.fallback()
          })
          await watchShifts()
          await assign(places[0]!, names[0]!, true)
          await assign(places[1]!, names[1]!, true)
          expect(await shifts(), await shiftSources()).toBe(0)
          await page.unroute(holdWrites)

          const filter = page.getByRole('group', { name: 'Filter by label' })
          for (const name of names) {
            const toggle = filter.getByRole('button', { name })
            await toggle.click()
            // The next press builds on the URL, so wait until this one is in it.
            await expect(toggle).toHaveAttribute('aria-pressed', 'true')
          }
          await expect(triggers).toHaveCount(2)
          expect(new URL(page.url()).search).toContain('labels=')

          // Taking the second label off its place removes that card and moves focus on.
          await page
            .getByRole('button', { name: places[1]!, exact: true })
            .click()
          await page
            .getByRole('checkbox', { name: names[1]!, exact: true })
            .click()
          await expect(
            page.getByRole('button', { name: places[1]!, exact: true }),
          ).toHaveCount(0)
          await expect(triggers).toHaveCount(1)
          // It was the last card, so focus lands on the list heading.
          await expect(page.locator('main h2[tabindex="-1"]')).toBeFocused()
          await expect(
            page
              .getByRole('status')
              .filter({ hasText: 'no longer matches the label filter' }),
          ).toBeAttached()

          await removeLabels()
          // Deleted labels are pruned from the filter, so every place is back.
          await expect(triggers).toHaveCount(total)
        } finally {
          await page.goto(detailPath)
          await settleDetail(page, { ...routeCase, path: detailPath })
          await removeLabels()
        }
        expect(watched().fatal).toEqual([])
      },
    )
  }
})

/** Regions write only in Chromium; WebKit checks the same form without changing the shared fixture. */
test.describe('08-S2a - a traveller records regions', () => {
  test.configure({ timeout: 120_000 })
  test.describe.configure({ mode: 'serial' })
  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })
  for (const theme of ['light', 'dark'] as const) {
    test(`adds and removes a region in ${theme}`, async ({
      page,
      browserName,
    }) => {
      const route: RouteCase = {
        name: 'atlas',
        path: '/atlas',
        ready: 'main',
        map: true,
      }
      const watched = watchConsole(page, route)
      await visit(page, route, theme)
      await page.getByRole('button', { name: 'Find a country' }).click()
      await page
        .getByRole('combobox', { name: 'Find a country' })
        .fill('France')
      await page.getByRole('option', { name: 'France' }).first().click()
      const regions = page.locator(
        '[data-part="country-panel"] [data-part="country-panel-regions"]',
      )
      await expect(regions).toHaveCount(1)
      const input = regions.getByRole('textbox', {
        name: 'Add a region in France',
      })
      await expect(input).toBeEnabled()
      if (browserName === 'chromium') {
        const name = `Atlas journey ${theme}`
        const remove = regions.getByRole('button', {
          name: `Remove ${name}`,
          exact: true,
        })
        await expect(remove).toHaveCount(0)
        try {
          await input.fill(name)
          await input.press('Enter')
          await expect(remove).toBeVisible()
          await expect(
            page.getByRole('button', { name: `Remove ${name}`, exact: true }),
          ).toHaveCount(
            await page.locator('[data-part="country-actions"]').count(),
          )
          await expect(input).toHaveValue('')
          await expect(input).toBeFocused()
          await page.reload()
          await settle(page, route)
          await page.getByRole('button', { name: 'Find a country' }).click()
          await page
            .getByRole('combobox', { name: 'Find a country' })
            .fill('France')
          await page.getByRole('option', { name: 'France' }).first().click()
          await expect(remove).toBeVisible()
        } finally {
          if (await remove.count()) {
            await remove.click()
            await expect(remove).toHaveCount(0)
            await expect(
              page.getByRole('button', { name: `Remove ${name}`, exact: true }),
            ).toHaveCount(0)
          }
        }
      }
      expect(watched().fatal).toEqual([])
    })
  }
})

type RegionShiftProbe = Window & {
  regionShiftProbe: {
    own: number
    other: number
    entries: number
    reset: () => void
    stop: () => void
  }
}

test.describe('08-S2a - region loading and both hosts', () => {
  test.configure({ timeout: 120_000 })
  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })
  for (const width of [360, 1280]) {
    test(`keeps loading stable and all controls reachable at ${width}`, async ({
      page,
      browserName,
    }, testInfo) => {
      await page.setViewportSize({ width, height: width === 360 ? 800 : 900 })
      const route: RouteCase = {
        name: 'atlas',
        path: '/atlas',
        ready: 'main',
        map: true,
      }
      const watched = watchConsole(page, route)
      await visit(page, route, 'light')
      let release: () => void = () => {}
      const held = new Promise<void>((resolve) => {
        release = resolve
      })
      await page.route('**/_serverFn/**', async (request) => {
        if (request.request().method() !== 'GET') {
          await request.continue()
          return
        }
        const response = await request.fetch()
        const body = await response.text()
        if (body.includes('"regions"') && body.includes('"total"')) await held
        await request.fulfill({ response })
      })
      try {
        await page.getByRole('button', { name: 'Find a country' }).click()
        await page
          .getByRole('combobox', { name: 'Find a country' })
          .fill('France')
        await page.getByRole('option', { name: 'France' }).first().click()
        const panel = page.locator('[data-part="country-panel"]')
        const section = panel.locator('[data-part="country-panel-regions"]')
        await expect(section).toHaveCount(1)
        await expect(section.getByRole('textbox')).toBeDisabled()
        await section.scrollIntoViewIfNeeded()
        if (browserName === 'chromium') {
          await page.evaluate(() => {
            const probe = {
              own: 0,
              other: 0,
              entries: 0,
              reset: () => {},
              stop: () => {},
            }
            const observer = new PerformanceObserver((list) => {
              for (const item of list.getEntries()) {
                const shift = item as PerformanceEntry & {
                  value: number
                  sources?: Array<{ node?: Node }>
                }
                probe.entries += 1
                const own = shift.sources?.some(
                  (source) =>
                    source.node instanceof Element &&
                    source.node.closest(
                      '[data-part="country-panel-regions"]',
                    ) !== null,
                )
                if (own) probe.own += shift.value
                else probe.other += shift.value
              }
            })
            observer.observe({ type: 'layout-shift', buffered: false })
            probe.reset = () => {
              observer.takeRecords()
              probe.own = 0
              probe.other = 0
              probe.entries = 0
            }
            probe.stop = () => observer.disconnect()
            ;(window as unknown as RegionShiftProbe).regionShiftProbe = probe
          })
          const form = section.locator('form')
          await form.scrollIntoViewIfNeeded()
          await page.waitForTimeout(250)
          await form.evaluate((node) => {
            node.style.paddingInlineStart = '40px'
          })
          await page.waitForTimeout(250)
          await form.evaluate((node) => {
            node.style.paddingInlineStart = '0px'
          })
          await expect
            .poll(
              () =>
                page.evaluate(
                  () =>
                    (window as unknown as RegionShiftProbe).regionShiftProbe
                      .own,
                ),
              {
                message:
                  'the probe must detect an intentional shift inside the measured section',
              },
            )
            .toBeGreaterThan(0)
          await testInfo.attach('region-positive-shift-probe', {
            body: JSON.stringify(
              await page.evaluate(
                () => (window as unknown as RegionShiftProbe).regionShiftProbe,
              ),
            ),
            contentType: 'application/json',
          })
          await page.waitForTimeout(250)
          await page.evaluate(() =>
            (window as unknown as RegionShiftProbe).regionShiftProbe.reset(),
          )
        }
        release()
        const input = section.getByRole('textbox', {
          name: 'Add a region in France',
        })
        await expect(input).toBeEnabled()
        await page.waitForTimeout(200)
        if (browserName === 'chromium') {
          const measured = await page.evaluate(() => {
            const probe = (window as unknown as RegionShiftProbe)
              .regionShiftProbe
            probe.stop()
            return {
              own: probe.own,
              other: probe.other,
              entries: probe.entries,
            }
          })
          await testInfo.attach('region-loading-shifts', {
            body: JSON.stringify(measured),
            contentType: 'application/json',
          })
          expect(measured.own).toBe(0)
        }
        const hosts = page.locator('[data-part="country-actions"]')
        expect(await hosts.count()).toBeGreaterThanOrEqual(1)
        if (width === 1280) await expect(hosts).toHaveCount(2)
        for (const host of await hosts.all()) {
          await expect(
            host.locator('[data-part="country-panel-regions"]'),
          ).toHaveCount(1)
          expect(
            await host.evaluate((node) => {
              const controls = [...node.querySelectorAll('button,input')]
              const region = node.querySelector(
                '[data-part="country-panel-regions"]',
              )
              const inputIndex = controls.findIndex(
                (control) => control.tagName === 'INPUT',
              )
              const regionStart = controls.findIndex((control) =>
                region?.contains(control),
              )
              return (
                regionStart >= 2 &&
                inputIndex >= regionStart &&
                controls[inputIndex + 1]?.getAttribute('type') === 'submit'
              )
            }),
          ).toBe(true)
        }
        await input.scrollIntoViewIfNeeded()
        await input.focus()
        await expect(input).toBeInViewport()
        expect(
          await panel.evaluate((node) => {
            const box = node.getBoundingClientRect()
            return box.left >= 0 && box.right <= innerWidth
          }),
        ).toBe(true)
        if (width === 360) {
          // A reduced visual viewport exercises the space left by a phone keyboard.
          await page.setViewportSize({ width: 360, height: 480 })
          await input.scrollIntoViewIfNeeded()
          await expect(input).toBeInViewport()
        }
        expect(watched().fatal).toEqual([])
      } finally {
        release()
        await page.unroute('**/_serverFn/**')
      }
    })
  }
})

/**
 * `08-S3a` - a journal's owner shelves it and brings it back (#1098).
 *
 * The walk uses the seeded draft journal, because a restore always returns to draft: archiving and
 * restoring it leaves the fixture as it was.
 */
const JOURNAL: RouteCase = { name: 'journal', path: '/journey', ready: 'main' }
const DRAFT_JOURNAL = 'A week on a roof in Marrakech'

test.describe('08-S3a - an owner archives and restores a journal', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'the walk writes a seeded journal, which two projects would race on',
  )

  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })

  test(
    'archives into the collapsed section and restores as a draft @chromium-only',
    { timeout: 90_000 },
    async ({ page }) => {
      const watched = watchConsole(page, JOURNAL)
      await visit(page, JOURNAL, 'light')

      const trigger = page.getByRole('button', {
        name: `Actions for ${DRAFT_JOURNAL}`,
      })
      const summary = page.locator('summary', { hasText: /^Archived \(1\)$/ })
      const item = (name: string) => page.getByRole('menuitem', { name })
      let archived = false
      try {
        await trigger.focus()
        await trigger.press('Enter')
        await item('Archive').press('Enter')
        archived = true
        await expect(summary).toBeFocused()
        await expect(trigger).toBeHidden()

        await summary.press('Enter')
        await trigger.press('Enter')
        await item('Restore').press('Enter')
        archived = false
        await expect(summary).toHaveCount(0)
        await expect(trigger).toBeFocused()

        // The story page offers the same pair, and focus stays on the trigger.
        await page
          .locator('[data-journey] > a', { hasText: DRAFT_JOURNAL })
          .click()
        await expect(
          page.getByRole('heading', { level: 1, name: DRAFT_JOURNAL }),
        ).toBeVisible()
        await trigger.click()
        await item('Archive').click()
        archived = true
        await expect(trigger).toBeFocused()
        await trigger.press('Enter')
        await item('Restore').press('Enter')
        archived = false
        await expect(trigger).toBeFocused()
        expect(watched().fatal).toEqual([])
      } finally {
        if (archived) {
          await visit(page, JOURNAL, 'light')
          await summary.click()
          await trigger.click()
          await item('Restore').click()
          await expect(summary).toHaveCount(0)
        }
      }
    },
  )
})

/**
 * `08-S3b` - a journal's owner edits its details and deletes it (#1099).
 *
 * The title of the seeded draft is put back, and the journal that is deleted is one this walk
 * created, so the fixtures end as they began.
 */
test.describe('08-S3b - an owner edits and deletes a journal', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'the walk writes a seeded journal, which two projects would race on',
  )

  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })

  test(
    'renames and restores a title, then creates and deletes a journal @chromium-only',
    { timeout: 120_000 },
    async ({ page }) => {
      const watched = watchConsole(page, JOURNAL)
      await visit(page, JOURNAL, 'light')

      const actions = (title: string) =>
        page.getByRole('button', { name: `Actions for ${title}` })
      const item = (name: string) => page.getByRole('menuitem', { name })
      const rename = async (from: string, to: string) => {
        await actions(from).click()
        await item('Edit details').click()
        const sheet = page.getByRole('dialog', { name: 'Edit journal' })
        await sheet.getByLabel('Title', { exact: false }).first().fill(to)
        await sheet.getByRole('button', { name: 'Save changes' }).click()
        await expect(sheet).toHaveCount(0)
        await expect(actions(to)).toBeFocused()
      }

      const renamed = `${DRAFT_JOURNAL} (renamed)`
      await rename(DRAFT_JOURNAL, renamed)
      await rename(renamed, DRAFT_JOURNAL)

      // A throwaway journal, deleted from its own story page.
      const throwaway = `Throwaway ${Date.now()}`
      await page.getByRole('button', { name: 'New journey' }).first().click()
      const create = page.getByRole('dialog', { name: 'Start a journey' })
      await create.getByLabel('Title', { exact: false }).first().fill(throwaway)
      await create.getByRole('button', { name: 'Create journey' }).click()
      await expect(
        page.getByRole('heading', { level: 1, name: throwaway }),
      ).toBeVisible()

      await actions(throwaway).click()
      await item('Delete...').click()
      const dialog = page.getByRole('dialog', { name: `Delete ${throwaway}?` })
      await expect(dialog).toContainText('This journal holds 0 entries')
      await dialog.getByRole('button', { name: 'Delete journal' }).click()

      await expect(page).toHaveURL(/\/journey$/)
      await expect(
        page.getByRole('heading', { level: 1, name: 'Journey' }),
      ).toBeFocused()
      await expect(actions(throwaway)).toHaveCount(0)
      expect(watched().fatal).toEqual([])
    },
  )
})

/**
 * `08-S3c` - a writer puts a photograph on an entry and reads it back in the story (#2145), then
 * adds a second, captions it and makes it first (#2146).
 *
 * The journal is one this walk creates and deletes, so the fixtures end as they began.
 */
test.describe('08-S3c - a writer adds a photograph to an entry', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'the walk stores a file, which two projects would race on',
  )

  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })

  test(
    'uploads on save, shows it in the story and removes it @chromium-only',
    { timeout: 120_000 },
    async ({ page }) => {
      const watched = watchConsole(page, JOURNAL)
      await visit(page, JOURNAL, 'light')

      const title = `Photographs ${Date.now()}`
      await page.getByRole('button', { name: 'New journey' }).first().click()
      const create = page.getByRole('dialog', { name: 'Start a journey' })
      await create.getByLabel('Title', { exact: false }).first().fill(title)
      await create.getByRole('button', { name: 'Create journey' }).click()
      await expect(
        page.getByRole('heading', { level: 1, name: title }),
      ).toBeVisible()

      await page.getByRole('button', { name: 'New entry' }).first().click()
      const composer = page.getByRole('dialog', { name: 'New entry' })
      await composer
        .getByLabel('Title', { exact: false })
        .first()
        .fill('Harbour at dusk')
      const files = composer.locator('input[type="file"]')
      await files.setInputFiles([
        {
          name: 'harbour.png',
          mimeType: 'image/png',
          buffer: Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAACgAAAAeCAIAAADRv8uKAAAAK0lEQVR42u3NMQ0AAAgDsElBIlKQjAw4mvRvqudExGKxWCwWi8VisVj8N157+0ZMBOJaOwAAAABJRU5ErkJggg==',
            'base64',
          ),
        },
        {
          name: 'notes.txt',
          mimeType: 'text/plain',
          buffer: Buffer.from('not a photograph'),
        },
      ])
      await expect(composer.getByRole('alert')).toContainText('notes.txt')
      await composer.getByRole('button', { name: 'Save entry' }).click()
      await expect(composer).toHaveCount(0)

      const photo = page.locator('img[src^="/api/journal/photos/"]')
      await expect(photo).toBeVisible()
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0)
      const src = (await photo.getAttribute('src'))!
      expect((await page.request.get(src)).status()).toBe(200)

      await page.getByRole('button', { name: 'Edit Harbour at dusk' }).click()
      const editor = page.getByRole('dialog', { name: 'Edit entry' })
      await editor.locator('input[type="file"]').setInputFiles({
        name: 'tram.png',
        mimeType: 'image/png',
        buffer: Buffer.from(
          'iVBORw0KGgoAAAANSUhEUgAAACgAAAAeCAIAAADRv8uKAAAAK0lEQVR42u3NMQ0AAAgDsElBIlKQjAw4mvRvqudExGKxWCwWi8VisVj8N157+0ZMBOJaOwAAAABJRU5ErkJggg==',
          'base64',
        ),
      })
      await editor.getByLabel('Caption for photo 2').fill('Tram 28')
      const earlier = editor.getByRole('button', {
        name: 'Move Tram 28 earlier',
      })
      await earlier.press('Enter')
      await expect(editor.getByRole('status')).toHaveText(
        'Tram 28 moved to position 1 of 2.',
      )
      await expect(
        editor.getByRole('button', { name: 'Move Tram 28 later' }),
      ).toBeFocused()
      await editor.getByRole('button', { name: 'Save entry' }).click()
      await expect(editor).toHaveCount(0)

      await expect(photo).toHaveCount(2)
      await expect(photo.first()).toHaveAttribute('alt', 'Tram 28')
      await expect(page.locator('figcaption')).toHaveText('Tram 28')

      // And back by pointer.
      await page.getByRole('button', { name: 'Edit Harbour at dusk' }).click()
      await editor.getByRole('button', { name: 'Move Tram 28 later' }).click()
      await editor.getByRole('button', { name: 'Save entry' }).click()
      await expect(editor).toHaveCount(0)
      await expect(photo.last()).toHaveAttribute('alt', 'Tram 28')
      await expect(photo.first()).toHaveAttribute('src', src)

      await page.getByRole('button', { name: 'Edit Harbour at dusk' }).click()
      await editor.getByRole('button', { name: 'Remove Tram 28' }).click()
      await expect(editor.locator('img')).toHaveCount(1)
      await editor.getByRole('button', { name: /^Remove / }).click()
      await expect(editor.locator('img')).toHaveCount(0)
      await editor.getByRole('button', { name: 'Cancel' }).click()
      await expect(photo).toHaveCount(0)
      expect((await page.request.get(src)).status()).toBe(404)

      // HEIC is decoded in the browser (#2147): the converter is fetched only now, and a file it
      // cannot read is named while the other one arrives.
      const converter: Array<string> = []
      page.on('request', (request) => {
        if (request.url().includes('heic-to')) converter.push(request.url())
      })
      await page.getByRole('button', { name: 'Edit Harbour at dusk' }).click()
      await editor.locator('input[type="file"]').setInputFiles([
        {
          name: 'broken.heic',
          mimeType: 'image/heic',
          buffer: Buffer.from('not a photograph'),
        },
        {
          // 64 by 48 pixels.
          name: 'iphone.heic',
          mimeType: '',
          buffer: Buffer.from(
            'AAAAJGZ0eXBoZWljAAAAAG1pZjFNaVBybWlhZk1pSEJoZWljAAABhm1ldGEAAAAAAAAAIWhkbHIAAAAAAAAAAHBpY3QAAAAAAAAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAADnBpdG0AAAAAAAEAAAAjaWluZgAAAAAAAQAAABVpbmZlAgAAAAABAABodmMxAAAAAOZpcHJwAAAAxWlwY28AAAATY29scm5jbHgAAgACAAaAAAAADGNsbGkAywBAAAAAFGlzcGUAAAAAAAAAQAAAADAAAAAJaXJvdAAAAAAQcGl4aQAAAAADCAgIAAAAcWh2Y0MBA3AAAACwAAAAAAAe8AD8/fj4AAALA6AAAQAXQAEMAf//A3AAAAMAsAAAAwAAAwAecCShAAEAI0IBAQNwAAADALAAAAMAAAMAHqAUIEHBjE4h7kWVTcCAgYAgogABAAlEAcBhcshEU2QAAAAZaXBtYQAAAAAAAAABAAEGgQIDBYaEAAAAHmlsb2MAAAAARAAAAQABAAAAAQAAAboAAACfAAAAAW1kYXQAAAAAAAAArwAAAJsoAa+j14BGfgsqULj6+Yp28dBUZD7vca7BF1FU8xWc9CLsaTDZs/gf2pDeW9uBpAdW26ifoUniVNpyeeboff9URH+L9lVAP6rGGc9ETsGlrJIngY957cju6h6H0Hf6OeQCd+wwAL5APR/zENJR07gOSrvq6ircQHxDxKreFUFWm7nsiwW71s+WQcx6BlyR3YoFiubw7e/p14m3+A==',
            'base64',
          ),
        },
      ])
      expect(converter).toEqual([])
      await editor.getByRole('button', { name: 'Save entry' }).click()
      await expect(editor.getByRole('alert')).toContainText('broken.heic')
      await expect(editor.getByRole('alert')).not.toContainText('iphone.heic')
      expect(converter).not.toEqual([])
      await editor.getByRole('button', { name: 'Cancel' }).click()
      await page.getByRole('button', { name: 'Discard changes' }).click()
      await expect(photo).toHaveCount(1)
      await expect
        .poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBe(64)

      await page.getByRole('button', { name: `Actions for ${title}` }).click()
      await page.getByRole('menuitem', { name: 'Delete...' }).click()
      const confirm = page.getByRole('dialog', { name: `Delete ${title}?` })
      await confirm.getByRole('textbox').fill(title)
      await confirm.getByRole('button', { name: 'Delete journal' }).click()
      await expect(page).toHaveURL(/\/journey$/)
      expect(watched().fatal).toEqual([])
    },
  )
})

/**
 * `08-S3c` - a writer orders two entries of one day, and the order is still there after a reload
 * (#2143). Only a browser answers whether focus survives the list redrawing around the control.
 *
 * The journal is one this walk creates and deletes.
 */
test.describe('08-S3c - a writer orders the entries of a day', () => {
  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(await hasSession(page)).toBe(true)
  })

  test(
    'moves an entry by keyboard or touch and keeps the order',
    { timeout: 120_000 },
    async ({ page, isMobile }) => {
      const watched = watchConsole(page, JOURNAL)
      await visit(page, JOURNAL, 'light')

      const title = `Order ${isMobile ? 'phone' : 'desk'} ${Date.now()}`
      await page.getByRole('button', { name: 'New journey' }).first().click()
      const create = page.getByRole('dialog', { name: 'Start a journey' })
      await create.getByLabel('Title', { exact: false }).first().fill(title)
      await create.getByRole('button', { name: 'Create journey' }).click()
      await expect(
        page.getByRole('heading', { level: 1, name: title }),
      ).toBeVisible()

      for (const name of ['Breakfast', 'Harbour']) {
        await page.getByRole('button', { name: 'New entry' }).first().click()
        const composer = page.getByRole('dialog', { name: 'New entry' })
        await composer.getByRole('textbox', { name: /^Title/ }).fill(name)
        await composer.getByRole('button', { name: 'Save entry' }).click()
        await expect(composer).toHaveCount(0)
        await expect(page.getByRole('heading', { name })).toBeVisible()
      }
      const headings = page.locator('ol h2')
      await expect(headings).toHaveText(['Breakfast', 'Harbour'])

      const up = page.getByRole('button', { name: 'Move Harbour up' })
      if (isMobile) await up.tap()
      else await up.press('Enter')

      await expect(headings).toHaveText(['Harbour', 'Breakfast'])
      await expect(
        page.getByRole('status').filter({ hasText: 'Harbour' }),
      ).toHaveText('Harbour is now number 1 of 2 on this day.')
      if (!isMobile) await expect(up).toBeFocused()

      await page.reload()
      await settle(page, { ...JOURNAL, path: new URL(page.url()).pathname })
      await expect(headings).toHaveText(['Harbour', 'Breakfast'])

      await page.getByRole('button', { name: `Actions for ${title}` }).click()
      await page.getByRole('menuitem', { name: 'Delete...' }).click()
      const confirm = page.getByRole('dialog', { name: `Delete ${title}?` })
      await confirm.getByRole('textbox').fill(title)
      await confirm.getByRole('button', { name: 'Delete journal' }).click()
      await expect(page).toHaveURL(/\/journey$/)
      expect(watched().fatal).toEqual([])
    },
  )
})

/**
 * `08-S3c` - a journal draws on a trip (#1100).
 *
 * The journal is thrown away at the end, so a rerun on the same database drifts nothing. The trip is
 * whichever seeded one the audience rule offers first that has a place to bring.
 */
test.describe('08-S3c - a journal draws on a trip', () => {
  test.skip(
    ({ browserName }) => browserName !== 'chromium',
    'writes a journal for the shared traveller',
  )
  test.beforeEach(async ({ context, page, baseURL }) => {
    await useSession(context, page, baseURL)
    expect(
      !(await hasSession(page)),
      `${DEMO_EMAIL} has no session - run \`node scripts/seed/seed.mjs\` to provision the demo account`,
    ).toBe(false)
  })

  test(
    '1100 - imports a trip’s places once, and nothing the second time',
    { timeout: 90_000 },
    async ({ page }) => {
      const routeCase: RouteCase = {
        name: 'journey-anchors',
        path: '/journey',
        ready: 'main',
      }
      const watched = watchConsole(page, routeCase)
      await visit(page, routeCase, 'light')
      const title = `Anchors ${Date.now()}`
      await page.getByRole('button', { name: 'New journey' }).first().click()
      const create = page.getByRole('dialog', { name: 'Start a journey' })
      await create.getByRole('textbox', { name: /^Title/ }).fill(title)
      await create.getByRole('button', { name: 'Create journey' }).click()
      await expect(create).toHaveCount(0)
      await expect(page).toHaveURL(/\/journey\/[^/]+$/)
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title)

      try {
        const opener = page.getByRole('button', {
          name: "Import a trip's places",
        })
        const dialog = page.getByRole('dialog', {
          name: "Import a trip's places",
        })
        const picker = dialog.getByRole('combobox', { name: 'Trip' })
        const will = dialog.getByText(/^Adds \d+ places?/)
        const submit = dialog.getByRole('button', { name: 'Import places' })

        await opener.click()
        await picker.click()
        const options = page.getByRole('option')
        await expect(options.first()).toBeVisible()
        const names = await options.allInnerTexts()
        await page.keyboard.press('Escape')

        let chosen = ''
        let toAdd = 0
        for (const name of names) {
          await picker.click()
          await page.getByRole('option', { name, exact: true }).click()
          toAdd = Number((await will.innerText()).match(/\d+/)![0])
          if (toAdd > 0) {
            chosen = name
            break
          }
        }
        expect(toAdd, 'a seeded trip must have places').toBeGreaterThan(0)
        await expect(
          dialog.getByText(/Everyone in this workspace will see these places/),
        ).toBeVisible()
        await submit.click()
        await expect(dialog).toHaveCount(0)
        await expect(opener).toBeFocused()
        await expect(
          page.getByRole('button', { name: /^Delete / }),
        ).toHaveCount(toAdd)

        await opener.click()
        await picker.click()
        await page.getByRole('option', { name: chosen, exact: true }).click()
        await expect(will).toHaveText(/^Adds 0 places/)
        await submit.click()
        await expect(
          dialog.getByText('Every place from that trip is already here'),
        ).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(opener).toBeFocused()
        await expect(
          page.getByRole('button', { name: /^Delete / }),
        ).toHaveCount(toAdd)

        // #2148: writing on a place makes it an entry; deleting that keeps the place.
        const figure = (label: string) =>
          page
            .locator('dt', { hasText: new RegExp(`^${label}$`) })
            .locator('xpath=following-sibling::dd')
        await expect(figure('Entries')).toHaveText('0')
        await expect(figure('Places')).toHaveText(String(toAdd))

        const edit = page.getByRole('button', { name: /^Edit (?!details)/ })
        const placeName = (await edit
          .first()
          .getAttribute('aria-label'))!.replace(/^Edit /, '')
        await edit.first().click()
        const composer = page.getByRole('dialog', { name: 'Edit entry' })
        await composer
          .getByRole('textbox', { name: /^Text/ })
          .fill('We stood here.')
        await composer.locator('input[type="file"]').setInputFiles({
          name: 'place.png',
          mimeType: 'image/png',
          buffer: Buffer.from(
            'iVBORw0KGgoAAAANSUhEUgAAACgAAAAeCAIAAADRv8uKAAAAK0lEQVR42u3NMQ0AAAgDsElBIlKQjAw4mvRvqudExGKxWCwWi8VisVj8N157+0ZMBOJaOwAAAABJRU5ErkJggg==',
            'base64',
          ),
        })
        await composer.getByRole('button', { name: 'Save entry' }).click()
        await expect(composer).toHaveCount(0)
        await expect(figure('Entries')).toHaveText('1')
        await expect(figure('Places')).toHaveText(String(toAdd - 1))
        const photo = page.locator('img[src^="/api/journal/photos/"]')
        await expect(photo).toBeVisible()
        const src = (await photo.getAttribute('src'))!

        await page
          .getByRole('button', { name: `Delete ${placeName}`, exact: true })
          .click()
        const asked = page.getByRole('dialog', { name: 'Delete this entry?' })
        await expect(asked).toContainText('The place stays in the journal.')
        await asked.getByRole('button', { name: 'Delete entry' }).click()
        await expect(asked).toHaveCount(0)
        await expect(figure('Entries')).toHaveText('0')
        await expect(figure('Places')).toHaveText(String(toAdd))
        await expect(page.getByText('We stood here.')).toHaveCount(0)
        await expect(photo).toHaveCount(0)
        expect((await page.request.get(src)).status()).toBe(404)
        await expect(
          page.getByRole('heading', { level: 2, name: placeName }).first(),
        ).toBeVisible()
      } finally {
        await page.getByRole('button', { name: `Actions for ${title}` }).click()
        await page.getByRole('menuitem', { name: 'Delete...' }).click()
        const confirm = page.getByRole('dialog', { name: `Delete ${title}?` })
        const typed = confirm.getByRole('textbox', { name: /^Journal title/ })
        const remove = confirm.getByRole('button', { name: 'Delete journal' })
        // What the journal holds decides whether its title has to be typed.
        await expect(confirm.getByRole('status')).toHaveCount(0)
        if (await typed.isVisible()) await typed.fill(title)
        await remove.click()
        await expect(page).toHaveURL(/\/journey$/)
      }
      expect(watched().fatal, 'the console must be clean').toEqual([])
    },
  )
})

test.finish()
