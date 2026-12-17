import { useEffect } from 'react'
import { haltScroll } from './scroll.js'
import { TALL_QUERY, WALK_QUERY, LEAD } from './walk.js'

// Upright screens walk the wall one stop at a time: the first screen, each niche, then the store. One swipe is
// one stop, whatever its length or speed, so the page never follows the finger here; it moves by itself from
// stop to stop (the styles turn native scrolling off on these screens with touch-action). From the store down,
// the page scrolls like any other, and a swipe back up off the store returns to the last niche.
const NUDGE = 10 // px a finger travels before it counts as a swipe
const LULL = 180 // ms without a wheel event before the next one counts as a new turn
const NEAR = 2 // px

const last = (list) => list[list.length - 1]

export const striding = () => window.matchMedia(TALL_QUERY).matches && window.matchMedia(WALK_QUERY).matches

// Leaves gently, arrives gently, never past its mark.
const pace = (t) => (t < 0.3 ? (t / 0.3) ** 1.8 * 0.3 : 1 - ((1 - t) / 0.7) ** 1.8 * 0.7)

let frame = 0
let goal = null

export function strideTo(y, ms) {
  haltScroll()
  cancelAnimationFrame(frame)
  const from = window.scrollY
  // The flight into the first niche is the longest way and takes its time; the steps along the wall are brisk.
  const time = ms ?? (Math.min(from, y) < window.innerHeight * 0.6 ? 1500 : 850)
  let start = null
  goal = y
  const tick = (now) => {
    start ??= now
    const t = Math.min(1, (now - start) / time)
    window.scrollTo(0, from + (y - from) * pace(t))
    if (t < 1) { frame = requestAnimationFrame(tick); return }
    goal = null
    document.documentElement.style.overflow = ''
  }
  frame = requestAnimationFrame(tick)
}

export const halt = () => { cancelAnimationFrame(frame); goal = null; document.documentElement.style.overflow = '' }

// Where the page comes to rest, top to bottom. The last one is the store, right under the walk.
function stops() {
  const walk = document.querySelector('.walk')
  const screen = walk.querySelector('.walk__sticky').offsetHeight
  const n = walk.querySelectorAll('.bay').length
  const first = walk.offsetTop + screen * LEAD
  const end = walk.offsetTop + walk.offsetHeight - screen
  return [0, ...Array.from({ length: n }, (_, i) => first + ((end - first) * i) / (n - 1)), end + screen]
}

export function useStrides() {
  useEffect(() => {
    let touch = null // the swipe under way: where it began, and whether it has had its one step
    let finger = false
    let turned = 0 // last wheel event
    let spent = false // this turn of the wheel has had its one step
    let was = window.scrollY
    let settle = 0

    const base = () => goal ?? window.scrollY
    const step = (dir) => {
      const all = stops()
      const y = base()
      const next = dir > 0 ? all.find((s) => s > y + NEAR) : last(all.filter((s) => s < y - NEAR))
      if (next !== undefined) strideTo(next)
    }
    // Is a move in this direction ours, or the page's own?
    const ours = (dir) => {
      const store = last(stops())
      const y = base()
      if (y < store - NEAR) return true
      return dir < 0 && y - store < window.innerHeight * 0.4
    }

    const down = (e) => {
      finger = true
      touch = e.touches.length === 1 && striding() ? { x: e.touches[0].clientX, y: e.touches[0].clientY, spent: false, mine: null } : null
    }
    const move = (e) => {
      if (!touch || e.touches.length !== 1) { touch = null; return }
      const dx = touch.x - e.touches[0].clientX
      const dy = touch.y - e.touches[0].clientY
      const sideways = Math.abs(dx) > Math.abs(dy)
      // Sideways works along the wall only: there, left is onwards.
      const along = window.scrollY > NEAR && base() < last(stops()) - NEAR
      const dir = Math.sign(sideways && along ? dx : dy)
      if (!dir) return
      touch.mine ??= ours(dir)
      if (!touch.mine) return
      if (e.cancelable) e.preventDefault()
      if (touch.spent || Math.hypot(dx, dy) < NUDGE) return
      touch.spent = true
      step(dir)
    }
    const up = (e) => { finger = e.touches.length > 0; if (!finger) touch = null; rest() }

    // A wheel or trackpad on an upright window keeps the same rule: one turn, one stop.
    const wheel = (e) => {
      if (!striding() || e.ctrlKey || !e.deltaY) return
      const fresh = e.timeStamp - turned > LULL
      turned = e.timeStamp
      if (fresh) spent = false
      if (!spent && goal === null && !ours(Math.sign(e.deltaY))) return
      e.preventDefault()
      e.stopImmediatePropagation()
      const wait = spent || goal !== null
      spent = true
      if (!wait) step(Math.sign(e.deltaY))
    }

    // Whatever else moves the page (keys, a throw from further down) also ends on a stop.
    const rest = () => {
      clearTimeout(settle)
      settle = setTimeout(() => {
        if (!striding() || goal !== null || finger) return
        const y = window.scrollY
        const all = stops()
        if (y > last(all) - NEAR || all.some((s) => Math.abs(s - y) <= NEAR)) return
        strideTo(way < 0 ? last(all.filter((s) => s < y)) : all.find((s) => s > y), 600)
      }, 160)
    }
    let way = 1
    const scroll = () => {
      const y = window.scrollY
      if (y !== was) way = Math.sign(y - was)
      if (y < was && goal === null && striding() && !touch?.mine) {
        // A throw that comes flying up off the store stops at the last niche. A jump further than that was meant.
        const all = stops()
        const store = last(all)
        const niche = all[all.length - 2]
        if (was >= store - NEAR && y < store - NEAR && y > niche) {
          was = y
          document.documentElement.style.overflow = 'hidden'
          strideTo(niche)
          return
        }
      }
      was = y
      rest()
    }

    window.addEventListener('touchstart', down, { passive: true })
    window.addEventListener('touchmove', move, { passive: false })
    window.addEventListener('touchend', up, { passive: true })
    window.addEventListener('touchcancel', up, { passive: true })
    window.addEventListener('wheel', wheel, { passive: false, capture: true })
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      halt()
      clearTimeout(settle)
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchcancel', up)
      window.removeEventListener('wheel', wheel, { capture: true })
      window.removeEventListener('scroll', scroll)
    }
  }, [])
}
