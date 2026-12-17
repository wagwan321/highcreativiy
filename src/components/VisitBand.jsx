import Photo from './Photo.jsx'
import StoreFacts from './StoreFacts.jsx'
import StoreMap from './StoreMap.jsx'
import { storePhoto } from '../data/photos.js'
import { STORE_PLACE } from '../data/collections.js'

export default function VisitBand() {
  return (
    <>
      <section className="visit-band" aria-labelledby="visit-band-title">
        <Photo photo={storePhoto} className="visit-band__photo" sizes="(min-width: 900px) 55vw, 100vw" alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" />
        <div className="visit-band__body">
          <h2 id="visit-band-title">See them in person.</h2>
          <p>Every piece in these collections is in our store in {STORE_PLACE}. Come and see them in the light.</p>
          <StoreFacts />
        </div>
      </section>
      <StoreMap />
    </>
  )
}
