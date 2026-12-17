import { useEffect, useRef, useState } from 'react'
import { MAP_EMBED_URL, STORE_ADDRESS } from '../data/collections.js'
// Streets, river and coast around the store, from OpenStreetMap, on a 600 x 900 plate 1750 m wide.
// Each road is [class, path, distance from the store], drawn from its end nearest the store.
import plan from '../data/store-map.json'

export default function StoreMap() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.45 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <figure ref={ref} className={`store-map${seen ? ' is-seen' : ''}${live ? ' is-live' : ''}`} aria-label="Where to find us">
      {live ? (
        <div className="store-map__frame">
          <iframe src={MAP_EMBED_URL} title={`Live map showing High Creativity, ${STORE_ADDRESS}`} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      ) : (
        <button type="button" className="store-map__frame" onClick={() => setLive(true)} aria-label={`Map of ${STORE_ADDRESS}. Open the live map here.`}>
          <svg viewBox="0 0 600 900" aria-hidden="true">
            <path className="store-map__sea" d={plan.sea} />
            {plan.river.map((d) => <path key={d} className="store-map__river" d={d} />)}
            {plan.roads.map(([kind, d, far]) => <path key={d} className={`store-map__road store-map__road--${kind}`} pathLength="1" d={d} style={{ '--far': (far / 700).toFixed(2) }} />)}
            <text transform="translate(118 560) rotate(-86)">Sea Highway</text>
            <text className="store-map__small" transform="translate(404 241) rotate(3)">Nahr el Kalb</text>
            <ellipse className="store-map__shade" cx="372" cy="502" rx="15" ry="5" />
            <circle className="store-map__ring" cx="372" cy="500" r="26" />
            <g className="store-map__pin"><path d="M372 500C354 474 342 460 342 441A30 30 0 0 1 402 441C402 460 390 474 372 500Z" /><circle cx="372" cy="441" r="11" /></g>
            <text className="store-map__here" x="372" y="548" textAnchor="middle">High Creativity</text>
          </svg>
        </button>
      )}
      <figcaption className="store-map__note">
        <button type="button" onClick={() => setLive(!live)}>{live ? 'Back to the drawing' : 'Look around'}</button>
        {!live && <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap</a>}
      </figcaption>
    </figure>
  )
}
