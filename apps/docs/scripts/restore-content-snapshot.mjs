import { cp, readdir } from 'node:fs/promises'
const root = new URL('../', import.meta.url)
const snapshot = new URL('../content-snapshot/', import.meta.url)
for (const entry of await readdir(snapshot, { withFileTypes: true })) {
  if (entry.isDirectory()) await cp(new URL(entry.name, snapshot), new URL(entry.name, root), { recursive: true })
}
console.log('Restored pinned public documentation build inputs')
