import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Photo from '../components/Photo.jsx'
import { storePhoto } from '../data/photos.js'
import { whatsappLink, MAPS_URL, INSTAGRAM_URL, PHONE, PHONE_URL, STORE_ADDRESS, STORE_HOURS, STORE_CLOSED } from '../data/collections.js'

export default function Visit() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="visit">
          <Photo photo={storePhoto} className="visit__photo" sizes="(min-width: 900px) 46vw, 100vw" loading="eager" alt="Inside the High Creativity store: white niches and glass shelves of sculpture and keepsakes under an orange shelf" />
          <div className="visit__body">
            <h1>Visit the store</h1>
            <p>Paintings, wall sculpture, art objects, chocolate in our own boxes and faith keepsakes, all on one wall. Ask us before you come if you are looking for a particular piece, and we will keep it ready.</p>
            <dl className="visit__facts">
              <div><dt>Address</dt><dd>{STORE_ADDRESS}</dd></div>
              <div><dt>Open</dt><dd>{STORE_HOURS}<br />{STORE_CLOSED}</dd></div>
              <div><dt>Phone</dt><dd><a href={PHONE_URL}>{PHONE}</a></dd></div>
            </dl>
            <div className="visit__actions">
              <a className="pill pill--solid" href={MAPS_URL} target="_blank" rel="noreferrer">Get directions</a>
              <a className="pill" href={whatsappLink('Hello High Creativity, I would like to visit the store.')} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
            </div>
            <p className="visit__ig">New pieces arrive on <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a> first.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
