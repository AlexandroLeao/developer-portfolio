// Verify the exact inventory and hashes; write only by explicit request.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

if (process.platform !== 'linux' || process.arch !== 'x64' || process.version !== 'v24.22.3' ||
    !/^VERSION_ID="24\.04"$/m.test(readFileSync('/etc/os-release', 'utf8'))) {
  throw Error('Use canonical Ubuntu 24.04 x64 and Node 24.22.3 for visual tests')
}
if (process.argv.includes('--environment')) process.exit(0)

const expected = {
  'home-1440-light-pt.png': [1440, 900],
  'home-1440-dark-en.png': [1440, 900],
  'home-375-light-pt.png': [375, 812],
  'home-375-dark-en.png': [375, 812],
  'catalog-react.png': [1440, 900],
  'dialog-ami-108.png': [1024, 768],
  'dialog-adventure-files.png': [375, 812],
  'home-1024-light-pt.png': [1024, 768],
  'menu-375-dark-en.png': [375, 812],
}
const dir = new URL('./snapshots/', import.meta.url)
const names = readdirSync(dir).filter(name => name.endsWith('.png')).sort()
if (JSON.stringify(names) !== JSON.stringify(Object.keys(expected).sort())) throw Error('Unexpected snapshot inventory')
const manifest = []
for (const name of names) {
  const bytes = readFileSync(new URL(name, dir))
  if (bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') throw Error('Invalid PNG')
  const width = bytes.readUInt32BE(16)
  const height = bytes.readUInt32BE(20)
  if (width !== expected[name][0] || height !== expected[name][1]) throw Error('Unexpected dimensions')
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex')
  manifest.push({ name, width, height, bytes: bytes.length, sha256, blob })
}
const manifestPath = new URL('manifest.json', dir)
const json = JSON.stringify(manifest, null, 2) + '\n'
if (process.argv.includes('--write')) writeFileSync(manifestPath, json)
else if (readFileSync(manifestPath, 'utf8') !== json) throw Error('Snapshot manifest mismatch: review and update explicitly')
console.log('Verified snapshot inventory:', manifest.length, 'images,', manifest.reduce((total, entry) => total + entry.bytes, 0), 'bytes')
