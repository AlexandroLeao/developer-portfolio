import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { swipeDirection, useMobileSwipe } from './useMobileSwipe'

afterEach(() => vi.unstubAllGlobals())

function Harness({ onSwipe, onClick }: { onSwipe: (direction: -1 | 1) => void; onClick: () => void }) {
  const handlers = useMobileSwipe(onSwipe)
  return <div {...handlers}><button onClick={onClick}>Option</button></div>
}

const touch = (x: number, y: number, identifier = 1) => ({ identifier, clientX: x, clientY: y })

function setup(desktop = false) {
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: desktop })))
  const onSwipe = vi.fn()
  const onClick = vi.fn()
  render(<Harness onSwipe={onSwipe} onClick={onClick} />)
  return { onSwipe, onClick, button: screen.getByRole('button') }
}

function drag(button: HTMLElement, x: number, y: number) {
  fireEvent.touchStart(button, { touches: [touch(180, 120)] })
  fireEvent.touchMove(button, { touches: [touch(x, y)] })
  fireEvent.touchEnd(button, { touches: [], changedTouches: [touch(x, y)] })
}

describe('mobile content swipe', () => {
  it('requires distance and horizontal dominance', () => {
    expect(swipeDirection(-64, 0)).toBe(1)
    expect(swipeDirection(100, 20)).toBe(-1)
    expect(swipeDirection(-63, 0)).toBeNull()
    expect(swipeDirection(-90, 70)).toBeNull()
    expect(swipeDirection(10, 120)).toBeNull()
  })

  it('navigates both ways and suppresses the synthetic click, but not a fresh tap', () => {
    const { button, onSwipe, onClick } = setup()
    drag(button, 80, 125)
    expect(onSwipe).toHaveBeenLastCalledWith(1)
    fireEvent.click(button, { detail: 1 })
    expect(onClick).not.toHaveBeenCalled()
    drag(button, 280, 115)
    expect(onSwipe).toHaveBeenLastCalledWith(-1)
    expect(onSwipe).toHaveBeenCalledTimes(2)
    drag(button, 182, 121)
    fireEvent.click(button, { detail: 1 })
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('ignores short, vertical, diagonal, cancelled and multi-touch gestures', () => {
    const { button, onSwipe } = setup()
    drag(button, 150, 120)
    drag(button, 160, 250)
    drag(button, 80, 210)
    fireEvent.touchStart(button, { touches: [touch(180, 120)] })
    fireEvent.touchMove(button, { touches: [touch(178, 150)] })
    fireEvent.touchEnd(button, { touches: [], changedTouches: [touch(60, 150)] })
    fireEvent.touchStart(button, { touches: [touch(180, 120)] })
    fireEvent.touchCancel(button)
    fireEvent.touchEnd(button, { touches: [], changedTouches: [touch(70, 120)] })
    fireEvent.touchStart(button, { touches: [touch(180, 120)] })
    fireEvent.touchMove(button, { touches: [touch(120, 120), touch(210, 120, 2)] })
    fireEvent.touchEnd(button, { touches: [], changedTouches: [touch(70, 120)] })
    expect(onSwipe).not.toHaveBeenCalled()
  })

  it('ignores touch gestures on desktop', () => {
    const { button, onSwipe, onClick } = setup(true)
    drag(button, 70, 120)
    fireEvent.click(button, { detail: 1 })
    expect(onSwipe).not.toHaveBeenCalled()
    expect(onClick).toHaveBeenCalledOnce()
  })
})
