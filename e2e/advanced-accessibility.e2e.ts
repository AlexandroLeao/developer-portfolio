import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']

async function start(page: Page, language: 'pt' | 'en', theme: 'light' | 'dark') {
  await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: theme })
  await page.addInitScript(({ language, theme }) => {
    localStorage.setItem('portfolio-language', language)
    localStorage.setItem('portfolio-theme', theme)
  }, { language, theme })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', language === 'pt' ? 'pt-BR' : 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1)
  if (theme === 'dark') await expect(page.locator('html')).toHaveClass(/\bdark\b/)
  else await expect(page.locator('html')).not.toHaveClass(/\bdark\b/)
  await page.evaluate(() => document.fonts.ready)
}

async function audit(page: Page, scenario: string, within?: string) {
  let builder = new AxeBuilder({ page }).withTags(tags)
  if (within) builder = builder.include(within)
  const result = await builder.analyze()
  // Never log node HTML, accessible names, URLs, or certificate/contact values.
  const findings = result.violations.map(rule => ({ id: rule.id, impact: rule.impact, count: rule.nodes.length }))
  console.log('DP06_AXE', JSON.stringify({
    scenario, violations: findings, incomplete: result.incomplete.map(rule => ({ id: rule.id, count: rule.nodes.length })),
    passedRules: result.passes.length,
  }))
  expect(findings, scenario + ' axe rule findings').toEqual([])
}

async function noPageOverflow(page: Page, label: string) {
  const excess = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(excess, label).toBeLessThanOrEqual(1)
}

for (const locale of ['pt', 'en'] as const) {
  const openMenu = locale === 'pt' ? 'Abrir menu de navegação' : 'Open navigation menu'
  const closeMenu = locale === 'pt' ? 'Fechar menu de navegação' : 'Close navigation menu'
  const contact = locale === 'pt' ? 'Entrar em contato' : 'Get in touch'
  const closeContact = locale === 'pt' ? 'Fechar contatos' : 'Close contacts'
  const details = locale === 'pt' ? 'Detalhes' : 'Details'

  test('DP06 mobile dark menu axe and Escape focus — ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await start(page, locale, 'dark')
    const toggle = page.getByRole('button', { name: openMenu })
    await toggle.focus()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('button', { name: closeMenu })).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Tab')
    await expect(page.locator('#mobile-navigation a').first()).toBeFocused()
    await audit(page, locale + ' mobile dark menu')
    await page.keyboard.press('Escape')
    await expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await expect(toggle).toBeFocused()
  })

  test('DP06 reflow at 320 CSS px — ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 })
    await start(page, locale, 'light')
    for (const section of ['#home', '#skills', '#projects', '#experience', '#certifications', '#contact']) {
      await page.locator(section).scrollIntoViewIfNeeded()
      await noPageOverflow(page, locale + ' ' + section)
    }
    await page.locator('[aria-labelledby="hero-title"]').getByRole('button', { name: contact }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    const dimensions = await dialog.evaluate(el => ({ scroll: el.scrollWidth, client: el.clientWidth, width: el.getBoundingClientRect().width }))
    expect(dimensions.scroll - dimensions.client).toBeLessThanOrEqual(1)
    expect(dimensions.width).toBeLessThanOrEqual(320)
    await dialog.getByRole('button', { name: closeContact }).click()
    await expect(dialog).not.toBeVisible()
  })

  test('DP06 text spacing override — ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await start(page, locale, 'dark')
    await page.addStyleTag({ content: '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }' })
    for (const section of ['#skills', '#projects', '#experience', '#certifications', '#contact']) {
      await page.locator(section).scrollIntoViewIfNeeded()
      await noPageOverflow(page, locale + ' spacing ' + section)
    }
    await page.locator('#project-option-ami-108').click()
    await page.locator('#project-ami-108').getByRole('button', { name: details, exact: true }).click()
    const dialog = page.getByRole('dialog', { name: 'AMI-108' })
    await expect(dialog).toBeVisible()
    const overflow = await dialog.evaluate(el => el.scrollWidth - el.clientWidth)
    expect(overflow).toBeLessThanOrEqual(1)
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
  })

  test('DP06 dark contact dialog accessibility and background isolation — ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await start(page, locale, 'dark')
    const trigger = page.locator('[aria-labelledby="hero-title"]').getByRole('button', { name: contact })
    const triggerElement = await trigger.elementHandle()
    await trigger.focus()
    await page.keyboard.press('Enter')
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('button', { name: closeContact })).toBeFocused()
    await audit(page, locale + ' dark mobile contact dialog', '[role="dialog"]')
    // Modal must prevent programmatic focus of the inactive background as well as Tab escape.
    await triggerElement.evaluate(el => el.focus())
    expect(await triggerElement.evaluate(el => Boolean(el.closest('[inert]')))).toBe(true)
    expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true)
    await page.keyboard.press('Escape')
    await expect(dialog).not.toBeVisible()
    await expect(trigger).toBeFocused()
    expect(await trigger.evaluate(el => Boolean(el.closest('[inert]')))).toBe(false)
  })
}

test('DP06 semantic landmarks and sampled minimum target sizes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await start(page, 'pt', 'light')
  await expect(page.getByRole('banner')).toHaveCount(1)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('contentinfo')).toHaveCount(1)
  const controls = [
    page.getByRole('button', { name: 'PT', exact: true }),
    page.getByRole('button', { name: 'EN', exact: true }),
    page.getByRole('button', { name: 'Ativar tema escuro' }),
    page.getByRole('button', { name: 'Abrir menu de navegação' }),
  ]
  for (const control of controls) {
    const box = await control.boundingBox()
    expect(box).not.toBeNull()
    expect(box!.width).toBeGreaterThanOrEqual(24)
    expect(box!.height).toBeGreaterThanOrEqual(24)
  }
})

for (const language of ['pt', 'en'] as const) {
  test('DP06 keyboard bypass and visible focus — ' + language, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await start(page, language, 'light')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: language === 'pt' ? 'Pular para o conteúdo principal' : 'Skip to main content' })
    await expect(skip).toBeFocused()
    await expect(skip).toBeInViewport()
    await expect(skip).toHaveCSS('outline-style', 'solid')
    await page.keyboard.press('Enter')
    await expect(page.getByRole('main')).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(page.locator('[aria-labelledby="hero-title"]').getByRole('button', { name: language === 'pt' ? 'Entrar em contato' : 'Get in touch' })).toBeFocused()
  })
}

test('DP06 reverse keyboard navigation clears the fixed header', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await start(page, 'pt', 'light')
  await page.locator('#contact button').focus()
  const banner = page.getByRole('banner')
  const sampledSections = new Set<string>()

  // Begin in the lower page and traverse actual keyboard focus through the filters.
  for (let step = 0; step < 60; step++) {
    await page.keyboard.press('Shift+Tab')
    const header = await banner.boundingBox()
    expect(header).not.toBeNull()
    const control = await page.evaluate(() => {
      const focused = document.activeElement
      const section = focused?.closest('main > section')?.id
      const rect = focused?.getBoundingClientRect()
      return { section, bottom: rect?.bottom ?? 0, visible: focused?.matches(':focus-visible') }
    })
    if (!control.section) continue
    sampledSections.add(control.section)
    expect(control.visible, control.section).toBe(true)
    expect(control.bottom, control.section).toBeGreaterThan(header!.y + header!.height)
    if (control.section === 'skills') break
  }

  expect([...sampledSections]).toEqual(expect.arrayContaining(['certifications', 'skills']))
})

test('DP06 mobile disclosure keeps focused links reachable in a short viewport', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 320 })
  await start(page, 'pt', 'dark')
  const toggle = page.locator('[aria-controls="mobile-navigation"]')
  await toggle.focus()
  await page.keyboard.press('Enter')
  const links = await page.locator('#mobile-navigation a').all()
  expect(links.length).toBeGreaterThan(0)

  for (const link of links) {
    await page.keyboard.press('Tab')
    await expect(link).toBeFocused()
    await expect(link).toBeInViewport({ ratio: 0.9 })
  }

  await page.keyboard.press('Tab')
  const nextControl = page.locator('[aria-labelledby="hero-title"]').getByRole('button', { name: 'Entrar em contato' })
  await expect(nextControl).toBeFocused()
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.keyboard.press('Escape')
  await expect(nextControl).toBeFocused()
})

test('DP06 dark language selection has a distinct visible indicator', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await start(page, 'pt', 'dark')
  await page.emulateMedia({ colorScheme: 'light' })
  const portuguese = page.getByRole('button', { name: 'PT', exact: true })
  const english = page.getByRole('button', { name: 'EN', exact: true })
  // The contrasting inset ring distinguishes selection from the separate focus outline.
  const selectedRing = /(?=.*rgb\(81, 199, 184\))(?=.*0px 0px 0px 2px)(?=.*inset)/
  await expect(portuguese).toHaveCSS('box-shadow', selectedRing)
  await expect(english).not.toHaveCSS('box-shadow', selectedRing)
  await english.click()
  await expect(english).toHaveAttribute('aria-pressed', 'true')
  await expect(english).toHaveCSS('box-shadow', selectedRing)
  await expect(portuguese).not.toHaveCSS('box-shadow', selectedRing)
})
