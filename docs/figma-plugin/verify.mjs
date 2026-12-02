import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { runInNewContext } from 'node:vm'

const script = await readFile(resolve(process.argv[2] ?? '../dp02-figma-local', 'code.js'), 'utf8')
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

function host({ nonblank = false, failBinding = false, failFont = false } = {}) {
  const root = new Node('DOCUMENT')
  const initial = new Node('PAGE')
  root.appendChild(initial)
  if (nonblank) initial.appendChild(new Node('FRAME'))
  const styles = []
  const messages = []
  function create(type, parent = initial) {
    const node = new Node(type)
    parent.appendChild(node)
    if (failBinding && type === 'TEXT') node.setTextStyleIdAsync = async () => { throw new Error('simulated style failure') }
    return node
  }
  function style(type) {
    const style = new Node(type)
    styles.push(style)
    style.remove = () => styles.splice(styles.indexOf(style), 1)
    return style
  }
  const figma = {
    root, editorType: 'figma', showUI: () => {}, loadAllPagesAsync: async () => {},
    ui: { postMessage: (message) => messages.push(message.message) },
    getLocalPaintStylesAsync: async () => styles.filter((style) => style.type === 'PAINT'),
    getLocalTextStylesAsync: async () => styles.filter((style) => style.type === 'TEXT'),
    getLocalEffectStylesAsync: async () => [],
    getLocalGridStylesAsync: async () => [],
    variables: { getLocalVariableCollectionsAsync: async () => [] },
    listAvailableFontsAsync: async () => [
      ['Inter', 'Regular'], ['Inter', 'Medium'], ['Inter', 'SemiBold'],
      ['Outfit', 'Bold'], ['Outfit', 'SemiBold'],
    ].map(([family, style]) => ({ fontName: { family, style } })),
    loadFontAsync: async () => { if (failFont) throw new Error('missing font') },
    base64Decode: (value) => { assert.equal(value, 'test-png'); return value },
    createImage: () => ({ hash: 'image' }),
    createPaintStyle: () => style('PAINT'),
    createTextStyle: () => style('TEXT'),
    createPage: () => create('PAGE', root),
    createFrame: () => create('FRAME'),
    createNodeFromSvg: (svg) => { assert.ok(svg.startsWith('<svg ')); return create('FRAME') },
    createComponent: () => create('COMPONENT'),
    createText: () => create('TEXT'),
    createRectangle: () => create('RECTANGLE'),
    createEllipse: () => create('ELLIPSE'),
    setCurrentPageAsync: async () => {},
    viewport: { scrollAndZoomIntoView: () => {} },
    commitUndo: () => {},
    combineAsVariants: (nodes, parent) => {
      const set = create('COMPONENT_SET', parent)
      for (const node of nodes) set.appendChild(node)
      return set
    },
  }
  const data = runInNewContext(script + '\ndata', { figma, __html__: '' })
  const images = Object.fromEntries(['/images/hero-illustration-1024.webp', ...data.projects.map((p) => p.image),
    ...data.technologies.flatMap(({ icon }) => ['Light', 'Dark'].flatMap((theme) =>
      ['primary', 'text-muted'].map((role) => icon + '/' + theme + '/' + role)))].map((key) => [key, 'test-png']))
  return { figma, root, initial, messages, styles, data, run: (name) => figma.ui.onmessage({ type: 'create', name, images }) }
}

const target = 'Developer Portfolio — Design System'
const file = host()
await file.run('Unrelated')
assert.match(file.messages.at(-1), /intended Figma/)
assert.equal(file.initial.children.length, 0)
await file.run(target)
assert.match(file.messages.at(-1), /Created 3 pages, 19 component sets and 13 viewport frames/)
assert.deepEqual(file.root.children.map((page) => page.name), ['01 — Foundations', '02 — Components', '03 — Responsive Layouts'])
assert.equal(file.styles.filter((style) => /^(Light|Dark)\//.test(style.name)).length, 14)
assert.ok(descend(file.root).some((node) => node.type === 'INSTANCE'))
assert.ok(descend(file.root).some((node) => node.layoutMode === 'VERTICAL'))
assert.equal(descend(file.root).filter((node) => node.reactions).length, 10)
for (const node of descend(file.root).filter((node) => node.reactions)) {
  assert.ok(file.root.children[2].children.some((frame) => frame.id === node.reactions[0].actions[0].destinationId))
}
const originalCount = descend(file.root).length
await file.run(target)
assert.match(file.messages.at(-1), /already contains/)
assert.equal(descend(file.root).length, originalCount)
for (const [options, message] of [[{ nonblank: true }, /empty page/], [{ failFont: true }, /missing font/], [{ failBinding: true }, /simulated style failure/]]) {
  const test = host(options)
  await test.run(target)
  assert.match(test.messages.at(-1), message)
  assert.equal(test.root.children.length, 1)
  assert.equal(test.initial.name, 'PAGE')
  assert.equal(test.initial.children.length, options.nonblank ? 1 : 0)
  assert.equal(test.styles.length, 0)
}
console.log('Plugin mock: generated structure, native-node requests, prototype wiring, rerun guard, preflight and rollback pass')
