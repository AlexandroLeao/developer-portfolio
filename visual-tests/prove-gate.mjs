// Run only in a disposable canonical checkout after npm run build and a passing visual suite.
import { createHash } from 'node:crypto'
import { spawnSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync, renameSync, rmSync, readdirSync, mkdirSync } from 'node:fs'

const snapshot = 'visual-tests/snapshots/home-1440-light-pt.png'
const backup = snapshot + '.proof-backup'
const html = 'dist/index.html'
const original = readFileSync(html)
const png = readFileSync(snapshot)
const digest = bytes => createHash('sha256').update(bytes).digest('hex')
const expectedHash = digest(png)
const manifestHash = digest(readFileSync('visual-tests/snapshots/manifest.json'))
if (existsSync(backup)) throw Error('Unexpected proof backup')
const results = []
function run(label, expectedStatus, args = ['run', 'test:visual', '--', '--grep', 'home-1440-light-pt']) {
  const result = spawnSync('npm', args, { encoding: 'utf8', timeout: 90_000, env: process.env })
  if (result.error) throw result.error
  const output = result.stdout + result.stderr
  console.log(label + ': exit=' + result.status)
  if (result.status !== expectedStatus) throw Error(label + ' unexpected exit: ' + output)
  results.push({ label, exit: result.status })
  return output
}
try {
  const source = original.toString('utf8')
  if (!source.includes('</head>')) throw Error('Missing head')
  writeFileSync(html, source.replace('</head>', '<style>h1{transform:translateX(12px)!important}</style></head>'))
  const output = run('deliberate visual mutation', 1)
  if (!/toHaveScreenshot/.test(output) || !/pixel|Screenshot comparison failed/i.test(output)) throw Error('Failure was not a screenshot mismatch: ' + output)
  const classified = [...output.matchAll(/(\d+) pixels? \(ratio/g)].map(match => Number(match[1]))
  const maxDifferingPixels = Math.max(0, ...classified)
  if (maxDifferingPixels <= 10) throw Error('Mutation did not exceed the calibrated budget')
  results[results.length - 1].differingPixels = maxDifferingPixels
  console.log('Mutation classified differing pixels:', maxDifferingPixels)
  const files = readdirSync('test-results/visual', { recursive: true }).map(String)
  // Expected is the committed baseline; Playwright reports its path.
  if (!output.includes(snapshot) || digest(readFileSync(snapshot)) !== expectedHash) throw Error('Expected baseline not referenced or changed')
  for (const kind of ['actual', 'diff']) {
    if (!files.some(file => file.endsWith('-' + kind + '.png'))) throw Error('Missing ' + kind + ' image')
  }
  results[results.length - 1].diagnostics = ['expected', 'actual', 'diff']
  writeFileSync(html, original)
  run('recovery after mutation', 0)
  renameSync(snapshot, backup)
  // Bypass manifest preflight here to exercise Playwright itself; still forbid updates.
  const missing = run('missing baseline', 1, ['exec', '--', 'playwright', 'test', '--config', 'visual-tests/playwright.config.ts', '--update-snapshots=none', '--grep', 'home-1440-light-pt'])
  if (!/snapshot.*(?:does not exist|doesn't exist|missing)|(?:missing|no) snapshot/i.test(missing)) throw Error('Failure was not the expected missing snapshot: ' + missing)
  if (existsSync(snapshot)) throw Error('Comparison unexpectedly wrote a baseline')
  renameSync(backup, snapshot)
  run('recovery after missing baseline', 0)
} finally {
  writeFileSync(html, original)
  if (existsSync(backup)) {
    rmSync(snapshot, { force: true })
    renameSync(backup, snapshot)
  }
}
if (digest(readFileSync(snapshot)) !== expectedHash || digest(readFileSync(html)) !== digest(original) ||
    digest(readFileSync('visual-tests/snapshots/manifest.json')) !== manifestHash) throw Error('Proof did not restore inputs')
mkdirSync('test-results', { recursive: true })
writeFileSync('test-results/visual-proof.json', JSON.stringify({ results, expectedHash, manifestHash, restored: true }, null, 2) + '\n')
console.log('DP05 proof:', JSON.stringify({ results, restored: true }))
