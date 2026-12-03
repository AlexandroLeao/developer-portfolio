import assert from 'node:assert/strict'
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { projects } from '../../src/data/projects.ts'
import { experiences } from '../../src/data/experiences.ts'
import { certifications } from '../../src/data/certifications.ts'

const root = fileURLToPath(new URL('../../', import.meta.url))
const output = resolve(process.argv[2] ?? '../dp02-figma-continuation')
const read = (path) => readFile(resolve(root, path), 'utf8')
const css = await read('src/index.css')
const palette = {}
for (const [mode, rule] of [['Light', ':root'], ['Dark', ':root.dark']]) {
  const block = css.split(rule + ' {')[1]?.split('}')[0] ?? ''
  palette[mode] = Object.fromEntries([...block.matchAll(/--color-([\w-]+):\s*(#[\da-f]{6});/gi)]
    .map(([, role, color]) => [role, color]))
  assert.deepEqual(Object.keys(palette[mode]).sort(),
    ['background', 'border', 'primary', 'secondary', 'surface', 'text', 'text-muted'])
}

const colorBlock = (await read('src/components/ProjectStackChart.tsx')).match(/const stackColors[^\n]+\{([\s\S]+?)\n}/)?.[1]
assert.ok(colorBlock)
const chart = Object.fromEntries([...colorBlock.matchAll(/(?:'([^']+)'|(\w+)):\s*'(#[\da-f]{6})'/gi)]
  .map(([, quoted, unquoted, color]) => [quoted ?? unquoted, color]))
assert.equal(Object.keys(chart).length, 21)

const app = await read('src/App.tsx')
const catalogSource = app.slice(app.indexOf('const technologyCategories:'), app.indexOf('const translations ='))
const categoryList = [...catalogSource.matchAll(/title:\s*\{\s*pt: '([^']+)',\s*en: '([^']+)'/g)]
  .map(([, pt, en]) => ({ pt, en }))
assert.equal(categoryList.length, 7)
const frontendSource = catalogSource.split("id: 'backend'")[0]
const technologies = [...frontendSource.matchAll(/name: '([^']+)',\s*icon: '([^']+)'/g)]
  .map(([, name, icon]) => ({ name, icon }))
const [, reactPT, reactEN] = frontendSource.match(/id: 'react',[\s\S]*?description: \{\s*pt: '([^']+)',\s*en: '([^']+)'/)
assert.equal(technologies.length, 11)
const deviconCss = await read('src/styles/devicon-subset.css')
const glyphs = Object.fromEntries([...deviconCss.matchAll(/\.(devicon-[\w-]+):before\s*\{ content: "\\([\da-f]+)"/gi)]
  .map(([, id, code]) => [id, String.fromCodePoint(parseInt(code, 16))]))
const iconSource = await read('src/components/TechnologyIcon.tsx')
const iconAssets = Object.fromEntries(technologies.map(({ icon }) => {
  if (glyphs[icon]) return [icon, { glyph: glyphs[icon] }]
  const path = iconSource.match(new RegExp("'" + icon + "': '([^']+)'"))?.[1]
  assert.ok(path, icon)
  return [icon, { path }]
}))
const devicon = (await readFile(resolve(root, 'public/fonts/devicon-subset.woff2'))).toString('base64')

const fixtures = projects.slice(0, 2).map(({ id, name, year, description, image, technologies, stackFileCounts, stackSnapshot, details, liveUrl }) => ({
  id, name, year, description, image, technologies, stackFileCounts, stackSnapshot, details, hasDemo: Boolean(liveUrl),
}))
const { company, role, period, summary, contributions, skills } = experiences[0]
const { title, issuer, summary: certificationSummary } = certifications.find((entry) => entry.featured)
const paths = ['/images/hero-illustration-1024.webp', ...fixtures.map(({ image }) => image)]
const images = Object.fromEntries(await Promise.all(paths.map(async (path) => [
  path, (await readFile(resolve(root, 'public' + path))).toString('base64'),
])))
const checkpoint = JSON.parse(await read('docs/figma-plugin/checkpoint.json'))
const data = {
  checkpoint,
  palette, chart, categoryList, technologies, react: { pt: reactPT, en: reactEN }, projects: fixtures, experience: { company, role, period, summary, contributions, skills },
  certification: { title, issuer, summary: certificationSummary },
  source: 'a18645ebf12c3e7c9c2a6183f7314fc8e312b377',
}

await mkdir(output, { recursive: true })
await copyFile(new URL('manifest.json', import.meta.url), resolve(output, 'manifest.json'))
await copyFile(new URL('LUCIDE-LICENSE.txt', import.meta.url), resolve(output, 'LUCIDE-LICENSE.txt'))
await copyFile(resolve(root, 'public/fonts/DEVICON-LICENSE.txt'), resolve(output, 'DEVICON-LICENSE.txt'))
await writeFile(resolve(output, 'code.js'), 'const data = ' + JSON.stringify(data) + '\n' + await read('docs/figma-plugin/plugin.js'))
await writeFile(resolve(output, 'ui.html'), (await read('docs/figma-plugin/ui.html')).replace('/* EMBEDDED_IMAGES */', JSON.stringify({ images, devicon, iconAssets, palette })))
console.log(output)
