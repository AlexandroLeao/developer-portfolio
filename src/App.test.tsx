import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Developer Portfolio', () => {
  it('contains the hero glow further without changing the illustration', () => {
    render(<App />)
    expect(screen.getByTestId('hero-glow')).toHaveClass(
      'inset-x-[13%]',
      'inset-y-[13%]',
      'bg-[#235d59]/35',
      'blur-[55px]',
      'dark:block',
    )
    expect(screen.getByTestId('hero-mascot')).toBeInTheDocument()
  })

  it('uses consistent section typography across the portfolio', () => {
    const { container } = render(<App />)
    for (const id of ['about', 'skills', 'projects', 'experience', 'certifications', 'contact']) {
      const heading = container.querySelector('#' + id + '-title')
      expect(heading).toHaveClass('text-4xl', 'sm:text-5xl')
      expect(heading?.previousElementSibling).toHaveClass('mb-4', 'text-xs')
    }

    const skills = container.querySelector('#skills')!
    const intro = skills.querySelector('h2 + div + p')
    expect(intro).toHaveClass('text-base', 'sm:text-lg', 'leading-8')

    const categoryHeading = screen.getByRole('heading', { name: 'Front-End' })
    expect(categoryHeading).toHaveClass('text-xl', 'sm:text-2xl')
  })

  it('uses a concise About eyebrow and hover lift on hero actions', async () => {
    const user = userEvent.setup()
    render(<App />)

    const about = screen.getByRole('region', { name: 'Sobre mim.' })
    expect(within(about).getByText('O QUE ME MOVE')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'Entrar em contato' })[0]).toHaveClass('cta-hover-lift')
    expect(screen.getByRole('link', { name: 'Baixar currículo em PDF' })).toHaveClass('cta-hover-lift')

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByText('WHAT DRIVES ME')).toBeInTheDocument()
  })

  it('shows the About heading without repeated role and education labels', () => {
    render(<App />)
    const about = screen.getByRole('region', { name: 'Sobre mim.' })

    expect(within(about).getByRole('heading', { name: 'Sobre mim.' })).toBeInTheDocument()
    expect(within(about).queryByText('Desenvolvedor de Software')).not.toBeInTheDocument()
    expect(within(about).queryByText('Formado em Análise e Desenvolvimento de Sistemas')).not.toBeInTheDocument()
  })

  it('shows the same three featured qualifications on mobile and desktop', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const grid = container.querySelector<HTMLElement>('#certification-results')!

    expect(grid).toHaveClass('sm:grid-cols-2', 'lg:grid-cols-3')
    const featuredCards = within(grid).getAllByRole('article')
    expect(featuredCards).toHaveLength(3)
    expect(featuredCards.map((card) => card.querySelector('h3')?.textContent)).toEqual([
      'Engenharia de Software',
      'Cloud Fundamentals, Administration and Solution Architect',
      'The Complete Full-Stack Web Development Bootcamp',
    ])
    expect(grid.querySelectorAll('article.hidden')).toHaveLength(0)
    for (const name of [
      'Engenharia de Software',
      'Cloud Fundamentals, Administration and Solution Architect',
      'The Complete Full-Stack Web Development Bootcamp',
    ]) {
      expect(within(grid).getByRole('heading', { name })).toBeInTheDocument()
    }
    expect(within(grid).queryByRole('heading', { name: 'UX e UI Design' })).not.toBeInTheDocument()
    expect(within(grid).queryByText('Em andamento')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Destaques' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('group', { name: 'Área de conhecimento' }))
      .toHaveClass('technology-category-nav', 'overflow-x-auto', 'snap-x', 'sm:flex-wrap')
    expect(screen.getByRole('group', { name: 'Área de conhecimento' }))
      .toHaveAttribute('data-mobile-selection-track')
    expect(screen.getByRole('button', { name: 'Todas as áreas' }))
      .toHaveClass('shrink-0', 'whitespace-nowrap')

    const degree = screen.getByRole('heading', { name: 'Tecnólogo em Análise e Desenvolvimento de Sistemas' })
    expect(degree).toBeInTheDocument()
    expect(within(grid).queryByText('Centro Universitário FAVIP Wyden')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Todas' }))
    expect(within(grid).getAllByRole('article')).toHaveLength(18)
    expect(grid.querySelectorAll('article.hidden')).toHaveLength(0)
    expect(within(grid).getByText('Em andamento')).toBeInTheDocument()
  })

  it('orders all four projects identically on mobile and in the desktop loop', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const section = container.querySelector<HTMLElement>('#projects')!
    const navigation = within(section).getByRole('navigation', { name: 'Selecionar projeto' })
    const options = within(navigation).getAllByRole('button')
    const panels = Array.from(section.querySelectorAll<HTMLElement>('[id^="project-panel-"]'))

    expect(section).toHaveClass('overflow-x-clip')
    expect(navigation).toHaveAttribute('data-mobile-selection-track')
    expect(navigation).toHaveClass('overflow-x-auto', 'max-w-full', 'lg:hidden')
    expect(options).toHaveLength(4)
    expect(options.map((option) => option.textContent)).toEqual([
      'AMI-108', 'Adventure Files', 'Ideas and Projects Organizer', 'Natsu Matsuri Project',
    ])
    expect(panels.map((panel) => panel.id)).toEqual([
      'project-panel-ami-108', 'project-panel-adventure-files',
      'project-panel-ideas-organizer', 'project-panel-natsu-matsuri',
    ])
    expect(options.every((option) => option.classList.contains('snap-center'))).toBe(true)
    expect(options[0]).toHaveAttribute('aria-pressed', 'true')
    expect(panels).toHaveLength(4)
    expect(panels[0]).toHaveClass('block', 'lg:block')
    expect(panels[1]).toHaveClass('hidden', 'lg:block')
    expect(panels[2]).toHaveClass('hidden', 'lg:block')
    expect(panels[3]).toHaveClass('hidden', 'lg:block')
    expect(section.querySelector('#projects-desktop-carousel')).toHaveClass('lg:flex', 'lg:overflow-hidden')
    expect(within(section).getByRole('button', { name: 'Projetos anteriores' })).toBeInTheDocument()
    expect(within(section).getByRole('button', { name: 'Próximos projetos' })).toBeInTheDocument()

    await user.click(options[2])
    expect(options[0]).toHaveAttribute('aria-pressed', 'false')
    expect(options[2]).toHaveAttribute('aria-pressed', 'true')
    expect(panels[0]).toHaveClass('hidden', 'lg:block')
    expect(panels[1]).toHaveClass('hidden', 'lg:block')
    expect(panels[2]).toHaveClass('block', 'lg:block')
    expect(panels[3]).toHaveClass('hidden', 'lg:block')

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(within(navigation).getByRole('button', { name: 'Ideas and Projects Organizer' }))
      .toHaveAttribute('aria-pressed', 'true')
    expect(navigation).toHaveAccessibleName('Select project')
  })

  it('places both desktop arrows beside the cards and retains unique card IDs', () => {
    const { container } = render(<App />)
    const section = container.querySelector<HTMLElement>('#projects')!
    const track = section.querySelector<HTMLElement>('#projects-desktop-carousel')!
    const panels = Array.from(track.children)

    expect(panels).toHaveLength(4)
    expect(panels.map((panel) => panel.id)).toEqual([
      'project-panel-ami-108', 'project-panel-adventure-files',
      'project-panel-ideas-organizer', 'project-panel-natsu-matsuri',
    ])
    expect(section.querySelectorAll('#project-ami-108')).toHaveLength(1)
    expect(track.parentElement).toHaveClass('lg:grid-cols-[3rem_minmax(0,1fr)_3rem]', 'lg:gap-3')
    expect(track).toHaveClass('lg:col-start-2', 'lg:row-start-1')
    expect(within(section).getByRole('button', { name: 'Projetos anteriores' }).parentElement)
      .toHaveClass('lg:col-start-1', 'lg:row-start-1', 'lg:items-center')
    expect(within(section).getByRole('button', { name: 'Próximos projetos' }).parentElement)
      .toHaveClass('lg:col-start-3', 'lg:row-start-1', 'lg:items-center')
  })

  it('moves carousel cards in either direction without scrolling or duplicating them', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const section = container.querySelector<HTMLElement>('#projects')!
    const track = section.querySelector<HTMLElement>('#projects-desktop-carousel')!
    const panels = Array.from(track.children) as HTMLElement[]
    const first = panels[0]

    vi.spyOn(first, 'getBoundingClientRect').mockReturnValue({ width: 320 } as DOMRect)
    const callbacks: FrameRequestCallback[] = []
    const requestFrame = vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      callbacks.push(cb)
      return callbacks.length
    })
    const cancelFrame = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => undefined)
    const nowSpy = vi.spyOn(performance, 'now').mockReturnValue(1000)
    try {
      await user.click(within(section).getByRole('button', { name: 'Próximos projetos' }))
      expect(callbacks.length).toBe(1)
      callbacks.shift()?.(1600)
      expect(panels[1].style.transform).toContain('translate3d(-344.00px')
      expect(section.querySelectorAll('[id^="project-panel-"]')).toHaveLength(4)

      await user.click(within(section).getByRole('button', { name: 'Projetos anteriores' }))
      callbacks.shift()?.(1600)
      expect(panels[0].style.transform).toContain('translate3d(0.00px')
      expect(section.querySelector('#project-option-ami-108')).toHaveAttribute('aria-pressed', 'true')
    } finally {
      requestFrame.mockRestore()
      cancelFrame.mockRestore()
      nowSpy.mockRestore()
    }
  })

  it('centers a tapped project option inside the mobile track without page scrolling', async () => {
    const originalWidth = window.innerWidth
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 375 })

    try {
      const user = userEvent.setup()
      const { container } = render(<App />)
      const navigation = within(container.querySelector<HTMLElement>('#projects')!)
        .getByRole('navigation', { name: 'Selecionar projeto' })
      const option = within(navigation).getByRole('button', { name: 'Natsu Matsuri Project' })
      const scrollTo = vi.fn()

      Object.defineProperty(navigation, 'scrollWidth', { configurable: true, value: 850 })
      Object.defineProperty(navigation, 'clientWidth', { configurable: true, value: 320 })
      Object.defineProperty(navigation, 'scrollTo', { configurable: true, value: scrollTo })
      vi.spyOn(navigation, 'getBoundingClientRect').mockReturnValue({ left: 0, width: 320 } as DOMRect)
      vi.spyOn(option, 'getBoundingClientRect').mockReturnValue({ left: 620, width: 185 } as DOMRect)

      await user.click(option)

      expect(option).toHaveAttribute('aria-pressed', 'true')
      expect(scrollTo).toHaveBeenCalledWith({ left: 530, behavior: 'smooth' })
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth })
    }
  })

  it.each([
    { width: 375, targetId: 'project-selector', hash: '#projects' },
    { width: 1280, targetId: 'project-natsu-matsuri', hash: '#project-natsu-matsuri' },
  ])('routes the related-project link to the correct $width px destination', async ({ width, targetId, hash }) => {
    const originalWidth = window.innerWidth
    const scrollIntoViewDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollIntoView')
    const scrollIntoView = vi.fn()

    Object.defineProperty(window, 'innerWidth', { configurable: true, value: width })
    Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', {
      configurable: true,
      value: scrollIntoView,
    })
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
      queueMicrotask(() => callback(0))
      return 1
    })

    try {
      const user = userEvent.setup()
      render(<App />)
      const timeline = screen.getByRole('navigation', { name: 'Linha do tempo profissional' })
      await user.click(within(timeline).getByRole('button', { name: /Centro de Reabilitação Social Kosei Home/ }))
      await user.click(screen.getByRole('link', { name: 'Ver projeto relacionado' }))

      await waitFor(() => expect(scrollIntoView).toHaveBeenCalledOnce())
      const scrolledElement = scrollIntoView.mock.instances[0]
      expect(scrolledElement).toBe(document.getElementById(targetId))
      expect(window.location.hash).toBe(hash)
      expect(document.getElementById('project-panel-natsu-matsuri')).toHaveClass('block', 'lg:block')
      expect(document.getElementById('project-option-natsu-matsuri')).toHaveAttribute('aria-pressed', 'true')
      if (width >= 1024) {
        expect(scrolledElement).toHaveClass('scroll-mt-28')
      } else {
        expect(scrolledElement).toHaveClass('overflow-x-auto', 'scroll-mt-28')
      }
    } finally {
      Object.defineProperty(window, 'innerWidth', { configurable: true, value: originalWidth })
      if (scrollIntoViewDescriptor) {
        Object.defineProperty(HTMLElement.prototype, 'scrollIntoView', scrollIntoViewDescriptor)
      } else {
        Reflect.deleteProperty(HTMLElement.prototype, 'scrollIntoView')
      }
      window.history.replaceState(null, '', window.location.pathname)
    }
  })

  it('filters certifications and the ongoing Java bootcamp by knowledge area', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)
    const grid = container.querySelector<HTMLElement>('#certification-results')!
    const filters = screen.getByRole('group', { name: 'Área de conhecimento' })

    await user.click(within(filters).getByRole('button', { name: 'Programação e Desenvolvimento Web' }))
    expect(within(grid).getAllByRole('article')).toHaveLength(2)
    const javaHeading = within(grid).getByRole('heading', {
      name: 'Bootcamp Itaú | Java com Inteligência Artificial',
    })
    const javaCard = javaHeading.closest('article')!
    const javaDescription = within(javaCard).getByText(/Formação em Java em andamento/)
    expect(javaHeading).toHaveClass('min-h-12', 'sm:min-h-14')
    expect(javaDescription).toHaveClass('flex-1')
    expect(javaDescription).not.toHaveClass('line-clamp-2')
    expect(within(javaCard).getByRole('heading', { name: 'Competências' })).toBeInTheDocument()
    const javaSkills = within(javaCard).getByRole('heading', { name: 'Competências' }).parentElement!
    expect(javaSkills).not.toHaveClass('sm:min-h-20')
    expect(javaSkills.querySelector('ul')).toHaveClass('justify-center')
    expect(within(javaCard).getByText('Em andamento').parentElement).toHaveClass('justify-center')

    await user.click(screen.getByRole('button', { name: 'Todas' }))
    expect(within(grid).getAllByRole('article')).toHaveLength(8)
    expect(within(grid).getByRole('heading', { name: 'Legacy JavaScript Algorithms and Data Structures V7' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('group', { name: 'Knowledge area' })).toBeInTheDocument()
    expect(within(grid).getAllByRole('article')).toHaveLength(8)
  })

  it('keeps all 89 technologies in a compact, deselectable category browser', async () => {
    const user = userEvent.setup()
    render(<App />)

    const navigation = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })
    expect(within(navigation).getAllByRole('button')).toHaveLength(7)
    expect(navigation).toHaveClass('overflow-x-auto', 'lg:flex-col')
    expect(navigation).toHaveAttribute('data-mobile-selection-track')
    expect(within(navigation).getByRole('button', { name: /Engenharia & Ferramentas/ }))
      .toHaveClass('lg:leading-tight', 'lg:py-1.5')
    expect(within(navigation).queryByText('Explore por área')).not.toBeInTheDocument()

    const frontendGrid = screen.getByRole('button', { name: 'HTML5' }).parentElement
    expect(frontendGrid).toHaveClass('sm:grid-cols-4')
    expect(frontendGrid?.children).toHaveLength(12)
    for (const name of ['Angular', 'jQuery', 'TanStack']) {
      expect(screen.getByRole('button', { name }).querySelector('svg path')).toBeInTheDocument()
    }

    expect(screen.getByRole('button', { name: 'React' })).toHaveAttribute('aria-pressed', 'false')
    expect(document.getElementById('technology-detail-panel')).toHaveClass('min-h-19')

    await user.click(screen.getByRole('button', { name: 'CSS3' }))
    expect(screen.getByRole('button', { name: 'CSS3' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('region', { name: /CSS3 — Detalhes da tecnologia/ }))
      .toHaveTextContent('Utilizo CSS3 para criar layouts responsivos')
    expect(screen.getByRole('region', { name: /CSS3 — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    expect(screen.queryByText('Onde foi aplicado')).not.toBeInTheDocument()

    await user.click(screen.getByRole('heading', { level: 2, name: /^Tecnologias/ }))
    expect(screen.getByRole('button', { name: 'CSS3' })).toHaveAttribute('aria-pressed', 'false')
    expect(document.getElementById('technology-detail-panel')).toHaveClass('min-h-19')

    await user.click(within(navigation).getByRole('button', { name: /Cloud & DevOps/ }))
    const cloudGrid = screen.getByRole('button', { name: 'Azure' }).parentElement
    expect(cloudGrid).toHaveClass('sm:grid-cols-4')
    expect(cloudGrid?.children).toHaveLength(12)

    await user.click(screen.getByRole('button', { name: 'Azure' }))
    expect(screen.getByRole('region', { name: /Azure — Detalhes da tecnologia/ }))
      .toHaveTextContent('Estudei fundamentos de infraestrutura e serviços do Microsoft Azure')
    await user.click(screen.getByRole('button', { name: 'Azure' }))
    expect(screen.getByRole('button', { name: 'Azure' })).toHaveAttribute('aria-pressed', 'false')

    await user.click(within(navigation).getByRole('button', { name: /Inteligência Artificial/ }))
    expect(screen.getByRole('button', { name: 'IA Generativa' }).parentElement?.children).toHaveLength(11)
    expect(screen.getByRole('button', { name: 'LLMs' }).querySelector('svg.technology-icon')).toBeInTheDocument()

    await user.click(within(navigation).getByRole('button', { name: /Qualidade & Testes/ }))
    expect(screen.getByRole('button', { name: 'QA' }).parentElement?.children).toHaveLength(18)
    expect(screen.getByRole('button', { name: 'Vitest' }).querySelector('svg path')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Playwright' }).querySelector('svg')).toBeInTheDocument()

    await user.click(within(navigation).getByRole('button', { name: /Engenharia & Ferramentas/ }))
    expect(screen.getByRole('button', { name: 'Git' }).parentElement?.children).toHaveLength(13)

    await user.click(within(navigation).getByRole('button', { name: /Back-End & Dados/ }))
    expect(screen.getByRole('button', { name: 'Node.js' }).parentElement?.children).toHaveLength(17)
    expect(screen.getByRole('button', { name: 'Supabase' }).querySelector('svg path')).toBeInTheDocument()
    const restApiCard = screen.getByRole('button', { name: 'APIs REST' })
    expect(restApiCard.querySelector('svg.technology-icon')).toBeInTheDocument()
    expect(restApiCard.querySelector('.devicon-fastapi-plain')).not.toBeInTheDocument()

    await user.click(within(navigation).getByRole('button', { name: /Cloud & DevOps/ }))
    await user.click(screen.getByRole('button', { name: 'Azure' }))
    expect(screen.getByRole('button', { name: 'Azure' })).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('button', { name: 'Azure' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('navigation', { name: 'Technology areas' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: /Azure — Technology details/ }))
      .toHaveTextContent('I studied Microsoft Azure infrastructure and service fundamentals')
    expect(screen.getByRole('region', { name: /Azure — Technology details/ }))
      .toHaveTextContent('Studied')

    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(screen.getByRole('button', { name: 'Azure' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('region', { name: /Azure — Technology details/ }))
      .toHaveTextContent('I studied Microsoft Azure infrastructure and service fundamentals')
  })

  it('shows verified AMI-108 technologies with brand icons and practical evidence', async () => {
    const user = userEvent.setup()
    render(<App />)
    const categories = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })

    for (const [category, names] of [
      [/Front-End/, ['Next.js']],
      [/Back-End & Dados/, ['NestJS', 'Prisma', 'Python', 'FastAPI']],
      [/Inteligência Artificial/, ['Groq', 'IA Generativa', 'LLMs', 'IA Aplicada']],
      [/Cloud & DevOps/, ['Vercel']],
      [/Qualidade & Testes/, ['Jest', 'Pytest']],
    ] as const) {
      await user.click(within(categories).getByRole('button', { name: category }))
      for (const name of names) {
        const card = screen.getByRole('button', { name })
        expect(card.querySelector('svg path'), name).toBeInTheDocument()
        await user.click(card)
        const detail = screen.getByRole('region', { name: `${name} — Detalhes da tecnologia` })
        expect(detail).toHaveTextContent('Implementei')
        expect(detail.textContent).not.toContain(';')
        await user.click(card)
      }
    }

    await user.click(within(categories).getByRole('button', { name: /Inteligência Artificial/ }))
    await user.click(screen.getByRole('button', { name: 'Agentes de IA' }))
    expect(screen.getByRole('region', { name: /Agentes de IA — Detalhes da tecnologia/ }))
      .toHaveTextContent('Pretendo aplicar')

    await user.click(screen.getByRole('button', { name: 'Groq' }))
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('region', { name: /Groq — Technology details/ }))
      .toHaveTextContent('Implemented')
  })

  it('presents verified Docker, Nginx, OpenAPI and full-stack browser evidence in both languages', async () => {
    const user = userEvent.setup()
    render(<App />)
    const navigation = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })
    await user.click(within(navigation).getByRole('button', { name: /Cloud & DevOps/ }))
    await user.click(screen.getByRole('button', { name: 'Docker' }))
    expect(screen.getByRole('region', { name: /Docker — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    expect(screen.getByRole('region', { name: /Docker — Detalhes da tecnologia/ }))
      .toHaveTextContent('Docker Compose')
    await user.click(screen.getByRole('button', { name: 'Nginx' }))
    expect(screen.getByRole('region', { name: /Nginx — Detalhes da tecnologia/ }))
      .toHaveTextContent('ambiente local e CI')
    expect(screen.getByRole('region', { name: /Nginx — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    await user.click(within(navigation).getByRole('button', { name: /Back-End & Dados/ }))
    await user.click(screen.getByRole('button', { name: 'OpenAPI' }))
    expect(screen.getByRole('region', { name: /OpenAPI — Detalhes da tecnologia/ }))
      .toHaveTextContent('contratos de requisição e resposta')
    expect(screen.getByRole('region', { name: /OpenAPI — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    await user.click(within(navigation).getByRole('button', { name: /Qualidade & Testes/ }))
    await user.click(screen.getByRole('button', { name: 'Playwright' }))
    expect(screen.getByRole('region', { name: /Playwright — Detalhes da tecnologia/ }))
      .toHaveTextContent('Supabase local isolado')
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('region', { name: /Playwright — Technology details/ }))
      .toHaveTextContent('isolated local Supabase')
    expect(screen.getByRole('region', { name: /Playwright — Technology details/ }))
      .toHaveTextContent('Implemented')
  })

  it('presents the Adventure Files evidence in existing bilingual categories', async () => {
    const user = userEvent.setup()
    render(<App />)
    const categories = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })
    for (const [category, names] of [
      [/Back-End & Dados/, ['OAuth 2.0 / OIDC']],
      [/Qualidade & Testes/, ['Postman', 'BDD', 'Cypress', 'Selenium', 'JUnit', 'OWASP ZAP']],
      [/Engenharia & Ferramentas/, ['Jira', 'Kanban']],
    ] as const) {
      await user.click(within(categories).getByRole('button', { name: category }))
      for (const name of names) {
        const card = screen.getByRole('button', { name })
        expect(card.querySelector('svg.technology-icon'), name).toBeInTheDocument()
        await user.click(card)
        expect(screen.getByRole('region', { name: `${name} — Detalhes da tecnologia` })).toHaveTextContent('Implementei')
        await user.click(card)
      }
    }
    await user.click(screen.getByRole('button', { name: 'Jira' }))
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('region', { name: /Jira — Technology details/ })).toHaveTextContent('Implemented')
  })

  it('distinguishes AMI-108 laboratory evidence from production in both languages', async () => {
    const user = userEvent.setup()
    render(<App />)
    const navigation = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })
    for (const [category, names] of [
      [/Back-End & Dados/, ['SQL Profiling', 'Redis']],
      [/Inteligência Artificial/, ['Embeddings', 'pgvector', 'RAG', 'LangChain', 'LLM Evaluation', 'LangGraph']],
      [/Cloud & DevOps/, ['Linux', 'Bash', 'AWS IAM', 'Terraform', 'Kubernetes']],
      [/Qualidade & Testes/, ['k6']],
      [/Observabilidade/, ['OpenTelemetry', 'Prometheus', 'Grafana', 'Grafana Tempo']],
    ] as const) {
      await user.click(within(navigation).getByRole('button', { name: category }))
      for (const name of names) {
        const card = screen.getByRole('button', { name })
        await user.click(card)
        expect(screen.getByRole('region', { name: `${name} — Detalhes da tecnologia` })).toHaveTextContent('Laboratório validado')
      }
    }
    await user.click(screen.getByRole('button', { name: 'Structured Logging' }))
    expect(screen.getByRole('region', { name: /Structured Logging — Detalhes da tecnologia/ })).toHaveTextContent('Implementei')
    await user.click(screen.getByRole('button', { name: 'OpenTelemetry' }))
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('region', { name: /OpenTelemetry — Technology details/ })).toHaveTextContent('Validated lab')
    expect(screen.getByRole('region', { name: /OpenTelemetry — Technology details/ })).toHaveTextContent('export traces via OTLP')
    expect(screen.getByRole('region', { name: /OpenTelemetry — Technology details/ }).textContent).not.toMatch(/AMI-108|Adventure Files|;/i)
  })

  it('presents implemented portfolio engineering skills with bilingual descriptions and verified local icon types', async () => {
    const user = userEvent.setup()
    render(<App />)
    const entries = [
      ['React Testing Library', 'brand', 'Utilizo React Testing Library para testar componentes por meio de consultas semânticas, eventos de usuário e resultados observáveis.', 'I use React Testing Library to test components through semantic queries, user events, and observable outcomes.'],
      ['axe-core', 'concept', 'Integro axe-core aos testes de navegador para detectar violações automatizáveis de acessibilidade em estados representativos da interface.', 'I integrate axe-core into browser tests to detect automatable accessibility violations in representative UI states.'],
      ['Lighthouse', 'brand', 'Utilizo Lighthouse CI para avaliar builds em perfis mobile e desktop, comparar métricas de laboratório e registrar relatórios.', 'I use Lighthouse CI to assess builds in mobile and desktop profiles, compare lab metrics, and record reports.'],
      ['Visual Regression', 'concept', 'Aplico regressão visual com capturas de referência versionadas, comparações automatizadas e verificações de integridade das baselines.', 'I apply visual regression testing with versioned reference screenshots, automated comparisons, and baseline integrity checks.'],
      ['Performance Budgets', 'concept', 'Defino limites de tamanho para JavaScript, CSS, fontes e imagens e automatizo sua verificação no processo de build.', 'I define size budgets for JavaScript, CSS, fonts, and images and automate their verification in the build process.'],
      ['Vite', 'brand', 'Utilizo Vite para desenvolvimento frontend, integração com TypeScript e React, e geração de builds estáticos otimizados.', 'I use Vite for frontend development, TypeScript and React integration, and optimized static builds.'],
      ['ESLint', 'brand', 'Configuro ESLint para verificar padrões de código, regras de TypeScript e React, integrando a análise estática à CI.', 'I configure ESLint to check code conventions, TypeScript and React rules, and integrate static analysis into CI.'],
      ['Figma', 'brand', 'Utilizo Figma para estruturar componentes, variantes, tokens visuais e protótipos de fluxos responsivos.', 'I use Figma to structure components, variants, visual tokens, and responsive flow prototypes.'],
      ['Storybook', 'brand', 'Utilizo Storybook para documentar e validar componentes isolados, seus estados, temas, idiomas e interações.', 'I use Storybook to document and validate isolated components, their states, themes, languages, and interactions.'],
      ['Design System', 'concept', 'Estruturo design systems com tokens semânticos, componentes reutilizáveis e documentação de estados para manter consistência entre design e implementação.', 'I structure design systems with semantic tokens, reusable components, and state documentation to keep design and implementation consistent.'],
    ] as const
    for (const language of ['pt', 'en'] as const) {
      if (language === 'en') await user.click(screen.getByRole('button', { name: 'EN' }))
      const nav = screen.getByRole('navigation', { name: language === 'pt' ? 'Áreas de tecnologia' : 'Technology areas' })
      for (const [index, [name, iconType, pt, en]] of entries.entries()) {
        if (index === 0 || index === 5) {
          await user.click(within(nav).getByRole('button', { name: index === 0
            ? (language === 'pt' ? /Qualidade & Testes/ : /Quality & Testing/)
            : (language === 'pt' ? /Engenharia & Ferramentas/ : /Engineering & Tools/) }))
        }
        const card = screen.getByRole('button', { name })
        const icon = card.querySelector('svg.technology-icon')
        expect(icon, name).toBeInTheDocument()
        expect(icon).toHaveAttribute('aria-hidden', 'true')
        expect(icon).toHaveClass(iconType === 'brand' ? 'fill-current' : 'lucide')
        await user.click(card)
        const panel = document.getElementById('technology-detail-panel')
        expect(panel).toHaveTextContent(language === 'pt' ? 'Implementei' : 'Implemented')
        expect(panel).toHaveTextContent(language === 'pt' ? pt : en)
        expect(panel?.textContent).not.toMatch(/AMI-108|Adventure Files|Developer Portfolio|;/i)
        await user.click(card)
        expect(card).toHaveAttribute('aria-pressed', 'false')
      }
    }
  })

  it('shows Go, CSS Modules and Go Testing with bilingual practical evidence and matching icons', async () => {
    const user = userEvent.setup()
    render(<App />)
    const entries = [
      { name: 'CSS Modules', ptCategory: /Front-End/, enCategory: /Front-End/, iconType: 'fill-current', pt: 'Utilizo CSS Modules para isolar estilos por componente, evitar conflitos de classes e organizar interfaces responsivas.', en: 'I use CSS Modules to scope styles to components, prevent class name conflicts, and organize responsive interfaces.' },
      { name: 'Go (Golang)', ptCategory: /Back-End & Dados/, enCategory: /Back-End & Data/, iconType: 'fill-current', pt: 'Utilizo Go para desenvolver APIs REST com net/http, validar entradas, tratar erros e organizar a lógica de negócio em serviços sem estado.', en: 'I use Go to build REST APIs with net/http, validate inputs, handle errors, and organize business logic in stateless services.' },
      { name: 'Go Testing', ptCategory: /Qualidade & Testes/, enCategory: /Quality & Testing/, iconType: 'lucide', pt: 'Utilizo testing e httptest em Go para testar regras de negócio e endpoints HTTP, medir cobertura e detectar condições de corrida.', en: 'I use Go testing and httptest to test business logic and HTTP endpoints, measure coverage, and detect data races.' },
    ] as const
    for (const language of ['pt', 'en'] as const) {
      if (language === 'en') await user.click(screen.getByRole('button', { name: 'EN' }))
      const navigation = screen.getByRole('navigation', { name: language === 'pt' ? 'Áreas de tecnologia' : 'Technology areas' })
      for (const entry of entries) {
        await user.click(within(navigation).getByRole('button', { name: language === 'pt' ? entry.ptCategory : entry.enCategory }))
        const card = screen.getByRole('button', { name: entry.name, exact: true })
        const icon = card.querySelector('svg.technology-icon')
        expect(icon).toBeInTheDocument()
        expect(icon).toHaveAttribute('aria-hidden', 'true')
        expect(icon).toHaveClass(entry.iconType)
        await user.click(card)
        const panel = document.getElementById('technology-detail-panel')
        expect(panel).toHaveTextContent(language === 'pt' ? 'Implementei' : 'Implemented')
        expect(panel).toHaveTextContent(entry[language])
        expect(panel?.textContent).not.toMatch(/CalcCore|Sezzle|AMI-108|Adventure Files/i)
        await user.click(card)
        expect(card).toHaveAttribute('aria-pressed', 'false')
      }
    }
  })

  it('renders the full catalog with local brand or concept icons and focused evidence text', async () => {
    const user = userEvent.setup()
    render(<App />)
    for (const language of ['pt', 'en']) {
      if (language === 'en') await user.click(screen.getByRole('button', { name: 'EN' }))
      const navigation = screen.getByRole('navigation', { name: language === 'pt' ? 'Áreas de tecnologia' : 'Technology areas' })
      const categories = within(navigation).getAllByRole('button')
      let count = 0
      for (const category of categories) {
        await user.click(category)
        const cards = Array.from(document.querySelectorAll<HTMLButtonElement>('.technology-card'))
        count += cards.length
        for (const card of cards) {
          const icon = card.querySelector('.technology-icon')
          expect(icon, card.textContent ?? '').toBeInTheDocument()
          expect(icon?.getAttribute('aria-hidden')).toBe('true')
          if (icon?.tagName.toLowerCase() === 'svg') {
            expect(icon.querySelector('path, circle, line, rect, polyline, polygon, ellipse')).not.toBeNull()
          } else {
            expect(icon?.className).toMatch(/devicon-/)
          }
        }
      }
      expect(count).toBe(89)
      await user.click(within(navigation).getByRole('button', { name: /Cloud & DevOps/ }))
      for (const name of ['AWS IAM', 'Terraform']) {
        await user.click(screen.getByRole('button', { name }))
        expect(document.getElementById('technology-detail-panel')?.textContent).not.toMatch(/Não utilizei|Não executei|No official|No apply|AMI-108|Adventure Files|;/i)
      }
    }
  })

  it('labels practical work, coursework, ongoing study, and future plans accurately', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Angular' }))
    expect(screen.getByRole('region', { name: /Angular — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    expect(screen.getByRole('region', { name: /Angular — Detalhes da tecnologia/ }))
      .toHaveTextContent('Angular Material')

    await user.click(screen.getByRole('button', { name: 'jQuery' }))
    expect(screen.getByRole('region', { name: /jQuery — Detalhes da tecnologia/ }))
      .toHaveTextContent('Estudei')

    const navigation = screen.getByRole('navigation', { name: 'Áreas de tecnologia' })
    await user.click(within(navigation).getByRole('button', { name: /Back-End & Dados/ }))
    await user.click(screen.getByRole('button', { name: 'Java' }))
    expect(screen.getByRole('region', { name: /Java — Detalhes da tecnologia/ }))
      .toHaveTextContent('Implementei')
    expect(screen.getByRole('region', { name: /Java — Detalhes da tecnologia/ }))
      .toHaveTextContent('laboratório isolado')

    await user.click(within(navigation).getByRole('button', { name: /Inteligência Artificial/ }))
    await user.click(screen.getByRole('button', { name: 'Agentes de IA' }))
    expect(screen.getByRole('region', { name: /Agentes de IA — Detalhes da tecnologia/ }))
      .toHaveTextContent('Pretendo aplicar')

    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('region', { name: /Agentes de IA — Technology details/ }))
      .toHaveTextContent('Plan to apply')
  })

  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
    document.documentElement.lang = 'pt-BR'
  })

  it('marks all sections and their content for consistent scroll reveals', () => {
    const { container } = render(<App />)

    for (const id of ['about', 'skills', 'projects', 'experience', 'certifications', 'contact']) {
      const heading = container.querySelector(`#${id}-title`)
      expect(heading?.closest('[data-reveal-on-scroll]')).not.toBeNull()
    }

    expect(container.querySelectorAll('[data-reveal-on-scroll]').length).toBeGreaterThanOrEqual(11)
    expect(screen.getByTestId('hero-mascot').closest('[data-reveal-on-scroll]')).toBeNull()
  })

  it('repeats reveals in both scroll directions without changing element geometry', () => {
    const observers: Array<{
      callback: IntersectionObserverCallback
      observe: ReturnType<typeof vi.fn>
      disconnect: ReturnType<typeof vi.fn>
    }> = []

    class MockIntersectionObserver {
      callback: IntersectionObserverCallback
      observe = vi.fn()
      disconnect = vi.fn()

      constructor(callback: IntersectionObserverCallback) {
        this.callback = callback
        observers.push(this)
      }
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
    const { container, unmount } = render(<App />)
    const sectionTitle = container.querySelector<HTMLElement>('#projects-title')!
    const revealTarget = sectionTitle.closest<HTMLElement>('[data-reveal-on-scroll]')!
    const sectionObserver = observers.find((observer) =>
      observer.observe.mock.calls.some(([element]) => element === revealTarget),
    )!

    expect(sectionObserver).toBeDefined()
    expect(revealTarget).toHaveClass('reveal-pending')
    expect(revealTarget).not.toHaveClass('reveal-visible')

    act(() => {
      sectionObserver.callback(
        [{ target: revealTarget, isIntersecting: true } as unknown as IntersectionObserverEntry],
        sectionObserver as unknown as IntersectionObserver,
      )
    })
    expect(revealTarget).toHaveClass('reveal-visible')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 300 })
    fireEvent.scroll(window)
    expect(document.documentElement).toHaveAttribute('data-scroll-direction', 'down')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 200 })
    fireEvent.scroll(window)
    expect(document.documentElement).toHaveAttribute('data-scroll-direction', 'up')

    act(() => {
      sectionObserver.callback(
        [{ target: revealTarget, isIntersecting: false } as unknown as IntersectionObserverEntry],
        sectionObserver as unknown as IntersectionObserver,
      )
    })
    expect(revealTarget).not.toHaveClass('reveal-visible')
    expect(sectionObserver.observe.mock.calls.length).toBeGreaterThanOrEqual(11)

    act(() => {
      sectionObserver.callback(
        [{ target: revealTarget, isIntersecting: true } as unknown as IntersectionObserverEntry],
        sectionObserver as unknown as IntersectionObserver,
      )
    })
    expect(revealTarget).toHaveClass('reveal-visible')

    unmount()
    expect(sectionObserver.disconnect).toHaveBeenCalledOnce()
    expect(revealTarget).not.toHaveClass('reveal-pending')
    expect(document.documentElement).not.toHaveAttribute('data-scroll-direction')
  })

  it('keeps sections visible without an observer or with reduced motion', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    const firstRender = render(<App />)
    expect(firstRender.container.querySelector('.reveal-pending')).toBeNull()
    firstRender.unmount()

    vi.stubGlobal('IntersectionObserver', class {
      observe = vi.fn()
      disconnect = vi.fn()
    })
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }))
    const secondRender = render(<App />)
    expect(secondRender.container.querySelector('.reveal-pending')).toBeNull()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
  })

  it('renders the main portfolio sections', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Alexandro Leão',
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /^Sobre mim/,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /^Tecnologias/,
      }),
    ).toBeInTheDocument()
  })

  it('switches the portfolio language to English', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(
      screen.getByRole('button', { name: 'EN' }),
    )

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /^About me/,
      }),
    ).toBeInTheDocument()

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: /^Technologies/,
      }),
    ).toBeInTheDocument()

    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem('portfolio-language')).toBe('en')
  })

  it('switches between light and dark themes', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(
      screen.getByRole('button', {
        name: 'Ativar tema escuro',
      }),
    )

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('portfolio-theme')).toBe('dark')

    await user.click(
      screen.getByRole('button', {
        name: 'Ativar tema claro',
      }),
    )

    expect(document.documentElement).not.toHaveClass('dark')
    expect(localStorage.getItem('portfolio-theme')).toBe('light')
  })

  it('provides the Portuguese resume download', () => {
    render(<App />)

    const resumeLink = screen.getByRole('link', {
      name: 'Baixar currículo em PDF',
    })

    expect(resumeLink).toHaveTextContent('Baixar currículo')
    expect(resumeLink).toHaveAttribute(
      'href',
      '/resumes/alexandro-leao-curriculo-pt.pdf',
    )
    expect(resumeLink).toHaveAttribute('download')
  })

  it('provides the English resume download', async () => {
    const user = userEvent.setup()

    render(<App />)

    await user.click(
      screen.getByRole('button', { name: 'EN' }),
    )

    const resumeLink = screen.getByRole('link', {
      name: 'Download résumé as PDF',
    })

    expect(resumeLink).toHaveTextContent('Download résumé')
    expect(resumeLink).toHaveAttribute(
      'href',
      '/resumes/alexandro-leao-resume-en.pdf',
    )
    expect(resumeLink).toHaveAttribute('download')
  })

})
