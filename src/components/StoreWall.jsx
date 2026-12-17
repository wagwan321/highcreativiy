import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Monogram from './Monogram.jsx'
import Wordmark from './Wordmark.jsx'
import MorphLink from './MorphLink.jsx'
import { wallLit, wallDusk, wallBare, wallBareDusk, tallLit, tallDusk, tallBare, tallBareDusk } from '../data/photos.js'
import { shelfSprite, tallShelf, spritesFor } from '../data/sprites.js'
import { collections } from '../data/collections.js'
import { scrollToY } from '../lib/scroll.js'
import { striding, strideTo } from '../lib/strides.js'
import { GLIDE, gliding } from '../lib/still.js'
import { WALK_QUERY, TALL_QUERY, DIVE, LEAD, clamp01, ease, trail } from '../lib/walk.js'

// The first viewport: the store wall, photographed twice from the same spot, lamps on and lamps off.
// The two frames line up exactly, so any niche can be lit on its own by showing its piece of the lit frame.
const INTRO_KEY = 'hc-intro-seen'

const firstVisit = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return !sessionStorage.getItem(INTRO_KEY) } catch { return true }
}

// 'waiting' holds the opening until every picture is decoded, 'playing' runs it, 'done' is the resting page.
function useOpening(lit, stage) {
  const [phase, setPhase] = useState(() => (firstVisit() ? 'waiting' : 'done'))
  const [frame, setFrame] = useState(null)
  useEffect(() => {
    let live = true
    const bare = new Image()
    bare.src = window.matchMedia(TALL_QUERY).matches ? tallBare.src : wallBare.src
    const decoded = [bare, ...stage.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))
    const patience = new Promise((r) => setTimeout(r, 4000))
    Promise.race([Promise.all(decoded), patience]).then(() => {
      if (!live) return
      setFrame({ '--lit-frame': `url("${lit.current?.currentSrc || wallLit.src}")`, '--bare-frame': `url("${bare.src}")` })
      setPhase((p) => (p === 'waiting' ? 'playing' : p))
    })
    return () => { live = false }
  }, [lit, stage])
  const finish = (e) => {
    if (e.animationName !== 'hc-clock') return
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode: it plays again */ }
    setPhase('done')
  }
  // Impatient visitors: any scroll, tap or key runs the rest of the opening at speed.
  useEffect(() => {
    if (phase !== 'playing') return
    const hurry = () => stage.current.closest('.hero').getAnimations({ subtree: true }).forEach((a) => { if (a.animationName) a.playbackRate = 5 })
    const on = ['wheel', 'touchstart', 'keydown', 'pointerdown']
    on.forEach((n) => window.addEventListener(n, hurry, { passive: true }))
    return () => on.forEach((n) => window.removeEventListener(n, hurry))
  }, [phase, stage])
  return { phase, frame, finish }
}

// Scrolling off the first screen flies the camera into the Paintings niche. The close-up of that niche
// further down was framed as 441.6 x 662.4 of the photograph's units, starting 29.6 left of the niche's own
// box and 40 above it (the box is 382 wide), so the dive can land exactly on it and hand over without a cut.
const SHOT = { x: -29.6 / 382, y: -40 / 382, w: 441.6 / 382 }

function useDive(hero, stage) {
  useEffect(() => {
    const el = hero.current
    const wall = stage.current
    const mq = window.matchMedia(WALK_QUERY)
    // Only touch a property when it really changed: each write restyles the whole wall.
    const was = {}
    const put = (name, value) => { if (was[name] !== value) { was[name] = value; el.style.setProperty(name, value) } }
    const draw = (t) => {
      const handover = 1 - LEAD / DIVE
      const leave = clamp01((t - handover) / (1 - handover))
      // The flight runs on into the hand-over, and lands just before the sweep reaches the niche.
      const go = clamp01(t / (handover + 0.42 * (1 - handover)))
      const target = document.querySelector('.bay .arch')
      const sticky = document.querySelector('.walk__sticky')
      if (!target || !sticky) return
      const e = ease(go)
      const a = target.getBoundingClientRect()
      const s = sticky.getBoundingClientRect()
      const n = getComputedStyle(wall.querySelector('.niche'))
      const nw = parseFloat(n.width)
      const x = wall.offsetLeft + parseFloat(n.left) + SHOT.x * nw
      const y = wall.offsetTop + parseFloat(n.top) + SHOT.y * nw
      const end = a.width / (SHOT.w * nw)
      // One straight push: the scale only ever grows, and the shift grows with it, so every point of the
      // wall travels along a line and nothing swings past its mark and back.
      const scale = Math.pow(end, e)
      const part = Math.abs(end - 1) > 0.001 ? (scale - 1) / (end - 1) : e
      const dx = (a.left - s.left - wall.offsetLeft - end * (x - wall.offsetLeft)) * part
      const dy = (a.top - s.top - wall.offsetTop - end * (y - wall.offsetTop)) * part
      wall.style.transform = e ? `translate3d(${dx}px, ${dy}px, 0) scale(${scale})` : ''
      put('--words', clamp01(go * 3.2).toFixed(3))
      // The rest of the wall is swept clean from the far side, leaving the niche we came for.
      put('--sweep', `${(135 - 135 * leave).toFixed(2)}%`)
      el.toggleAttribute('data-leaving', leave > 0)
      el.style.visibility = leave === 1 ? 'hidden' : ''
      el.toggleAttribute('data-diving', go > 0.12)
      document.documentElement.toggleAttribute('data-arrived', leave > 0.6)
    }
    const run = trail(() => clamp01(window.scrollY / (el.offsetHeight * DIVE)), draw, 14)
    const wake = () => { if (mq.matches) run.wake() }
    const reset = () => {
      run.stop()
      if (mq.matches) { wake(); return }
      wall.style.transform = ''
      el.removeAttribute('style')
      delete was['--words']
      delete was['--sweep']
      el.removeAttribute('data-diving')
      el.removeAttribute('data-leaving')
      document.documentElement.setAttribute('data-arrived', '')
    }
    reset()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    mq.addEventListener('change', reset)
    return () => {
      run.stop()
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      mq.removeEventListener('change', reset)
    }
  }, [hero, stage])
}

// The long way down to the collections is the dive itself, so it gets time to play.
const flyIn = (e) => {
  e.preventDefault()
  const y = document.getElementById('collections').getBoundingClientRect().top + window.scrollY
  if (striding()) { strideTo(y, 1800); return }
  scrollToY(y, { duration: 2.8, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2) })
}

// While the visitor takes in the wall, fetch and decode the collections' pictures, so none of that
// work lands in the middle of the flight.
function useWarmWalk(ready) {
  useEffect(() => {
    if (!ready || !window.matchMedia(WALK_QUERY).matches) return
    let live = true
    const warm = async () => {
      for (const img of document.querySelectorAll('.walk img')) {
        if (!live) return
        img.loading = 'eager'
        await img.decode().catch(() => {})
      }
    }
    warm()
    return () => { live = false }
  }, [ready])
}

// The pieces perform only when asked: point at a niche, or reach it by keyboard, and what stands in it
// moves once. Leave it and its lamp goes out at once, wherever the pieces had got to.
// Nothing on the wall moves by itself, or because the page is scrolling under the pointer.
const ACT = 1500
const OUT = 200

function useActs(stage, ready) {
  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = stage.current
    let on = null
    const timers = new Map()
    const clearIn = (li, ms) => {
      clearTimeout(timers.get(li))
      timers.set(li, setTimeout(() => { li.removeAttribute('data-act'); timers.delete(li) }, ms))
    }
    const show = (li) => {
      if (li === on) return
      if (on?.hasAttribute('data-act')) { on.setAttribute('data-act', 'out'); clearIn(on, OUT) }
      on = li
      if (!li) return
      // Back before it had finished going out: start the piece's move afresh.
      if (li.hasAttribute('data-act')) { li.removeAttribute('data-act'); void li.offsetWidth }
      li.setAttribute('data-act', 'on')
      clearIn(li, ACT)
    }
    const point = (e) => { if (e.pointerType === 'mouse') show(gliding() ? null : e.target.closest('.niche')) }
    const focus = (e) => { if (e.target.matches(':focus-visible')) show(e.target.closest('.niche')) }
    const leave = () => show(null)
    el.addEventListener('pointermove', point)
    el.addEventListener('pointerleave', leave)
    el.addEventListener('focusin', focus)
    el.addEventListener('focusout', leave)
    document.addEventListener(GLIDE, leave)
    return () => {
      timers.forEach(clearTimeout)
      el.querySelectorAll('[data-act]').forEach((n) => n.removeAttribute('data-act'))
      el.removeEventListener('pointermove', point)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('focusin', focus)
      el.removeEventListener('focusout', leave)
      document.removeEventListener(GLIDE, leave)
    }
  }, [stage, ready])
}

const Sprite = ({ s, className }) => <img className={`sprite sprite--${s.name} ${className || ''}`} src={s.url} style={s.style} alt="" decoding="async" draggable="false" />

const HEADLINE = 'Where creativity takes shape.'

// The glint on the lacquer shelf keeps up with the pointer.
const followGloss = (e) => {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width).toFixed(4))
}

export default function StoreWall() {
  const lit = useRef(null)
  const hero = useRef(null)
  const stage = useRef(null)
  const { phase, frame, finish } = useOpening(lit, stage)
  useDive(hero, stage)
  useWarmWalk(phase === 'done')
  useActs(stage, phase === 'done')
  const opening = phase !== 'done'
  return (
    <div className="approach">
    <section ref={hero} className={`hero is-${phase}`} aria-labelledby="stage-title" onAnimationEnd={finish}>
      <div className="hero__intro">
        <Link to="/" className="stage__brand" aria-label="High Creativity, home">
          <Monogram className="stage__monogram" />
          <Wordmark className="stage__wordmark" />
        </Link>

        <h1 id="stage-title" className="stage__headline" aria-label={HEADLINE}>
          {opening ? HEADLINE.split(' ').map((w, i) => <Fragment key={w}>{i > 0 && ' '}<span className="word"><span style={{ '--i': i }}>{w}</span></span></Fragment>) : HEADLINE}
        </h1>
        <a className="stage__cta" href="#collections" onClick={flyIn}>Explore the collections</a>

        <nav className="stage__nav" aria-label="Main">
          <a className="stage__nav-link stage__nav-link--collections" href="#collections" onClick={flyIn}>Collections</a>
          <Link viewTransition className="stage__nav-link stage__nav-link--visit" to="/visit">Visit</Link>
        </nav>
      </div>

      <div className="hero__wall">
        <div ref={stage} className="stage" onPointerMove={followGloss}>
        <div className="stage__camera" style={frame ?? undefined}>
          <Photo ref={lit} photo={wallLit} tall={tallLit} tallSizes="148vw" className="stage__frame stage__frame--lit" sizes="170vw" loading="eager" fetchPriority="high" />
          <div className="stage__frame stage__frame--dusk">
            <Photo photo={wallDusk} tall={tallDusk} tallSizes="75vw" sizes="100vw" loading="eager" />
          </div>
          {opening && (
            <>
              <div className="stage__frame stage__bare"><Photo photo={wallBareDusk} tall={tallBareDusk} tallSizes="75vw" sizes="130vw" loading="eager" /></div>
              <picture><source media={TALL_QUERY} srcSet={tallShelf} /><Sprite s={shelfSprite} className="stage__shelf" /></picture>
            </>
          )}
          <span className="stage__gloss" aria-hidden="true"><i /></span>
          <ul className="stage__niches" aria-label="Collections">
            {collections.map((c, i) => (
              <li key={c.slug} className={`niche niche--${c.slug}`} style={{ '--o': i }}>
                <MorphLink to={`/collections/${c.slug}`} morph="niche" className="niche__link">
                  <span className="niche__light niche__bare" aria-hidden="true" />
                  <span className="niche__pieces" aria-hidden="true">{spritesFor[c.slug].map((s) => <Sprite key={s.name} s={s} />)}</span>
                  <span className="niche__light niche__full" aria-hidden="true" />
                  <span className="niche__opening" data-morph="niche" aria-hidden="true" />
                  <span className="niche__label">{c.name}</span>
                </MorphLink>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </div>
    </section>
    </div>
  )
}
