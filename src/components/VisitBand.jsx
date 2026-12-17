import { Link } from 'react-router-dom'
import Photo from './Photo.jsx'
import { storePhoto } from '../data/photos.js'
import { whatsappLink, MAPS_URL, STORE_PLACE, STORE_HOURS, STORE_CLOSED } from '../data/collections.js'

export default function VisitBand() {
  return (
    <section className="visit-band" aria-labelledby="visit-band-title">
      <Photo photo={storePhoto} className="visit-band__photo" sizes="(min-width: 900px) 55vw, 100vw" alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" />
      <div className="visit-band__body">
        <h2 id="visit-band-title">See them in person.</h2>
        <p>Every piece in these collections is in our store in {STORE_PLACE}. Come and see them in the light, or ask us about one on WhatsApp first.</p>
        <p className="visit-band__hours">{STORE_HOURS}<br />{STORE_CLOSED}</p>
        <div className="visit-band__actions">
          <a className="pill pill--solid" href={MAPS_URL} target="_blank" rel="noreferrer">Get directions</a>
          <a className="pill" href={whatsappLink('Hello High Creativity, I would like to visit the store.')} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        </div>
        <Link viewTransition className="visit-band__more" to="/visit">Plan your visit</Link>
      </div>
    </section>
  )
}
