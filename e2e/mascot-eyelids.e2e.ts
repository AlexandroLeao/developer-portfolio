import { expect, test } from '@playwright/test'

test('mascot eyelids cover the pupils without stray dark fragments in either eye', async ({ page }) => {
  await page.goto('/')
  const result = await page.evaluate(async () => {
    // Vite serves the actual production drawing module in the browser test.
    const path = '/src/utils/mascotEyes.ts'
    const { createMascotEyes } = await import(path)
    const base = new Image()
    base.src = '/images/hero-illustration-640.webp'
    await base.decode()
    const canvas = document.createElement('canvas')
    const render = createMascotEyes(base, canvas)
    if (!render) throw new Error('Eye renderer unavailable')
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Canvas unavailable')
    const pixel = (x: number, y: number) => Array.from(ctx.getImageData(x, y, 1, 1).data)
    render(5, 0, 'blink')
    const closed = [pixel(41, 24), pixel(120, 24), pixel(41, 49), pixel(120, 49)]
    const outside = [pixel(0, 0), pixel(79, 34)]
    render(0, 0, 'half')
    const upper = [pixel(41, 24), pixel(120, 24)]
    const lower = [pixel(41, 43), pixel(120, 43)]
    render(0, 0, 'open')
    const neutralHidden = canvas.hidden
    render(4, 0, 'open')
    return { closed, outside, upper, lower, neutralHidden, gazeVisible: !canvas.hidden }
  })
  for (const [r, g, b, a] of [...result.closed, ...result.upper]) {
    expect(a).toBeGreaterThan(245)
    expect(r).toBeGreaterThan(160)
    expect(g).toBeGreaterThan(90)
    expect(r).toBeGreaterThan(b)
  }
  for (const [r, g, b, a] of result.lower) {
    expect(a).toBeGreaterThan(245)
    expect(Math.max(r, g, b)).toBeLessThan(120)
  }
  for (const pixel of result.outside) expect(pixel[3]).toBe(0)
  expect(result.neutralHidden).toBe(true)
  expect(result.gazeVisible).toBe(true)
})
