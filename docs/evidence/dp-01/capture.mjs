import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.DP01_BASE_URL ?? 'http://127.0.0.1:4173'
const browser = await chromium.launch()
console.log('Chromium', browser.version())

try {
  for (const [width, height, theme, language] of [
    [1440, 900, 'light', 'pt'],
    [1440, 900, 'dark', 'en'],
    [375, 812, 'light', 'pt'],
    [375, 812, 'dark', 'en'],
    [1024, 768, 'light', 'pt'],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
      hasTouch: width === 375,
    })
    await context.addInitScript(({ theme, language }) => {
      localStorage.setItem('portfolio-theme', theme)
      localStorage.setItem('portfolio-language', language)
    }, { theme, language })

    const page = await context.newPage()
    await page.goto(baseURL, { waitUntil: 'load' })
    await page.locator('h1').waitFor()
    assert.equal(await page.locator('html').getAttribute('lang'), language === 'pt' ? 'pt-BR' : 'en')
    assert.equal(await page.locator('html').evaluate((html) => html.classList.contains('dark')), theme === 'dark')

    async function capture(name) {
      await page.evaluate(async () => {
        await document.fonts.ready
        const visibleImages = [...document.images].filter((image) => {
          const box = image.getBoundingClientRect()
          return box.width && box.height && box.bottom > 0 && box.top < innerHeight &&
            box.right > 0 && box.left < innerWidth
        })
        await Promise.all(visibleImages.map((image) => image.decode()))
      })
      await page.screenshot({
        path: new URL(name + '.png', import.meta.url).pathname,
        animations: 'disabled',
      })
    }

    if (width !== 1024) await capture(`home-${width}-${theme}-${language}`)
    if (width === 1440 && language === 'pt') {
      const react = page.locator('#skills').getByRole('button', { name: 'React', exact: true })
      await react.click()
      assert.equal(await react.getAttribute('aria-pressed'), 'true')
      await page.mouse.move(0, 0)
      await page.locator('#skills').evaluate((section) => section.scrollIntoView())
      await capture('catalog-react')
    }

    const project = width === 1024 ? ['ami-108', 'AMI-108']
      : width === 375 && language === 'en' ? ['adventure-files', 'Adventure Files'] : null

    if (project) {
      const [id, title] = project
      if (width === 375) await page.locator('#project-option-' + id).click()
      await page.locator('#project-' + id).getByRole('button', {
        name: language === 'pt' ? 'Detalhes' : 'Details', exact: true,
      }).click()
      const dialog = page.getByRole('dialog', { name: title })
      await dialog.waitFor()
      if (width === 1024) {
        assert.ok(await dialog.evaluate((element) => element.scrollHeight - element.clientHeight <= 1))
      }
      await page.mouse.move(0, 0)
      await capture('dialog-' + id)
    }

    await context.close()
  }
} finally {
  await browser.close()
}
