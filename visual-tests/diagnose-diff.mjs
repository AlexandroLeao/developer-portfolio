// Report pixel geometry only. No image data, DOM or private content leaves the runner.
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { basename, join } from 'node:path'
import { chromium } from 'playwright'

const dir = 'test-results/visual'
if (!existsSync(dir)) {
  console.log('No visual comparison output')
  process.exit(0)
}
const files = readdirSync(dir, { recursive: true }).map(String).filter(name => name.endsWith('-actual.png'))
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  for (const file of files) {
    const name = basename(file).replace(/-actual\.png$/, '.png')
    const expected = join('visual-tests/snapshots', name)
    if (!existsSync(expected)) continue
    const images = [expected, join(dir, file)].map(path => 'data:image/png;base64,' + readFileSync(path).toString('base64'))
    const stats = await page.evaluate(async sources => {
      const frames = await Promise.all(sources.map(async src => {
        const image = new Image()
        image.src = src
        await image.decode()
        const canvas = document.createElement('canvas')
        canvas.width = image.width
        canvas.height = image.height
        const ctx = canvas.getContext('2d')
        ctx.drawImage(image, 0, 0)
        return { width: image.width, height: image.height, pixels: ctx.getImageData(0, 0, image.width, image.height).data }
      }))
      const [a, b] = frames
      if (a.width !== b.width || a.height !== b.height) return { dimensionMismatch: true }
      let differing = 0, maxChannelDelta = 0, minX = a.width, minY = a.height, maxX = -1, maxY = -1
      const buckets = { delta1: 0, delta2to5: 0, delta6to15: 0, deltaAbove15: 0 }
      for (let i = 0; i < a.pixels.length; i += 4) {
        let delta = 0
        for (let j = 0; j < 4; j++) delta = Math.max(delta, Math.abs(a.pixels[i+j] - b.pixels[i+j]))
        if (!delta) continue
        differing++
        maxChannelDelta = Math.max(maxChannelDelta, delta)
        const x = (i / 4) % a.width, y = Math.floor(i / 4 / a.width)
        minX = Math.min(minX, x); minY = Math.min(minY, y); maxX = Math.max(maxX, x); maxY = Math.max(maxY, y)
        if (delta === 1) buckets.delta1++
        else if (delta <= 5) buckets.delta2to5++
        else if (delta <= 15) buckets.delta6to15++
        else buckets.deltaAbove15++
      }
      return { width: a.width, height: a.height, rawDifferingPixels: differing, maxChannelDelta, bounds: differing ? [minX,minY,maxX,maxY] : null, buckets }
    }, images)
    console.log('VISUAL_DIFF_STATS', JSON.stringify({ name, ...stats }))
  }
} finally {
  await browser.close()
}
