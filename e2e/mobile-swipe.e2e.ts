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
    if (swipe === 'technologies') await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Back-End')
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
    if (swipe !== 'projects') await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    else await expect(options.first()).toHaveAttribute('aria-pressed', 'true')
    await expect(panel).toHaveCSS('touch-action', 'auto')
  })
}
