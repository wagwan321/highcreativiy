import { Link } from 'react-router-dom'
import { storeWall, whatsappLink, MAPS_URL, STORE_PLACE } from '../data/collections.js'

export default function VisitBand() {
  return (
    <section className="visit-band" aria-labelledby="visit-band-title">
      <img className="visit-band__photo" src={storeWall} alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" loading="lazy" />
      <div className="visit-band__body">
        <h2 id="visit-band-title">See them in person.</h2>
        <p>Every piece in these collections is in our store in {STORE_PLACE}. Come and see them in the light, or ask us about one on WhatsApp first.</p>
        <div className="visit-band__actions">
          <a className="pill pill--solid" href={MAPS_URL} target="_blank" rel="noreferrer">Get directions</a>
          <a className="pill" href={whatsappLink('Hello High Creativity, I would like to visit the store. When are you open?')} target="_blank" rel="noreferrer">Ask when we're open</a>
        </div>
        <Link className="visit-band__more" to="/visit">Plan your visit</Link>
      </div>
    </section>
  )
}
