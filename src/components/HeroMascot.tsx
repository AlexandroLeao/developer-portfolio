import { useEffect, useRef, useState } from 'react'
import { createMascotEyes, gazeOffset, type EyeExpression } from '../utils/mascotEyes'

type HeroMascotProps = {
  alt: string
  language: 'pt' | 'en'
}

type MascotFrameProps = {
  name: 'hero-illustration' | 'hero-wave' | 'hero-poke'
  className?: string
  alt?: string
  priority?: 'high' | 'low'
}

function MascotFrame({ name, className = '', alt = '', priority = 'low' }: MascotFrameProps) {
  return (
    <picture className={`hero-mascot-frame ${className}`} aria-hidden={alt ? undefined : true}>
      <source
        type="image/webp"
        srcSet={`/images/${name}-640.webp 640w, /images/${name}-1024.webp 1024w, /images/${name}-1448.webp 1448w`}
        sizes="(max-width: 640px) calc(100vw - 3rem), 512px"
      />
      <img
        src={`/images/${name}-1024.webp`}
        width={1448}
        height={1086}
        alt={alt}
        fetchPriority={priority}
        decoding="async"
        draggable="false"
        className="h-full w-full object-contain"
      />
    </picture>
  )
}

export default function HeroMascot({ alt, language }: HeroMascotProps) {
  const [poked, setPoked] = useState(false)
  const mascot = useRef<HTMLButtonElement>(null)
  const eyes = useRef<HTMLCanvasElement>(null)
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => {
    if (clickTimer.current !== null) clearTimeout(clickTimer.current)
  }, [])

  useEffect(() => {
    const node = mascot.current
    const canvas = eyes.current
    if (!node || !canvas) return
    const base = node.querySelector<HTMLImageElement>('.hero-mascot-base img')
    if (!base) return
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    let visible = true
    let active = false
    let blinking = false
    let halfLidded = false
    let blinkTimer: ReturnType<typeof setTimeout> | undefined
    let expressionTimer: ReturnType<typeof setTimeout> | undefined
    let raf = 0
    let pointer: { x: number; y: number } | null = null
    let x = 0
    let y = 0
    let renderEyes: ReturnType<typeof createMascotEyes> = null

    const draw = () => {
      raf = 0
      if (!active || !renderEyes) return
      const rect = node.getBoundingClientRect()
      const target = pointer
        ? gazeOffset(pointer.x - (rect.left + rect.width * 0.495), pointer.y - (rect.top + rect.height * 0.4167))
        : { x: 0, y: 0 }
      x += (target.x - x) * 0.24
      y += (target.y - y) * 0.24
      if (Math.abs(target.x - x) < 0.06) x = target.x
      if (Math.abs(target.y - y) < 0.06) y = target.y
      const expression: EyeExpression = blinking ? 'blink' : halfLidded ? 'half' : 'open'
      renderEyes(x, y, expression)
      if (x !== target.x || y !== target.y) raf = window.requestAnimationFrame(draw)
    }

    const requestDraw = () => {
      if (active && renderEyes && !raf) raf = window.requestAnimationFrame(draw)
    }

    const prepareEyes = () => {
      if (!base.complete || !base.naturalWidth) return
      try {
        renderEyes = createMascotEyes(base, canvas)
        requestDraw()
      } catch {
        // A canvas failure must never prevent the original images from rendering.
        renderEyes = null
        canvas.hidden = true
      }
    }

    const scheduleBlink = () => {
      blinkTimer = setTimeout(() => {
        blinking = true
        requestDraw()
        blinkTimer = setTimeout(() => {
          blinking = false
          requestDraw()
          if (active) scheduleBlink()
        }, 135)
      }, 3000 + Math.random() * 3000)
    }

    // An occasional relaxed look, independent of the wave and gaze.
    const scheduleExpression = () => {
      expressionTimer = setTimeout(() => {
        halfLidded = true
        requestDraw()
        expressionTimer = setTimeout(() => {
          halfLidded = false
          requestDraw()
          if (active) scheduleExpression()
        }, 1000 + Math.random() * 600)
      }, 10000 + Math.random() * 8000)
    }

    const stop = () => {
      active = false
      clearTimeout(blinkTimer)
      clearTimeout(expressionTimer)
      if (raf) window.cancelAnimationFrame(raf)
      raf = 0
      pointer = null
      x = 0
      y = 0
      blinking = false
      halfLidded = false
      canvas.hidden = true
      delete canvas.dataset.eyeExpression
      node.dataset.waving = 'false'
    }

    const sync = () => {
      const shouldRun = visible && document.visibilityState !== 'hidden' && !motion?.matches
      if (!shouldRun) {
        stop()
        return
      }
      if (active) return
      active = true
      node.dataset.waving = 'true'
      scheduleBlink()
      scheduleExpression()
    }

    const follow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      if (!active) return
      pointer = { x: event.clientX, y: event.clientY }
      requestDraw()
    }
    const reset = () => {
      pointer = null
      requestDraw()
    }

    const observer = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    }, { threshold: 0.1 })
    observer?.observe(node)
    base.addEventListener('load', prepareEyes)
    window.addEventListener('pointermove', follow, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    document.addEventListener('visibilitychange', sync)
    motion?.addEventListener?.('change', sync)
    prepareEyes()
    sync()

    return () => {
      stop()
      observer?.disconnect()
      base.removeEventListener('load', prepareEyes)
      window.removeEventListener('pointermove', follow)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      document.removeEventListener('visibilitychange', sync)
      motion?.removeEventListener?.('change', sync)
    }
  }, [])

  const poke = () => {
    if (clickTimer.current !== null) clearTimeout(clickTimer.current)
    setPoked(true)
    clickTimer.current = setTimeout(() => {
      setPoked(false)
      clickTimer.current = null
    }, 500)
  }

  return (
    <button
      ref={mascot}
      type="button"
      onClick={poke}
      data-living="true"
      data-testid="hero-mascot"
      data-poked={poked}
      aria-label={language === 'pt' ? 'Cutucar o personagem Alexandro' : 'Poke Alexandro character'}
      className="hero-mascot relative z-10 block aspect-[4/3] w-full max-w-lg cursor-pointer border-0 bg-transparent p-0 focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--color-primary)"
    >
      {/* Swap complete frames exclusively: transparent areas must never reveal another pose. */}
      <MascotFrame name="hero-illustration" className="hero-mascot-base" alt={alt} priority="high" />
      <MascotFrame name="hero-wave" className="hero-mascot-wave" />
      {/* Click is a third complete frame: no hand layers or CSS displacement. */}
      <MascotFrame name="hero-poke" className="hero-mascot-poke" />
      <canvas ref={eyes} className="hero-mascot-eyes" aria-hidden="true" hidden />
      <span role="status" className="sr-only">
        {poked
          ? language === 'pt' ? 'Ai! Fui cutucado!' : 'Ouch! I was poked!'
          : ''}
      </span>
    </button>
  )
}
