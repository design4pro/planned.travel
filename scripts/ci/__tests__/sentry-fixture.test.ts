import {
  readFileSync,
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  chmodSync,
} from 'node:fs'
import { spawn, execFileSync } from 'node:child_process'
import { resolve as resolvePath } from 'node:path'
import { request } from 'node:http'
import { createServer as createPortProbe } from 'node:net'
import { once } from 'node:events'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  createFeedbackCollector,
  feedbackWebServers,
  FIXTURE_SENTRY_DSN,
  MAX_ENVELOPE_BYTES,
  REQUEST_TIMEOUT_MS,
} from '../sentry-fixture'

describe('CI feedback prerequisite', () => {
  it('configures reporting for the E2E build and passes its fixture identity to the SDK lane', () => {
    const action = readFileSync('.github/actions/e2e-env/action.yml', 'utf8')
    expect(action).toContain(
      'VITE_SENTRY_DSN="$fixture_dsn" pnpm exec vite build',
    )
    expect(action).toContain('E2E_SENTRY_DSN=%s')
    for (const file of ['deploy.yml', 'deploy-staging.yml']) {
      const deploy = readFileSync(`.github/workflows/${file}`, 'utf8')
      expect(deploy).toContain('VITE_SENTRY_DSN: ${{ vars.VITE_SENTRY_DSN }}')
      expect(deploy).not.toContain('E2E_SENTRY_DSN')
    }
  })
})

describe('required feedback journey', () => {
  it('keeps baseline shards separate and requires the SDK job in the aggregate', () => {
    const workflow = readFileSync('.github/workflows/ci.yml', 'utf8')
    const action = readFileSync('.github/actions/e2e-env/action.yml', 'utf8')
    const journey = readFileSync('e2e/browser/day-detail.e2e.ts', 'utf8')
    expect(action).toContain("if [ '${{ inputs.feedback }}' = 'true' ]")
    expect(action).toContain('VITE_SENTRY_DSN= pnpm exec vite build')
    expect(workflow).toContain('--grep-invert @feedback-sdk --shard=')
    expect(workflow).toContain('node scripts/ci/feedback-e2e.ts --prepared')
    const runner = readFileSync('scripts/ci/feedback-e2e.ts', 'utf8')
    expect(runner).toContain("'@feedback-sdk'")
    expect(runner).toContain("'chromium'")
    expect(workflow).toContain("feedback: 'true'")
    expect(workflow).toContain(
      'needs: [scope, e2e, e2e-feedback, verify, test]',
    )
    expect(workflow).toContain('[ "$FEEDBACK_RESULT" = success ]')
    expect(workflow).toContain('[ "$FEEDBACK_RESULT" = skipped ]')
    expect(journey).toContain('{ width: 720, height: 450 }')
    expect(journey).toContain('{ width: 360, height: 450 }')
    expect(journey).toContain(
      'request.postData()?.includes(\'"type":"feedback"\')',
    )
  })
})

describe('fixture activation', () => {
  it('leaves ordinary local and deployed-preview runs alone', () => {
    expect(feedbackWebServers(undefined, 'http://localhost:3030')).toEqual([])
    expect(
      feedbackWebServers(undefined, 'https://preview.example.com'),
    ).toEqual([])
  })
  it('owns a separate collector even with an externally started local app', () => {
    const [config] = feedbackWebServers(
      FIXTURE_SENTRY_DSN,
      'http://localhost:3030',
    )
    expect(config?.env).toEqual({
      E2E_SENTRY_DSN: FIXTURE_SENTRY_DSN,
      PLAYWRIGHT_BASE_URL: 'http://localhost:3030',
    })
    expect(config?.url).toBe(
      new URL('/health', FIXTURE_SENTRY_DSN.replace('public@', '')).href,
    )
    expect(config?.reuseExistingServer).toBe(false)
    expect(config?.gracefulShutdown).toEqual({
      signal: 'SIGTERM',
      timeout: 2000,
    })
  })
  it('refuses foreign DSNs and remote or credential-bearing fixture origins', () => {
    expect(() =>
      feedbackWebServers('https://key@example.com/1', 'http://localhost:3000'),
    ).toThrow()
    for (const origin of [
      'https://localhost:3000',
      'http://example.com:3000',
      'http://user@localhost:3000',
    ]) {
      expect(() => feedbackWebServers(FIXTURE_SENTRY_DSN, origin)).toThrow()
    }
  })
})

describe('discard-only collector boundary', () => {
  let server: ReturnType<typeof createFeedbackCollector>
  let url: string
  const origin = 'http://localhost:3000'
  beforeEach(async () => {
    server = createFeedbackCollector(origin)
    server.listen(0, '127.0.0.1')
    await once(server, 'listening')
    const address = server.address()
    if (address === null || typeof address === 'string')
      throw new Error('Missing listener')
    expect(address.address).toBe('127.0.0.1')
    url = `http://127.0.0.1:${address.port}`
  })
  afterEach(async () => {
    server.closeAllConnections()
    await new Promise<void>((resolve) => server.close(() => resolve()))
  })
  it('accepts only a narrow preflight and discards opaque envelopes without echo', async () => {
    expect((await fetch(url + '/health')).status).toBe(200)
    const preflight = await fetch(url + '/api/1/envelope/?sentry_key=public', {
      method: 'OPTIONS',
      headers: {
        origin,
        'access-control-request-method': 'POST',
        'access-control-request-headers':
          'content-type,x-pt-server-today,sentry-trace,baggage',
      },
    })
    expect(preflight.status).toBe(204)
    expect(preflight.headers.get('access-control-allow-origin')).toBe(origin)
    expect(preflight.headers.has('access-control-allow-credentials')).toBe(
      false,
    )
    const response = await fetch(url + '/api/1/envelope/?sentry_key=public', {
      method: 'POST',
      headers: { origin },
      body: 'opaque data that must not be parsed or retained',
    })
    expect(response.status).toBe(204)
    expect(await response.text()).toBe('')
    expect((await fetch(url + '/api/1/envelope/')).status).toBe(405)
  })
  it.each([
    ['/api/2/envelope/', 'POST', { origin }, 404],
    ['/health', 'POST', { origin }, 404],
    ['/api/1/envelope/', 'PUT', { origin }, 405],
    ['/api/1/envelope/', 'POST', {}, 403],
    ['/api/1/envelope/', 'POST', { origin: 'https://foreign.example' }, 403],
    [
      '/api/1/envelope/',
      'OPTIONS',
      { origin, 'access-control-request-method': 'DELETE' },
      403,
    ],
    [
      '/api/1/envelope/',
      'OPTIONS',
      {
        origin,
        'access-control-request-method': 'POST',
        'access-control-request-headers': 'authorization',
      },
      403,
    ],
  ])(
    'rejects unsupported request %s %s %j',
    async (path, method, headers, expected) => {
      const response = await fetch(url + path, { method, headers })
      expect(response.status).toBe(expected)
      expect(await response.text()).toBe('')
    },
  )
  it('rejects a body beyond the bound', async () => {
    const response = await fetch(url + '/api/1/envelope/', {
      method: 'POST',
      headers: { origin },
      body: Buffer.alloc(MAX_ENVELOPE_BYTES + 1),
    })
    expect(response.status).toBe(413)
  })
  it('survives an aborted upload without exposing its contents', async () => {
    const upload = request(url + '/api/1/envelope/', {
      method: 'POST',
      headers: { origin },
    })
    upload.on('error', () => {})
    const received = once(server, 'request')
    upload.write('incomplete envelope')
    await received
    const closed = new Promise<void>((resolve) => upload.once('close', resolve))
    upload.destroy()
    await closed
    expect((await fetch(url + '/health')).status).toBe(200)
  })
  it('bounds an unfinished request lifetime', async () => {
    const start = Date.now()
    await new Promise<void>((resolve, reject) => {
      const upload = request(
        url + '/api/1/envelope/',
        { method: 'POST', headers: { origin } },
        (response) => {
          expect(response.statusCode).toBe(408)
          response.resume()
          resolve()
        },
      )
      upload.on('error', (error) => {
        if ('code' in error && error.code === 'ECONNRESET') resolve()
        else reject(error)
      })
      upload.write('never completed')
    })
    expect(Date.now() - start).toBeLessThan(REQUEST_TIMEOUT_MS + 2000)
    expect((await fetch(url + '/health')).status).toBe(200)
  }, 10000)
})

describe('collector process ownership', () => {
  it('shares the literal build DSN with the runner without exporting it to production', () => {
    expect(
      execFileSync(
        process.execPath,
        ['scripts/ci/sentry-fixture.ts', '--dsn'],
        { encoding: 'utf8', timeout: 10000 },
      ).trim(),
    ).toBe(FIXTURE_SENTRY_DSN)
    const action = readFileSync('.github/actions/e2e-env/action.yml', 'utf8')
    expect(action).toContain(
      'fixture_dsn=$(node scripts/ci/sentry-fixture.ts --dsn)',
    )
    expect(action).not.toContain('VITE_SENTRY_DSN=%s')
  })
  it('fails on an occupied collector port without disturbing its owner', async () => {
    const owner = createFeedbackCollector('http://localhost:3000')
    owner.listen(4318, '127.0.0.1')
    await once(owner, 'listening')
    try {
      const child = spawn(process.execPath, ['scripts/ci/sentry-fixture.ts'], {
        stdio: 'ignore',
        timeout: 10000,
        env: {
          ...process.env,
          E2E_SENTRY_DSN: FIXTURE_SENTRY_DSN,
          PLAYWRIGHT_BASE_URL: 'http://localhost:3000',
        },
      })
      const [code] = await once(child, 'exit')
      expect(code).toBe(1)
      expect((await fetch('http://127.0.0.1:4318/health')).status).toBe(200)
    } finally {
      owner.closeAllConnections()
      await new Promise<void>((resolve) => owner.close(() => resolve()))
    }
  })
  it.each([
    'success',
    'failure',
    'interruption',
    'local-success',
    'local-build-failure',
    'missing-build',
    'foreign-build',
  ])(
    'the owned e2e-inc entrypoint releases its collector after %s',
    async (mode) => {
      mkdirSync('.ai/tmp', { recursive: true })
      const dir = mkdtempSync(resolvePath('.ai/tmp/sentry-lifecycle-'))
      mkdirSync(dir + '/dist/client', { recursive: true })
      mkdirSync(dir + '/node_modules/.bin', { recursive: true })
      mkdirSync(dir + '/.ai/qa', { recursive: true })
      mkdirSync(dir + '/.ai/scripts', { recursive: true })
      let localPort: number | undefined
      if (mode.startsWith('local-')) {
        for (let port = 3030; port <= 3040; port++) {
          const probe = createPortProbe()
          try {
            await new Promise<void>((resolve, reject) => {
              probe.once('error', reject)
              probe.listen(port, '127.0.0.1', resolve)
            })
            await new Promise<void>((resolve) => probe.close(() => resolve()))
            localPort = port
            break
          } catch {
            probe.close()
          }
        }
        expect(localPort).toBeDefined()
      }
      const localURL = `http://127.0.0.1:${localPort}`
      writeFileSync(
        dir + '/.ai/qa/test-env.json',
        JSON.stringify({
          startedByThisRepo: true,
          baseUrl: localURL,
        }),
      )
      writeFileSync(dir + '/.ai/scripts/test-env-down.sh', 'exit 0\n')
      if (
        !['missing-build', 'local-success', 'local-build-failure'].includes(
          mode,
        )
      )
        writeFileSync(
          dir + '/dist/client/fixture.js',
          JSON.stringify(
            mode === 'foreign-build'
              ? 'https://public@example.com/1'
              : FIXTURE_SENTRY_DSN,
          ),
        )
      writeFileSync(
        dir + '/node_modules/.bin/e2e',
        `#!${process.execPath}
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
assert.deepEqual(process.argv.slice(2), ['run', '--config', 'e2e.browser.config.ts', '--target', 'chromium', '--grep', '@feedback-sdk']);
assert.equal(process.env.E2E_FEEDBACK, '1');
assert.equal(process.env.E2E_PREVIEW, '1');
assert.equal(process.env.E2E_SENTRY_DSN, ${JSON.stringify(FIXTURE_SENTRY_DSN)});
fetch('http://127.0.0.1:4318/health').then(r => {
  assert.equal(r.status, 200);
  writeFileSync('ready', '1');
  if (process.env.FIXTURE_TEST_MODE === 'interruption') setTimeout(() => {}, 30000);
  else process.exitCode = process.env.FIXTURE_TEST_MODE === 'failure' ? 1 : 0;
});
`,
      )
      chmodSync(dir + '/node_modules/.bin/e2e', 0o755)
      writeFileSync(
        dir + '/node_modules/.bin/vite',
        `#!${process.execPath}
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
if (process.argv[2] === 'build') {
  assert.equal(process.env.VITE_SENTRY_DSN, ${JSON.stringify(FIXTURE_SENTRY_DSN)});
  assert.equal(process.env.E2E_SENTRY_DSN, process.env.VITE_SENTRY_DSN);
  assert.equal(process.env.E2E_BUILD, '1');
  assert.equal(process.env.SENTRY_AUTH_TOKEN, '');
  writeFileSync('dist/client/fixture.js', JSON.stringify(process.env.VITE_SENTRY_DSN));
  process.exitCode = process.env.FIXTURE_TEST_MODE === 'local-build-failure' ? 1 : 0;
} else {
  assert.equal(process.argv[2], 'preview');
  const url = new URL(process.env.E2E_BASE_URL);
  const server = createServer((req, res) => res.end('fixture preview'));
  server.listen(Number(url.port), url.hostname);
  process.once('SIGTERM', () => { server.closeAllConnections(); server.close(); });
}
`,
      )
      chmodSync(dir + '/node_modules/.bin/vite', 0o755)
      const child = spawn(
        process.execPath,
        [
          resolvePath('scripts/ci/feedback-e2e.ts'),
          ...(mode.startsWith('local-') ? [] : ['--prepared']),
        ],
        {
          cwd: dir,
          stdio: 'pipe',
          timeout: 10000,
          env: {
            ...process.env,
            FIXTURE_TEST_MODE: mode,
            E2E_SENTRY_DSN: FIXTURE_SENTRY_DSN,
            E2E_BASE_URL: 'http://localhost:3030',
            E2E_PREVIEW: '1',
          },
        },
      )
      let output = ''
      child.stdout.on('data', (bytes) => {
        output += bytes
      })
      child.stderr.on('data', (bytes) => {
        output += bytes
      })
      const exited = once(child, 'exit')
      try {
        if (mode === 'interruption') {
          let ready = false
          for (let attempt = 0; attempt < 100; attempt++) {
            try {
              ready = readFileSync(dir + '/ready', 'utf8') === '1'
            } catch {}
            if (ready) break
            await new Promise((resolve) => setTimeout(resolve, 50))
          }
          expect(ready, output).toBe(true)
          child.kill('SIGINT')
        }
        const [code] = await exited
        expect(code, output).toBe(
          mode === 'interruption'
            ? 130
            : ['success', 'local-success'].includes(mode)
              ? 0
              : 1,
        )
        await expect(fetch('http://127.0.0.1:4318/health')).rejects.toThrow()
        if (mode === 'local-success')
          await expect(fetch(localURL + '/login')).rejects.toThrow()
        if (['missing-build', 'foreign-build'].includes(mode)) {
          expect(output).toMatch(/fixture DSN|ENOENT/)
          expect(() => readFileSync(dir + '/ready')).toThrow()
        }
      } finally {
        if (child.exitCode === null && child.signalCode === null) {
          child.kill('SIGTERM')
          await exited
        }
        rmSync(dir, { recursive: true, force: true })
      }
    },
    15000,
  )
})
