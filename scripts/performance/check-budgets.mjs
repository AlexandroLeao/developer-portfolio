import { readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { gzipSync } from 'node:zlib'

const budgets = JSON.parse(readFileSync(new URL('./budgets.json', import.meta.url), 'utf8'))
const build = resolve(process.argv[2] ?? 'dist')

function checkLimit(label, size, limit) {
  const message = `${label}: ${size} bytes (limit ${limit} bytes)`
  if (size > limit) {
    console.error(`FAIL ${message}`)
    process.exitCode = 1
  } else {
    console.log(`PASS ${message}`)
  }
}

for (const { resource, directory, pattern, maxBytes, maxGzipBytes } of budgets) {
  const scope = join(build, directory)
  const matcher = new RegExp(pattern)
  const files = readdirSync(scope, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile() && matcher.test(entry.name))
  if (files.length === 0) {
    console.error(`FAIL ${resource}: no matching files in ${scope}`)
    process.exitCode = 1
    continue
  }

  const contents = files.map(file => readFileSync(join(file.parentPath, file.name)))
  const rawBytes = contents.reduce((sum, bytes) => sum + bytes.length, 0)
  checkLimit(`${resource} (${files.length} files)`, rawBytes, maxBytes)
  if (maxGzipBytes !== undefined) {
    const gzipBytes = contents.reduce((sum, bytes) => sum + gzipSync(bytes, { level: 9 }).length, 0)
    checkLimit(`${resource} (gzip level 9)`, gzipBytes, maxGzipBytes)
  }
}
