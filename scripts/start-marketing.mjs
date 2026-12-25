import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const publicPort = process.env.PORT || '3000'
const children = []
let stopping = false

function stop(code, signal = 'SIGTERM') {
  if (stopping) return
  stopping = true
  process.exitCode = code
  for (const child of children) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null) continue
    try { process.kill(-child.pid, signal) } catch (error) {
      if (error.code !== 'ESRCH') throw error
    }
  }
}

function start(filter, port, hostname) {
  const appDirectory = new URL(`../apps/${filter}/`, import.meta.url)
  const nextCli = fileURLToPath(new URL('node_modules/next/dist/bin/next', appDirectory))
  const child = spawn(process.execPath, [nextCli, 'start', '--port', port, '--hostname', hostname], {
    cwd: fileURLToPath(appDirectory),
    stdio: 'inherit',
    detached: true,
    env: { ...process.env, PORT: port, ...(filter === 'docs' ? { NEXT_PUBLIC_BASE_PATH: '/docs', NEXT_PUBLIC_IS_PLATFORM: 'false', OPENSTEAD_DOCS_INTERNAL_ORIGIN: 'http://127.0.0.1:3101' } : {}) },
  })
  children.push(child)
  child.on('error', (error) => { console.error(`${filter} failed to start:`, error.message); stop(1) })
  child.on('exit', (code) => { if (!stopping) stop(code || 1) })
}

start('docs', '3101', '127.0.0.1')
start('www', publicPort, '0.0.0.0')
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop(0, signal))
