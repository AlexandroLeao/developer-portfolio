// 'data' is prepended by build.mjs from the application's published sources.
const fileKey = '4k68pys9OqwcRLBCRYULXu'
const marker = 'dp02-continuation-v1'
const fonts = {
  regular: { family: 'Inter', style: 'Regular' },
  medium: { family: 'Inter', style: 'Medium' },
  semibold: { family: 'Inter', style: 'Semi Bold' },
  display: { family: 'Outfit', style: 'Bold' },
  heading: { family: 'Outfit', style: 'Semi Bold' },
}
const type = {
  heroDesktop: ['display', 60, 60, -2.5],
  heroMobile: ['display', 36, 40, -2.5],
  sectionDesktop: ['display', 48, 48, -2.5],
  sectionMobile: ['display', 36, 40, -2.5],
  brand: ['display', 24, 32, -2.5],
  title: ['display', 24, 30, -2.5],
  titleSmall: ['display', 20, 25, -2.5],
  subsection: ['heading', 20, 28, 0],
  heroBody: ['regular', 18, 29.25, 0],
  body: ['regular', 16, 28, 0],
  compact: ['regular', 14, 20, 0],
  dialogMobile: ['regular', 13, 24, 0],
  label: ['medium', 14, 20, 0],
  button: ['semibold', 16, 24, 0],
  small: ['semibold', 12, 16, 0],
  eyebrow: ['semibold', 11, 16, 12],
  sectionEyebrow: ['semibold', 12, 16, 20],
  legend: ['medium', 10, 12.5, 0],
}
const copy = {
  pt: {
    nav: ['Sobre', 'Tecnologias', 'Projetos', 'Experiência', 'Certificações', 'Contato'],
    role: 'Desenvolvedor de Software', description: 'Transformando código em soluções.',
    contact: 'Entrar em contato', resume: 'Baixar currículo', scroll: 'Role para explorar',
    details: 'Detalhes', highlight: 'Destaques', challenge: 'Desafio', architecture: 'Arquitetura',
    practices: 'Desenvolvimento', labs: 'Laboratórios de engenharia', references: 'Referências visuais',
    select: 'Selecione uma tecnologia para ver detalhes.', contactTitle: 'Vamos conversar?',
  },
  en: {
    nav: ['About', 'Technologies', 'Projects', 'Experience', 'Certifications', 'Contact'],
    role: 'Software Developer', description: 'Turning code into solutions.',
    contact: 'Get in touch', resume: 'Download résumé', scroll: 'Scroll to explore',
    details: 'Details', highlight: 'Highlights', challenge: 'Challenge', architecture: 'Architecture',
    practices: 'Development', labs: 'Engineering labs', references: 'Visual references',
    select: 'Select a technology to see details.', contactTitle: "Let's connect!",
  },
}
const fixed = { cta: '#0b3d3e', ctaHover: '#082e2f', white: '#ffffff', black: '#000000', glow: '#235d59' }

function solid(hex, opacity = 1) {
  return { type: 'SOLID', opacity, color: {
    r: parseInt(hex.slice(1, 3), 16) / 255,
    g: parseInt(hex.slice(3, 5), 16) / 255,
    b: parseInt(hex.slice(5, 7), 16) / 255,
  } }
}

function buildDesign(components, layouts, styles, images, bindings, library, created, log) {
  function own(node) {
    created.push(node)
    return node
  }
  const labelProperties = new WeakMap()
  function paint(node, theme, role) {
    node.fills = [solid(data.palette[theme][role])]
    bindings.push(node.setFillStyleIdAsync(styles.colors[theme][role].id))
  }
  function frame(parent, name, width, height, theme, role) {
    const node = own(figma.createFrame())
    parent.appendChild(node)
    node.name = name
    node.resize(width, height)
    node.fills = []
    node.clipsContent = false
    if (role) paint(node, theme, role)
    return node
  }
  function auto(node, direction, gap, padding, hugHeight = true) {
    node.layoutMode = direction
    node.itemSpacing = gap
    const [vertical, horizontal] = Array.isArray(padding) ? padding : [padding, padding]
    node.paddingLeft = node.paddingRight = horizontal
    node.paddingTop = node.paddingBottom = vertical
    node.primaryAxisSizingMode = direction === 'VERTICAL' && hugHeight ? 'AUTO' : 'FIXED'
    node.counterAxisSizingMode = direction === 'HORIZONTAL' && hugHeight ? 'AUTO' : 'FIXED'
    return node
  }
  function lucide(parent, name, size, hex) {
    const theme = hex === fixed.white ? 'White' : hex === data.palette.Light.text ? 'Light' : 'Dark'
    const main = components.children.find((node) => node.type === 'COMPONENT' && node.name === 'Icon/' + name + '/' + theme)
    if (!main) throw new Error('Missing local icon: ' + name + '/' + theme)
    const node = own(main.createInstance())
    parent.appendChild(node)
    node.resize(size, size)
    return node
  }
  function styledPaint(node, hex, style, opacity = 1) {
    node.fills = [solid(hex, opacity)]
    bindings.push(node.setFillStyleIdAsync(style.id))
  }
  function outline(node, theme, role = 'border', weight = 1) {
    node.strokes = [solid(data.palette[theme][role])]
    node.strokeWeight = weight
    node.strokeAlign = 'INSIDE'
  }
  function label(parent, value, spec, theme, role = 'text', width, centered = false) {
    const node = own(figma.createText())
    parent.appendChild(node)
    const [font, size, line, tracking] = type[spec]
    node.fontName = fonts[font]
    node.fontSize = size
    node.lineHeight = { unit: 'PIXELS', value: line }
    node.letterSpacing = { unit: 'PERCENT', value: tracking }
    node.characters = value
    node.name = value.split('\n')[0]
    if (width) {
      node.resize(width, node.height)
      node.textAutoResize = 'HEIGHT'
    }
    if (centered) node.textAlignHorizontal = 'CENTER'
    bindings.push(node.setTextStyleIdAsync(styles.text[spec].id))
    if (role === 'white') styledPaint(node, fixed.white, styles.fixed.white)
    else paint(node, theme, role)
    return node
  }
  function image(parent, path, width, height, scaleMode) {
    const node = own(figma.createRectangle())
    parent.appendChild(node)
    node.name = path.split('/').at(-1)
    node.resize(width, height)
    node.fills = [{ type: 'IMAGE', imageHash: images[path].hash, scaleMode }]
    return node
  }
  function at(node, x, y) {
    node.x = x
    node.y = y
    return node
  }
  function panel(node, theme, radius = 16, role = 'surface') {
    paint(node, theme, role)
    outline(node, theme)
    node.cornerRadius = radius
  }
  function control(node, kind, theme, state, value, height, glyph) {
    const primary = kind === 'Primary button'
    const technology = kind === 'Technology tile'
    const icon = kind === 'Icon button' || kind === 'Theme selector'
    const category = kind === 'Technology category'
    const fixedHeight = height ?? (icon ? node.width : technology ? 80 : category ? 44 : 48)
    node.resize(node.width, fixedHeight)
    auto(node, technology ? 'VERTICAL' : 'HORIZONTAL', 8, [0, technology ? 8 : 12], false)
    node.primaryAxisAlignItems = 'CENTER'
    node.counterAxisAlignItems = 'CENTER'
    node.cornerRadius = technology || category ? 12 : 999
    if (primary) {
      const key = state === 'Hover' ? 'ctaHover' : 'cta'
      styledPaint(node, fixed[key], styles.fixed[key])
    }
    else if (category && state === 'Default') node.fills = []
    else paint(node, theme, state === 'Selected' || technology || category ? 'background' : 'surface')
    if ((!primary && !(category && state === 'Default')) || state === 'Focus-visible') {
      outline(node, theme, ['Selected', 'Hover', 'Focus-visible'].includes(state) ? 'primary' : 'border', state === 'Focus-visible' ? 2 : 1)
    }
    if (technology && ['Selected', 'Hover'].includes(state)) {
      const color = solid(data.palette[theme].primary).color
      node.effects = [
        { type: 'DROP_SHADOW', color: { ...color, a: 0.45 }, offset: { x: 0, y: 0 }, radius: 0, spread: 1, visible: true, blendMode: 'NORMAL' },
        { type: 'DROP_SHADOW', color: { ...color, a: 0.22 }, offset: { x: 0, y: 0 }, radius: 20, spread: 0, visible: true, blendMode: 'NORMAL' },
      ]
    }
    if (technology) {
      const role = ['Selected', 'Hover'].includes(state) ? 'primary' : 'text-muted'
      image(node, 'devicon-react-original/' + theme + '/' + role, 28, 28, 'FIT').name = 'Technology icon'
    }
    if (glyph) lucide(node, glyph, icon || height !== 40 ? 18 : 14, primary ? fixed.white : data.palette[theme].text)
    if (icon) return
    const text = label(node, value, height === 40 ? 'small' : technology ? 'small' : icon ? 'label' : primary || kind === 'Secondary button' ? 'button' : 'label',
      theme, primary ? 'white' : category && state === 'Default' ? 'text-muted' : state === 'Selected' && !category ? 'primary' : 'text')
    if (node.type === 'COMPONENT') {
      const property = node.addComponentProperty('Label', 'TEXT', value)
      text.componentPropertyReferences = { characters: property }
      labelProperties.set(node, property)
    }
  }
  function family(name, variants, width, draw) {
    const nodes = []
    const lookup = new Map()
    const index = library.size
    let y = 0
    for (const entry of variants) {
      const node = own(figma.createComponent())
      components.appendChild(node)
      node.name = Object.entries(entry).map(([key, value]) => key + '=' + value).join(', ')
      node.resize(typeof width === 'function' ? width(entry) : width, 52)
      node.fills = []
      node.clipsContent = false
      draw(node, entry)
      at(node, 0, y)
      y += node.height + 20
      lookup.set(node.name, node)
      nodes.push(node)
    }
    const set = own(figma.combineAsVariants(nodes, components))
    set.name = name
    set.description = 'Developer Portfolio source baseline ' + data.source
    const column = index - expectedSets.length
    at(set, 2960 + (column % 4) * 1120, Math.floor(column / 4) * 2850)
    log.components.push({ id: set.id, name: set.name, variants: nodes.length })
    library.set(name, lookup)
  }
  function instance(parent, name, entry, value) {
    const key = Object.entries(entry).map(([property, state]) => property + '=' + state).join(', ')
    const main = library.get(name).get(key)
    if (!main) throw new Error('Missing variant: ' + name + ' / ' + key)
    const node = own(main.createInstance())
    parent.appendChild(node)
    node.name = name
    if (value) {
      const property = labelProperties.get(main) ?? main.findOne((child) =>
        child.type === 'TEXT' && Boolean(child.componentPropertyReferences?.characters))?.componentPropertyReferences.characters
      if (!property) throw new Error('This component has no text property: ' + name)
      node.setProperties({ [property]: value })
    }
    return node
  }

  const themes = ['Light', 'Dark']
  const states = (values) => themes.flatMap((Theme) => values.map((State) => ({ Theme, State })))
  const localized = (values = ['Default']) => [
    ...values.map((State) => ({ Theme: 'Light', Locale: 'PT', State })),
    ...values.map((State) => ({ Theme: 'Dark', Locale: 'EN', State })),
  ]
  family('Technology tile', states(['Default', 'Hover', 'Focus-visible', 'Selected']), 142,
    (node, { Theme, State }) => control(node, 'Technology tile', Theme, State, 'React'))

  function chart(node, project, theme, lang) {
    auto(node, 'VERTICAL', 6, [12, 0])
    const chartRow = auto(frame(node, 'Donut and legend', node.width, 88), 'HORIZONTAL', 12, 0)
    const donut = frame(chartRow, 'File association counts', 88, 88)
    const total = project.technologies.reduce((sum, technology) => sum + project.stackFileCounts[technology], 0)
    let offset = 0
    for (const technology of project.technologies) {
      const count = project.stackFileCounts[technology]
      const shape = own(figma.createEllipse())
      donut.appendChild(shape)
      shape.name = technology + ' · ' + count
      shape.resize(88, 88)
      shape.arcData = { startingAngle: offset, endingAngle: offset + Math.PI * 2 * count / total, innerRadius: 0.58 }
      offset += Math.PI * 2 * count / total
      styledPaint(shape, data.chart[technology] ?? '#668d83', styles.chart[technology] ?? styles.chart.fallback)
    }
    const legend = auto(frame(chartRow, 'Legend', node.width - 100, 88), 'VERTICAL', 4, 0)
    for (let index = 0; index < project.technologies.length; index += 2) {
      const row = auto(frame(legend, 'Legend row', legend.width, 14), 'HORIZONTAL', 8, 0)
      for (const technology of project.technologies.slice(index, index + 2)) {
        const item = auto(frame(row, technology, (row.width - 8) / 2, 14), 'HORIZONTAL', 5, 0)
        item.counterAxisAlignItems = 'CENTER'
        const swatch = frame(item, 'Series color', 8, 8)
        swatch.cornerRadius = 4
        styledPaint(swatch, data.chart[technology] ?? '#668d83', styles.chart[technology] ?? styles.chart.fallback)
        label(item, technology, 'legend', theme, 'text', item.width - 13)
      }
    }
    if (project.stackSnapshot) label(node, project.stackSnapshot[lang], 'eyebrow', theme, 'text-muted', node.width)
  }
  family('ProjectStackChart', localized(), ({ Locale }) => Locale === 'PT' ? 308 : 287, (node, { Theme, Locale }) =>
    chart(node, data.projects[Locale === 'PT' ? 0 : 1], Theme, Locale.toLowerCase()))

  family('ProjectCard', localized(), ({ Locale }) => Locale === 'PT' ? 348 : 327, (node, { Theme, Locale }) => {
    const lang = Locale.toLowerCase()
    const project = data.projects[Locale === 'PT' ? 0 : 1]
    auto(node, 'VERTICAL', 0, 0)
    panel(node, Theme, 24)
    node.clipsContent = true
    const width = node.width
    const inner = width - 40
    image(node, project.image, width, width * 9 / 16, 'FILL')
    const content = auto(frame(node, 'Card content', width, 200), 'VERTICAL', 16, 20)
    label(content, String(project.year), 'label', Theme, 'primary')
    label(content, project.name, 'titleSmall', Theme, 'text', inner)
    label(content, project.description[lang], 'compact', Theme, 'text-muted', inner)
    const stack = instance(content, 'ProjectStackChart', { Theme, Locale, State: 'Default' })
    stack.resize(inner, stack.height)
    const actions = auto(frame(content, 'Project actions', inner, 40), 'HORIZONTAL', 6, 0)
    for (const [value, primary] of [['GitHub', false], [copy[lang].details, false], ...(project.hasDemo ? [[lang === 'pt' ? 'Visitar' : 'Visit', true]] : [])]) {
      control(frame(actions, value, project.hasDemo ? (inner - 12) / 3 : (inner - 6) / 2, 40), primary ? 'Primary button' : 'Secondary button', Theme, 'Default', value, 40,
        primary ? 'ArrowUpRight' : value === 'GitHub' ? 'CodeXml' : 'FileText')
    }
  })

  function dialogSection(parent, title, body, width, theme, compact, filled = false) {
    const section = auto(frame(parent, title, width, 20), 'VERTICAL', 6, filled ? 12 : 0)
    if (filled) panel(section, theme, 12, 'background')
    const textWidth = width - (filled ? 24 : 0)
    label(section, title, 'small', theme, 'primary', textWidth)
    for (const paragraph of Array.isArray(body) ? body : [body]) {
      label(section, paragraph, compact ? 'compact' : 'dialogMobile', theme, 'text-muted', textWidth)
    }
    return section
  }

  family('ProjectDetailsDialog', [
    { Theme: 'Light', Layout: 'Desktop', State: 'Open' },
    { Theme: 'Dark', Layout: 'Mobile', State: 'Open' },
    { Theme: 'Light', Layout: 'Desktop', State: 'Closed' },
    { Theme: 'Dark', Layout: 'Mobile', State: 'Closed' },
  ], ({ Layout, State }) => State === 'Closed' ? 150 : Layout === 'Desktop' ? 976 : 351, (node, { Theme, Layout, State }) => {
    const desktop = Layout === 'Desktop'
    const lang = desktop ? 'pt' : 'en'
    const text = copy[lang]
    if (State === 'Closed') {
      control(node, 'Secondary button', Theme, 'Default', text.details)
      return
    }
    const project = data.projects[desktop ? 0 : 1]
    const details = project.details
    const width = node.width
    panel(node, Theme)
    if (!desktop) {
      node.resize(width, 740)
      node.clipsContent = true
    }
    auto(node, 'VERTICAL', 0, 0, desktop)
    const header = auto(frame(node, 'Dialog title and dismiss action', width, 65), 'HORIZONTAL', 12, [12, desktop ? 24 : 16])
    header.primaryAxisAlignItems = 'SPACE_BETWEEN'
    const title = auto(frame(header, 'Title', width - 96, 42), 'VERTICAL', 4, 0)
    label(title, project.year + (desktop ? ' · DETALHES' : ' · DETAILS'), 'eyebrow', Theme, 'primary')
    label(title, project.name, desktop ? 'title' : 'titleSmall', Theme)
    instance(header, 'Icon button', { Theme, State: 'Default', Icon: 'Close' })
    const pad = desktop ? 24 : 16
    const body = auto(frame(node, 'Dialog content', width, desktop ? 400 : 668), 'VERTICAL', desktop ? 12 : 20, [16, pad], desktop)
    if (!desktop) {
      body.clipsContent = true
      body.overflowDirection = 'VERTICAL'
    }
    const inner = width - pad * 2
    const row = auto(frame(body, 'Main details', inner, 100), desktop ? 'HORIZONTAL' : 'VERTICAL', desktop ? 24 : 20, 0)
    const columnWidth = desktop ? (inner - 24) / 2 : inner
    const first = auto(frame(row, 'Highlights and challenge', columnWidth, 100), 'VERTICAL', 12, 0)
    dialogSection(first, text.highlight, details.features.map((value) => '•  ' + value[lang]), columnWidth, Theme, desktop)
    dialogSection(first, text.challenge, details.challenges[lang], columnWidth, Theme, desktop, true)
    const second = auto(frame(row, 'Architecture and development', columnWidth, 100), 'VERTICAL', 12, 0)
    dialogSection(second, text.architecture, details.architecture[lang], columnWidth, Theme, desktop, true)
    dialogSection(second, text.practices, details.practices[lang], columnWidth, Theme, desktop)
    if (details.engineeringLabs) {
      label(body, text.labs, 'small', Theme, 'primary')
      const labs = auto(frame(body, text.labs, inner, 100), 'HORIZONTAL', 8, 0)
      for (const item of details.engineeringLabs) {
        const lab = auto(frame(labs, 'Engineering lab', (inner - 24) / 4, 100), 'VERTICAL', 0, 12)
        panel(lab, Theme, 12, 'background')
        label(lab, item[lang], 'compact', Theme, 'text-muted', lab.width - 24)
      }
    }
    if (details.visualReferences) dialogSection(body, text.references, details.visualReferences.map((item) => item[lang]), inner, Theme, false)
  })

  family('ExperienceCard', localized(), 560, (node, { Theme, Locale }) => {
    const lang = Locale.toLowerCase()
    const exp = data.experience
    auto(node, 'VERTICAL', 10, 24)
    panel(node, Theme)
    label(node, exp.company, 'small', Theme, 'primary')
    label(node, exp.role[lang], 'titleSmall', Theme, 'text', 512)
    label(node, exp.period[lang], 'compact', Theme, 'text-muted')
    label(node, exp.summary[lang], 'body', Theme, 'text-muted', 512)
    if (exp.contributions.length) {
      label(node, lang === 'pt' ? 'Principais contribuições' : 'Key contributions', 'small', Theme, 'primary')
      for (const point of exp.contributions) label(node, '•  ' + point[lang], 'compact', Theme, 'text-muted', 512)
    }
  })
  family('ExperienceTimeline', localized(['Selected']), 272, (node, { Theme, Locale }) => {
    auto(node, 'VERTICAL', 12, 0)
    const selected = auto(frame(node, data.experience.company, 272, 60), 'VERTICAL', 4, 14)
    panel(selected, Theme, 16, 'background')
    outline(selected, Theme, 'primary')
    label(selected, data.experience.company, 'label', Theme, 'primary')
    label(selected, data.experience.period[Locale.toLowerCase()], 'compact', Theme, 'text-muted')
  })
  family('CertificationCard', localized(['Collapsed']), 348, (node, { Theme, Locale }) => {
    const lang = Locale.toLowerCase()
    auto(node, 'VERTICAL', 8, 16)
    panel(node, Theme)
    label(node, data.certification.issuer, 'small', Theme, 'primary')
    label(node, data.certification.title[lang], 'titleSmall', Theme, 'text', 316)
    label(node, data.certification.summary[lang], 'compact', Theme, 'text-muted', 316)
    label(node, lang === 'pt' ? 'Ver detalhes' : 'View details', 'small', Theme, 'primary')
  })
  family('ContactModal', localized(['Open']), 576, (node, { Theme, Locale }) => {
    const lang = Locale.toLowerCase()
    auto(node, 'VERTICAL', 12, 24)
    panel(node, Theme, 24)
    label(node, copy[lang].contactTitle, 'title', Theme)
    for (const channel of ['E-mail', 'LinkedIn', 'GitHub', 'WhatsApp']) {
      const row = auto(frame(node, channel, 528, 52), 'HORIZONTAL', 12, 12)
      panel(row, Theme, 16, 'background')
      label(row, channel, 'label', Theme)
    }
  })

  // The prototype links only these static frames. React owns keyboard and focus behavior.
  function viewport(name, width, height, theme, x, y) {
    const node = at(frame(layouts, name, width, height, theme, 'background'), x, y)
    log.frames.push({ id: node.id, name, width, height })
    node.clipsContent = true
    return node
  }
  function header(page, theme, locale, expanded = false) {
    const wide = page.width >= 1280
    const width = Math.min(page.width, 1280) - (page.width < 640 ? 32 : 48)
    const bar = instance(page, 'Header', { Theme: theme, Locale: locale, State: wide ? 'Wide' : expanded ? 'Menu open' : 'Compact' })
    bar.resize(width, 88)
    const row = at(bar, (page.width - width) / 2, 0)
    if (wide) return undefined
    const toggle = row.findOne((node) => node.type === 'INSTANCE' &&
      (node.name === 'Icon button' || Object.keys(node.componentProperties ?? {}).some((key) => key === 'Icon')))
    // Use the known rightmost 40px control hit area if the reviewed component has a custom layer name.
    const [x, y] = row.absoluteTransform.map((values) => values[2])
    return toggle ?? { width: 40, height: 40, absoluteTransform: [[1, 0, x + row.width - 40], [0, 1, y + (row.height - 40) / 2]] }
  }
  function hero(name, width, height, theme, locale, x, y, expanded = false) {
    const page = viewport(name, width, height, theme, x, y)
    const mobile = width < 640
    const lang = locale.toLowerCase()
    const content = copy[lang]
    const toggle = header(page, theme, locale, expanded)
    const inner = Math.min(width, 1280) - 48
    const artWidth = mobile ? inner : Math.min(512, (inner - 64) / 2)
    const textWidth = mobile ? inner : (inner - 64) / 2
    const main = auto(frame(page, 'Hero', textWidth, 240), 'VERTICAL', mobile ? 14 : 20, 0)
    const badge = auto(frame(main, 'Occupation', 230, 38), 'HORIZONTAL', 0, [8, 16], false)
    badge.primaryAxisSizingMode = 'AUTO'
    panel(badge, theme, 999)
    label(badge, content.role, 'label', theme, 'primary')
    label(main, 'Alexandro Leão', mobile ? 'heroMobile' : 'heroDesktop', theme, 'text', textWidth, mobile)
    label(main, content.description, 'heroBody', theme, 'text-muted', textWidth, mobile)
    const buttons = auto(frame(main, 'Hero actions', mobile ? textWidth : 420, 48), mobile ? 'VERTICAL' : 'HORIZONTAL', 16, 0)
    const cta = instance(buttons, 'Primary button', { Theme: theme, State: 'Default' }, content.contact)
    instance(buttons, 'Secondary button', { Theme: theme, State: 'Default' }, content.resume)
    if (theme === 'Dark') {
      const glow = own(figma.createEllipse())
      page.appendChild(glow)
      glow.name = 'Dark mascot glow'
      glow.resize(artWidth * 0.74, artWidth * 0.55)
      glow.fills = [solid(fixed.glow, 0.35)]
      glow.effects = [{ type: 'LAYER_BLUR', blurType: 'NORMAL', radius: 55, visible: true }]
      at(glow, mobile ? 24 + artWidth * 0.13 : width / 2 + 32 + artWidth * 0.13,
        mobile ? 160 + main.height + 44 : (height - glow.height) / 2 + 24)
    }
    const artwork = image(page, '/images/hero-illustration-1024.webp', artWidth, artWidth * 0.75, 'FIT')
    if (mobile) {
      main.counterAxisAlignItems = buttons.counterAxisAlignItems = 'CENTER'
      at(main, 24, 144)
      at(artwork, 24, main.y + main.height + 44)
    } else {
      at(main, (width - inner) / 2, (height - main.height) / 2 + 24)
      at(artwork, width / 2 + 32, (height - artwork.height) / 2 + 24)
      at(label(page, content.scroll + '\n⌄', 'small', theme, 'text-muted', 200, true), width / 2 - 100, height - 68)
    }
    return { page, toggle, cta }
  }

  const desktop = hero('1440×900 · Light · PT · Hero', 1440, 900, 'Light', 'PT', 0, 0)
  hero('1440×900 · Dark · EN · Hero', 1440, 900, 'Dark', 'EN', 1500, 0)
  hero('1024×768 · Light · PT · Hero', 1024, 768, 'Light', 'PT', 3000, 0)
  hero('375×812 · Light · PT · Hero', 375, 812, 'Light', 'PT', 4084, 0)
  const mobile = hero('375×812 · Dark · EN · Hero', 375, 812, 'Dark', 'EN', 4520, 0)
  const menu = hero('375×812 · Dark · EN · Menu open', 375, 812, 'Dark', 'EN', 4955, 0, true)
  at(instance(menu.page, 'Mobile menu', { Theme: 'Dark', Locale: 'EN', State: 'Expanded' }), 16, 80)
  const catalog = (selected, x) => {
    const page = viewport('1440×900 · Light · PT · Catalog ' + (selected ? 'selected' : 'default'), 1440, 900, 'Light', x, 1040)
    header(page, 'Light', 'PT')
    at(label(page, 'MINHAS FERRAMENTAS E CONHECIMENTOS', 'sectionEyebrow', 'Light', 'primary'), 104, 136)
    at(label(page, 'Tecnologias.', 'sectionDesktop', 'Light'), 104, 164)
    at(label(page, 'Tecnologias que implementei, validei em laboratório, estudei ou pretendo aplicar.', 'body', 'Light', 'text-muted'), 104, 240)
    const sidebar = at(auto(frame(page, 'Technology category sidebar', 218, 460), 'VERTICAL', 8, 12), 104, 310)
    panel(sidebar, 'Light', 24)
    for (const [index, category] of data.categoryList.entries()) {
      const item = instance(sidebar, 'Technology category', { Theme: 'Light', State: index === 0 ? 'Selected' : 'Default' }, category.pt)
      item.resize(194, 44)
    }
    const card = at(auto(frame(page, 'Front-End technology panel', 1000, 450), 'VERTICAL', 10, 20), 334, 310)
    panel(card, 'Light', 24)
    label(card, 'Front-End', 'subsection', 'Light')
    const technologies = data.technologies
    let react
    for (let index = 0; index < technologies.length; index += 4) {
      const row = auto(frame(card, 'Technology row', 960, 80), 'HORIZONTAL', 10, 0)
      for (const { name, icon } of technologies.slice(index, index + 4)) {
        const tile = instance(row, 'Technology tile', { Theme: 'Light', State: selected && name === 'React' ? 'Selected' : 'Default' }, name)
        const role = selected && name === 'React' ? 'primary' : 'text-muted'
        tile.findOne((node) => node.name === 'Technology icon').fills = [
          { type: 'IMAGE', imageHash: images[icon + '/Light/' + role].hash, scaleMode: 'FIT' },
        ]
        tile.resize(232, 80)
        if (name === 'React') react = tile
      }
    }
    const detail = instance(card, 'Technology details panel', { Theme: 'Light', Locale: 'PT', State: selected ? 'Selected' : 'Default' })
    detail.resize(960, detail.height)
    return { page, react }
  }
  const catalogDefault = catalog(false, 0)
  const catalogSelected = catalog(true, 1500)
  const projects = viewport('1024×768 · Light · PT · Projects', 1024, 768, 'Light', 3000, 1040)
  header(projects, 'Light', 'PT')
  at(label(projects, 'Projetos.', 'sectionDesktop', 'Light'), 88, 120)
  const projectCard = at(instance(projects, 'ProjectCard', { Theme: 'Light', Locale: 'PT', State: 'Default' }), 88, 200)
  const detailsTrigger = projectCard.findOne((node) => node.type === 'FRAME' && node.name === 'Detalhes')
  const desktopDialog = viewport('1024×768 · Light · PT · AMI-108 details', 1024, 768, 'Light', 4084, 1040)
  header(desktopDialog, 'Light', 'PT')
  at(instance(desktopDialog, 'ProjectCard', { Theme: 'Light', Locale: 'PT', State: 'Default' }), 88, 200)
  const desktopBackdrop = frame(desktopDialog, 'Modal backdrop', 1024, 768)
  styledPaint(desktopBackdrop, fixed.black, styles.fixed.backdrop, 0.7)
  const ami = instance(desktopDialog, 'ProjectDetailsDialog', { Theme: 'Light', Layout: 'Desktop', State: 'Open' })
  at(ami, 24, (768 - ami.height) / 2)
  const narrowProjects = viewport('375×812 · Dark · EN · Projects', 375, 812, 'Dark', 5180, 1040)
  header(narrowProjects, 'Dark', 'EN')
  at(label(narrowProjects, 'Projects.', 'sectionMobile', 'Dark'), 24, 112)
  const narrowCard = at(instance(narrowProjects, 'ProjectCard', { Theme: 'Dark', Locale: 'EN', State: 'Default' }), 24, 180)
  const narrowDialog = viewport('375×812 · Dark · EN · Adventure Files details', 375, 812, 'Dark', 5620, 1040)
  header(narrowDialog, 'Dark', 'EN')
  const mobileBackdrop = frame(narrowDialog, 'Modal backdrop', 375, 812)
  styledPaint(mobileBackdrop, fixed.black, styles.fixed.backdrop, 0.7)
  const adventure = at(instance(narrowDialog, 'ProjectDetailsDialog', { Theme: 'Dark', Layout: 'Mobile', State: 'Open' }), 12, 36)
  const narrowContent = adventure.findOne((node) => node.type === 'FRAME' && node.name === 'Dialog content')
  if (!narrowContent) throw new Error('Mobile dialog content missing')
  const contact = hero('1440×900 · Light · PT · Contact open', 1440, 900, 'Light', 'PT', 0, 2080)
  const contactBackdrop = frame(contact.page, 'Modal backdrop', 1440, 900)
  styledPaint(contactBackdrop, fixed.black, styles.fixed.backdrop, 0.7)
  const contactPanel = instance(contact.page, 'ContactModal', { Theme: 'Light', Locale: 'PT', State: 'Open' })
  at(contactPanel, 432, (900 - contactPanel.height) / 2)
  const contactClose = at(instance(contact.page, 'Icon button', { Theme: 'Light', State: 'Default', Icon: 'Close' }),
    944, contactPanel.y + 16)

  function link(sourceFrame, node, destination, action) {
    if (!node) throw new Error('Prototype trigger missing for ' + destination.name)
    const x = node.absoluteTransform[0][2] - sourceFrame.absoluteTransform[0][2]
    const y = node.absoluteTransform[1][2] - sourceFrame.absoluteTransform[1][2]
    const hotspot = at(frame(sourceFrame, action, node.width, node.height), x, y)
    hotspot.fills = [solid(fixed.white, 0)]
    bindings.push(hotspot.setReactionsAsync([{
      trigger: { type: 'ON_CLICK' },
      actions: [{ type: 'NODE', destinationId: destination.id, navigation: 'NAVIGATE', transition: null, preserveScrollPosition: false }],
    }]))
  }
  const closeControl = (dialog) => dialog.findOne((node) => node.type === 'INSTANCE' && node.name === 'Icon button')
  link(mobile.page, mobile.toggle, menu.page, 'Open mobile menu')
  link(menu.page, menu.toggle, mobile.page, 'Close mobile menu')
  link(catalogDefault.page, catalogDefault.react, catalogSelected.page, 'Select React')
  link(catalogSelected.page, catalogSelected.react, catalogDefault.page, 'Clear React selection')
  link(projects, detailsTrigger, desktopDialog, 'Open AMI-108 details')
  link(narrowProjects, narrowCard.findOne((node) => node.type === 'FRAME' && node.name === 'Details'),
    narrowDialog, 'Open Adventure Files details')
  link(desktopDialog, closeControl(ami), projects, 'Close AMI-108 details')
  link(narrowDialog, closeControl(adventure), narrowProjects, 'Close Adventure Files details')
  link(desktop.page, desktop.cta, contact.page, 'Open contact')
  link(contact.page, contactClose, desktop.page, 'Close contact')
  const flows = [
    [desktop.page, 'Desktop and contact'], [mobile.page, 'Mobile menu'],
    [catalogDefault.page, 'Technology selection'], [projects, 'Desktop project details'],
    [narrowProjects, 'Mobile project details'],
  ].map(([node, name]) => ({ nodeId: node.id, name }))
  return { flows, desktopDialogHeight: ami.height, mobileBodyId: narrowContent.id, prototypeLinks: 10 }
}

const expectedPages = data.checkpoint.pages
const checkpointComponents = expectedPages[1]
const expectedSets = checkpointComponents.sets
const authorizedUrl = 'https://www.figma.com/design/' + fileKey

async function preflight(message) {
  const url = /^https:\/\/www\.figma\.com\/design\/([^/?#]+)(?:[/?#]|$)/.exec(message.url ?? '')
  if (figma.editorType !== 'figma' || url?.[1] !== fileKey || (figma.fileKey && figma.fileKey !== fileKey)) {
    throw new Error('Open the authorized file and paste its Figma Design URL: ' + authorizedUrl)
  }
  if (figma.root.getPluginData(marker)) throw new Error('This file already has a DP-02 continuation record. No changes made.')
  const pages = figma.root.children
  if (pages.length !== expectedPages.length || expectedPages.some(({ id, name }) => !pages.some((p) => p.id === id && p.name === name))) {
    throw new Error('The three checkpoint pages do not match the authorized document.')
  }
  const [foundation, components, layouts] = expectedPages.map(({ id }) => pages.find((page) => page.id === id))
  await Promise.all([foundation, components, layouts].map((page) => page.loadAsync()))
  if ([foundation, components].some((page, index) => expectedPages[index].top.some(([id, name, type]) =>
    !page.children.some((node) => node.id === id && node.name === name && node.type === type)))) {
    throw new Error('The foundation and review anchors do not match the checkpoint.')
  }
  if (layouts.children.length || layouts.flowStartingPoints.length) {
    throw new Error('Responsive Layouts already has content or prototype flows. Existing content was preserved.')
  }
  const library = new Map()
  for (const [id, name, variants] of expectedSets) {
    const set = components.children.find((node) => node.id === id)
    if (set?.type !== 'COMPONENT_SET' || set.name !== name || set.children.length !== variants.length ||
        variants.some(([variantId, variantName]) => !set.children.some((node) => node.id === variantId && node.name === variantName))) {
      throw new Error('Incompatible checkpoint component: ' + name)
    }
    library.set(name, new Map(set.children.map((variant) => [variant.name, variant])))
  }
  if (components.children.some((node) => node.type === 'COMPONENT_SET' && !library.has(node.name))) {
    throw new Error('The component page has additional sets. Review them before attempting continuation.')
  }
  const [paintStyles, textStyles, available] = await Promise.all([
    figma.getLocalPaintStylesAsync(), figma.getLocalTextStylesAsync(), figma.listAvailableFontsAsync(),
  ])
  if (paintStyles.length !== 42 || textStyles.length !== 18) throw new Error('Style counts do not match the checkpoint.')
  const paintByName = new Map(paintStyles.map((style) => [style.name, style]))
  function verifyPaint(name, hex, opacity = 1) {
    const style = paintByName.get(name)
    const actual = style?.paints?.[0]
    const expected = solid(hex, opacity)
    if (style?.paints.length !== 1 || actual?.type !== 'SOLID' ||
        Math.abs((actual.opacity ?? 1) - opacity) > 0.001 ||
        ['r', 'g', 'b'].some((channel) => Math.abs(actual.color[channel] - expected.color[channel]) > 0.002)) {
      throw new Error('Incompatible local paint style: ' + name)
    }
    return style
  }
  const colors = Object.fromEntries(Object.entries(data.palette).map(([theme, roles]) => [theme,
    Object.fromEntries(Object.entries(roles).map(([role, value]) => [role, verifyPaint(theme + '/' + role, value)])),
  ]))
  const fixedStyles = Object.fromEntries(Object.entries(fixed).map(([key, hex]) => [key, verifyPaint('Fixed/' + key, hex)]))
  fixedStyles.backdrop = verifyPaint('Fixed/backdrop', fixed.black, 0.7)
  const chart = Object.fromEntries([...Object.entries(data.chart), ['fallback', '#668d83']].map(([key, hex]) =>
    [key, verifyPaint('Chart/' + key, hex)]))
  const normalized = (value) => value.toLowerCase().replace(/[ -]/g, '')
  const text = Object.fromEntries(Object.entries(type).map(([key, [font, size, line, tracking]]) => {
    const style = textStyles.find((entry) => entry.name === 'Type/' + key)
    if (!style || style.fontSize !== size || style.fontName.family !== fonts[font].family ||
        normalized(style.fontName.style) !== normalized(fonts[font].style) ||
        style.lineHeight.unit !== 'PIXELS' || Math.abs(style.lineHeight.value - line) > 0.02 ||
        style.letterSpacing.unit !== 'PERCENT' || Math.abs(style.letterSpacing.value - tracking) > 0.02) {
      throw new Error('Incompatible local text style: Type/' + key)
    }
    return [key, style]
  }))
  for (const [key, requested] of Object.entries(fonts)) {
    const match = available.find(({ fontName }) => fontName.family === requested.family &&
      normalized(fontName.style) === normalized(requested.style))
    if (!match) throw new Error('Required font unavailable: ' + requested.family + ' ' + requested.style)
    await figma.loadFontAsync(match.fontName)
    fonts[key] = match.fontName
  }
  return { components, layouts, library, styles: { colors, fixed: fixedStyles, chart, text } }
}

async function generate(message) {
  const { components, layouts, library, styles } = await preflight(message)
  const imagePaths = ['/images/hero-illustration-1024.webp', ...data.projects.map((project) => project.image),
    ...data.technologies.flatMap(({ icon }) => Object.keys(data.palette).flatMap((theme) =>
      ['primary', 'text-muted'].map((role) => icon + '/' + theme + '/' + role)))]
  const images = Object.fromEntries(imagePaths.map((path) => [path, figma.createImage(figma.base64Decode(message.images[path]))]))
  const originalPage = figma.currentPage
  const originalFlows = layouts.flowStartingPoints
  const created = []
  const bindings = []
  const log = { source: data.source, components: [], frames: [] }
  let wroteFlows = false
  let wroteMarker = false
  try {
    await figma.setCurrentPageAsync(components)
    const result = buildDesign(components, layouts, styles, images, bindings, library, created, log)
    await Promise.all(bindings)
    if (result.desktopDialogHeight > 752) throw new Error('AMI-108 details exceed the desktop viewport height cap.')
    if (log.components.length !== 8 || log.frames.length !== 13) throw new Error('Incomplete continuation structure.')
    layouts.flowStartingPoints = result.flows
    wroteFlows = true
    Object.assign(log, result)
    figma.root.setPluginData(marker, JSON.stringify(log))
    wroteMarker = true
    await figma.setCurrentPageAsync(layouts)
    figma.viewport.scrollAndZoomIntoView(layouts.children)
    figma.commitUndo()
    return log
  } catch (error) {
    await Promise.allSettled(bindings)
    if (wroteMarker) figma.root.setPluginData(marker, '')
    if (wroteFlows) layouts.flowStartingPoints = originalFlows
    for (const node of created.reverse()) {
      if (!node.removed) node.remove()
    }
    await figma.setCurrentPageAsync(originalPage)
    throw error
  }
}

figma.showUI(__html__, { width: 420, height: 350, title: 'Developer Portfolio — DP-02 continuation' })
let running = false
figma.ui.onmessage = async (message) => {
  if (message.type !== 'create' || running) return
  running = true
  try {
    const result = await generate(message)
    figma.ui.postMessage({
      message: 'Created ' + result.components.length + ' component sets and ' + result.frames.length +
        ' viewport frames. AMI-108 height: ' + Math.round(result.desktopDialogHeight) + ' px. Review the canvas before sharing.',
      receipt: JSON.stringify(result, null, 2),
    })
  } catch (error) {
    figma.ui.postMessage({ message: error instanceof Error ? error.message : String(error) })
  } finally {
    running = false
  }
}
