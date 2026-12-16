import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import MorphLink from './MorphLink.jsx'
import Shelf from './Shelf.jsx'
import { scrollToY } from '../lib/scroll.js'
import { collections } from '../data/collections.js'

const N = collections.length

// Ease within each step so the walk pauses at every niche: hold, glide, hold.
function walkPosition(p) {
  const raw = p * (N - 1)
  const i = Math.min(N - 2, Math.floor(raw))
  const f = raw - i
  const t = Math.min(1, Math.max(0, (f - 0.3) / 0.4))
  return i + t * t * (3 - 2 * t)
}

// The signature moment: scrolling walks you along the store wall, one niche at a time.
// On narrow screens and with reduced motion the bays simply stack.
export default function WallWalk() {
  const ref = useRef(null)
  const track = useRef(null)
  const [active, setActive] = useState(0)
  const [walking, setWalking] = useState(false)

  useEffect(() => {
    const el = ref.current
    const bays = [...track.current.children]
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let last = 0
    let x = null

    const target = () => {
      const total = el.offsetHeight - window.innerHeight
      return walkPosition(Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)))
    }
    // The wall trails the scroll by a breath, and each niche drifts a little against its words.
    const draw = () => {
      track.current.style.transform = `translate3d(${(-x * 100) / N}%, 0, 0)`
      bays.forEach((bay, i) => {
        if (Math.abs(i - x) < 1.2) bay.style.setProperty('--d', (i - x).toFixed(4))
      })
      setActive(Math.round(x))
    }
    const tick = (now) => {
      const goal = target()
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016)
      last = now
      x = x === null ? goal : x + (goal - x) * (1 - Math.exp(-dt * 11))
      if (Math.abs(goal - x) < 0.0004) x = goal
      draw()
      frame = x === goal ? 0 : requestAnimationFrame(tick)
    }
    const wake = () => {
      if (!mq.matches || frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const setMode = () => {
      setWalking(mq.matches)
      if (mq.matches) { x = null; wake(); return }
      cancelAnimationFrame(frame)
      frame = 0
      track.current.style.transform = ''
      bays.forEach((bay) => bay.style.removeProperty('--d'))
    }
    setMode()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    mq.addEventListener('change', setMode)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      mq.removeEventListener('change', setMode)
    }
  }, [])

  const goTo = (i, immediate = false) => {
    const el = ref.current
    if (!walking) {
      const bay = document.getElementById(`bay-${collections[i].slug}`)
      scrollToY(bay.getBoundingClientRect().top + window.scrollY - 16, { immediate })
      return
    }
    // Land in the middle of step i's hold, where the walk stands still.
    const total = el.offsetHeight - window.innerHeight
    scrollToY(el.offsetTop + (i / (N - 1)) * total, { immediate })
  }

  // Keyboard users tabbing into a bay that is off to the side walk the wall to it.
  const onBayFocus = (i) => {
    if (walking && active !== i) goTo(i, true)
  }

  return (
    <section id="collections" ref={ref} className={`walk${walking ? ' is-walking' : ''}`} style={{ '--n': N }} aria-labelledby="walk-title">
      <div className="walk__sticky">
        <h2 id="walk-title" className="visually-hidden">Collections</h2>
        <nav className="walk__plaques" aria-label="Walk to a collection">
          {collections.map((c, i) => (
            <button key={c.slug} type="button" className="walk__plaque" aria-current={walking && active === i ? 'true' : undefined} onClick={() => goTo(i)}>
              {c.name}
            </button>
          ))}
        </nav>
        <div className="walk__track" ref={track}>
          {collections.map((c, i) => (
            <article key={c.slug} id={`bay-${c.slug}`} className={`bay${!walking || active === i ? ' is-lit' : ''}`} aria-labelledby={`bay-title-${c.slug}`} onFocus={() => onBayFocus(i)}>
              <MorphLink to={`/collections/${c.slug}`} morph="niche" className="bay__niche" tabIndex={-1} aria-hidden="true">
                <span className="niche-seat"><span className="arch" data-morph="niche"><Photo photo={c.niche} sizes="(min-width: 900px) 30vw, 80vw" /></span></span>
              </MorphLink>
              <div className="bay__body">
                <h3 id={`bay-title-${c.slug}`} className="bay__title">
                  <Link viewTransition to={`/collections/${c.slug}`}>{c.name}</Link>
                </h3>
                <p className="bay__line">{c.line}</p>
                <Link viewTransition className="pill" to={`/collections/${c.slug}`}>See the {c.name.toLowerCase()} collection</Link>
                <Shelf collection={c} label={`${c.name} pieces`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
