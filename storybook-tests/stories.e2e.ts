import { expect, test, type Page } from '@playwright/test'

async function openStory(page: Page, id: string, locale = 'pt', theme = 'light') {
  await page.goto('/iframe.html?id=' + id + '&viewMode=story&globals=locale:' + locale + ';theme:' + theme)
  await expect(page.locator('#storybook-root')).not.toBeEmpty()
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
  await page.getByRole('button', { name: 'PT', exact: true }).click()
  await expect(page.getByRole('navigation', { name: 'Navegação principal' })).toBeVisible()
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
  await expect(dialog.getByRole('button', { name: 'Close contacts' })).toBeFocused()
  await expect(page.locator('body')).toHaveCSS('overflow', 'hidden')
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
