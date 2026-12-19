import { useEffect } from 'react'
import { haltScroll, scrollGoal } from './scroll.js'
import { WALK_QUERY, LEAD } from './walk.js'

// The wall is walked one stop at a time, on phones and computers alike: the first screen, each niche, then the
// store. One swipe, or one turn of the wheel, is one stop, whatever its length or speed (the owner's rule). So
// the page never follows the hand here; it moves by itself from stop to stop, and takes no notice of more
// scrolling until it has arrived. The styles turn native touch scrolling off on these surfaces (touch-action).
// From the store down the page scrolls like any other; coming back up, it stops at the store first.
const NUDGE = 10 // px a finger travels before it counts as a swipe
const LULL = 320 // ms without a wheel event before the next one counts as a new turn; longer than re-gripping a wheel
const NEARLY = 0.8 // how far along a step must be before another swipe is heard
const NEAR = 2 // px

const last = (list) => list[list.length - 1]

export const striding = () => window.matchMedia(WALK_QUERY).matches

// Leaves gently, arrives gently, never past its mark.
const pace = (t) => (t < 0.3 ? (t / 0.3) ** 1.8 * 0.3 : 1 - ((1 - t) / 0.7) ** 1.8 * 0.7)

let frame = 0
let goal = null
let along = 1 // how much of the step is behind us, 0 to 1

export function strideTo(y, ms) {
  haltScroll()
  cancelAnimationFrame(frame)
  const from = window.scrollY
  // The flight into the first niche is the longest way and takes its time; the steps along the wall are brisk.
  const time = ms ?? (Math.min(from, y) < window.innerHeight * 0.6 ? 1500 : 850)
  let start = null
  goal = y
  along = 0
  const tick = (now) => {
    start ??= now
    const t = Math.min(1, (now - start) / time)
    along = t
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
    let thrown = false // the last thing to move the page was a finger
    let turned = 0 // last wheel event
    let spent = false // this turn of the wheel has had its one step
    let calm = Infinity // the gentlest wheel event since the step ended: a trackpad runs on by itself, ever slower
    let bar = false // the scrollbar is being dragged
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
      thrown = true
      touch = e.touches.length === 1 && striding() ? { x: e.touches[0].clientX, y: e.touches[0].clientY, spent: false, mine: null } : null
    }
    const move = (e) => {
      if (!touch || e.touches.length !== 1) { touch = null; return }
      const dx = touch.x - e.touches[0].clientX
      const dy = touch.y - e.touches[0].clientY
      const sideways = Math.abs(dx) > Math.abs(dy)
      // Sideways works along the wall only: there, left is onwards.
      const walking = window.scrollY > NEAR && base() < last(stops()) - NEAR
      const dir = Math.sign(sideways && walking ? dx : dy)
      if (!dir) return
      touch.mine ??= ours(dir)
      if (!touch.mine) return
      if (e.cancelable) e.preventDefault()
      if (touch.spent || Math.hypot(dx, dy) < NUDGE) return
      touch.spent = true
      if (goal === null || along > NEARLY) step(dir)
    }
    const up = (e) => { finger = e.touches.length > 0; if (!finger) touch = null; rest() }

    const wheel = (e) => {
      thrown = false
      if (!striding() || e.ctrlKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      const dir = Math.sign(e.deltaY)
      const size = Math.abs(e.deltaY)
      // A new turn begins after a pause, or when a trackpad that was dying down is pushed again.
      if (e.timeStamp - turned > LULL || (goal === null && !e.deltaMode && calm <= 8 && size >= 30)) { spent = false; calm = Infinity }
      turned = e.timeStamp
      calm = goal === null ? Math.min(calm, size) : size
      const take = () => { e.preventDefault(); e.stopImmediatePropagation() }
      if (spent || goal !== null) { take(); spent = true; return }
      if (ours(dir)) { take(); spent = true; step(dir); return }
      // Coming back up the page, a long turn stops at the store instead of running on into the wall.
      const store = last(stops())
      if (dir < 0 && scrollGoal() + e.deltaY < store + NEAR) { take(); spent = true; strideTo(store, 600) }
    }

    // Keys take the same steps. Held down, they still take one.
    const key = (e) => {
      if (!striding() || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return
      const space = e.key === ' ' && !e.target.closest?.('a, button, input, textarea, select')
      const dir = ['ArrowDown', 'PageDown'].includes(e.key) || (space && !e.shiftKey) ? 1 : ['ArrowUp', 'PageUp'].includes(e.key) || space ? -1 : 0
      if (!dir || !ours(dir)) return
      e.preventDefault()
      if (!e.repeat && goal === null) step(dir)
    }

    // Whoever drags the scrollbar is left alone until they let go.
    const press = (e) => { bar = e.pointerType === 'mouse' && e.clientX >= document.documentElement.clientWidth }
    const free = (e) => { if (bar && !e.buttons) { bar = false; rest() } }

    // Whatever else moves the page (the scrollbar, a throw from further down) also ends on a stop.
    const rest = () => {
      clearTimeout(settle)
      settle = setTimeout(() => {
        if (!striding() || goal !== null || finger || bar) return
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
      if (y < was && goal === null && !bar && striding() && !touch?.mine) {
        // A throw that comes flying up the page stops at the store, or failing that at the last niche.
        // A jump further than that was meant.
        const all = stops()
        const store = last(all)
        const niche = all[all.length - 2]
        // About to run past it: take over now, while still going the same way.
        if (!finger && thrown && y > store + NEAR && y + (y - was) * 2.5 < store) {
          was = y
          document.documentElement.style.overflow = 'hidden'
          strideTo(store, 450)
          return
        }
        if (was >= store - NEAR && y < store - NEAR && y > niche) {
          was = y
          if (thrown) document.documentElement.style.overflow = 'hidden'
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
    window.addEventListener('keydown', key)
    window.addEventListener('pointerdown', press, { passive: true })
    window.addEventListener('pointermove', free, { passive: true })
    window.addEventListener('pointerup', free, { passive: true })
    return () => {
      halt()
      clearTimeout(settle)
      window.removeEventListener('touchstart', down)
      window.removeEventListener('touchmove', move)
      window.removeEventListener('touchend', up)
      window.removeEventListener('touchcancel', up)
      window.removeEventListener('wheel', wheel, { capture: true })
      window.removeEventListener('scroll', scroll)
      window.removeEventListener('keydown', key)
      window.removeEventListener('pointerdown', press)
      window.removeEventListener('pointermove', free)
      window.removeEventListener('pointerup', free)
    }
  }, [])
}
