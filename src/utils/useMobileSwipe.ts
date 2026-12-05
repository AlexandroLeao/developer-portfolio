import { useRef, type MouseEvent, type TouchEvent } from 'react'

type SwipeDirection = -1 | 1
type Gesture = { id: number; x: number; y: number; axis: 'pending' | 'horizontal' | 'vertical' }

const mobile = () => window.matchMedia
  ? !window.matchMedia('(min-width: 1024px)').matches
  : window.innerWidth < 1024

// Require a deliberate, predominantly horizontal movement; never wrap at the edges.
export function swipeDirection(dx: number, dy: number): SwipeDirection | null {
  return Math.abs(dx) >= 64 && Math.abs(dx) >= Math.abs(dy) * 1.5
    ? dx < 0 ? 1 : -1
    : null
}

function eligible(event: TouchEvent<HTMLElement>) {
  return mobile() && event.target instanceof Element
    && event.currentTarget.contains(event.target)
    && !event.target.closest('dialog, [role="dialog"], input, textarea, select, [contenteditable="true"]')
}

/** Touch-only content navigation. Native vertical scrolling and pinch zoom remain enabled. */
export function useMobileSwipe(onSwipe: (direction: SwipeDirection) => void) {
  const gesture = useRef<Gesture | null>(null)
  const suppressClickUntil = useRef(0)

  return {
    onTouchStart(event: TouchEvent<HTMLElement>) {
      gesture.current = null
      suppressClickUntil.current = 0
      if (!eligible(event) || event.touches.length !== 1) return
      const touch = event.touches[0]
      gesture.current = { id: touch.identifier, x: touch.clientX, y: touch.clientY, axis: 'pending' }
    },
    onTouchMove(event: TouchEvent<HTMLElement>) {
      const start = gesture.current
      if (!start) return
      if (!eligible(event) || event.touches.length !== 1 || event.touches[0].identifier !== start.id) {
        gesture.current = null
        return
      }
      if (start.axis !== 'pending') return
      const dx = Math.abs(event.touches[0].clientX - start.x)
      const dy = Math.abs(event.touches[0].clientY - start.y)
      if (Math.max(dx, dy) < 12) return
      if (dy >= dx) start.axis = 'vertical'
      else if (dx >= dy * 1.5) start.axis = 'horizontal'
    },
    onTouchEnd(event: TouchEvent<HTMLElement>) {
      const start = gesture.current
      gesture.current = null
      if (!start || start.axis === 'vertical' || !eligible(event) || event.touches.length) return
      const touch = Array.from(event.changedTouches).find(item => item.identifier === start.id)
      if (!touch) return
      const direction = swipeDirection(touch.clientX - start.x, touch.clientY - start.y)
      if (direction === null) return
      suppressClickUntil.current = Date.now() + 450
      onSwipe(direction)
    },
    onTouchCancel() {
      gesture.current = null
    },
    onClickCapture(event: MouseEvent<HTMLElement>) {
      // Suppress only a click synthesized immediately after a recognized swipe.
      // A fresh tap resets the guard; keyboard activation is unaffected.
      if (mobile() && event.detail > 0 && Date.now() < suppressClickUntil.current
        && event.target instanceof Node && event.currentTarget.contains(event.target)) {
        event.preventDefault()
        event.stopPropagation()
      }
    },
  }
}
