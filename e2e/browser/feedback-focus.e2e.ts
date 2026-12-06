import { browserTest, expect } from '../driver/test'
import { planRoute, tripIdByName } from '../helpers/places-and-maps'
import { useSession } from '../helpers/session'

const test = browserTest()
test.configure({ timeout: 120_000 })

// The report-a-problem widget only exists in a build with the Sentry feedback
// fixture, which CI no longer produces. Run with E2E_FEEDBACK=1 against such a build.
test.skip(process.env.E2E_FEEDBACK !== '1', 'needs the feedback SDK build')

test('feedback returns focus after Cancel and Escape @chromium-only @feedback-sdk', async ({
  page,
}) => {
  await page.goto('/login')
  const trigger = page.getByRole('button', { name: 'Report a problem' })
  const cancel = page.getByRole('button', { name: 'Cancel' })
  await expect(trigger).toBeVisible({ timeout: 45_000 })
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(cancel).toBeVisible()
  await cancel.click()
  await expect
    .poll(() =>
      trigger.evaluate(
        (el) => (el.getRootNode() as ShadowRoot).activeElement === el,
      ),
    )
    .toBe(true)
  await page.keyboard.press('Enter')
  await expect(cancel).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(cancel).toBeHidden()
  await expect
    .poll(() =>
      trigger.evaluate(
        (el) => (el.getRootNode() as ShadowRoot).activeElement === el,
      ),
    )
    .toBe(true)
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
  await trigger.click()
  await expect(cancel).toBeVisible()
})

test('feedback preserves its draft across compact resizing @chromium-only @feedback-sdk', async ({
  page,
  context,
  baseURL,
}) => {
  await useSession(context, page, baseURL)
  await page.setViewportSize({ width: 844, height: 900 })
  await page.goto(planRoute(await tripIdByName(context, 'Lisbon, slowly')).path)
  const trigger = page.getByRole('button', { name: 'Report a problem' })
  const cancel = page.getByRole('button', { name: 'Cancel', exact: true })
  await trigger.click()
  const message = page.locator('textarea')
  await message.fill('Draft preserved across viewport changes')
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(message).toHaveValue('Draft preserved across viewport changes')
  await cancel.click()
  await expect(trigger).toBeFocused()
  await expect(trigger).toHaveText('')
  await page.setViewportSize({ width: 844, height: 900 })
  await expect(trigger).toHaveText('Report a problem')
  await expect(trigger).toBeFocused()

  for (let attempt = 0; attempt < 10; attempt++) {
    await page.keyboard.press('Enter')
    await expect(cancel).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(cancel).toBeHidden()
    await expect(trigger).toBeFocused()
  }
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('')
})

test.finish()
