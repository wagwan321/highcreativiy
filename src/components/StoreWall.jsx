import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import Monogram from './Monogram.jsx'
import MorphLink from './MorphLink.jsx'
import { wallLit, wallDusk } from '../data/photos.js'
import { collections, whatsappLink } from '../data/collections.js'

// The first viewport: the store wall, photographed twice from the same spot, lamps on and lamps off.
// The two frames line up exactly, so any niche can be lit on its own by showing its piece of the lit frame.
const INTRO_KEY = 'hc-intro-seen'

const firstVisit = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try { return !sessionStorage.getItem(INTRO_KEY) } catch { return true }
}

// 'waiting' holds the opening until both frames are decoded, 'playing' runs it, 'done' is the resting page.
function useOpening(lit, dusk) {
  const [phase, setPhase] = useState(() => (firstVisit() ? 'waiting' : 'done'))
  const [frame, setFrame] = useState('')
  useEffect(() => {
    let live = true
    const decoded = (img) => (img ? img.decode().catch(() => {}) : Promise.resolve())
    const patience = new Promise((r) => setTimeout(r, 3000))
    Promise.race([Promise.all([decoded(lit.current), decoded(dusk.current)]), patience]).then(() => {
      if (!live) return
      setFrame(lit.current?.currentSrc || wallLit.src)
      setPhase((p) => (p === 'waiting' ? 'playing' : p))
    })
    return () => { live = false }
  }, [lit, dusk])
  const finish = (e) => {
    if (e.animationName !== 'hc-dusk-lifts') return
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode: it plays again */ }
    setPhase('done')
  }
  return { phase, frame, finish }
}

export default function StoreWall() {
  const lit = useRef(null)
  const dusk = useRef(null)
  const { phase, frame, finish } = useOpening(lit, dusk)
  return (
    <section className={`hero is-${phase}`} aria-labelledby="stage-title">
      <div className="hero__intro">
        <Link to="/" className="stage__brand" aria-label="High Creativity, home">
          <Monogram className="stage__monogram" />
          <span className="stage__wordmark">HIGH CREATIVITY</span>
        </Link>

        <h1 id="stage-title" className="stage__headline">Where creativity takes shape.</h1>
        <a className="stage__cta" href="#collections">Explore the collections</a>

        <nav className="stage__nav" aria-label="Main">
          <a className="stage__nav-link stage__nav-link--collections" href="#collections">Collections</a>
          <Link viewTransition className="stage__nav-link stage__nav-link--visit" to="/visit">Visit</Link>
          <a className="stage__nav-link stage__nav-link--whatsapp" href={whatsappLink('Hello High Creativity, I have a question.')} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>

      {/* On phones this strip scrolls sideways: you walk along the wall niche by niche. */}
      <div className="hero__wall">
        <div className="stage" style={frame ? { '--lit-frame': `url("${frame}")` } : undefined}>
          <Photo ref={lit} photo={wallLit} className="stage__frame stage__frame--lit" sizes="(max-width: 699px) 1300px, 100vw" loading="eager" fetchPriority="high" />
          <div className="stage__frame stage__frame--dusk" onAnimationEnd={finish}>
            <Photo ref={dusk} photo={wallDusk} sizes="(max-width: 699px) 1300px, 100vw" loading="eager" />
          </div>
          <ul className="stage__niches" aria-label="Collections">
            {collections.map((c, i) => (
              <li key={c.slug} className={`niche niche--${c.slug}`} style={{ '--i': i }}>
                <MorphLink to={`/collections/${c.slug}`} morph="niche" className="niche__link">
                  <span className="niche__light" aria-hidden="true" />
                  <span className="niche__opening" data-morph="niche" aria-hidden="true" />
                  <span className="niche__label">{c.name}</span>
                </MorphLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
