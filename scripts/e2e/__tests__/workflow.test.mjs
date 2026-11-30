import { readFileSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'

const root = new URL('../../../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')

function nativeStep(workflow) {
  const start = workflow.indexOf('        id: native-tests')
  expect(start).toBeGreaterThan(0)
  const end = workflow.indexOf('\n      - name:', start)
  return workflow.slice(start, end)
}

describe('both e2e engines remain a required CI verdict', () => {
  it.each([
    ['.github/workflows/ci.yml', 'chromium'],
    ['.github/workflows/e2e-webkit.yml', 'webkit'],
  ])('requires the native runner in %s', (path, target) => {
    const source = read(path)
    const step = nativeStep(source)
    expect(step).toContain(`pnpm exec e2e run --target ${target} --shard=`)
    expect(step).toContain("!cancelled() && steps.tests.outcome != 'skipped'")
    expect(step).not.toContain('continue-on-error')
    expect(step).not.toMatch(/secrets\.|TOKEN|API_KEY|pull_request_target/)
    expect(source).toContain(
      'pnpm exec e2e run --config e2e.browser.config.ts --target',
    )
    expect(source).not.toContain('pnpm exec playwright test')
    const probe = source
      .slice(source.indexOf('      - name: Verify the browser engine contract'))
      .split('\n      - name:')[0]
    expect(probe).toContain('run: pnpm e2e:verify-engine')
    expect(probe).not.toContain('continue-on-error')
    expect(probe).not.toContain('if:')
    expect(source).toContain('timeout-minutes: 50')
    expect(source).not.toMatch(/path: \.e2e\/?\s*$/m)
  })

  it('installs the browser version owned by each engine', () => {
    const source = read('.github/actions/e2e-env/action.yml')
    const guard =
      'if [ "$(id -u)" = 0 ] || command -v sudo >/dev/null 2>&1; then'
    expect(source).toContain(guard)
    const install = source.split(guard)[1].split('        fi')[0]
    const [privileged, unprivileged] = install.split('        else')
    for (const owner of ['e2e-web', 'playwright']) {
      expect(privileged).toContain(
        `pnpm exec ${owner} install --with-deps \${{ inputs.browsers }}`,
      )
      expect(unprivileged).toContain(
        `pnpm exec ${owner} install \${{ inputs.browsers }}`,
      )
    }
    expect(unprivileged).not.toContain('--with-deps')
  })

  it('preserves the protected aggregate check and every required dependency', () => {
    const source = read('.github/workflows/ci.yml')
    expect(source).toContain('name: e2e · merged report')
    expect(source).toContain('needs: [scope, e2e, e2e-feedback, verify, test]')
    const aggregate = source.slice(source.indexOf('  e2e-report:'))
    expect(aggregate.split('\n    steps:')[0]).not.toContain(
      'continue-on-error',
    )
    const gate = aggregate
      .slice(
        aggregate.indexOf('      - name: Require every expected shard to pass'),
      )
      .split('\n      - name:')[0]
    expect(gate).not.toContain('continue-on-error')
    expect(gate).not.toMatch(/^\s+if:/m)
    expect(gate).toContain('SHARDS_RESULT: ${{ needs.e2e.result }}')
    expect(gate).toContain('FEEDBACK_RESULT: ${{ needs.e2e-feedback.result }}')
    const script = gate.split('        run: |\n')[1]
    expect(script).toBeTruthy()
    const outcomes = [
      'success',
      'failure',
      'cancelled',
      'skipped',
      'timed_out',
      '',
    ]
    for (const shards of outcomes) {
      for (const feedback of outcomes) {
        for (const skipAllowed of ['true', 'false']) {
          const result = spawnSync('bash', ['-c', script], {
            env: {
              ...process.env,
              SHARDS_RESULT: shards,
              FEEDBACK_RESULT: feedback,
              SKIP_ALLOWED: skipAllowed,
            },
            timeout: 5000,
          })
          const passes =
            (shards === 'success' && feedback === 'success') ||
            (shards === 'skipped' &&
              feedback === 'skipped' &&
              skipAllowed === 'true')
          expect(
            result.status,
            JSON.stringify({ shards, feedback, skipAllowed }),
          ).toBe(passes ? 0 : 1)
        }
      }
    }
  })
})
