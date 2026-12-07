import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import HeroMascot from './HeroMascot'
import * as mascotEyes from '../utils/mascotEyes'

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('HeroMascot', () => {
  it('uses only the three approved full-character images at one fixed aspect ratio', () => {
    const { container } = render(<HeroMascot alt="Alexandro acenando" language="pt" />)
    const character = screen.getByRole('button', { name: 'Cutucar o personagem Alexandro' })
    const imageSources = Array.from(container.querySelectorAll('img')).map((img) => img.getAttribute('src'))

    expect(character).toHaveClass('aspect-[4/3]', 'w-full', 'max-w-lg')
    expect(imageSources).toEqual([
      '/images/hero-illustration-1024.webp',
      '/images/hero-wave-1024.webp',
      '/images/hero-poke-1024.webp',
    ])
    expect(container.querySelectorAll('picture')).toHaveLength(3)
    expect(container.querySelector('canvas')).toHaveAttribute('hidden')
    expect(container.querySelector('.hero-mascot-base')).toBeInTheDocument()
    expect(container.querySelector('.hero-mascot-wave')).toBeInTheDocument()
    expect(container.querySelector('.hero-mascot-poke')).toBeInTheDocument()
    for (const image of container.querySelectorAll('img')) {
      expect(image).toHaveAttribute('width', '1448')
      expect(image).toHaveAttribute('height', '1086')
    }
  })

  it('shows the original click pose for 500 ms, then resumes continuous waving', () => {
    vi.useFakeTimers()
    render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button', { name: 'Cutucar o personagem Alexandro' })

    expect(character).toHaveAttribute('data-poked', 'false')
    fireEvent.click(character)
    expect(character).toHaveAttribute('data-poked', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('Ai! Fui cutucado!')

    act(() => vi.advanceTimersByTime(499))
    expect(character).toHaveAttribute('data-poked', 'true')
    act(() => vi.advanceTimersByTime(1))
    expect(character).toHaveAttribute('data-poked', 'false')
    expect(character).toHaveAttribute('data-waving', 'true')
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('keeps waving continuously through multiple blink intervals without idle pauses', () => {
    vi.useFakeTimers()
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button')
    expect(character).toHaveAttribute('data-waving', 'true')
    for (const duration of [700, 1620, 4500, 15000, 30000]) {
      act(() => vi.advanceTimersByTime(duration))
      expect(character).toHaveAttribute('data-waving', 'true')
    }
  })

  it('pauses waving offscreen and resumes immediately on return', () => {
    let notify: IntersectionObserverCallback | undefined
    const observer = { observe: vi.fn(), disconnect: vi.fn() }
    vi.stubGlobal('IntersectionObserver', class {
      constructor(callback: IntersectionObserverCallback) { notify = callback }
      observe = observer.observe
      disconnect = observer.disconnect
    })
    render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button')
    expect(character).toHaveAttribute('data-waving', 'true')
    act(() => notify?.([{ isIntersecting: false } as IntersectionObserverEntry], observer as unknown as IntersectionObserver))
    expect(character).toHaveAttribute('data-waving', 'false')
    act(() => notify?.([{ isIntersecting: true } as IntersectionObserverEntry], observer as unknown as IntersectionObserver))
    expect(character).toHaveAttribute('data-waving', 'true')
  })

  it('does not wave automatically when reduced motion is requested', () => {
    vi.useFakeTimers()
    vi.stubGlobal('matchMedia', vi.fn(() => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })))
    render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button')
    act(() => vi.advanceTimersByTime(20000))
    expect(character).not.toHaveAttribute('data-waving', 'true')
    fireEvent.click(character)
    expect(character).toHaveAttribute('data-poked', 'true')
  })

  it('bounds pupil movement in every direction', () => {
    expect(mascotEyes.gazeOffset(0, 0)).toEqual({ x: 0, y: 0 })
    const gaze = mascotEyes.gazeOffset(1000, -1000)
    expect(gaze.x).toBeGreaterThan(0)
    expect(gaze.y).toBeLessThan(0)
    expect(Math.hypot(gaze.x, gaze.y)).toBeLessThanOrEqual(5.00001)
  })

  it('only blinks across prolonged activity without stopping the wave or changing the poke', () => {
    vi.useFakeTimers()
    vi.spyOn(Math, 'random').mockReturnValue(0)
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true)
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(640)
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => setTimeout(() => callback(performance.now()), 16))
    vi.stubGlobal('cancelAnimationFrame', (id: ReturnType<typeof setTimeout>) => clearTimeout(id))
    const draw = vi.fn()
    vi.spyOn(mascotEyes, 'createMascotEyes').mockReturnValue(draw)
    const { unmount } = render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button')
    act(() => vi.advanceTimersByTime(3020))
    expect(draw).toHaveBeenLastCalledWith(0, 0, 'blink')
    act(() => vi.advanceTimersByTime(140))
    expect(draw).toHaveBeenLastCalledWith(0, 0, 'open')
    act(() => vi.advanceTimersByTime(60000))
    expect(draw.mock.calls.every(([, , expression]) => expression === 'open' || expression === 'blink')).toBe(true)
    expect(draw.mock.calls.filter(([, , expression]) => expression === 'blink').length).toBeGreaterThan(10)
    expect(character).toHaveAttribute('data-waving', 'true')
    fireEvent.click(character)
    expect(character).toHaveAttribute('data-poked', 'true')
    act(() => vi.advanceTimersByTime(500))
    expect(character).toHaveAttribute('data-poked', 'false')
    expect(character).toHaveAttribute('data-waving', 'true')
    act(() => vi.advanceTimersByTime(510))
    expect(draw.mock.calls.every(([, , expression]) => expression === 'open' || expression === 'blink')).toBe(true)
    unmount()
    const count = draw.mock.calls.length
    act(() => vi.advanceTimersByTime(30000))
    expect(draw).toHaveBeenCalledTimes(count)
  })
})
