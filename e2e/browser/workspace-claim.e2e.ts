import { expect, browserTest } from '../driver/test'
import type { Page } from '@playwright/test'
import { DEMO_EMAIL, signIn } from '../helpers/session.ts'
import { settle } from '../helpers/settle.ts'

const test = browserTest()

/**
 * 805 - a second browser tab never silently serves the workspace another tab switched to.
 *
 * The active workspace is a column on the session row, so two tabs of one session share it. Tab A is
 * opened in the first workspace, tab B switches to the second, and A's next write must be refused
 * (and write nothing) instead of landing in the workspace A is not showing.
 *
 * The walk signs in on its own, for the reason given above the "switching workspace" block in
 * `journeys.e2e.ts`: a switch made with the cached session would move every other test in the run.
 */
const FIRST = "Rafal's Travel"
const SECOND = 'Wolak Family Trips'

/**
 * Opens the account menu and reads whether `workspace` is the checked one. A click before the page
 * has hydrated opens nothing, so each attempt starts from a closed menu and the whole open-and-read
 * is retried. The menu is left open.
 */
async function expectActive(page: Page, workspace: string): Promise<void> {
  await expect(async () => {
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Account menu' }).click()
    await expect(
      page.getByRole('menuitemradio', { name: workspace }),
    ).toHaveAttribute('aria-checked', 'true', { timeout: 8_000 })
  }).toPass({ timeout: 45_000 })
}

async function switchTo(page: Page, workspace: string): Promise<void> {
  const item = page.getByRole('menuitemradio', { name: workspace })
  // Only the opening is retried: the click on the item changes the session, so a second one would
  // find the workspace already active.
  await expect(async () => {
    await page.keyboard.press('Escape')
    await page.getByRole('button', { name: 'Account menu' }).click()
    await expect(item).toBeVisible({ timeout: 8_000 })
  }).toPass({ timeout: 45_000 })
  await item.click()
  await expect(page).toHaveURL(/\/dashboard$/)
  await expectActive(page, workspace)
  await page.keyboard.press('Escape')
  await page.waitForLoadState('networkidle')
}

async function tripTitles(page: Page): Promise<string> {
  await page.goto('/trips', { waitUntil: 'networkidle' })
  await settle(page, { name: 'trips', path: '/trips', ready: 'main' })
  return page.getByRole('main').innerText()
}

test(
  'a tab that is showing the previous workspace is refused, writes nothing, and offers the current one',
  { timeout: 120_000 },
  async ({ context, page, baseURL }) => {
    await context.clearCookies()
    expect(
      await signIn(page, baseURL),
      `${DEMO_EMAIL} could not sign in - run \`node scripts/seed/seed.mjs\``,
    ).toBe(true)

    // Tab A: the first workspace, with a trip about to be created.
    await page.goto('/trips', { waitUntil: 'networkidle' })
    const title = `Claim proof ${Date.now()}`
    const creation = page.getByRole('dialog', { name: /trip/i })
    // A click before the page has hydrated opens nothing, so the open is retried.
    await expect(async () => {
      await page
        .getByRole('button', { name: 'New trip', exact: true })
        .filter({ visible: true })
        .first()
        .click()
      await creation.getByLabel('Trip name').fill(title, { timeout: 5_000 })
    }).toPass({ timeout: 45_000 })

    // Tab B: the same session switches to the second workspace.
    const other = await context.newPage()
    await other.goto('/dashboard', { waitUntil: 'networkidle' })
    await switchTo(other, SECOND)

    // Tab A submits. The server refuses it before any write, and A says so.
    await creation
      .getByRole('button', { name: 'Create trip', exact: true })
      .click()
    const notice = page.getByRole('alertdialog', {
      name: 'The workspace changed in another tab',
    })
    await expect(notice).toBeVisible()
    await expect(notice).toContainText(FIRST)
    await expect(notice.getByRole('button', { name: 'Not now' })).toBeFocused()
    await expect(page).toHaveURL(/\/trips$/)

    // "Not now" leaves the tab stopped: the next attempt reopens the notice and sends nothing.
    await notice.getByRole('button', { name: 'Not now' }).click()
    await expect(notice).toBeHidden()
    const serverCalls: Array<string> = []
    page.on('request', (request) => {
      if (request.url().includes('/_serverFn/')) serverCalls.push(request.url())
    })
    await creation
      .getByRole('button', { name: 'Create trip', exact: true })
      .click()
    await expect(notice).toBeVisible()
    expect(serverCalls, 'a stale tab must not keep calling the server').toEqual(
      [],
    )

    // Tab B keeps working in the workspace it switched to, and nothing was written in either one.
    expect(await tripTitles(other)).not.toContain(title)
    await switchTo(other, FIRST)
    expect(await tripTitles(other)).not.toContain(title)

    // The reload action opens whatever the session now says; B just switched back to FIRST. The
    // trip name typed into A's creation dialog is unsent text, so the press asks before it discards
    // that, and takes focus to the safe choice.
    await notice
      .getByRole('button', { name: 'Open the current workspace' })
      .click()
    await expect(
      notice.getByText('Text you have not sent in this tab will be lost.'),
    ).toBeVisible()
    await expect(notice.getByRole('button', { name: 'Not now' })).toBeFocused()
    await expect(page).toHaveURL(/\/trips$/)
    // A deliberate press goes on once the question has settled; one made inside that moment is
    // ignored, so the press is retried until the reload starts.
    await expect(async () => {
      await notice.getByRole('button', { name: 'Open anyway' }).click()
      await expect(page).toHaveURL(/\/dashboard$/, { timeout: 2_000 })
    }).toPass({ timeout: 20_000 })
    // A full reload into the workspace B just switched back to.
    await expectActive(page, FIRST)
  },
)

/**
 * 979 - the same stale tab, on the trip's live-collaboration indicator.
 *
 * A browser WebSocket cannot read why an upgrade was refused, so the socket door answers a tab that
 * states another workspace than the session's by accepting the upgrade and closing it at once with a
 * dedicated code. Tab A's socket is dropped after tab B switched workspace, so its next connect is
 * the one the door closes: the pill must say live updates stopped, the retries must end, and the way
 * out is the same "Open the current workspace" the server-function notice offers.
 */
test(
  'a trip tab whose workspace changed says why live updates stopped and stops retrying',
  { timeout: 150_000 },
  async ({ context, page, baseURL }) => {
    await context.clearCookies()
    expect(
      await signIn(page, baseURL),
      `${DEMO_EMAIL} could not sign in - run \`node scripts/seed/seed.mjs\``,
    ).toBe(true)

    // Count the tab's socket attempts, and keep the first so it can be dropped on cue.
    const sockets: Array<{ url: string; drop: () => void }> = []
    await page.routeWebSocket(/\/api\/trip-room\//, (ws) => {
      ws.connectToServer()
      sockets.push({
        url: ws.url(),
        drop: () => void ws.close({ code: 1001, reason: 'test drop' }),
      })
    })

    // Tab A: a trip's collaboration screen in the first workspace, connected and live.
    await page.goto('/trips', { waitUntil: 'networkidle' })
    const trip = page
      .locator('a[href^="/trips/"][href$="/plan"]:visible')
      .first()
    await expect(trip).toBeVisible()
    const href = await trip.getAttribute('href')
    expect(href).toBeTruthy()
    await page.goto(href?.replace(/\/plan$/, '/collab') ?? '', {
      waitUntil: 'networkidle',
    })
    const pill = page.getByRole('status').filter({ hasText: /^Live$/ })
    await expect(pill).toBeVisible({ timeout: 30_000 })
    expect(
      new URL(sockets[0]?.url ?? '').searchParams.get('workspace'),
    ).toBeTruthy()

    // Tab B: the same session switches to the second workspace.
    const other = await context.newPage()
    await other.goto('/dashboard', { waitUntil: 'networkidle' })
    await switchTo(other, SECOND)

    // Tab A's socket drops, and its reconnect states the workspace it is still showing.
    sockets[0]?.drop()
    const stopped = page
      .getByRole('status')
      .filter({ hasText: 'Live updates stopped' })
    await expect(stopped).toBeVisible({ timeout: 30_000 })
    await expect(
      page.getByText(
        'This tab belongs to a workspace that was changed in another tab or window.',
      ),
    ).toBeVisible()
    await expect(page.getByRole('button', { name: 'Reconnect' })).toHaveCount(0)

    // Retries ended: well past the first backoff steps, no further attempt was made.
    const attempts = sockets.length
    await page.waitForTimeout(5_000)
    expect(sockets.length, 'a stale tab must stop reconnecting').toBe(attempts)

    // The way out is a reload into whatever the session now says: tab B switched to SECOND. A
    // half-written message in the conversation is unsent text, so the press only asks, with focus on
    // Cancel, and Cancel keeps the tab (and the message) as it is, with focus back on the button.
    const composer = page.getByPlaceholder('Say something to the group…')
    await composer.fill('A half-written message')
    await page
      .getByRole('button', { name: 'Open the current workspace' })
      .click()
    await expect(
      page.getByText('Text you have not sent in this tab will be lost.'),
    ).toBeVisible()
    await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
    await expect(page).toHaveURL(/\/collab$/)
    await page.getByRole('button', { name: 'Cancel' }).click()
    await expect(composer).toHaveValue('A half-written message')
    await expect(
      page.getByRole('button', { name: 'Open the current workspace' }),
    ).toBeFocused()

    // With nothing left to lose the way out goes straight through.
    await composer.fill('')
    await page
      .getByRole('button', { name: 'Open the current workspace' })
      .click()
    await expect(page).toHaveURL(/\/dashboard$/)
    await expectActive(page, SECOND)

    // Leave the shared session in the first workspace for the rest of the run.
    await switchTo(other, FIRST)
  },
)

for (const trigger of ['commit', 'catch-up', 'room-close'] as const) {
  test(
    `a room ${trigger} preserves a stale tab's mounted draft until explicit recovery`,
    { timeout: 150_000 },
    async ({ context, page, baseURL }) => {
      await context.clearCookies()
      expect(await signIn(page, baseURL)).toBe(true)
      await page.goto('/dashboard', { waitUntil: 'networkidle' })
      await switchTo(page, FIRST)

      let notify: (() => void) | undefined
      await page.routeWebSocket(/\/api\/trip-room\//, (ws) => {
        const server = ws.connectToServer()
        server.onMessage((message) => {
          ws.send(message)
          if (
            typeof message === 'string' &&
            JSON.parse(message).t === 'welcome'
          ) {
            const welcome: Record<string, unknown> = JSON.parse(message)
            notify = () => {
              if (trigger === 'room-close')
                ws.close({ code: 1001, reason: 'Room closed' })
              else if (trigger === 'commit')
                ws.send(
                  JSON.stringify({ t: 'commit', version: 999, entries: [] }),
                )
              else
                ws.send(
                  JSON.stringify({
                    ...welcome,
                    commits: [{ version: 999, entries: [] }],
                  }),
                )
            }
          }
        })
      })
      await page.goto('/trips', { waitUntil: 'networkidle' })
      const trip = page
        .locator('a[href^="/trips/"][href$="/plan"]:visible')
        .first()
      const href = await trip.getAttribute('href')
      expect(href).toBeTruthy()
      await page.goto(href?.replace(/\/plan$/, '/collab') ?? '', {
        waitUntil: 'networkidle',
      })
      await expect(
        page.getByRole('status').filter({ hasText: /^Live$/ }),
      ).toBeVisible({ timeout: 30_000 })
      const composer = page.getByPlaceholder('Say something to the group…')
      const draft =
        'Room refresh must keep this exact draft\nincluding this line.'
      await composer.fill(draft)
      const mounted = await composer.elementHandle()

      const other = await context.newPage()
      try {
        await other.goto('/dashboard', { waitUntil: 'networkidle' })
        await switchTo(other, SECOND)
        expect(notify).toBeTruthy()
        notify?.()
        const notice = page.getByRole('alertdialog', {
          name: 'The workspace changed in another tab',
        })
        await expect(notice).toBeVisible({ timeout: 30_000 })
        await expect(composer).toHaveValue(draft)
        expect(
          await composer.evaluate(
            (element, previous) => element === previous,
            mounted,
          ),
        ).toBe(true)
        await expect(page).toHaveURL(/\/collab$/)
        await notice.getByRole('button', { name: 'Not now' }).click()
        await expect(
          page.getByRole('status').filter({ hasText: 'Live updates stopped' }),
        ).toBeVisible()
        await page
          .getByRole('button', { name: 'Open the current workspace' })
          .click()
        await expect(
          page.getByText('Text you have not sent in this tab will be lost.'),
        ).toBeVisible()
        await page.getByRole('button', { name: 'Cancel' }).click()
        await expect(composer).toHaveValue(draft)
        await page
          .getByRole('button', { name: 'Open the current workspace' })
          .click()
        await page.waitForTimeout(550)
        await page.getByRole('button', { name: 'Open anyway' }).click()
        await expect(page).toHaveURL(/\/dashboard$/)
        await expectActive(page, SECOND)
      } finally {
        await switchTo(other, FIRST)
        await other.close()
      }
    },
  )
}

/** 1705 - explicit verification recovers the original mounted workspace without replaying a write. */
test(
  'a stale tab can verify its original workspace in place after another tab switches back',
  { timeout: 150_000 },
  async ({ context, page, baseURL }) => {
    await context.clearCookies()
    expect(await signIn(page, baseURL)).toBe(true)
    await page.goto('/dashboard', { waitUntil: 'domcontentloaded' })
    await switchTo(page, FIRST)
    await page.goto('/trips', { waitUntil: 'networkidle' })
    const title = `  In-place recovery ${Date.now()}  `
    const creation = page.getByRole('dialog', { name: /trip/i })
    await expect(async () => {
      await page
        .getByRole('button', { name: 'New trip', exact: true })
        .filter({ visible: true })
        .first()
        .click()
      await creation.getByLabel('Trip name').fill(title, { timeout: 5_000 })
    }).toPass({ timeout: 45_000 })
    const input = creation.getByLabel('Trip name')
    const mounted = await input.elementHandle()
    const other = await context.newPage()
    try {
      await other.goto('/dashboard', { waitUntil: 'networkidle' })
      await switchTo(other, SECOND)
      await creation
        .getByRole('button', { name: 'Create trip', exact: true })
        .click()
      const notice = page.getByRole('alertdialog', {
        name: 'The workspace changed in another tab',
      })
      await expect(notice).toBeVisible()
      const check = notice.getByRole('button', { name: 'Check this workspace' })
      await check.click()
      await expect(notice.getByRole('status')).toContainText('Could not verify')
      await expect(input).toHaveValue(title)
      await expect(check).toBeFocused()

      await switchTo(other, FIRST)
      const posts: string[] = []
      page.on('request', (request) => {
        if (request.method() === 'POST') posts.push(request.url())
      })
      const verification = page.waitForResponse((response) =>
        response.url().endsWith('/api/workspace-compatibility'),
      )
      await check.focus()
      await page.keyboard.press('Enter')
      const response = await verification
      expect(response.status()).toBe(200)
      expect(response.headers()['cache-control']).toBe('no-store')
      await expect(notice).toBeHidden()
      await expect(page).toHaveURL(/\/trips$/)
      await expect(creation).toBeVisible()
      await expect(input).toHaveValue(title)
      expect(
        await input.evaluate(
          (element, previous) => element === previous,
          mounted,
        ),
      ).toBe(true)
      expect(posts, 'verification must not replay the refused create').toEqual(
        [],
      )
      expect(await tripTitles(other)).not.toContain(title.trim())

      // Only a fresh, explicit submission writes the trip.
      await creation
        .getByRole('button', { name: 'Create trip', exact: true })
        .click()
      await expect(creation).toBeHidden({ timeout: 20_000 })
      expect(await tripTitles(other)).toContain(title.trim())
    } finally {
      await other.goto('/dashboard', { waitUntil: 'domcontentloaded' })
      await switchTo(other, FIRST)
      await other.goto('/trips', { waitUntil: 'networkidle' })
      const actions = other.getByRole('button', {
        name: `Actions for ${title.trim()}`,
        exact: true,
      })
      if (await actions.count()) {
        await actions.click()
        await other
          .getByRole('menuitem', { name: 'Delete', exact: true })
          .click()
        const deletion = other.locator('[data-part="trip-delete-dialog"]')
        await expect(deletion.getByRole('listitem').first()).toBeVisible()
        const name = deletion.getByLabel(/Type the trip’s name/)
        if (await name.count()) await name.fill(title.trim())
        await deletion
          .getByRole('button', { name: 'Delete permanently', exact: true })
          .click()
        await expect(deletion).toBeHidden()
      }
      await other.close()
    }
  },
)

test.finish()
