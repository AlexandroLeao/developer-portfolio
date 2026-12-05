import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import HeroMascot from './HeroMascot'
import { gazeOffset } from '../utils/mascotEyes'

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

  it('shows the original click pose for 500 ms, then restores the idle expression', () => {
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
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('greets briefly and returns to the original idle pose', () => {
    vi.useFakeTimers()
    vi.spyOn(Math, 'random').mockReturnValue(0.5)
    render(<HeroMascot alt="Alexandro" language="pt" />)
    const character = screen.getByRole('button')
    expect(character).not.toHaveAttribute('data-waving', 'true')
    act(() => vi.advanceTimersByTime(700))
    expect(character).toHaveAttribute('data-waving', 'true')
    act(() => vi.advanceTimersByTime(1620))
    expect(character).toHaveAttribute('data-waving', 'false')
  })

  it('does not greet automatically when reduced motion is requested', () => {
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
    expect(gazeOffset(0, 0)).toEqual({ x: 0, y: 0 })
    const gaze = gazeOffset(1000, -1000)
    expect(gaze.x).toBeGreaterThan(0)
    expect(gaze.y).toBeLessThan(0)
    expect(Math.hypot(gaze.x, gaze.y)).toBeLessThanOrEqual(5.00001)
  })
})
