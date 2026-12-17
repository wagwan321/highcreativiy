import Photo from './Photo.jsx'
import StoreFacts from './StoreFacts.jsx'
import StoreMap from './StoreMap.jsx'
import { storePhoto } from '../data/photos.js'
import { STORE_PLACE } from '../data/collections.js'

// The store itself, hung like the wall: the shop in one niche, the way to it in the other, the invitation between.
export default function VisitBand({ heading: Heading = 'h2', title = 'See them in person.', loading, children }) {
  return (
    <section className="visit" aria-labelledby="visit-title">
      <div className="visit__store">
        <Photo photo={storePhoto} className="visit__photo" sizes="(min-width: 1000px) 26vw, 46vw" loading={loading} alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" />
      </div>
      <div className="visit__body">
        <Heading id="visit-title">{title}</Heading>
        {children ?? <p>Every piece in these collections is in our store in {STORE_PLACE}. Come and see them in the light.</p>}
        <StoreFacts />
      </div>
      <StoreMap />
    </section>
  )
}
