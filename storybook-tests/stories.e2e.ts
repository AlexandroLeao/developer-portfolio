import { expect, test, type Page } from '@playwright/test'

const storyMatrix = {
  certificationcard: ['no-verification', 'direct-verification', 'manual-verification'],
  contacticon: ['mail', 'message', 'github', 'linkedin'],
  contactmodal: ['closed', 'open'],
  experiencecard: ['first-experience', 'volunteer-experience'],
  experiencetimeline: ['timeline', 'mobile'],
  footer: ['footer-links', 'mobile'],
  header: ['navigation', 'mobile'],
  heromascot: ['interactive'],
  projectcard: ['ami-108', 'adventure-files'],
  projectdetailsdialog: ['ami-108', 'adventure-files'],
  projectstackchart: ['ami-108', 'adventure-files'],
  scrollprogress: ['scrollable'],
  technologyicon: ['concept', 'brand-vector', 'local-font'],
}

async function openStory(page: Page, id: string, locale = 'pt', theme = 'light') {
  const response = await page.goto(`/iframe.html?id=${id}&viewMode=story&globals=locale:${locale};theme:${theme}`)
  expect(response?.ok(), id).toBe(true)
  const root = page.locator('#storybook-root')
  // An image-only story can have an empty textContent while rendering correctly.
  await expect(root.locator(':scope > *').first()).toBeAttached()
  await expect(root).toBeVisible()
  await expect(page.locator('.sb-errordisplay')).toBeHidden()
  await expect(page.locator('html')).toHaveAttribute('lang', locale === 'pt' ? 'pt-BR' : 'en')
  if (theme === 'dark') await expect(page.locator('html')).toHaveClass(/dark/)
  else await expect(page.locator('html')).not.toHaveClass(/dark/)
}

test('mobile header opens, localizes and dismisses menu', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await openStory(page, 'portfolio-header--mobile', 'en', 'dark')
  const menu = page.getByRole('button', { name: 'Open navigation menu' })
  await menu.click()
  await expect(page.getByRole('link', { name: 'Projects', exact: true })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await menu.click()
  await page.getByRole('main').click({ position: { x: 20, y: 700 } })
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('button', { name: 'PT', exact: true }).click()
  await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
})

test('AMI-108 details are native and fit compact desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 })
  await openStory(page, 'portfolio-projectdetailsdialog--ami-108')
  const trigger = page.getByRole('button', { name: 'Detalhes', exact: true })
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('Laboratórios de engenharia', { exact: true })).toBeVisible()
  const box = await dialog.boundingBox()
  expect(box?.height).toBeLessThanOrEqual(752)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
})

test('Adventure Files mobile detail scrolls with reachable close', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await openStory(page, 'portfolio-projectdetailsdialog--adventure-files', 'en', 'dark')
  await page.getByRole('button', { name: 'Details', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const scroll = await dialog.evaluate((node) => { node.scrollTop = node.scrollHeight; return node.scrollTop })
  expect(scroll).toBeGreaterThan(0)
  const close = dialog.getByRole('button', { name: 'Close details' })
  await expect(close).toBeInViewport()
  await close.click()
  await expect(dialog).not.toBeVisible()
})

test('contact dialog restores focus and body scroll lock', async ({ page }) => {
  await openStory(page, 'portfolio-contactmodal--closed', 'en')
  const opener = page.getByRole('button', { name: 'Open contacts' })
  await opener.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const close = dialog.getByRole('button', { name: 'Close contacts' })
  await expect(close).toBeFocused()
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
  await page.keyboard.press('Shift+Tab')
  await expect(dialog.getByRole('link').last()).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(close).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(opener).toBeFocused()
  await expect(page.locator('body')).not.toHaveCSS('overflow', 'hidden')
})

test('mascot responds and loads its real image', async ({ page }) => {
  await openStory(page, 'portfolio-heromascot--interactive', 'en', 'dark')
  const mascot = page.getByRole('button', { name: 'Poke Alexandro character' })
  await expect(mascot.locator('img').first()).toBeVisible()
  await expect.poll(() => mascot.locator('img').first().evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true)
  await mascot.click()
  await expect(mascot).toHaveAttribute('data-poked', 'true')
  await expect(mascot).toHaveAttribute('data-poked', 'false')
})

test('experience timeline changes the selected milestone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await openStory(page, 'portfolio-experiencetimeline--mobile', 'en')
  const buttons = page.getByRole('navigation').getByRole('button')
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'true')
  await buttons.nth(1).click()
  await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true')
  await expect(buttons.first()).toHaveAttribute('aria-pressed', 'false')
})

test('synthetic certification opens and closes without real credential data', async ({ page }) => {
  await openStory(page, 'portfolio-certificationcard--manual-verification', 'en')
  await page.getByRole('button', { name: 'View details' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const code = 'STORYBOOK-DEMO-NOT-A-CREDENTIAL'
  await expect(dialog.getByText(code, { exact: true })).toBeVisible()
  await page.context().grantPermissions(['clipboard-read', 'clipboard-write'])
  await dialog.getByRole('button', { name: 'Copy code' }).click()
  await expect(dialog.getByRole('status')).toHaveText('Code copied!')
  await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe(code)
  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
})

test('scroll progress responds to document scroll', async ({ page }) => {
  await openStory(page, 'portfolio-scrollprogress--scrollable', 'en')
  const progress = page.getByRole('progressbar')
  await expect(progress).toHaveAttribute('aria-valuenow', '0')
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect(progress).toHaveAttribute('aria-valuenow', '100')
})

test('the manager applies globals and discards local story state on navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1800, height: 900 })
  await page.goto('/?path=/story/portfolio-header--navigation')
  const sidebar = page.getByRole('navigation', { name: 'Stories' })
  const preview = page.frameLocator('#storybook-preview-iframe')
  const root = preview.locator('html')
  await expect(preview.getByRole('link', { name: 'Projetos', exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Interface language PT-BR' }).click()
  await page.getByRole('option', { name: 'EN', exact: true }).click()
  await page.getByRole('button', { name: 'Portfolio theme light' }).click()
  await page.getByRole('option', { name: 'dark', exact: true }).click()
  await expect(root).toHaveAttribute('lang', 'en')
  await expect(root).toHaveClass(/\bdark\b/)

  const viewport = page.getByRole('button', { name: 'Viewport size' })
  for (const width of [375, 1024, 1440]) {
    await viewport.click()
    await page.getByRole('option', { name: new RegExp(`· ${width} ×`) }).click()
    await expect.poll(() => root.evaluate(() => window.innerWidth)).toBe(width)
  }
  await preview.getByRole('button', { name: 'Switch to light mode' }).click()
  await preview.getByRole('button', { name: 'PT', exact: true }).click()
  await expect(root).not.toHaveClass(/\bdark\b/)
  await expect(root).toHaveAttribute('lang', 'pt-BR')
  await root.evaluate(() => window.scrollTo(0, 550))
  await expect(preview.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow', '0')

  await sidebar.getByRole('button', { name: 'Expand ContactModal', exact: true }).click()
  await sidebar.getByRole('row', { name: 'Closed', exact: true }).and(sidebar.locator('[data-item-id="portfolio-contactmodal--closed"]')).click()
  await expect(root).toHaveClass(/\bdark\b/)
  await expect(root).toHaveAttribute('lang', 'en')
  expect(await root.evaluate(() => ({
    preferences: [localStorage.getItem('portfolio-theme'), localStorage.getItem('portfolio-language')],
    scroll: window.scrollY,
  }))).toEqual({ preferences: ['dark', 'en'], scroll: 0 })
  await preview.getByRole('button', { name: 'Open contacts' }).click()
  await expect(preview.locator('body')).toHaveCSS('overflow', 'hidden')

  await sidebar.getByRole('button', { name: 'Expand ScrollProgress', exact: true }).click()
  await sidebar.getByRole('row', { name: 'Scrollable', exact: true }).and(sidebar.locator('[data-item-id="portfolio-scrollprogress--scrollable"]')).click()
  await expect(preview.getByRole('dialog')).toHaveCount(0)
  await expect(preview.locator('body')).not.toHaveCSS('overflow', 'hidden')
  await expect(preview.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
})

test('Docs render usage and expose working icon controls', async ({ page }) => {
  await page.goto('/?path=/story/portfolio-contacticon--mail')
  const sidebar = page.getByRole('navigation', { name: 'Stories' })
  const preview = page.frameLocator('#storybook-preview-iframe')
  await sidebar.getByRole('row', { name: 'Docs', exact: true }).and(sidebar.locator('[data-item-id="portfolio-contacticon--docs"]')).click()
  await expect(preview.getByRole('heading', { name: 'ContactIcon', exact: true })).toBeVisible()
  await expect(preview.getByText('Icon width and height in CSS pixels.', { exact: true })).toBeVisible()
  await preview.getByRole('combobox', { name: 'icon' }).selectOption('github')
  const primary = preview.locator('#story--portfolio-contacticon--mail--primary')
  await expect(primary.getByText('github', { exact: true })).toBeVisible()
  await expect(primary.locator('svg')).toHaveAttribute('viewBox', '0 0 24 24')
  await expect(preview.getByRole('link', { name: 'Open canvas in new tab' }).first()).toHaveAttribute('href', /portfolio-contacticon--mail/)
})

test('every indexed story renders with no local asset errors', async ({ page, request }) => {
  test.setTimeout(120_000)
  const response = await request.get('/index.json')
  expect(response.ok()).toBe(true)
  const index = await response.json() as { entries: Record<string, { type: string }> }
  const expectedIds = Object.entries(storyMatrix).flatMap(([component, stories]) =>
    stories.map((story) => `portfolio-${component}--${story}`),
  )
  const ids = Object.keys(index.entries).filter((id) => index.entries[id].type === 'story')
  const docs = Object.keys(index.entries).filter((id) => index.entries[id].type === 'docs')
  expect(ids.sort()).toEqual(expectedIds.sort())
  expect(docs.sort()).toEqual(Object.keys(storyMatrix).map((component) => `portfolio-${component}--docs`).sort())
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()) })
  page.on('request', (resource) => {
    if (/^https?:/.test(resource.url()) && !resource.url().startsWith('http://127.0.0.1:6007/')) {
      errors.push(`Unexpected external request ${resource.url()}`)
    }
  })
  page.on('requestfailed', (resource) => errors.push(`${resource.url()} ${resource.failure()?.errorText}`))
  page.on('response', (resource) => {
    if (resource.url().startsWith('http://127.0.0.1:6007/') && resource.status() >= 400) errors.push(resource.status() + ' ' + resource.url())
  })
  for (const id of ids) {
    await test.step(id, async () => {
      await openStory(page, id, 'en', 'dark')
      await page.evaluate(async () => { await document.fonts.ready })
      await expect(page.locator('.sb-errordisplay')).toBeHidden()
      expect(errors).toEqual([])
    })
  }
})

test('the local technology icon renders its Devicon glyph', async ({ page }) => {
  await openStory(page, 'portfolio-technologyicon--local-font')
  const icon = page.locator('i.technology-icon')
  await expect(icon).toBeVisible()
  const font = await icon.evaluate(async (node) => {
    await document.fonts.ready
    const glyph = getComputedStyle(node, '::before')
    return {
      content: glyph.content,
      loaded: [...document.fonts].some((face) => face.family === 'devicon' && face.status === 'loaded'),
    }
  })
  expect(font.content).toMatch(/^"[\uE000-\uF8FF]"$/)
  expect(font.loaded).toBe(true)
})
