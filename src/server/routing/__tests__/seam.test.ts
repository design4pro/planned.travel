/** Nothing outside this directory imports the vendor adapter (ADR 0019). */
import { readFileSync, readdirSync } from 'node:fs'
import { join, sep } from 'node:path'
import { expect, it } from 'vitest'

const SRC = join(process.cwd(), 'src')
const OWN = join('server', 'routing') + sep

it('keeps HERE routing behind the proxy', () => {
  const offenders = readdirSync(SRC, { recursive: true, encoding: 'utf8' })
    .filter((file) => /\.tsx?$/.test(file) && !file.startsWith(OWN))
    .filter((file) =>
      /(server\/routing\/here|server\/routing\/flexible-polyline)['"]/.test(
        readFileSync(join(SRC, file), 'utf8'),
      ),
    )
  expect(offenders).toEqual([])
})
