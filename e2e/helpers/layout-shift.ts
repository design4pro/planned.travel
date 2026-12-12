import type { Page } from '@playwright/test'

type ShiftLog = { __layoutShifts?: Array<string> }

/** Start recording every layout shift no input caused, from this moment on. */
export async function recordShifts(page: Page): Promise<void> {
  await page.evaluate(() => {
    const log = window as unknown as ShiftLog
    log.__layoutShifts = []
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as Array<
        PerformanceEntry & { value: number; hadRecentInput: boolean }
      >) {
        if (!entry.hadRecentInput) {
          log.__layoutShifts?.push(
            `${entry.value.toFixed(4)} at ${entry.startTime.toFixed(0)}ms`,
          )
        }
      }
    }).observe({ type: 'layout-shift' })
  })
}

export async function readShifts(page: Page): Promise<Array<string>> {
  return page.evaluate(
    () => (window as unknown as ShiftLog).__layoutShifts ?? [],
  )
}
