import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, existsSync, lstatSync } from 'node:fs'
import { expect, it } from 'vitest'

it('verifies source pins and complete hashes for every installed skill bundle', () => {
  const manifest = JSON.parse(
    readFileSync('scripts/agents/skills-upstream.json', 'utf8'),
  )
  const providers = JSON.parse(
    readFileSync('scripts/agents/skills-providers.json', 'utf8'),
  )
  const lock = JSON.parse(readFileSync('skills-lock.json', 'utf8'))
  expect(lock.version).toBe(2)
  expect(providers.version).toBe(1)
  expect(readFileSync('docs/agents/cezar.md', 'utf8')).toContain(manifest.sha)
  for (const file of manifest.files) {
    const bytes = readFileSync(file.path)
    expect(
      createHash('sha1')
        .update(`blob ${bytes.length}\0`)
        .update(bytes)
        .digest('hex'),
      file.path,
    ).toBe(file.localSha ?? file.sha)
  }
  const managedSkills = new Set(
    manifest.files.map((file) => file.path.split('/')[2]),
  )
  const lockedSkills = Object.keys(lock.skills)
  expect(new Set(lockedSkills).size).toBe(lockedSkills.length)
  expect(readdirSync('.agents/skills').sort()).toEqual(
    [...lockedSkills, 'impeccable'].sort(),
  )
  expect(lstatSync('.agents/skills/impeccable').isSymbolicLink()).toBe(false)
  expect(existsSync('.agents/skills/impeccable/SKILL.md')).toBe(true)
  expect(
    lockedSkills
      .filter((name) => lock.skills[name].source === 'open-mercato/skills')
      .sort(),
  ).toEqual([...managedSkills].sort())
  for (const retired of [
    '.claude',
    '.github/skills',
    '.ai/skills',
    '.ai/cezar/skills',
  ])
    expect(existsSync(retired)).toBe(false)
  for (const name of lockedSkills) {
    const entry = lock.skills[name]
    const root = `.agents/skills/${name}`
    if (entry.source === 'open-mercato/skills') {
      expect(entry.commit).toBe(manifest.sha)
      expect(entry.sourceType).toBe('github')
    } else {
      const provider = providers.sources[entry.source]
      expect(provider, name).toBeDefined()
      expect(entry.sourceType).toBe(provider.sourceType)
      expect(entry.commit).toBe(provider.commit)
    }
    expect(entry.skillPath).toBe(`skills/${name}/SKILL.md`)
    expect(lstatSync(root).isSymbolicLink()).toBe(false)
    expect(lstatSync(`${root}/SKILL.md`).isFile()).toBe(true)
    const files = readdirSync(root, { recursive: true, withFileTypes: true })
      .filter((file) => file.isFile())
      .map((file) => `${file.parentPath}/${file.name}`.slice(root.length + 1))
      .sort((a, b) => a.localeCompare(b))
    const hash = createHash('sha256')
    for (const file of files) {
      hash.update(file)
      hash.update(readFileSync(`${root}/${file}`))
    }
    expect(lock.skills[name].computedHash, name).toBe(hash.digest('hex'))
  }
})
