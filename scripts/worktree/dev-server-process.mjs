#!/usr/bin/env node
// PID files are hints, not ownership: validate cwd, command and process start time before signaling.
import { execFileSync } from 'node:child_process'
import {
  existsSync,
  readFileSync,
  realpathSync,
  readlinkSync,
  readdirSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs'
import { basename, join } from 'node:path'
import { setTimeout as sleep } from 'node:timers/promises'
import { pathToFileURL } from 'node:url'

const output = (command, args) => {
  const darwinLsof = process.platform === 'darwin' && command === 'lsof'
  try {
    // Avoid lsof's costly syscall isolation on macOS. Bound the whole child
    // instead and discard its output if it fails or times out.
    return execFileSync(command, darwinLsof ? ['-O', ...args] : args, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      ...(darwinLsof && { timeout: 2000, killSignal: 'SIGKILL' }),
    }).trim()
  } catch {
    return ''
  }
}
const canonical = (path) => {
  try {
    return realpathSync(path)
  } catch {
    return path
  }
}
const read = (path) => {
  try {
    return readFileSync(path, 'utf8')
  } catch {
    return ''
  }
}
const linuxPids = () =>
  readdirSync('/proc')
    .filter((name) => /^\d+$/.test(name))
    .map(Number)
// comm may itself contain spaces and parentheses; the final closing parenthesis ends it.
export const procFields = (stat) =>
  stat
    .slice(stat.lastIndexOf(')') + 2)
    .trim()
    .split(/\s+/)
const procStat = (pid) => procFields(read(`/proc/${pid}/stat`))
export const procArgs = (cmdline) =>
  cmdline ? cmdline.split('\0').slice(0, -1) : []
export const live = (pid) => {
  if (!Number.isInteger(pid) || pid <= 1) return false
  try {
    process.kill(pid, 0)
    return process.platform === 'linux'
      ? procStat(pid)[0] !== 'Z'
      : !output('ps', ['-p', String(pid), '-o', 'stat=']).startsWith('Z')
  } catch {
    return false
  }
}
export function processInfo(pid) {
  // Minimal Linux runners need neither lsof nor procps for ownership verification.
  if (process.platform === 'linux') {
    let cwd = ''
    try {
      cwd = readlinkSync(`/proc/${pid}/cwd`)
    } catch {}
    const started = procStat(pid)[19]
    const argv = procArgs(read(`/proc/${pid}/cmdline`))
    let executable = ''
    try {
      executable = readlinkSync(`/proc/${pid}/exe`)
    } catch {}
    return {
      pid,
      cwd: canonical(cwd),
      command: argv.join(' '),
      argv,
      executable,
      started: started
        ? `${read('/proc/sys/kernel/random/boot_id').trim()}:${started}`
        : '',
    }
  }
  // Darwin supplies the vnode path without lsof statting mounted filesystems.
  const cwd = output('lsof', [
    '-b',
    '-nP',
    '-a',
    '-p',
    String(pid),
    '-d',
    'cwd',
    '-Fn',
  ])
    .split('\n')
    .find((line) => line.startsWith('n'))
    ?.slice(1)
  return {
    pid,
    cwd: cwd ? canonical(cwd) : '',
    command: output('ps', ['-p', String(pid), '-o', 'args=']),
    started: output('ps', ['-p', String(pid), '-o', 'lstart=']),
  }
}
const isVite = (info, root) =>
  info.cwd === root &&
  info.started &&
  (info.argv
    ? basename(info.executable) === 'node' &&
      /^vite(?:\.js)?$/.test(basename(info.argv[1] || '')) &&
      /^(?:dev|--port)$/.test(info.argv[2] || '')
    : /^(?:\S*\/)?node(?:\.exe)?\s+(?:\S*\/)?vite(?:\.js)?\s+(?:dev|--port)\b/.test(
        info.command,
      ))
const matches = (saved, current) =>
  ['pid', 'cwd', 'command', 'started'].every(
    (key) => saved[key] === current[key],
  ) &&
  (!saved.argv ||
    (saved.executable === current.executable &&
      JSON.stringify(saved.argv) === JSON.stringify(current.argv)))
const paths = (root) => ({
  identity: join(root, '.ai/qa/dev-server-process.json'),
  pid: join(root, '.ai/qa/dev-server.pid'),
})

function recorded(root) {
  const files = paths(root)
  if (existsSync(files.identity))
    return [JSON.parse(readFileSync(files.identity, 'utf8'))]
  let pid = existsSync(files.pid)
    ? Number(readFileSync(files.pid, 'utf8').trim())
    : null
  const descriptor = join(root, '.ai/qa/test-env.json')
  if (!pid && existsSync(descriptor))
    pid = JSON.parse(readFileSync(descriptor, 'utf8')).app?.pid
  if (!pid || !live(pid)) return []
  const info = processInfo(pid)
  throw new Error(
    `Refusing to signal unverified pid ${pid} (cwd: ${info.cwd || 'unavailable'})`,
  )
}

export function ownsServer(root, port) {
  root = canonical(root)
  const records = recorded(root)
  return (
    records.length > 0 &&
    records.every(
      (saved) =>
        live(saved.pid) &&
        ((current) => isVite(current, root) && matches(saved, current))(
          processInfo(saved.pid),
        ),
    ) &&
    records[0].port === Number(port)
  )
}

export async function rememberServer(root, pid, port) {
  root = canonical(root)
  pid = Number(pid)
  const deadline = Date.now() + 2000
  let started = ''
  let info
  do {
    if (!live(pid)) break
    info = processInfo(pid)
    if (started && info.started && info.started !== started)
      throw new Error(`Cannot identify started Vite pid ${pid}`)
    started ||= info.started
    if (isVite(info, root)) break
    await sleep(25)
  } while (Date.now() < deadline)
  if (
    !info ||
    !live(pid) ||
    !isVite(info, root) ||
    !matches(info, processInfo(pid))
  )
    throw new Error(`Cannot identify started Vite pid ${pid}`)
  writeFileSync(
    paths(root).identity,
    JSON.stringify({ ...info, port: Number(port) }) + '\n',
  )
}

export async function stopServer(root) {
  root = canonical(root)
  for (const saved of recorded(root)) {
    if (!live(saved.pid)) continue
    const current = processInfo(saved.pid)
    if (!isVite(current, root) || !matches(saved, current)) {
      throw new Error(
        `Refusing to signal reused or unverified pid ${saved.pid}`,
      )
    }
    process.kill(saved.pid, 'SIGTERM')
    for (let attempt = 0; attempt < 50 && live(saved.pid); attempt++)
      await sleep(100)
    if (live(saved.pid))
      throw new Error(
        `Vite pid ${saved.pid} did not stop; refusing to start another server`,
      )
  }
  for (const file of Object.values(paths(root)))
    if (existsSync(file)) unlinkSync(file)
}

export function portHolders(port) {
  if (process.platform === 'linux') {
    const inodes = new Set(
      ['tcp', 'tcp6'].flatMap((table) =>
        read(`/proc/net/${table}`)
          .trim()
          .split('\n')
          .slice(1)
          .map((line) => line.trim().split(/\s+/))
          .filter(
            (fields) =>
              fields[3] === '0A' &&
              parseInt(fields[1].split(':')[1], 16) === Number(port),
          )
          .map((fields) => `socket:[${fields[9]}]`),
      ),
    )
    return linuxPids()
      .filter((pid) => {
        try {
          return readdirSync(`/proc/${pid}/fd`).some((fd) => {
            try {
              return inodes.has(readlinkSync(`/proc/${pid}/fd/${fd}`))
            } catch {
              return false
            }
          })
        } catch {
          return false
        }
      })
      .map(processInfo)
  }
  return output('lsof', ['-b', '-nP', `-iTCP:${port}`, '-sTCP:LISTEN', '-t'])
    .split(/\s+/)
    .filter(Boolean)
    .map(Number)
    .map(processInfo)
}

// A holder whose working directory is gone is unambiguous garbage: nothing can serve from a deleted worktree.
const orphaned = (holder) =>
  Boolean(holder.cwd) && !existsSync(holder.cwd.replace(/ \(deleted\)$/, ''))

export function describePortHolders(port) {
  const holders = portHolders(port)
  if (!holders.length) return `  :${port} holder not visible to this user\n`
  return holders
    .map(
      (holder) =>
        `  :${port} pid ${holder.pid} cwd ${holder.cwd || 'unavailable'}${orphaned(holder) ? ' ORPHANED' : ''}\n`,
    )
    .join('')
}

// Signals only orphaned holders, and only after re-checking that the pid still names the same process.
export async function reclaimOrphanedHolders(port) {
  let reclaimed = false
  for (const holder of portHolders(port)) {
    if (holder.pid === process.pid || !orphaned(holder) || !live(holder.pid))
      continue
    const current = processInfo(holder.pid)
    if (current.cwd !== holder.cwd || current.started !== holder.started)
      continue
    try {
      process.kill(holder.pid, 'SIGTERM')
    } catch {
      continue
    }
    for (let attempt = 0; attempt < 30 && live(holder.pid); attempt++)
      await sleep(100)
    reclaimed = true
  }
  return reclaimed
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const [action, first, second] = process.argv.slice(2)
    if (action === 'record') await rememberServer(process.cwd(), first, second)
    else if (action === 'stop') await stopServer(process.cwd())
    else if (action === 'holders')
      process.stderr.write(describePortHolders(first))
    else if (action === 'owned')
      process.exitCode = ownsServer(process.cwd(), first) ? 0 : 1
    else throw new Error(`Unknown lifecycle action: ${action}`)
  } catch (error) {
    console.error(`ERROR: ${error.message}`)
    process.exitCode = 1
  }
}
