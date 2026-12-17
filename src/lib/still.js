import { useEffect } from 'react'

// While the page or the wall is moving, things slide under a pointer that never asked for them. So hover
// effects rest from the first moment of movement, and wake only when the visitor moves the mouse again
// after everything has stopped. The styles read it as html[data-gliding]. Links keep working throughout.
export const GLIDE = 'hc-glide'

const REST = 160 // ms without movement before the page counts as still
const NUDGE = 6 // px, more than a hand on the wheel moves the mouse by accident

const root = document.documentElement
let last = -Infinity
let at = { x: 0, y: 0 }
let from = at

export const gliding = () => root.hasAttribute('data-gliding')

export function glide() {
  last = performance.now()
  from = at
  if (gliding()) return
  root.setAttribute('data-gliding', '')
  document.dispatchEvent(new Event(GLIDE))
}

export function useStillness() {
  useEffect(() => {
    const move = (e) => {
      at = { x: e.clientX, y: e.clientY }
      if (!gliding()) return
      if (performance.now() - last < REST) from = at
      else if (Math.hypot(at.x - from.x, at.y - from.y) > NUDGE) root.removeAttribute('data-gliding')
    }
    // Caught on the way down, so everything else that listens to the pointer already knows.
    window.addEventListener('pointermove', move, { capture: true, passive: true })
    window.addEventListener('scroll', glide, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move, { capture: true })
      window.removeEventListener('scroll', glide)
      root.removeAttribute('data-gliding')
    }
  }, [])
}
