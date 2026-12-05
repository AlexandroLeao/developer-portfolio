// Eye coordinates calibrated against the approved 640 × 480 WebP poses.
const W = 640
const H = 480
const PATCH = { x: 236, y: 166, width: 158, height: 69 }
const EYES = [{ x: 277, y: 200, whiteX: 272 }, { x: 356, y: 200, whiteX: 359 }]

function surface(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  return ctx ? { canvas, ctx } : null
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

export function gazeOffset(dx: number, dy: number) {
  const x = dx / 28
  const y = dy / 28
  const length = Math.max(1, Math.hypot(x / 5, y / 5))
  return { x: x / length, y: y / length }
}

// Derive tiny transparent overlays from the existing images, once per mount.
// No additional downloads, model, synthetic face or full-frame animation loop.
export function createMascotEyes(base: HTMLImageElement, poke: HTMLImageElement, output: HTMLCanvasElement) {
  if (!base.naturalWidth || !poke.naturalWidth) return null
  const original = surface(W, H)
  const closed = surface(W, H)
  const clean = surface(PATCH.width, PATCH.height)
  const blink = surface(PATCH.width, PATCH.height)
  const target = output.getContext('2d')
  if (!original || !closed || !clean || !blink || !target) return null
  original.ctx.drawImage(base, 0, 0, W, H)
  closed.ctx.drawImage(poke, 0, 0, W, H)
  const pixels = original.ctx.getImageData(0, 0, W, H).data
  const closedPixels = closed.ctx.getImageData(0, 0, W, H).data
  const cleanData = clean.ctx.createImageData(PATCH.width, PATCH.height)
  const blinkData = blink.ctx.createImageData(PATCH.width, PATCH.height)
  const sample = (x: number, y: number) => (Math.round(y) * W + Math.round(x)) * 4

  for (let py = 0; py < PATCH.height; py++) {
    for (let px = 0; px < PATCH.width; px++) {
      const x = px + PATCH.x
      const y = py + PATCH.y
      const i = (py * PATCH.width + px) * 4
      for (const eye of EYES) {
        const dx = x - eye.x
        const dy = y - eye.y
        const r = Math.hypot(dx, dy)
        if (r < 19) {
          // Replace the original pupil with the surrounding clay sclera texture.
          // Interpolate vertically from the white ring, avoiding the eye rim.
          const sx = clamp(x, eye.x - 12, eye.x + 12)
          const top = sample(sx, eye.y - 21)
          const bottom = sample(sx, eye.y + 21)
          const t = clamp((dy + 21) / 42, 0, 1)
          for (let c = 0; c < 3; c++) cleanData.data[i + c] = pixels[top + c] * (1 - t) + pixels[bottom + c] * t
          cleanData.data[i + 3] = 255 * clamp((19 - r) / 2, 0, 1)
        }
        const bx = x - eye.whiteX
        const by = y - eye.y
        const ellipse = Math.hypot(bx / 34, by / 34)
        if (ellipse < 1) {
          // The closed eyelid is sampled from the approved poke pose.
          // Mirror it for the other eye; soften only the perimeter.
          const source = sample(355 + (eye.whiteX < 300 ? -bx : bx), 200 + by)
          for (let c = 0; c < 3; c++) blinkData.data[i + c] = closedPixels[source + c]
          blinkData.data[i + 3] = 255 * clamp((1 - ellipse) / 0.13, 0, 1)
        }
      }
    }
  }
  clean.ctx.putImageData(cleanData, 0, 0)
  blink.ctx.putImageData(blinkData, 0, 0)
  output.width = PATCH.width
  output.height = PATCH.height

  return (x: number, y: number, blinking: boolean) => {
    target.clearRect(0, 0, PATCH.width, PATCH.height)
    output.hidden = !blinking && Math.hypot(x, y) < 0.2
    if (output.hidden) return
    if (blinking) {
      target.drawImage(blink.canvas, 0, 0)
      return
    }
    target.drawImage(clean.canvas, 0, 0)
    for (const eye of EYES) {
      const left = eye.x - PATCH.x + x
      const top = eye.y - PATCH.y + y
      target.save()
      target.beginPath()
      target.arc(left, top, 16.1, 0, Math.PI * 2)
      target.clip()
      target.drawImage(original.canvas, eye.x - 17, eye.y - 17, 34, 34, left - 17, top - 17, 34, 34)
      target.restore()
    }
  }
}
