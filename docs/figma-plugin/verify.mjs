import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'

const script = await readFile(resolve(process.argv[2] ?? '../dp02-figma-continuation', 'code.js'), 'utf8')
let id = 0
const definitionError = 'in get_componentPropertyDefinitions: Can only get component property definitions of a component set or non-variant component'
const pngHeader = Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10])
class Node {
  constructor(type) {
    this.type = type
    this.name = type
    this.id = String(++id)
    this.children = []
    this.width = this.height = 100
    this.x = this.y = 0
    this.pluginData = new Map()
    this.definitions = {}
    this.ownReferences = null
  }
  setPluginData(key, value) { this.pluginData.set(key, value) }
  getPluginData(key) { return this.pluginData.get(key) ?? '' }
  appendChild(node) {
    node.remove()
    node.parent = this
    this.children.push(node)
  }
  remove() {
    if (!this.parent) return
    this.parent.children = this.parent.children.filter((child) => child !== this)
    this.parent = undefined
  }
  get absoluteTransform() {
    const origin = this.parent?.absoluteTransform ?? [[1, 0, 0], [0, 1, 0]]
    return [[1, 0, this.x + origin[0][2]], [0, 1, this.y + origin[1][2]]]
  }
  resize(width, height) {
    assert.ok(width > 0 && height > 0, this.name + ': ' + width + '×' + height)
    this.width = width
    this.height = height
  }
  resizeWithoutConstraints(width, height) { this.resize(width, height) }
  async getMainComponentAsync() {
    assert.equal(this.type, 'INSTANCE')
    return this.main ?? null
  }
  get componentPropertyDefinitions() {
    if (this.type !== 'COMPONENT_SET' && (this.type !== 'COMPONENT' || this.parent?.type === 'COMPONENT_SET')) {
      throw new Error(definitionError)
    }
    return this.definitions
  }
  get variantProperties() {
    assert.equal(this.type, 'COMPONENT')
    if (this.parent?.type !== 'COMPONENT_SET') return null
    return Object.fromEntries(this.name.split(', ').map((part) => part.split('=')))
  }
  get componentProperties() {
    assert.equal(this.type, 'INSTANCE')
    const owner = this.main.parent?.type === 'COMPONENT_SET' ? this.main.parent : this.main
    return Object.fromEntries(Object.entries(owner.componentPropertyDefinitions).map(([key, { type, defaultValue }]) =>
      [key, { type, value: defaultValue }]))
  }
  get componentPropertyReferences() { return this.ownReferences }
  set componentPropertyReferences(references) {
    const key = references.characters
    if (key) {
      assert.equal(this.type, 'TEXT')
      let component = this.parent
      while (component && component.type !== 'COMPONENT') component = component.parent
      assert.ok(component, 'label is inside a component')
      const owner = component.parent?.type === 'COMPONENT_SET' ? component.parent : component
      assert.equal(owner.componentPropertyDefinitions[key]?.type, 'TEXT')
    }
    this.ownReferences = references
  }
  getRangeAllFontNames(start, end) {
    assert.equal(this.type, 'TEXT')
    assert.ok(start >= 0 && end <= this.characters.length && end > start)
    return [this.fontName]
  }
  findOne(predicate) { return descend(this).find(predicate) }
  async setFillStyleIdAsync(id) { assert.ok(id); this.fillStyleId = id }
  async setTextStyleIdAsync(id) { assert.equal(this.type, 'TEXT'); assert.ok(id); this.textStyleId = id }
  async setReactionsAsync(reactions) { assert.equal(this.type, 'FRAME'); this.reactions = reactions }
  addComponentProperty(name, type, value) {
    assert.equal(type, 'TEXT')
    assert.equal(typeof value, 'string')
    const key = name + '#' + this.id
    this.componentPropertyDefinitions[key] = { type, defaultValue: value }
    return key
  }
  setProperties(properties) {
    assert.equal(this.type, 'INSTANCE')
    for (const [key, value] of Object.entries(properties)) {
      assert.equal(this.componentProperties[key]?.type, 'TEXT')
      const text = this.findOne((child) => child.componentPropertyReferences?.characters === key)
      assert.ok(text, key)
      text.characters = value
    }
  }
  clone(type = this.type) {
    const clone = Object.assign(new Node(type), this, { type, id: String(++id), parent: undefined, children: [] })
    for (const child of this.children) clone.appendChild(child.clone())
    return clone
  }
  createInstance() {
    assert.equal(this.type, 'COMPONENT')
    const instance = this.clone('INSTANCE')
    instance.main = this
    return instance
  }
}
const descend = (node) => node.children.flatMap((child) => [child, ...descend(child)])

function host({ occupied = false, changedPaint = false, missingVariant = false, failBinding = false,
  failFont = false, badImage = false, failAfterReceipt = false, activeFileKey } = {}) {
  const root = new Node('DOCUMENT')
  const messages = []
  const api = { fontsLoaded: 0, imagesCreated: 0, pageChanges: 0, undoCommits: 0 }
  let currentPage
  let paints
  let texts
  function create(type, parent = currentPage) {
    const node = new Node(type)
    parent.appendChild(node)
    if (failBinding && type === 'TEXT') node.setTextStyleIdAsync = async () => { throw new Error('simulated style failure') }
    return node
  }
  const figma = {
    root, editorType: 'figma', fileKey: activeFileKey, showUI: () => {},
    ui: { postMessage: (message) => messages.push(message) },
    get currentPage() { return currentPage },
    getLocalPaintStylesAsync: async () => paints,
    getLocalTextStylesAsync: async () => texts,
    listAvailableFontsAsync: async () => [
      ['Inter', 'Regular'], ['Inter', 'Medium'], ['Inter', 'SemiBold'],
      ['Outfit', 'Bold'], ['Outfit', 'SemiBold'],
    ].map(([family, style]) => ({ fontName: { family, style } })),
    loadFontAsync: async () => { api.fontsLoaded++; if (failFont) throw new Error('missing font') },
    base64Decode: (value) => { assert.equal(value, 'test-png'); return badImage ? new Uint8Array(8) : pngHeader },
    createImage: (bytes) => { api.imagesCreated++; assert.deepEqual(bytes, pngHeader); return { hash: 'image' } },
    createFrame: () => create('FRAME'),
    createComponent: () => create('COMPONENT'),
    createText: () => create('TEXT'),
    createRectangle: () => create('RECTANGLE'),
    createEllipse: () => create('ELLIPSE'),
    setCurrentPageAsync: async (page) => { api.pageChanges++; currentPage = page },
    viewport: { scrollAndZoomIntoView: () => { if (failAfterReceipt) throw new Error('simulated failure after receipt') } },
    commitUndo: () => { api.undoCommits++ },
    combineAsVariants: (nodes, parent) => {
      const set = create('COMPONENT_SET', parent)
      for (const node of nodes) set.appendChild(node)
      return set
    },
  }
  const evaluated = runInNewContext(script + '\n;({ data, type, fonts, fixed, solid })', { figma, __html__: '' })
  const { data, type, fonts, fixed, solid } = evaluated

  for (const spec of data.checkpoint.pages) {
    const page = create('PAGE', root)
    page.id = spec.id
    page.name = spec.name
    page.loadAsync = async () => {}
    page.flowStartingPoints = []
    for (const [id, name, nodeType] of spec.top) {
      const node = create(nodeType, page)
      node.id = id
      node.name = name
    }
    for (const [id, name, variants] of spec.sets) {
      const set = page.children.find((node) => node.id === id)
      for (const [variantId, variantName] of variants) {
        const component = create('COMPONENT', set)
        component.id = variantId
        component.name = variantName
        if (['Primary button', 'Secondary button', 'Technology category'].includes(name)) {
          const label = create('TEXT', component)
          const key = 'Label#' + id
          set.definitions[key] = { type: 'TEXT', defaultValue: 'Sample' }
          label.characters = 'Sample'
          label.fontName = { family: 'Inter', style: 'Regular' }
          label.componentPropertyReferences = { characters: key }
        }
        if (name === 'Header') {
          const toggle = create('INSTANCE', component)
          toggle.name = 'Icon button'
          toggle.main = page.children.find((node) => node.name === 'Icon button')?.children[0]
        }
      }
    }
  }
  const [initial, components, layouts] = root.children
  currentPage = initial
  if (occupied) create('FRAME', layouts).name = 'Manual edit'
  if (missingVariant) components.children.find((node) => node.type === 'COMPONENT_SET').children[0].remove()
  const groups = { ...data.palette, Fixed: { ...fixed, backdrop: fixed.black }, Chart: { ...data.chart, fallback: '#668d83' } }
  paints = data.checkpoint.styles.paint.map((name) => {
    const [namespace, key] = name.split('/')
    const hex = changedPaint && name === 'Light/primary' ? '#ff00ff' : groups[namespace][key]
    return { id: name, name, paints: [solid(hex, key === 'backdrop' ? 0.7 : 1)] }
  })
  texts = data.checkpoint.styles.text.map((name) => {
    const [font, size, line, tracking] = type[name.split('/')[1]]
    return { name, id: name, fontName: fonts[font], fontSize: size, lineHeight: { unit: 'PIXELS', value: line },
      letterSpacing: { unit: 'PERCENT', value: tracking } }
  })
  const images = Object.fromEntries(['/images/hero-illustration-1024.webp', ...data.projects.map((p) => p.image),
    ...data.technologies.flatMap(({ icon }) => ['Light', 'Dark'].flatMap((theme) =>
      ['primary', 'text-muted'].map((role) => icon + '/' + theme + '/' + role)))].map((key) => [key, 'test-png']))
  return { root, initial, components, layouts, messages, api,
    action: (type, url = target) => figma.ui.onmessage({ type, url, images }),
    run: async (url = target) => {
      await figma.ui.onmessage({ type: 'diagnose', url })
      if (messages.at(-1).canContinue) await figma.ui.onmessage({ type: 'create', url, images })
    } }
}

const target = 'https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu'
const signature = (file) => descend(file.root).map((node) => [node.id, node.name, node.parent.id])
const file = host()
const before = signature(file)
const originalSet = file.components.children.find((node) => node.name === 'Primary button')
const originalVariant = originalSet.children[0]
assert.throws(() => originalVariant.componentPropertyDefinitions, { message: definitionError })
await file.action('diagnose')
assert.equal(file.messages.at(-1).canContinue, true, file.messages.at(-1).message)
const nativeGetterRegression = JSON.parse(file.messages.at(-1).diagnosis)
const inspectedSet = nativeGetterRegression.families.find((node) => node.id === originalSet.id)
const inspectedVariant = inspectedSet.variants.find((node) => node.id === originalVariant.id)
assert.equal(inspectedSet.ownProperties['Label#' + originalSet.id].type, 'TEXT')
assert.deepEqual(inspectedVariant.ownProperties, {})
assert.equal(inspectedVariant.inheritedFrom.id, originalSet.id)
assert.deepEqual(inspectedVariant.variantProperties, { Theme: 'Light', State: 'Default' })
assert.deepEqual(file.api, { fontsLoaded: 0, imagesCreated: 0, pageChanges: 0, undoCommits: 0 })
assert.deepEqual(signature(file), before)
await file.run('https://www.figma.com/design/other')
assert.match(file.messages.at(-1).message, /authorized file/)
assert.deepEqual(signature(file), before)
await file.run(target)
assert.match(file.messages.at(-1).message, /Created 8 new sets and 13 viewport frames/)
const receipt = JSON.parse(file.messages.at(-1).receipt)
assert.equal(receipt.created.families.length, 8)
assert.equal(receipt.created.frames.length, 13)
assert.deepEqual(signature(file).filter(([id]) => before.some(([existing]) => existing === id)), before)
assert.equal(file.components.children.filter((node) => node.type === 'COMPONENT_SET').length, 19)
assert.equal(file.layouts.flowStartingPoints.length, 5)
const nodes = descend(file.root)
assert.ok(nodes.some((node) => node.type === 'INSTANCE'))
assert.ok(nodes.some((node) => node.layoutMode === 'VERTICAL'))
assert.equal(nodes.filter((node) => node.reactions).length, 10)
for (const node of nodes.filter((node) => node.reactions)) {
  assert.ok(file.layouts.children.some((frame) => frame.id === node.reactions[0].actions[0].destinationId))
}
const complete = signature(file)
await file.run(target)
assert.match(file.messages.at(-1).message, /receipt is already recorded/)
assert.deepEqual(signature(file), complete)
for (const [options, message] of [
  [{ activeFileKey: 'other' }, /authorized file/], [{ occupied: true }, /already has content/],
  [{ changedPaint: true }, /Incompatible local paint style/], [{ missingVariant: true }, /Incompatible checkpoint component/],
  [{ failFont: true }, /missing font/], [{ failBinding: true }, /simulated style failure/],
  [{ badImage: true }, /Invalid PNG signature/], [{ failAfterReceipt: true }, /simulated failure after receipt/],
]) {
  const test = host(options)
  const prior = signature(test)
  await test.run(target)
  assert.match(test.messages.at(-1).diagnosis ?? test.messages.at(-1).message, message)
  assert.deepEqual(signature(test), prior)
  assert.equal(test.layouts.flowStartingPoints.length, 0)
  assert.equal(test.root.getPluginData('dp02-continuation-v1'), '')
}
const getSet = (file, name) => file.components.children.find((node) => node.name === name)
const add = (test, ...names) => {
  for (const name of names) test.components.appendChild(getSet(file, name).clone())
}
const intermediate = host()
add(intermediate, 'ExperienceCard', 'ExperienceTimeline', 'CertificationCard')
const timeline = getSet(intermediate, 'ExperienceTimeline')
timeline.children[1].remove()
const intermediateBefore = signature(intermediate)
await intermediate.action('create')
assert.match(intermediate.messages.at(-1).message, /Run the diagnosis again/)
await intermediate.action('diagnose')
const audit = JSON.parse(intermediate.messages.at(-1).diagnosis)
assert.equal(intermediate.messages.at(-1).canContinue, true)
assert.deepEqual(signature(intermediate), intermediateBefore)
assert.equal(audit.families.length, 14)
assert.deepEqual(audit.missing.filter((item) => item.family === 'ExperienceTimeline').map((item) => item.variant),
  ['Theme=Dark, Locale=EN, State=Selected'])
await intermediate.action('create')
const resumed = JSON.parse(intermediate.messages.at(-1).receipt)
assert.equal(resumed.created.families.length, 5)
assert.equal(resumed.created.frames.length, 13)
assert.equal(resumed.created.connections.length, 10)
assert.equal(resumed.created.variants.filter((item) => item.family === 'ExperienceTimeline').length, 1)
assert.deepEqual(signature(intermediate).filter(([id]) => intermediateBefore.some(([old]) => old === id)), intermediateBefore)

const completeLibrary = host()
add(completeLibrary, ...receipt.created.families.map(({ name }) => name))
await completeLibrary.run()
const layoutsOnly = JSON.parse(completeLibrary.messages.at(-1).receipt)
assert.equal(layoutsOnly.created.families.length, 0)
assert.equal(layoutsOnly.created.variants.length, 0)
assert.equal(layoutsOnly.created.frames.length, 13)

for (const [change, expected] of [
  [(test) => { add(test, 'ExperienceCard'); getSet(test, 'ExperienceCard').children[0].findOne((node) => node.type === 'TEXT' &&
    node.characters.includes('Supervisor')).characters = 'Wrong fixture' }, /missing expected localized source fixture/],
  [(test) => add(test, 'CertificationCard', 'CertificationCard'), /Duplicate or incompatible family identity/],
  [(test) => { add(test, 'ExperienceTimeline'); const set = getSet(test, 'ExperienceTimeline'); set.appendChild(set.children[0].clone()) },
    /Duplicate or incompatible variant/],
]) {
  const test = host()
  change(test)
  const prior = signature(test)
  await test.action('diagnose')
  assert.equal(test.messages.at(-1).canContinue, false)
  assert.match(JSON.parse(test.messages.at(-1).diagnosis).conflicts.join(' '), expected)
  assert.deepEqual(signature(test), prior)
}
const changed = host()
await changed.action('diagnose')
add(changed, 'ExperienceCard')
await changed.action('create')
assert.match(changed.messages.at(-1).message, /active document changed/)
assert.equal(changed.layouts.children.length, 0)

const partialFailure = host({ failBinding: true })
add(partialFailure, 'Technology tile')
const tile = getSet(partialFailure, 'Technology tile')
tile.children[0].remove()
const originalSize = [tile.width, tile.height]
const prior = signature(partialFailure)
await partialFailure.run()
assert.match(partialFailure.messages.at(-1).message, /simulated style failure/)
assert.deepEqual(signature(partialFailure), prior)
assert.deepEqual([tile.width, tile.height], originalSize)
assert.equal(partialFailure.layouts.flowStartingPoints.length, 0)
console.log('Continuation mock: read-only inventory, intermediate states, reuse, conflicts, duplication, stale review, partial rollback and rerun passed')
