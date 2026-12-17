import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Photo from '../components/Photo.jsx'
import StoreFacts from '../components/StoreFacts.jsx'
import StoreMap from '../components/StoreMap.jsx'
import { storePhoto } from '../data/photos.js'
import { INSTAGRAM_URL } from '../data/collections.js'

export default function Visit() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="visit">
          <Photo photo={storePhoto} className="visit__photo" sizes="(min-width: 900px) 46vw, 100vw" loading="eager" alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" />
          <div className="visit__body">
            <h1>Visit the store</h1>
            <p>Paintings, wall sculpture, art objects, chocolate in our own boxes and faith keepsakes, all on one wall. If you are looking for a particular piece, call us before you come and we will keep it ready.</p>
            <StoreFacts />
            <p className="visit__ig">New pieces arrive on <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a> first.</p>
          </div>
          <StoreMap />
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
