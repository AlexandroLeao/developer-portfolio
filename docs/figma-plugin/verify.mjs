import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'

const script = await readFile(resolve(process.argv[2] ?? '../dp02-figma-continuation', 'code.js'), 'utf8')
let id = 0
class Node {
  constructor(type) {
    this.type = type
    this.name = type
    this.id = String(++id)
    this.children = []
    this.width = this.height = 100
    this.x = this.y = 0
    this.pluginData = new Map()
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
  findOne(predicate) { return descend(this).find(predicate) }
  async setFillStyleIdAsync(id) { assert.ok(id); this.fillStyleId = id }
  async setTextStyleIdAsync(id) { assert.ok(id); this.textStyleId = id }
  async setReactionsAsync(reactions) { this.reactions = reactions }
  addComponentProperty(name, type, value) {
    assert.equal(type, 'TEXT')
    assert.equal(typeof value, 'string')
    return name + '#' + this.id
  }
  setProperties(properties) {
    for (const [key, value] of Object.entries(properties)) {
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
  createInstance() { return this.clone('INSTANCE') }
}
const descend = (node) => node.children.flatMap((child) => [child, ...descend(child)])

function host({ occupied = false, changedPaint = false, missingVariant = false, failBinding = false,
  failFont = false, activeFileKey } = {}) {
  const root = new Node('DOCUMENT')
  const messages = []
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
    loadFontAsync: async () => { if (failFont) throw new Error('missing font') },
    base64Decode: (value) => { assert.equal(value, 'test-png'); return value },
    createImage: () => ({ hash: 'image' }),
    createFrame: () => create('FRAME'),
    createComponent: () => create('COMPONENT'),
    createText: () => create('TEXT'),
    createRectangle: () => create('RECTANGLE'),
    createEllipse: () => create('ELLIPSE'),
    setCurrentPageAsync: async (page) => { currentPage = page },
    viewport: { scrollAndZoomIntoView: () => {} },
    commitUndo: () => {},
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
          label.componentPropertyReferences = { characters: 'Label#' + variantId }
        }
        if (name === 'Header') {
          const toggle = create('INSTANCE', component)
          toggle.name = 'Icon button'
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
  return { root, initial, components, layouts, messages, run: (url) => figma.ui.onmessage({ type: 'create', url, images }) }
}

const target = 'https://www.figma.com/design/4k68pys9OqwcRLBCRYULXu'
const signature = (file) => descend(file.root).map((node) => [node.id, node.name, node.parent.id])
const file = host()
const before = signature(file)
await file.run('https://www.figma.com/design/other')
assert.match(file.messages.at(-1).message, /authorized file/)
assert.deepEqual(signature(file), before)
await file.run(target)
assert.match(file.messages.at(-1).message, /Created 8 component sets and 13 viewport frames/)
const receipt = JSON.parse(file.messages.at(-1).receipt)
assert.equal(receipt.components.length, 8)
assert.equal(receipt.frames.length, 13)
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
assert.match(file.messages.at(-1).message, /continuation record/)
assert.deepEqual(signature(file), complete)
for (const [options, message] of [
  [{ activeFileKey: 'other' }, /authorized file/], [{ occupied: true }, /already has content/],
  [{ changedPaint: true }, /Incompatible local paint style/], [{ missingVariant: true }, /Incompatible checkpoint component/],
  [{ failFont: true }, /missing font/], [{ failBinding: true }, /simulated style failure/],
]) {
  const test = host(options)
  const prior = signature(test)
  await test.run(target)
  assert.match(test.messages.at(-1).message, message)
  assert.deepEqual(signature(test), prior)
  assert.equal(test.layouts.flowStartingPoints.length, 0)
}
console.log('Continuation mock: target guards, 8 sets, 13 frames, 10 links, 5 flows, preservation, idempotence and rollback passed')
