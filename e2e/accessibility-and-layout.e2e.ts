import { expect, test } from '@playwright/test'

test('keeps focus inside the contact dialog and restores it on Escape', async ({ page }) => {
  await page.goto('/')

  const trigger = page.locator('[aria-labelledby="hero-title"]').getByRole('button', {
    name: 'Entrar em contato',
  })
  await trigger.focus()
  await page.keyboard.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'Vamos conversar?' })
  const closeButton = dialog.getByRole('button', { name: 'Fechar contatos' })
  const lastLink = dialog.getByRole('link', { name: /Iniciar conversa com Alexandro Leão no WhatsApp/ })

  await expect(dialog).toBeVisible()
  await expect(closeButton).toBeFocused()

  // Reverse tabbing from the first control wraps to the last contact link.
  await page.keyboard.press('Shift+Tab')
  await expect(lastLink).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
})

test('exposes correct contact and project links in Portuguese and English', async ({ page }) => {
  await page.goto('/')

  await page.locator('[aria-labelledby="hero-title"]').getByRole('button', {
    name: 'Entrar em contato',
  }).click()

  const dialog = page.getByRole('dialog', { name: 'Vamos conversar?' })
  await expect(dialog.getByRole('link', { name: /Enviar e-mail para Alexandro Leão/ }))
    .toHaveAttribute('href', 'mailto:alexmilhomes.aml@gmail.com')
  await expect(dialog.getByRole('link', { name: /Visitar o LinkedIn de Alexandro Leão/ }))
    .toHaveAttribute('href', 'https://www.linkedin.com/in/alexandroleao/')
  await expect(dialog.getByRole('link', { name: /Visitar o GitHub de Alexandro Leão/ }))
    .toHaveAttribute('href', 'https://github.com/AlexandroLeao')
  await expect(dialog.getByRole('link', { name: /Iniciar conversa com Alexandro Leão no WhatsApp/ }))
    .toHaveAttribute('href', 'https://wa.me/5591988930042')

  await dialog.getByRole('button', { name: 'Fechar contatos' }).click()
  await page.getByRole('button', { name: 'EN', exact: true }).click()

  await page.locator('[aria-labelledby="hero-title"]').getByRole('button', {
    name: 'Get in touch',
  }).click()

  const englishDialog = page.getByRole('dialog', { name: "Let's connect!" })
  await expect(englishDialog.getByRole('link', { name: /Send an email to Alexandro Leão/ }))
    .toHaveAttribute('href', 'mailto:alexmilhomes.aml@gmail.com')
  await expect(englishDialog.getByRole('link', { name: /Visit Alexandro Leão's GitHub profile/ }))
    .toHaveAttribute('target', '_blank')
  await expect(englishDialog.getByRole('link', { name: /Visit Alexandro Leão's GitHub profile/ }))
    .toHaveAttribute('rel', 'noopener noreferrer')

  await englishDialog.getByRole('button', { name: 'Close contacts' }).click()

  const project = page.locator('#project-adventure-files')
  await expect(project.getByRole('link', { name: /Adventure Files — GitHub/ }))
    .toHaveAttribute('href', 'https://github.com/AlexandroLeao/rpg-character-creator')
  await expect(project.getByRole('link', { name: /Adventure Files — Visit/ }))
    .toHaveAttribute('href', 'https://adventure-files-staging.vercel.app/')
})

test('opens and closes project details using only the keyboard', async ({ page }) => {
  await page.goto('/')

  const trigger = page.locator('#project-adventure-files').getByRole('button', {
    name: 'Detalhes',
  })
  await trigger.focus()
  await page.keyboard.press('Enter')

  const dialog = page.getByRole('dialog', { name: 'Adventure Files' })
  await expect(dialog).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(dialog).not.toBeVisible()
  await expect(trigger).toBeFocused()
})

test('respects reduced-motion preferences for animations and reveals', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  await expect(page.locator('.hero-mascot-base')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.hero-mascot-wave')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await expect(page.locator('.technology-card').first()).toHaveCSS('transition-duration', '0s')
  await expect(page.locator('[data-reveal-on-scroll]').first())
    .not.toHaveClass(/reveal-pending/)
})

test('prevents page-wide horizontal overflow at mobile, tablet and desktop widths', async ({ page }) => {
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')

    for (const section of ['#skills', '#projects', '#contact']) {
      await page.locator(section).scrollIntoViewIfNeeded()

      const dimensions = await page.evaluate(() => ({
        content: document.documentElement.scrollWidth,
        viewport: document.documentElement.clientWidth,
      }))

      expect(
        dimensions.content,
        `Page overflowed at ${width}px while viewing ${section}`,
      ).toBeLessThanOrEqual(dimensions.viewport + 1)
    }
  }
})


test('contains the expanded AMI-108 catalog and details on mobile and desktop in both languages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    for (const language of ['pt', 'en']) {
      if (language === 'en') {
        await page.getByRole('button', { name: 'EN', exact: true }).click()
        await page.getByRole('button', { name: 'Switch to dark mode' }).click()
      }
      const nav = page.getByRole('navigation', { name: language === 'pt' ? 'Áreas de tecnologia' : 'Technology areas' })
      for (const category of [
        language === 'pt' ? /Back-End & Dados/ : /Back-End & Data/,
        language === 'pt' ? /Inteligência Artificial/ : /Artificial Intelligence/,
        /Cloud & DevOps/,
        language === 'pt' ? /Qualidade & Testes/ : /Quality & Testing/,
        language === 'pt' ? /Engenharia & Ferramentas/ : /Engineering & Tools/,
        language === 'pt' ? 'Observabilidade' : 'Observability',
      ]) {
        await nav.getByRole('button', { name: category }).click()
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(overflow).toBeLessThanOrEqual(1)
      }
      await nav.getByRole('button', { name: language === 'pt' ? /Qualidade & Testes/ : /Quality & Testing/ }).click()
      for (const name of ['React Testing Library', 'axe-core', 'Lighthouse', 'Visual Regression', 'Performance Budgets']) {
        await page.getByRole('button', { name, exact: true }).click()
        await expect(page.locator('#technology-detail-panel')).toContainText(language === 'pt' ? 'Implementei' : 'Implemented')
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
      }
      await nav.getByRole('button', { name: language === 'pt' ? /Engenharia & Ferramentas/ : /Engineering & Tools/ }).click()
      for (const name of ['Vite', 'ESLint', 'Figma', 'Storybook', 'Design System']) {
        await page.getByRole('button', { name, exact: true }).click()
        await expect(page.locator('#technology-detail-panel')).toContainText(language === 'pt' ? 'Implementei' : 'Implemented')
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
      }
      await nav.getByRole('button', { name: language === 'pt' ? 'Observabilidade' : 'Observability' }).click()
      await page.getByRole('button', { name: 'OpenTelemetry', exact: true }).click()
      await expect(page.locator('#technology-detail-panel')).toContainText(language === 'pt' ? 'Laboratório validado' : 'Validated lab')
      if (width < 1024) await page.locator('#project-option-ami-108').click()
      await page.locator('#project-ami-108').getByRole('button', { name: language === 'pt' ? 'Detalhes' : 'Details', exact: true }).click()
      const dialog = page.getByRole('dialog', { name: 'AMI-108' })
      await expect(dialog.getByRole('heading', { name: language === 'pt' ? 'Laboratórios de engenharia' : 'Engineering labs' })).toBeVisible()
      await expect(dialog).toContainText('352')
      const dimensions = await dialog.evaluate(el => ({ content: el.scrollWidth, client: el.clientWidth, width: el.getBoundingClientRect().width }))
      expect(dimensions.content).toBeLessThanOrEqual(dimensions.client + 1)
      expect(dimensions.width).toBeLessThanOrEqual(width)
      await page.keyboard.press('Escape')
      await expect(dialog).not.toBeVisible()
    }
    // Restore the initial theme/language for the next viewport.
    await page.getByRole('button', { name: 'PT', exact: true }).click()
    await page.getByRole('button', { name: 'Ativar tema claro' }).click()
  }
})


const desktopProjects = [
  ['ami-108', 'AMI-108'],
  ['adventure-files', 'Adventure Files'],
  ['ideas-organizer', 'Ideas and Projects Organizer'],
  ['natsu-matsuri', 'Natsu Matsuri Project'],
] as const

for (const viewport of [{ width: 1024, height: 768 }, { width: 1280, height: 720 }, { width: 1440, height: 900 }]) {
  test(`fits every project details dialog at ${viewport.width}×${viewport.height} in both languages`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize(viewport)
    await page.goto('/')
    for (const language of ['pt', 'en']) {
      if (language === 'en') {
        await page.getByRole('button', { name: 'EN', exact: true }).click()
        await page.getByRole('button', { name: 'Switch to dark mode' }).click()
      }
      const next = page.getByRole('button', { name: language === 'pt' ? 'Próximos projetos' : 'Next projects' })
      for (const [id, name] of desktopProjects) {
        const trigger = page.locator('#project-' + id).getByRole('button', { name: language === 'pt' ? 'Detalhes' : 'Details', exact: true })
        // Rotate the desktop carousel until the target control is inside its track.
        for (let attempt = 0; attempt < desktopProjects.length; attempt++) {
          const inside = await trigger.evaluate(el => {
            const bounds = el.getBoundingClientRect()
            const track = el.closest('#projects-desktop-carousel')!.getBoundingClientRect()
            return bounds.left >= track.left - 1 && bounds.right <= track.right + 1
          })
          if (inside) break
          await next.click()
        }
        await trigger.click()
        const dialog = page.getByRole('dialog', { name })
        await expect(dialog).toBeVisible()
        await expect(dialog).not.toContainText(';')
        const dimensions = await dialog.evaluate(el => ({
          content: el.scrollHeight,
          client: el.clientHeight,
          width: el.scrollWidth,
          clientWidth: el.clientWidth,
        }))
        expect(dimensions.content, name + ' at ' + viewport.width + 'x' + viewport.height + ' ' + language).toBeLessThanOrEqual(dimensions.client + 1)
        expect(dimensions.width).toBeLessThanOrEqual(dimensions.clientWidth + 1)
        await page.keyboard.press('Escape')
        await expect(dialog).not.toBeVisible()
      }
    }
  })
}
