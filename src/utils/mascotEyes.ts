// Eye coordinates calibrated against the approved 640 × 480 WebP poses.
const W = 640
const H = 480
const PATCH = { x: 236, y: 166, width: 158, height: 69 }
const EYES = [{ x: 277, y: 200, whiteX: 272, rx: 32 }, { x: 356, y: 200, whiteX: 359, rx: 31 }]
const LID_RY = 32.5
export type EyeExpression = 'open' | 'blink' | 'half'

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
export function createMascotEyes(base: HTMLImageElement, output: HTMLCanvasElement) {
  if (!base.naturalWidth) return null
  const original = surface(W, H)
  const clean = surface(PATCH.width, PATCH.height)
  const lids = surface(PATCH.width, PATCH.height)
  const target = output.getContext('2d')
  if (!original || !clean || !lids || !target) return null
  original.ctx.drawImage(base, 0, 0, W, H)
  const pixels = original.ctx.getImageData(0, 0, W, H).data
  const cleanData = clean.ctx.createImageData(PATCH.width, PATCH.height)
  const lidData = lids.ctx.createImageData(PATCH.width, PATCH.height)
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
        // Build a clean clay eyelid from unobstructed facial skin between
        // the eyes. Never copy the poke frame: its brow, wink and moustache
        // are displaced and introduce dark fragments inside the old mask.
        const bx = x - eye.whiteX
        const by = y - eye.y
        const ellipse = Math.hypot(bx / eye.rx, by / LID_RY)
        if (ellipse < 1) {
          const source = sample(307 + (px % 18), 173 + (py % 19))
          const shade = 1.025 - 0.065 * (by / LID_RY) - 0.045 * ellipse * ellipse
          for (let channel = 0; channel < 3; channel++) {
            lidData.data[i + channel] = pixels[source + channel] * shade
          }
          lidData.data[i + 3] = 255 * clamp((1 - ellipse) * 34, 0, 1)
        }
      }
    }
  }
  clean.ctx.putImageData(cleanData, 0, 0)
  lids.ctx.putImageData(lidData, 0, 0)
  output.width = PATCH.width
  output.height = PATCH.height

  return (x: number, y: number, expression: EyeExpression) => {
    target.clearRect(0, 0, PATCH.width, PATCH.height)
    output.dataset.eyeExpression = expression
    output.hidden = expression === 'open' && Math.hypot(x, y) < 0.2
    if (output.hidden) return
    if (expression !== 'blink') {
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

    if (expression === 'open') return
    for (const eye of EYES) {
      const cx = eye.whiteX - PATCH.x
      const cy = eye.y - PATCH.y
      target.save()
      target.beginPath()
      target.ellipse(cx, cy, eye.rx, LID_RY, 0, 0, Math.PI * 2)
      target.clip()
      if (expression === 'half') {
        // Upper eyelid covers the pupil naturally; the lower part of the
        // original eye still tracks the cursor.
        target.beginPath()
        target.moveTo(cx - eye.rx - 1, cy - LID_RY - 1)
        target.lineTo(cx + eye.rx + 1, cy - LID_RY - 1)
        target.lineTo(cx + eye.rx + 1, cy + 1)
        target.quadraticCurveTo(cx, cy + 5, cx - eye.rx - 1, cy + 1)
        target.closePath()
        target.clip()
      }
      target.drawImage(lids.canvas, 0, 0)
      target.restore()

      // One clean, gently curved seam per eye, without the poke brow or
      // stray dark marks. Rounded ends preserve the soft clay appearance.
      target.beginPath()
      if (expression === 'blink') {
        target.moveTo(cx - 20, cy + 3)
        target.quadraticCurveTo(cx, cy + 15, cx + 20, cy + 3)
        target.strokeStyle = '#664530'
        target.lineWidth = 3.2
      } else {
        target.moveTo(cx - eye.rx + 2, cy + 1)
        target.quadraticCurveTo(cx, cy + 5, cx + eye.rx - 2, cy + 1)
        target.strokeStyle = '#b78058'
        target.lineWidth = 1.7
      }
      target.lineCap = 'round'
      target.stroke()
    }
  }
}
