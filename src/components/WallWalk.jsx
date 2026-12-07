import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Plate from './Plate.jsx'
import Shelf from './Shelf.jsx'
import { nichePlates } from '../data/plates.js'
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
  const [active, setActive] = useState(0)
  const [walking, setWalking] = useState(false)

  useEffect(() => {
    const el = ref.current
    const mq = window.matchMedia('(min-width: 900px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    const update = () => {
      frame = 0
      setWalking(mq.matches)
      if (!mq.matches) { el.style.removeProperty('--x'); return }
      const total = el.offsetHeight - window.innerHeight
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total))
      const x = walkPosition(p)
      el.style.setProperty('--x', x.toFixed(4))
      setActive(Math.round(x))
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    mq.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      mq.removeEventListener('change', schedule)
    }
  }, [])

  const goTo = (i, instant = false) => {
    const el = ref.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = instant || reduce ? 'auto' : 'smooth'
    if (!walking) {
      document.getElementById(`bay-${collections[i].slug}`)?.scrollIntoView({ behavior })
      return
    }
    // Land in the middle of step i's hold, where the walk stands still.
    const total = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: el.offsetTop + (i / (N - 1)) * total, behavior })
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
        <div className="walk__track">
          {collections.map((c, i) => (
            <article key={c.slug} id={`bay-${c.slug}`} className={`bay${!walking || active === i ? ' is-lit' : ''}`} aria-labelledby={`bay-title-${c.slug}`} onFocus={() => onBayFocus(i)}>
              <Link to={`/collections/${c.slug}`} className="bay__niche" tabIndex={-1} aria-hidden="true">
                <span className={`niche-seat arch--${c.slug}`}><Plate plate={nichePlates[c.slug]} className="arch" sizes="(min-width: 900px) 30vw, 80vw" loading="lazy" /></span>
              </Link>
              <div className="bay__body">
                <h3 id={`bay-title-${c.slug}`} className="bay__title">
                  <Link to={`/collections/${c.slug}`}>{c.name}</Link>
                </h3>
                <p className="bay__line">{c.line}</p>
                <Link className="pill" to={`/collections/${c.slug}`}>See the {c.name.toLowerCase()} collection</Link>
                <Shelf collection={c} label={`${c.name} pieces`} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
