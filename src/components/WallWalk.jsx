import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import MorphLink from './MorphLink.jsx'
import Shelf from './Shelf.jsx'
import { scrollToY } from '../lib/scroll.js'
import { WALK_QUERY, LEAD, clamp01, trail } from '../lib/walk.js'
import { glide } from '../lib/still.js'
import { collections } from '../data/collections.js'

const N = collections.length

// Ease within each step so the walk pauses at every niche: hold, glide, hold. The first hold is short,
// because the visitor has only just flown in and is already moving.
function walkPosition(p) {
  const raw = p * (N - 1)
  const i = Math.min(N - 2, Math.floor(raw))
  const f = raw - i
  const from = i === 0 ? 0.16 : 0.3
  const t = Math.min(1, Math.max(0, (f - from) / (0.7 - from)))
  return i + t * t * (3 - 2 * t)
}

// The signature moment: scrolling walks you along the store wall, one niche at a time.
// On narrow screens and with reduced motion the bays simply stack.
export default function WallWalk() {
  const ref = useRef(null)
  const track = useRef(null)
  // The pinned screen. Its height is steady where a phone's own toolbar makes window.innerHeight jump.
  const pin = useRef(null)
  const names = useRef(null)
  const [active, setActive] = useState(0)
  const [walking, setWalking] = useState(() => window.matchMedia(WALK_QUERY).matches)

  useEffect(() => {
    const el = ref.current
    const bays = [...track.current.children]
    const mq = window.matchMedia(WALK_QUERY)
    const target = () => {
      const screen = pin.current.offsetHeight
      const lead = screen * LEAD
      const total = el.offsetHeight - screen - lead
      return walkPosition(clamp01((-el.getBoundingClientRect().top - lead) / total))
    }
    // The wall trails the scroll by a breath, and each niche turns and drifts as you pass it.
    let shown = null
    let over = 0
    const measure = () => {
      const row = names.current
      const last = row.lastElementChild
      const pad = row.firstElementChild.offsetLeft
      over = mq.matches ? Math.max(0, last.offsetLeft + last.offsetWidth + pad - row.clientWidth) : 0
      if (shown !== null) draw(shown)
    }
    const draw = (x) => {
      // The wall glides on for a breath after the scroll has stopped.
      if (shown !== null && Math.abs(x - shown) > 0.0002) glide()
      shown = x
      track.current.style.transform = `translate3d(${(-x * 100) / N}%, 0, 0)`
      bays.forEach((bay, i) => {
        if (Math.abs(i - x) < 1.2) bay.style.setProperty('--d', (i - x).toFixed(4))
      })
      // Where the names are wider than the shelf, they slide along it so the current one is always in view.
      names.current.style.setProperty('--slide', `${(-over * x / (N - 1)).toFixed(2)}px`)
      setActive(Math.round(x))
    }
    const run = trail(target, draw)
    const wake = () => { if (mq.matches) run.wake() }
    const refit = () => { measure(); wake() }
    const setMode = () => {
      run.stop()
      setWalking(mq.matches)
      requestAnimationFrame(measure)
      if (mq.matches) { wake(); return }
      track.current.style.transform = ''
      bays.forEach((bay) => bay.style.removeProperty('--d'))
    }
    setMode()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', refit)
    document.fonts?.ready.then(measure)
    mq.addEventListener('change', setMode)
    return () => {
      run.stop()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', refit)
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
    const screen = pin.current.offsetHeight
    const lead = screen * LEAD
    const total = el.offsetHeight - screen - lead
    scrollToY(el.offsetTop + lead + (i / (N - 1)) * total, { immediate })
  }

  // Keyboard users tabbing into a bay that is off to the side walk the wall to it.
  const onBayFocus = (i) => {
    if (walking && active !== i) goTo(i, true)
  }

  // The wall goes by sideways, so a sideways swipe should move it too.
  const from = useRef(null)
  const touch = (e) => { from.current = walking && e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null }
  const swipe = (e) => {
    if (!from.current) return
    const dx = e.changedTouches[0].clientX - from.current.x
    const dy = e.changedTouches[0].clientY - from.current.y
    from.current = null
    if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy) * 1.6) return
    const next = active + (dx < 0 ? 1 : -1)
    if (next >= 0 && next < N) goTo(next)
  }

  return (
    <section ref={ref} className={`walk${walking ? ' is-walking' : ''}`} style={{ '--n': N }} aria-labelledby="walk-title">
      <span id="collections" className="walk__start" />
      <div ref={pin} className="walk__sticky" onTouchStart={touch} onTouchEnd={swipe}>
        <h2 id="walk-title" className="visually-hidden">Collections</h2>
        <nav ref={names} className="walk__plaques" aria-label="Walk to a collection">
          {collections.map((c, i) => (
            <button key={c.slug} type="button" className="walk__plaque" aria-current={walking && active === i ? 'true' : undefined} onClick={() => goTo(i)}>
              {c.name}
            </button>
          ))}
        </nav>
        <div className="walk__track" ref={track}>
          {collections.map((c, i) => (
            <article key={c.slug} id={`bay-${c.slug}`} className={`bay${!walking || active === i ? ' is-lit' : ''}`} aria-labelledby={`bay-title-${c.slug}`} onFocus={() => onBayFocus(i)}>
              <MorphLink to={`/collections/${c.slug}`} morph="niche" className="bay__niche" tabIndex={-1} aria-label={c.name}>
                <span className="niche-seat"><span className="arch" data-morph="niche"><Photo photo={c.niche} sizes="(min-width: 900px) 30vw, 80vw" /></span></span>
              </MorphLink>
              <div className="bay__body">
                <h3 id={`bay-title-${c.slug}`} className="bay__title">
                  <Link viewTransition to={`/collections/${c.slug}`}><span className="bay__name">{c.name}</span></Link>
                </h3>
                <p className="bay__line">{c.line}</p>
                <Link viewTransition className="pill" to={`/collections/${c.slug}`}>See the {c.name.toLowerCase()} collection</Link>
                <Shelf collection={c} pieces={c.shelf} label={`${c.name} pieces`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
