import { expect, test, type Locator } from '@playwright/test'

// Dispatch touch sequences in every configured browser, including those without CDP.
async function drag(panel: Locator, dx: number, dy: number) {
  await panel.evaluate((element, { dx, dy }) => {
    const touch = (clientX: number, clientY: number) => ({ identifier: 1, clientX, clientY })
    const send = (type: string, touches: ReturnType<typeof touch>[], changedTouches = touches) => {
      const event = new Event(type, { bubbles: true, cancelable: true })
      Object.defineProperties(event, { touches: { value: touches }, changedTouches: { value: changedTouches } })
      element.dispatchEvent(event)
    }
    const start = touch(180, 100)
    const end = touch(180 + dx, 100 + dy)
    send('touchstart', [start])
    send('touchmove', [end])
    send('touchend', [], [end])
  }, { dx, dy })
}

for (const [section, swipe] of [
  ['skills', 'technologies'],
  ['projects', 'projects'],
  ['experience', 'experience'],
] as const) {
  test(`mobile content swipe navigates ${swipe} only on deliberate horizontal drags`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const panel = page.locator(`[data-mobile-swipe="${swipe}"]`)
    const options = page.locator(`#${section} [data-mobile-selection-track] button`)
    await panel.scrollIntoViewIfNeeded()
    await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await drag(panel, 110, 0) // no wrap before first option
    await drag(panel, -25, 2)
    await drag(panel, -15, 130)
    await drag(panel, -90, 90)
    await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await drag(panel, -110, 8)
    await expect(options.nth(1)).toHaveAttribute('aria-pressed', 'true')
    if (swipe === 'projects') await expect(page.locator('#project-panel-adventure-files')).toBeVisible()
    if (swipe === 'experience') await expect(panel.getByRole('region')).toContainText(/realme/i)
    if (swipe === 'technologies') await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Back-End & Dados')
    await drag(panel, 110, -8)
    await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await options.last().click()
    await expect(options.last()).toHaveAttribute('aria-pressed', 'true')
    await drag(panel, -110, 0) // no wrap after last option
    await expect(options.last()).toHaveAttribute('aria-pressed', 'true')
    await options.first().click()
    await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await page.setViewportSize({ width: 1280, height: 900 })
    await drag(panel, -110, 0)
    await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await expect(panel).toHaveCSS('touch-action', 'auto')
  })
}

test('native mobile touch swipes change project but vertical scrolling does not', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Native touch injection uses Chromium CDP')
  await page.setViewportSize({ width: 375, height: 812 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const session = await page.context().newCDPSession(page)
  await session.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 })
  const card = page.locator('#project-panel-ami-108 article')
  await card.locator('h3').scrollIntoViewIfNeeded()
  const paragraph = card.locator('p').first()
  await paragraph.scrollIntoViewIfNeeded()
  const rect = await paragraph.boundingBox()
  if (!rect) throw new Error('Project description unavailable')
  const y = Math.max(160, Math.min(620, rect.y + rect.height / 2))
  const sendDrag = async (x: number, y: number, dx: number, dy: number) => {
    await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    for (let step = 1; step <= 8; step++) {
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchMove', touchPoints: [{ x: x + dx * step / 8, y: y + dy * step / 8 }],
      })
    }
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await sendDrag(270, y, -150, 0)
  await expect(page.locator('#project-option-adventure-files')).toHaveAttribute('aria-pressed', 'true')
  const next = page.locator('#project-panel-adventure-files article p').first()
  await next.scrollIntoViewIfNeeded()
  const nextRect = await next.boundingBox()
  if (!nextRect) throw new Error('Next project description unavailable')
  const nextY = Math.max(180, Math.min(650, nextRect.y + nextRect.height / 2))
  const before = await page.evaluate(() => window.scrollY)
  await sendDrag(185, nextY, 0, -130)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before + 10)
  await expect(page.locator('#project-option-adventure-files')).toHaveAttribute('aria-pressed', 'true')
  await session.detach()
})
