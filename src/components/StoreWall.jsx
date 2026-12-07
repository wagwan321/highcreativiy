import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Plate from './Plate.jsx'
import { wallPlate, glassPlate, nichePlates } from '../data/plates.js'
import { collections, whatsappLink } from '../data/collections.js'

// The first viewport: the store's own wall, seen straight on.
// Every box below is measured from the approved comp (2560 x 1440) and set in comp pixels via --u.
const INTRO_KEY = 'hc-intro-seen'

// The one-time opening: once per visit the room's light comes up, the five downlights switch on
// in turn and the words settle. It waits for the wall photo so it never plays over an empty frame.
function useIntro(ref) {
  const [intro] = useState(() => {
    try { return !sessionStorage.getItem(INTRO_KEY) } catch { return false }
  })
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!intro) return
    try { sessionStorage.setItem(INTRO_KEY, '1') } catch { /* private mode: play every time */ }
    const img = ref.current?.querySelector('.stage__wall img')
    const go = () => setReady(true)
    const fallback = setTimeout(go, 2500)
    if (!img || (img.complete && img.naturalWidth)) go()
    else img.addEventListener('load', go, { once: true })
    return () => { clearTimeout(fallback); img?.removeEventListener('load', go) }
  }, [intro, ref])
  return intro ? (ready ? ' hero--intro is-ready' : ' hero--intro') : ''
}

export default function StoreWall() {
  const ref = useRef(null)
  const introClass = useIntro(ref)
  return (
    <section ref={ref} className={`hero${introClass}`} aria-labelledby="stage-title">
      <div className="hero__intro">
        <Link to="/" className="stage__brand" aria-label="High Creativity, home">
          <span className="stage__monogram" aria-hidden="true">H</span>
          <span className="stage__wordmark">HIGH CREATIVITY</span>
        </Link>

        <h1 id="stage-title" className="stage__headline">Where creativity takes shape.</h1>
        <a className="stage__cta" href="#collections">Explore the collections</a>

        <nav className="stage__nav" aria-label="Main">
          <a className="stage__nav-link stage__nav-link--collections" href="#collections">Collections</a>
          <Link className="stage__nav-link stage__nav-link--visit" to="/visit">Visit</Link>
          <a className="stage__nav-link stage__nav-link--whatsapp" href={whatsappLink('Hello High Creativity, I have a question.')} target="_blank" rel="noreferrer">WhatsApp</a>
        </nav>
      </div>

      {/* On phones this strip scrolls sideways: you walk along the wall niche by niche. */}
      <div className="hero__wall">
      <div className="stage">
      {/* The wall plate is scaled so its built-in arches sit exactly under the five niche plates;
          like the comp, the orange shelf stops short of both edges and the plaster fades into the wall colour. */}
      <Plate plate={wallPlate} className="stage__wall" sizes="96vw" fetchPriority="high" />
      <Plate plate={glassPlate} className="stage__glass" sizes="100vw" />


      <span className="stage__dusk" aria-hidden="true" />
      <span className="stage__gloss" aria-hidden="true" />

      <ul className="stage__niches" aria-label="Collections">
        {collections.map((c, i) => (
          <li key={c.slug} className={`niche niche--${c.slug}`} style={{ '--i': i }}>
            <Link to={`/collections/${c.slug}`} className="niche__link">
              <span className="niche__glow" aria-hidden="true" />
              <Plate plate={nichePlates[c.slug]} className={`niche__plate arch--${c.slug}`} sizes="(min-width: 1200px) 17vw, 40vw" />
              <span className="niche__label">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      </div>
      </div>
    </section>
  )
}
