import { execFileSync, spawnSync } from 'node:child_process'
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join, resolve } from 'node:path'
import { FIXTURE_SENTRY_DSN } from '../sentry-fixture'
import { feedbackEnabled } from '../feedback-selection'
import * as prettier from 'prettier'
import { describe, expect, it } from 'vitest'

type Node = { type: string; value?: string; children?: Array<Node> }

type Value = string | Array<Value> | { [key: string]: Value }

function decode(node: Node): Value {
  const children = node.children ?? []
  if (node.type === 'mapping' || node.type === 'flowMapping') {
    return Object.fromEntries(
      children.map((item) => {
        const [key, value] = item.children ?? []
        if (!key || !value) throw new Error('Invalid YAML mapping')
        return [String(decode(key)), decode(value)]
      }),
    )
  }
  if (node.type === 'sequence' || node.type === 'flowSequence')
    return children.map(decode)
  if (node.value !== undefined) return node.value
  if (node.type === 'mappingValue' && children.length === 0) return ''
  if (children.length === 1 && children[0]) return decode(children[0])
  throw new Error(`Unsupported YAML node ${node.type}`)
}

function object(value: Value | undefined): Record<string, Value> {
  if (!value || typeof value !== 'object' || Array.isArray(value))
    throw new Error('Expected YAML mapping')
  return value
}

async function workflow(source: string) {
  const debug = (
    prettier as unknown as {
      __debug: {
        parse: (
          text: string,
          options: { parser: string },
        ) => Promise<{ ast: unknown }>
      }
    }
  ).__debug
  const result = await debug.parse(source, { parser: 'yaml' })
  const root = result.ast as Node
  const body = root.children?.[0]?.children?.find(
    (node) => node.type === 'documentBody',
  )
  if (!body) throw new Error('Missing workflow document')
  return object(decode(body))
}

function assertRequiredJob(config: Record<string, Value>) {
  const jobs = object(config.jobs)
  const base = object(jobs.e2e)
  const feedback = object(jobs['e2e-feedback'])
  const report = object(jobs['e2e-report'])
  const expectedCondition =
    "${{ !cancelled() && (github.event_name != 'pull_request' || (!github.event.pull_request.draft && !contains(fromJSON('[\"develop\",\"main\"]'), github.event.pull_request.head.ref))) && needs.scope.outputs.e2e != 'false' }}"
  expect(base.if).toBe(expectedCondition)
  expect(object(object(base.strategy).matrix)).toEqual({ shard: ['1', '2'] })
  expect(base['continue-on-error']).toBeUndefined()
  const baseSteps = base.steps
  if (!Array.isArray(baseSteps)) throw new Error('Missing baseline steps')
  const baseRun = baseSteps.map(object).find((step) => step.id === 'tests')
  expect(baseRun?.run).toBe(
    'pnpm exec e2e run --config e2e.browser.config.ts --target chromium --grep-invert @feedback-sdk --shard=${{ matrix.shard }}/${{ strategy.job-total }}',
  )
  expect(baseRun?.if).toBeUndefined()
  expect(baseRun?.['continue-on-error']).toBeUndefined()
  const nativeRun = baseSteps
    .map(object)
    .find((step) => step.id === 'native-tests')
  expect(nativeRun?.run).toBe(
    'pnpm exec e2e run --target chromium --shard=${{ matrix.shard }}/${{ strategy.job-total }}',
  )
  expect(nativeRun?.if).toBe(
    "${{ !cancelled() && steps.tests.outcome != 'skipped' }}",
  )
  expect(nativeRun?.['continue-on-error']).toBeUndefined()
  expect(feedback.if).toBe(base.if)
  expect(feedback.needs).toBe('scope')
  expect(feedback['continue-on-error']).toBeUndefined()
  const steps = feedback.steps
  if (!Array.isArray(steps)) throw new Error('Missing feedback steps')
  const prepare = steps
    .map(object)
    .find((step) => step.uses === './.github/actions/e2e-env')
  const test = steps
    .map(object)
    .find((step) => step.name === 'Run the feedback journey')
  expect(object(prepare?.with).feedback).toBe('true')
  expect(prepare?.if).toBeUndefined()
  expect(test?.if).toBeUndefined()
  expect(test?.['continue-on-error']).toBeUndefined()
  expect(test?.run).toBe('node scripts/ci/feedback-e2e.ts --prepared')
  expect(report.needs).toContain('e2e-feedback')
  const reportSteps = report.steps
  if (!Array.isArray(reportSteps)) throw new Error('Missing report steps')
  const gate = reportSteps
    .map(object)
    .find((step) => step.name === 'Require every expected shard to pass')
  expect(gate?.if).toBeUndefined()
  expect(gate?.['continue-on-error']).toBeUndefined()
  expect(object(gate?.env).FEEDBACK_RESULT).toBe(
    '${{ needs.e2e-feedback.result }}',
  )
  const script = String(gate?.run)
  for (const [shards, result, skipAllowed, expected] of [
    ['success', 'success', 'false', 0],
    ['success', 'failure', 'false', 1],
    ['success', 'skipped', 'false', 1],
    ['failure', 'success', 'false', 1],
    ['skipped', 'skipped', 'true', 0],
    ['skipped', 'success', 'true', 1],
    ['skipped', 'skipped', 'false', 1],
  ] as const) {
    const execution = spawnSync('bash', ['-c', script], {
      env: {
        ...process.env,
        SHARDS_RESULT: shards,
        FEEDBACK_RESULT: result,
        SKIP_ALLOWED: skipAllowed,
      },
      timeout: 5000,
    })
    expect(execution.status).toBe(expected)
  }
}

type Pair = {
  id: string
  file: string
  titlePath: string[]
  kind: string
  target: string
  disposition: string
}

function list(args: Array<string>, feedback = false, ci = true) {
  const output = execFileSync(
    'pnpm',
    ['exec', 'e2e', 'list', ...args, '--reporter', 'json'],
    {
      encoding: 'utf8',
      timeout: 60_000,
      env: {
        ...process.env,
        CI: ci ? '1' : '',
        E2E_WEBKIT: '1',
        E2E_FEEDBACK: feedback ? '1' : '',
        E2E_SENTRY_DSN: feedback ? FIXTURE_SENTRY_DSN : '',
        E2E_PREVIEW: feedback ? '1' : '',
        E2E_BASE_URL: 'http://localhost:3030',
      },
    },
  )
  return (JSON.parse(output) as { pairs: Pair[] }).pairs
}

describe('feedback CI coverage', () => {
  it('rejects a disabled job, skipped step, or missing required gate', async () => {
    const source = readFileSync('.github/workflows/ci.yml', 'utf8')
    const parsed = await workflow(source)
    assertRequiredJob(parsed)
    const jobs = object(parsed.jobs)
    const feedback = object(jobs['e2e-feedback'])
    delete jobs['e2e-feedback']
    expect(() => assertRequiredJob(parsed)).toThrow()
    jobs['e2e-feedback'] = feedback
    const strategy = object(object(jobs.e2e).strategy)
    const matrix = object(strategy.matrix)
    matrix.exclude = [{ shard: '2' }]
    expect(() => assertRequiredJob(parsed)).toThrow()
    delete matrix.exclude
    const base = object(jobs.e2e)
    const baseIf = base.if
    const feedbackIf = feedback.if
    base.if = 'false'
    feedback.if = 'false'
    expect(() => assertRequiredJob(parsed)).toThrow()
    base.if = baseIf as Value
    feedback.if = feedbackIf as Value
    const savedIf = feedback.if
    feedback.if = 'false'
    expect(() => assertRequiredJob(parsed)).toThrow()
    feedback.if = savedIf
    const steps = feedback.steps as Array<Value>
    const setup = steps
      .map(object)
      .find((entry) => entry.uses === './.github/actions/e2e-env')
    if (!setup) throw new Error('Missing setup step')
    const inputs = object(setup.with)
    inputs.feedback = 'false'
    expect(() => assertRequiredJob(parsed)).toThrow()
    inputs.feedback = 'true'
    const step = steps
      .map(object)
      .find((entry) => entry.name === 'Run the feedback journey')
    if (!step) throw new Error('Missing feedback step')
    step.if = 'false'
    expect(() => assertRequiredJob(parsed)).toThrow()
    delete step.if
    const report = object(jobs['e2e-report'])
    const savedNeeds = report.needs
    report.needs = []
    expect(() => assertRequiredJob(parsed)).toThrow()
    report.needs = savedNeeds as Value
  })

  it('builds with the correct DSN only for the required feedback input', async () => {
    const config = await workflow(
      readFileSync('.github/actions/e2e-env/action.yml', 'utf8'),
    )
    const runs = object(config.runs)
    if (!Array.isArray(runs.steps)) throw new Error('Missing action steps')
    const build = runs.steps
      .map(object)
      .find((step) => step.name === 'Build the application')
    expect(object(build?.env).E2E_BUILD).toBe('1')
    const script = String(build?.run)
    mkdirSync(resolve('.ai/tmp'), { recursive: true })
    const temp = mkdtempSync(resolve('.ai/tmp/feedback-build-'))
    try {
      const bin = join(temp, 'bin')
      const envFile = join(temp, 'env')
      const output = join(temp, 'build')
      const fs = await import('node:fs')
      fs.mkdirSync(bin)
      writeFileSync(
        join(bin, 'node'),
        `#!/bin/sh\n[ "$*" = "scripts/ci/sentry-fixture.ts --dsn" ] || exit 1\nprintf '%s' '${FIXTURE_SENTRY_DSN}'\n`,
      )
      writeFileSync(
        join(bin, 'pnpm'),
        `#!/bin/sh\nprintf '%s' "$VITE_SENTRY_DSN" > "$BUILD_CAPTURE"\n`,
      )
      chmodSync(join(bin, 'node'), 0o755)
      chmodSync(join(bin, 'pnpm'), 0o755)
      function run(enabled: boolean, body = script) {
        writeFileSync(envFile, '')
        writeFileSync(output, '')
        const result = spawnSync(
          'bash',
          ['-c', body.replace('${{ inputs.feedback }}', String(enabled))],
          {
            env: {
              ...process.env,
              PATH: `${bin}:${process.env.PATH}`,
              GITHUB_ENV: envFile,
              BUILD_CAPTURE: output,
              VITE_SENTRY_DSN: 'unexpected',
            },
            timeout: 5000,
          },
        )
        expect(result.status).toBe(0)
        return {
          build: readFileSync(output, 'utf8'),
          env: readFileSync(envFile, 'utf8'),
        }
      }
      expect(run(false)).toEqual({ build: '', env: 'E2E_PREVIEW=1\n' })
      expect(run(true)).toEqual({
        build: FIXTURE_SENTRY_DSN,
        env: `E2E_SENTRY_DSN=${FIXTURE_SENTRY_DSN}\nE2E_PREVIEW=1\n`,
      })
      const wrongBuild = script.replace(
        'VITE_SENTRY_DSN="$fixture_dsn"',
        'VITE_SENTRY_DSN=',
      )
      expect(run(true, wrongBuild).build).not.toBe(FIXTURE_SENTRY_DSN)
    } finally {
      rmSync(temp, { recursive: true, force: true })
    }
  })

  it('keeps both viewport iterations inside the selected feedback test', async () => {
    const source = readFileSync('e2e/browser/day-detail.e2e.ts', 'utf8')
    const debug = (
      prettier as unknown as {
        __debug: {
          parse: (
            text: string,
            options: { parser: string },
          ) => Promise<{ ast: unknown }>
        }
      }
    ).__debug
    const result = await debug.parse(source, { parser: 'typescript' })
    type Call = {
      type?: string
      callee?: { name?: string }
      arguments?: Array<{ value?: string; range?: [number, number] }>
    }
    const selected: Call[] = []
    function collect(value: unknown) {
      if (!value || typeof value !== 'object') return
      const call = value as Call
      if (
        call.type === 'CallExpression' &&
        call.callee?.name === 'test' &&
        call.arguments?.[0]?.value?.includes('@feedback-sdk')
      )
        selected.push(call)
      for (const child of Object.values(value)) {
        if (Array.isArray(child)) child.forEach(collect)
        else collect(child)
      }
    }
    collect(result.ast)
    expect(selected).toHaveLength(1)
    const range = selected[0]?.arguments?.at(-1)?.range
    if (!range) throw new Error('Missing feedback callback')
    const callback = source.slice(...range).replace(/\s/g, '')
    expect(callback).toContain(
      'for(constviewportof[{width:720,height:450},{width:360,height:450},])',
    )
    const finalOpen = callback.lastIndexOf('awaitreport.click()')
    expect(callback.slice(0, finalOpen)).toMatch(
      /awaitpage.setViewportSize\(viewport\)expect\(page.viewportSize\(\)\).toEqual\(viewport\)awaitexpect\(report\).toHaveText\(''\)$/,
    )
    expect(callback).toContain(
      'deliveries.push({...page.viewportSize()!,status})',
    )
    expect(source.trim().endsWith('test.finish()')).toBe(true)
  })

  it('excludes the SDK journey from ordinary local selection and fails closed on mismatched prerequisites', () => {
    const local = list(
      [
        '--config',
        'e2e.browser.config.ts',
        '--target',
        'chromium',
        'e2e/browser/day-detail.e2e.ts',
      ],
      false,
      false,
    )
    expect(local.some((entry) => entry.kind === 'setup')).toBe(true)
    expect(
      local.filter((entry) => entry.kind === 'test').length,
    ).toBeGreaterThanOrEqual(11)
    expect(
      local.some((entry) =>
        entry.titlePath.join(' ').includes('@feedback-sdk'),
      ),
    ).toBe(false)
    expect(feedbackEnabled({})).toBe(false)
    expect(feedbackEnabled({ E2E_SENTRY_DSN: FIXTURE_SENTRY_DSN })).toBe(false)
    const enabled = {
      E2E_FEEDBACK: '1',
      E2E_PREVIEW: '1',
      E2E_SENTRY_DSN: FIXTURE_SENTRY_DSN,
      E2E_BASE_URL: 'http://localhost:3030',
    }
    expect(feedbackEnabled(enabled)).toBe(true)
    for (const wrong of [
      { E2E_SENTRY_DSN: '' },
      { E2E_SENTRY_DSN: 'https://public@example.com/1' },
      { E2E_PREVIEW: '' },
      { E2E_BASE_URL: 'https://example.com' },
    ])
      expect(() => feedbackEnabled({ ...enabled, ...wrong })).toThrow()
  })

  it('assigns each browser case once and runs the feedback case with setup', async () => {
    const ci = object(
      (await workflow(readFileSync('.github/workflows/ci.yml', 'utf8'))).jobs,
    )
    const nightly = object(
      (await workflow(readFileSync('.github/workflows/e2e-webkit.yml', 'utf8')))
        .jobs,
    )
    const nightlyJob = object(nightly['e2e-webkit'])
    const nightlyMatrix = object(object(nightlyJob.strategy).matrix)
    expect(nightlyMatrix).toEqual({ shard: ['1', '2'] })
    nightlyMatrix.exclude = [{ shard: '2' }]
    expect(() => expect(nightlyMatrix).toEqual({ shard: ['1', '2'] })).toThrow()
    delete nightlyMatrix.exclude
    expect(nightlyJob.if).toBeUndefined()
    expect(nightlyJob['continue-on-error']).toBeUndefined()
    if (!Array.isArray(nightlyJob.steps))
      throw new Error('Missing nightly steps')
    const nightlyRun = nightlyJob.steps
      .map(object)
      .find((step) => step.id === 'tests')
    expect(nightlyRun?.if).toBeUndefined()
    expect(nightlyRun?.['continue-on-error']).toBeUndefined()
    function command(job: Value | undefined, id: string, shard?: number) {
      const steps = object(job).steps
      if (!Array.isArray(steps)) throw new Error('Missing test steps')
      const step = steps
        .map(object)
        .find((entry) => entry.id === id || entry.name === id)
      const raw = String(step?.run)
      if (!raw.startsWith('pnpm exec e2e run '))
        throw new Error('Unexpected test command')
      return raw
        .replace('pnpm exec e2e run ', '')
        .replace('${{ matrix.shard }}/${{ strategy.job-total }}', `${shard}/2`)
        .replace(/--reporter=\S+/, '')
        .trim()
        .split(/\s+/)
    }
    const baseline = JSON.parse(
      readFileSync('scripts/ci/__tests__/feedback-baseline.json', 'utf8'),
    ) as Record<string, Array<string>>
    const inventory = JSON.parse(
      readFileSync('docs/testing/e2e-inventory.json', 'utf8'),
    ) as {
      files: Array<{
        originalFile: string
        currentFile: string
        nativeTests: Array<{ titlePath: string[] }>
      }>
    }
    // The old Playwright --list included runtime engine skips. Preserve every
    // original behavior in its new owner, then prove each eligible target's
    // complete selection is partitioned exactly once below.
    const allTargets = [
      ...list(['--config', 'e2e.browser.config.ts'], true),
      ...list([]),
    ]
    const present = new Set(
      allTargets.map((entry) => `${entry.file} › ${entry.titlePath.at(-1)}`),
    )
    for (const project of ['chromium', 'mobile-safari']) {
      const browser = ['--config', 'e2e.browser.config.ts', '--target', project]
      const all = list(browser, true)
      for (const id of baseline[project] ?? []) {
        const [file, title] = id.split(' › ')
        const owner = inventory.files.find(
          (entry) => entry.originalFile === `e2e/${file}`,
        )
        const migrated =
          owner?.currentFile ??
          `e2e/browser/${file!.replace('.spec.ts', '.e2e.ts')}`
        if (migrated.startsWith('e2e/native/')) {
          expect(owner?.nativeTests.length).toBeGreaterThan(0)
          for (const test of owner!.nativeTests)
            expect(
              present.has(`${migrated} › ${test.titlePath.at(-1)}`),
              id,
            ).toBe(true)
        } else expect(present.has(`${migrated} › ${title}`), id).toBe(true)
      }
      const job = project === 'chromium' ? ci.e2e : nightly['e2e-webkit']
      const shard1 = list(command(job, 'tests', 1))
      const shard2 = list(command(job, 'tests', 2))
      const focused =
        project === 'chromium'
          ? list([...browser, '--grep', '@feedback-sdk'], true)
          : []
      if (project === 'chromium') {
        expect(focused.filter((entry) => entry.kind === 'setup')).toHaveLength(
          1,
        )
        const selected = focused.filter((entry) => entry.kind === 'test')
        expect(
          selected.map((entry) => [entry.file, entry.disposition]).sort(),
        ).toEqual([
          ['e2e/browser/day-detail.e2e.ts', 'run'],
          ['e2e/browser/feedback-focus.e2e.ts', 'run'],
          ['e2e/browser/feedback-focus.e2e.ts', 'run'],
        ])
      }
      const combined = [...shard1, ...shard2, ...focused].filter(
        (entry) => entry.kind === 'test',
      )
      expect(new Set(combined.map((entry) => entry.id)).size).toBe(
        combined.length,
      )
      expect(
        combined.map((entry) => `${entry.id}|${entry.disposition}`).sort(),
      ).toEqual(
        all
          .filter((entry) => entry.kind === 'test')
          .map((entry) => `${entry.id}|${entry.disposition}`)
          .sort(),
      )
    }
  }, 180_000)
})
