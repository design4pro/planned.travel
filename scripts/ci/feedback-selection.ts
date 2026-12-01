import { FIXTURE_SENTRY_DSN, feedbackWebServers } from './sentry-fixture.ts'

/** Ordinary local, nightly and baseline runs never collect the SDK-only case. */
export function feedbackEnabled(
  env: Readonly<Record<string, string | undefined>>,
): boolean {
  if (env.E2E_FEEDBACK !== '1') return false
  if (env.E2E_PREVIEW !== '1' || env.E2E_SENTRY_DSN !== FIXTURE_SENTRY_DSN)
    throw new Error('Feedback E2E requires the matching SDK-enabled preview')
  feedbackWebServers(env.E2E_SENTRY_DSN, env.E2E_BASE_URL ?? '')
  return true
}
