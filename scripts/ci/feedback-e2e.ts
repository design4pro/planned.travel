/**
 * Dedicated SDK lane: node scripts/ci/feedback-e2e.ts.
 * Local runs require the normal owned QA environment, stop its dev server and
 * replace it with a matching fixture build/preview on that same configured
 * origin. CI's --prepared reuses only the action's fixture build.
 * Neither entrypoint reuses a collector or rewrites local app configuration.
 */
import { spawn } from 'node:child_process'
import type { ChildProcess } from 'node:child_process'
import { once } from 'node:events'
import { readdir, readFile } from 'node:fs/promises'
import { resolve as resolvePath } from 'node:path'
import { pathToFileURL } from 'node:url'
import {
  createFeedbackCollector,
  FIXTURE_SENTRY_DSN,
} from './sentry-fixture.ts'
import { feedbackEnabled } from './feedback-selection.ts'

async function fixtureBuild(directory = 'dist/client'): Promise<boolean> {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = `${directory}/${entry.name}`
    if (entry.isDirectory() && (await fixtureBuild(path))) return true
    if (
      entry.isFile() &&
      entry.name.endsWith('.js') &&
      (await readFile(path, 'utf8')).includes(FIXTURE_SENTRY_DSN)
    )
      return true
  }
  return false
}

async function localOrigin(): Promise<string> {
  const descriptor = JSON.parse(
    await readFile('.ai/qa/test-env.json', 'utf8'),
  ) as { startedByThisRepo?: boolean; baseUrl?: string }
  if (!descriptor.startedByThisRepo || !descriptor.baseUrl)
    throw new Error(
      'Run the owned QA environment before the local feedback lane',
    )
  const url = new URL(descriptor.baseUrl)
  if (Number(url.port) < 3030 || Number(url.port) > 3040)
    throw new Error(
      'The local feedback lane requires an owned QA port (3030-3040)',
    )
  return url.origin
}

export async function runFeedback(prepared: boolean): Promise<number> {
  let active: ChildProcess | undefined
  let preview: ChildProcess | undefined
  let interrupted = 0
  const collectorOrigin = prepared
    ? (process.env.E2E_BASE_URL ?? '')
    : await localOrigin()
  const env = {
    ...process.env,
    E2E_BASE_URL: collectorOrigin,
    PLAYWRIGHT_BASE_URL: collectorOrigin,
    E2E_SENTRY_DSN: prepared ? process.env.E2E_SENTRY_DSN : FIXTURE_SENTRY_DSN,
    E2E_PREVIEW: prepared ? process.env.E2E_PREVIEW : '1',
    E2E_FEEDBACK: '1',
  }
  feedbackEnabled(env)
  const collector = createFeedbackCollector(collectorOrigin)
  const interrupt = (signal: NodeJS.Signals) => {
    interrupted = signal === 'SIGINT' ? 130 : 143
    active?.kill(signal)
  }
  const onInterrupt = () => interrupt('SIGINT')
  const onTerminate = () => interrupt('SIGTERM')
  process.once('SIGINT', onInterrupt)
  process.once('SIGTERM', onTerminate)
  async function command(
    executable: string,
    args: string[],
    extra = {},
  ): Promise<number> {
    if (interrupted) return interrupted
    active = spawn(executable, args, {
      env: { ...env, ...extra },
      stdio: 'inherit',
    })
    const [code] = await once(active, 'exit')
    active = undefined
    return interrupted || (typeof code === 'number' ? code : 1)
  }
  try {
    // Claim the collector before an expensive build, failing closed on collision.
    collector.listen(4318, '127.0.0.1')
    await once(collector, 'listening')
    if (!prepared) {
      const stopped = await command('sh', ['.ai/scripts/test-env-down.sh'])
      if (stopped !== 0) return stopped
      const built = await command(
        resolvePath('node_modules/.bin/vite'),
        ['build'],
        {
          E2E_BUILD: '1',
          VITE_SENTRY_DSN: FIXTURE_SENTRY_DSN,
          SENTRY_AUTH_TOKEN: '',
        },
      )
      if (built !== 0) return built
    }
    if (!(await fixtureBuild()))
      throw new Error('The application build does not contain the fixture DSN')
    if (!prepared) {
      preview = spawn(
        resolvePath('node_modules/.bin/vite'),
        [
          'preview',
          '--host',
          new URL(collectorOrigin).hostname,
          '--port',
          new URL(collectorOrigin).port,
          '--strictPort',
        ],
        { env, stdio: 'inherit' },
      )
      preview.on('error', () => {
        interrupted = 1
      })
      for (let attempt = 0; attempt < 120; attempt++) {
        if (
          interrupted ||
          preview.exitCode !== null ||
          preview.signalCode !== null
        )
          throw new Error('Feedback preview exited before becoming ready')
        try {
          if (
            (
              await fetch(collectorOrigin + '/login', {
                signal: AbortSignal.timeout(1000),
              })
            ).ok
          )
            break
        } catch {}
        if (attempt === 119)
          throw new Error('Feedback preview did not become ready')
        await new Promise((resolve) => setTimeout(resolve, 500))
      }
    }
    return await command(resolvePath('node_modules/.bin/e2e'), [
      'run',
      '--config',
      'e2e.browser.config.ts',
      '--target',
      'chromium',
      '--grep',
      '@feedback-sdk',
    ])
  } finally {
    if (preview && preview.exitCode === null && preview.signalCode === null) {
      const exited = once(preview, 'exit')
      preview.kill('SIGTERM')
      await exited
    }
    collector.closeAllConnections()
    await new Promise<void>((resolve) => collector.close(() => resolve()))
    process.removeListener('SIGINT', onInterrupt)
    process.removeListener('SIGTERM', onTerminate)
  }
}

if (
  process.argv[1] &&
  pathToFileURL(resolvePath(process.argv[1])).href === import.meta.url
) {
  if (process.argv.slice(2).some((value) => value !== '--prepared'))
    throw new Error('Usage: node scripts/ci/feedback-e2e.ts [--prepared]')
  runFeedback(process.argv.includes('--prepared')).then(
    (code) => {
      process.exitCode = code
    },
    (error) => {
      console.error(error)
      process.exitCode = 1
    },
  )
}
