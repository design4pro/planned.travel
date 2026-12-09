import type { Page } from '@playwright/test'
import { expect, browserTest } from '../driver/test'
import { secretFromUri, totpCode } from '../helpers/totp'

const test = browserTest()

/**
 * Journey: the remaining backup-code count on the two-factor settings screen (#1760, #2046).
 *
 * Needs the account-security cutover to be active in the environment under test, which the
 * `enforcement` input of the e2e-env action provides for the `e2e-two-factor` CI job. Anywhere
 * else the screen answers "Security changes are unavailable" and this skips instead of failing.
 *
 * It signs up its own traveller, so enrolling two-factor (which revokes every other session)
 * never touches the shared owner the other journeys use. The count itself is read from the real
 * server; the failure, zero and expired-freshness answers are stubbed at the one endpoint,
 * because a real zero needs ten sign-ins and a real expiry five idle minutes.
 */

const COUNT_PATH = '**/api/auth/account-security/backup-code-count'
const PASSWORD = 'two-factor-count-fixture-2046'

async function enrol(page: Page): Promise<void> {
  await page.goto('/settings/two-factor')
  await page.getByLabel('Your password').fill(PASSWORD)
  await page.getByRole('button', { name: 'Continue' }).click()
  const uri = await page
    .getByRole('link', { name: 'Open in your authenticator app' })
    .getAttribute('href')
  await page.getByRole('button', { name: 'I have added it' }).click()
  await page
    .getByLabel('Code from the app')
    .fill(totpCode(secretFromUri(uri ?? '')))
  await page.getByRole('button', { name: 'Turn on two-factor' }).click()
  await page.getByLabel('I have stored these backup codes').check()
  await page.getByRole('button', { name: 'Done' }).click()
  await expect(
    page.getByRole('heading', { name: 'Two-factor is on' }),
  ).toBeVisible()
}

test('the backup-code count loads, fails with a retry, reads zero and expires', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    storageState: { cookies: [], origins: [] },
    extraHTTPHeaders: { 'accept-language': 'en' },
  })
  try {
    const signup = await context.request.post('/api/auth/sign-up/email', {
      headers: { origin: baseURL ?? '' },
      data: {
        email: `two-factor-count-${test.info().project.name}-${Date.now()}@example.test`,
        name: 'Count traveller',
        password: PASSWORD,
      },
    })
    expect(signup.ok()).toBe(true)
    const availability = await context.request.get(
      '/api/auth/account-security/availability',
    )
    const { available } = (await availability.json()) as { available: boolean }
    test.skip(
      !available,
      'the account-security cutover is not active in this environment',
    )

    const page = await context.newPage()
    await enrol(page)

    // The real count: an integer, never cached, and announced in a polite status region.
    const status = page.getByRole('status').filter({ hasText: 'backup code' })
    await expect(status).toHaveText('10 backup codes remaining')
    await expect(status).toHaveAttribute('aria-busy', 'false')
    const read = await context.request.get(
      '/api/auth/account-security/backup-code-count',
    )
    expect(read.status()).toBe(200)
    expect(read.headers()['cache-control']).toBe('no-store')
    expect(await read.json()).toEqual({ remaining: 10 })
    const selector = await context.request.get(
      '/api/auth/account-security/backup-code-count?userId=someone-else',
    )
    expect(selector.status()).toBe(400)

    // A failed read is a failure with a retry, never a zero.
    let failing = true
    await page.route(COUNT_PATH, (route) =>
      failing
        ? route.fulfill({
            status: 503,
            contentType: 'application/json',
            body: JSON.stringify({ code: 'FACTOR_UNAVAILABLE' }),
          })
        : route.continue(),
    )
    await page.reload()
    await expect(
      page.getByText("We couldn't check your backup codes. Try again."),
    ).toBeVisible()
    await expect(page.getByText(/no backup codes left/)).toHaveCount(0)
    failing = false
    await page.getByRole('button', { name: 'Try again' }).click()
    await expect(status).toHaveText('10 backup codes remaining')

    // A real zero promotes the generate action, which opens the possession-gated dialog.
    await page.unroute(COUNT_PATH)
    await page.route(COUNT_PATH, (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ remaining: 0 }),
      }),
    )
    await page.reload()
    await expect(page.getByText(/You have no backup codes left/)).toBeVisible()
    const generate = page.getByRole('button', {
      name: 'Generate new backup codes',
    })
    await expect(generate).toBeVisible()
    await generate.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)

    // Expired freshness clears the count and offers sign-in again; nothing renews it silently.
    await page.unroute(COUNT_PATH)
    await page.route(COUNT_PATH, (route) =>
      route.fulfill({
        status: 403,
        contentType: 'application/json',
        body: JSON.stringify({ code: 'FACTOR_FRESH_SESSION_REQUIRED' }),
      }),
    )
    await page.reload()
    await expect(
      page.getByText(
        'Sign in again to see how many backup codes you have left.',
      ),
    ).toBeVisible()
    await expect(page.getByText(/backup codes? remaining/)).toHaveCount(0)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeVisible()
    await expect(
      page.getByRole('button', { name: 'Generate new backup codes' }),
    ).toHaveCount(0)
  } finally {
    await context.close()
  }
})

test.finish()
