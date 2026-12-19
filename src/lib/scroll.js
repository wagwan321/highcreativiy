import { useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// One eased scroll for the whole site. Touch keeps the phone's own momentum, and
// anyone who asks for reduced motion keeps the browser's plain scrolling.
let lenis = null

export function useSmoothScroll() {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => {
      if (mq.matches) { lenis?.destroy(); lenis = null; return }
      lenis ??= new Lenis({ autoRaf: true, lerp: 0.11 })
    }
    sync()
    mq.addEventListener('change', sync)
    return () => { mq.removeEventListener('change', sync); lenis?.destroy(); lenis = null }
  }, [])
}

// Stops a glide of ours where it stands, so something else can move the page.
export function haltScroll() {
  if (lenis?.isScrolling === 'smooth') lenis.scrollTo(window.scrollY, { immediate: true, force: true })
}

// Where the page is heading.
export const scrollGoal = () => (lenis?.isScrolling === 'smooth' ? lenis.targetScroll : window.scrollY)

export function scrollToY(top, { immediate = false, duration = 1.4, easing = (t) => 1 - Math.pow(1 - t, 4) } = {}) {
  if (lenis) lenis.scrollTo(top, { immediate, force: true, duration, easing })
  else window.scrollTo(0, top)
}
