import { Fragment, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Monogram from './Monogram.jsx'
import MorphLink from './MorphLink.jsx'
import { wallLit, wallDusk, wallBare, wallBareDusk } from '../data/photos.js'
import { shelfSprite, spritesFor } from '../data/sprites.js'
import { collections, whatsappLink } from '../data/collections.js'
import { scrollToY } from '../lib/scroll.js'
import { WALK_QUERY, DIVE, LEAD, clamp01, ease, trail } from '../lib/walk.js'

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
  const [frame, setFrame] = useState('')
  useEffect(() => {
    let live = true
    const bare = new Image()
    bare.src = wallBare.src
    const decoded = [bare, ...stage.current.querySelectorAll('img')].map((img) => img.decode().catch(() => {}))
    const patience = new Promise((r) => setTimeout(r, 4000))
    Promise.race([Promise.all(decoded), patience]).then(() => {
      if (!live) return
      setFrame(lit.current?.currentSrc || wallLit.src)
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
// further down was framed as 441.6 x 662.4 of this photograph's 2560 x 1440, starting at 114.4, 542,
// so the dive can land exactly on it and hand over without a cut.
const SHOT = { x: 114.4, y: 542, w: 441.6, cx: 335, cy: 873 }

function useDive(hero, stage) {
  useEffect(() => {
    const el = hero.current
    const wall = stage.current
    const mq = window.matchMedia(WALK_QUERY)
    // Only touch a property when it really changed: each write restyles the whole wall.
    const was = {}
    const put = (name, value) => { if (was[name] !== value) { was[name] = value; el.style.setProperty(name, value) } }
    const draw = (t) => {
      const go = clamp01(t / (1 - LEAD / DIVE))
      const leave = clamp01((t - (1 - LEAD / DIVE)) / (LEAD / DIVE))
      const target = document.querySelector('.bay .arch')
      const sticky = document.querySelector('.walk__sticky')
      if (!target || !sticky) return
      const e = ease(go)
      const u = el.clientWidth / 2560
      const a = target.getBoundingClientRect()
      const s = sticky.getBoundingClientRect()
      const end = a.width / (SHOT.w * u)
      const px = SHOT.cx * u
      const py = SHOT.cy * u
      const ex = a.left - s.left + end * (SHOT.cx - SHOT.x) * u
      const ey = a.top - s.top + end * (SHOT.cy - SHOT.y) * u
      // Push in past the mark, then settle back onto it.
      const scale = Math.pow(end, e) * (1 + 0.7 * Math.sin(Math.PI * e) ** 2)
      wall.style.transform = e ? `translate3d(${px + (ex - px) * e - scale * px}px, ${py + (ey - py) * e - scale * py}px, 0) scale(${scale})` : ''
      put('--words', clamp01(go * 3.2).toFixed(3))
      // The rest of the wall is swept clean from the far side, leaving the niche we came for.
      put('--sweep', `${(135 - 135 * leave).toFixed(2)}%`)
      el.toggleAttribute('data-leaving', leave > 0)
      el.style.visibility = leave === 1 ? 'hidden' : ''
      el.toggleAttribute('data-diving', go > 0.12)
      document.documentElement.toggleAttribute('data-arrived', leave > 0.6)
    }
    const run = trail(() => clamp01(window.scrollY / (window.innerHeight * DIVE)), draw, 14)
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
  scrollToY(document.getElementById('collections').getBoundingClientRect().top + window.scrollY, { duration: 2.8, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2) })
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

// The pieces perform: point at a niche and what stands in it moves. Left alone, the wall shows each
// niche once, one after another, and then rests. On phones the niche you swipe to does it.
const ACT = 1500

function useActs(stage, ready) {
  useEffect(() => {
    if (!ready || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const niches = [...stage.current.querySelectorAll('.niche')]
    const strip = stage.current.parentElement
    const timers = new Set()
    const act = (li) => {
      if (!li || li.hasAttribute('data-act')) return
      li.setAttribute('data-act', '')
      const t = setTimeout(() => { li.removeAttribute('data-act'); timers.delete(t) }, ACT)
      timers.add(t)
    }
    const point = (e) => { if (e.pointerType === 'mouse') act(e.target.closest('.niche')) }
    const focus = (e) => act(e.target.closest('.niche'))
    const centred = () => {
      const mid = window.innerWidth / 2
      return niches.reduce((a, b) => {
        const off = (n) => { const q = n.getBoundingClientRect(); return Math.abs(q.left + q.width / 2 - mid) }
        return off(b) < off(a) ? b : a
      })
    }
    const swiped = () => act(centred())
    const show = [2, 0, 3, 1, 4]
    const idle = setInterval(() => {
      if (!show.length) { clearInterval(idle); return }
      const phone = strip.scrollWidth > strip.clientWidth + 4
      if (document.hidden || window.scrollY > 60 || stage.current.querySelector('.niche:hover')) return
      const next = show.shift()
      act(phone ? centred() : niches[next])
      if (phone && show.length > 2) show.length = 2
    }, 3200)
    const el = stage.current
    el.addEventListener('pointerover', point)
    el.addEventListener('focusin', focus)
    strip.addEventListener('scrollend', swiped)
    return () => {
      clearInterval(idle)
      timers.forEach(clearTimeout)
      niches.forEach((n) => n.removeAttribute('data-act'))
      el.removeEventListener('pointerover', point)
      el.removeEventListener('focusin', focus)
      strip.removeEventListener('scrollend', swiped)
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
          <span className="stage__wordmark">HIGH CREATIVITY</span>
        </Link>

        <h1 id="stage-title" className="stage__headline" aria-label={HEADLINE}>
          {opening ? HEADLINE.split(' ').map((w, i) => <Fragment key={w}>{i > 0 && ' '}<span className="word"><span style={{ '--i': i }}>{w}</span></span></Fragment>) : HEADLINE}
        </h1>
        <a className="stage__cta" href="#collections" onClick={flyIn}>Explore the collections</a>

        <nav className="stage__nav" aria-label="Main">
          <a className="stage__nav-link stage__nav-link--collections" href="#collections" onClick={flyIn}>Collections</a>
          <Link viewTransition className="stage__nav-link stage__nav-link--visit" to="/visit">Visit</Link>
          <a className="stage__nav-link stage__nav-link--whatsapp" href={whatsappLink('Hello High Creativity, I have a question.')} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>

      {/* On phones this strip scrolls sideways: you walk along the wall niche by niche. */}
      <div className="hero__wall">
        <div ref={stage} className="stage" onPointerMove={followGloss}>
        <div className="stage__camera" style={frame ? { '--lit-frame': `url("${frame}")`, '--bare-frame': `url("${wallBare.src}")` } : undefined}>
          <Photo ref={lit} photo={wallLit} className="stage__frame stage__frame--lit" sizes="(max-width: 699px) 1300px, 170vw" loading="eager" fetchPriority="high" />
          <div className="stage__frame stage__frame--dusk">
            <Photo photo={wallDusk} sizes="(max-width: 699px) 1300px, 100vw" loading="eager" />
          </div>
          {opening && (
            <>
              <div className="stage__frame stage__bare"><Photo photo={wallBareDusk} sizes="(max-width: 699px) 1300px, 130vw" loading="eager" /></div>
              <Sprite s={shelfSprite} className="stage__shelf" />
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
