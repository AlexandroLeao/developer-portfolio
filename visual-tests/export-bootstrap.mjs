// Temporary bootstrap bridge: only the nine reviewed public-state candidates.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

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
writeFileSync(new URL('manifest.json', dir), JSON.stringify(manifest, null, 2) + '\n')
console.log('DP05_MANIFEST ' + JSON.stringify(manifest))
for (const { name } of manifest) {
  const data = readFileSync(new URL(name, dir)).toString('base64')
  for (let i = 0; i < data.length; i += 4096) console.log('DP05_PNG ' + name + ' ' + i + ' ' + data.slice(i, i + 4096))
}
