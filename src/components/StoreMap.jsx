import { MAP_EMBED_URL, STORE_ADDRESS } from '../data/collections.js'

// The store on Google Maps, on the page itself. It only loads when the visitor gets near it.
export default function StoreMap() {
  return (
    <section className="store-map" aria-label="Where to find us">
      <iframe src={MAP_EMBED_URL} title={`Map showing High Creativity, ${STORE_ADDRESS}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </section>
  )
}
