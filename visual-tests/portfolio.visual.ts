import { test, expect, type Page } from '@playwright/test'

const scenarios = [
  { id: 'home-1440-light-pt', width: 1440, height: 900, theme: 'light', language: 'pt', state: 'hero' },
  { id: 'home-1440-dark-en', width: 1440, height: 900, theme: 'dark', language: 'en', state: 'hero' },
  { id: 'home-375-light-pt', width: 375, height: 812, theme: 'light', language: 'pt', state: 'hero' },
  { id: 'home-375-dark-en', width: 375, height: 812, theme: 'dark', language: 'en', state: 'hero' },
  { id: 'catalog-react', width: 1440, height: 900, theme: 'light', language: 'pt', state: 'catalog' },
  { id: 'dialog-ami-108', width: 1024, height: 768, theme: 'light', language: 'pt', state: 'ami-108' },
  { id: 'dialog-adventure-files', width: 375, height: 812, theme: 'dark', language: 'en', state: 'adventure-files' },
  { id: 'home-1024-light-pt', width: 1024, height: 768, theme: 'light', language: 'pt', state: 'hero' },
  { id: 'menu-375-dark-en', width: 375, height: 812, theme: 'dark', language: 'en', state: 'menu' },
] as const

async function ready(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready
    const visible = Array.from(document.images).filter(image => {
      const box = image.getBoundingClientRect()
      return box.width && box.height && box.bottom > 0 && box.top < innerHeight &&
        box.right > 0 && box.left < innerWidth
    })
    await Promise.all(visible.map(image => image.decode()))
  })
}

for (const scenario of scenarios) {
  test.describe(scenario.id, () => {
    test.use({
      viewport: { width: scenario.width, height: scenario.height },
      locale: scenario.language === 'pt' ? 'pt-BR' : 'en-US',
      colorScheme: scenario.theme,
      hasTouch: scenario.width === 375,
    })

    test('matches approved production rendering', async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', error => errors.push(error.message))
      page.on('response', response => {
        if (response.url().startsWith('http://127.0.0.1:4175/') && response.status() >= 400) {
          errors.push(String(response.status()) + ' ' + new URL(response.url()).pathname)
        }
      })
      await page.addInitScript(({ theme, language }) => {
        localStorage.setItem('portfolio-theme', theme)
        localStorage.setItem('portfolio-language', language)
      }, { theme: scenario.theme, language: scenario.language })
      await page.goto('/', { waitUntil: 'load' })
      await expect(page.getByRole('heading', { level: 1, name: 'Alexandro Leão' })).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('lang', scenario.language === 'pt' ? 'pt-BR' : 'en')
      if (scenario.theme === 'dark') await expect(page.locator('html')).toHaveClass(/\bdark\b/)
      else await expect(page.locator('html')).not.toHaveClass(/\bdark\b/)

      if (scenario.state === 'catalog') {
        const react = page.locator('#skills').getByRole('button', { name: 'React', exact: true })
        await react.click()
        await expect(react).toHaveAttribute('aria-pressed', 'true')
        await page.locator('#skills').evaluate(section => section.scrollIntoView({ behavior: 'instant' }))
        await expect(react).toBeInViewport()
      } else if (scenario.state === 'menu') {
        await page.getByRole('button', { name: 'Open navigation menu' }).click()
        await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true')
        await expect(page.locator('#mobile-navigation')).toBeVisible()
      } else if (scenario.state === 'ami-108' || scenario.state === 'adventure-files') {
        const id = scenario.state
        if (scenario.width === 375) {
          const option = page.locator('#project-option-' + id)
          await option.click()
          await expect(option).toHaveAttribute('aria-pressed', 'true')
        }
        await page.locator('#project-' + id).getByRole('button', {
          name: scenario.language === 'pt' ? 'Detalhes' : 'Details', exact: true,
        }).click()
        const dialog = page.getByRole('dialog', { name: id === 'ami-108' ? 'AMI-108' : 'Adventure Files' })
        await expect(dialog).toBeVisible()
        await expect(dialog.getByRole('button', { name: scenario.language === 'pt' ? 'Fechar detalhes' : 'Close details' })).toBeVisible()
        if (id === 'ami-108') {
          expect(await dialog.evaluate(element => element.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1)
          expect((await dialog.boundingBox())?.height).toBeLessThanOrEqual(752)
        }
      } else {
        await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
      }

      await page.mouse.move(-1, -1)
      await ready(page)
      expect(errors).toEqual([])
      // Ten classified pixels observed twice on this state; all other states remain exact.
      // Color threshold is still zero. See the DP-05 evidence for calibration and limits.
      await expect(page).toHaveScreenshot(scenario.id + '.png', {
        fullPage: false,
        maxDiffPixels: scenario.id === 'home-1440-light-pt' ? 10 : 0,
      })
      expect(errors).toEqual([])
    })
  })
}
