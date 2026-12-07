import { Link } from 'react-router-dom'
import { collections, whatsappLink, INSTAGRAM_URL, MAPS_URL, STORE_PLACE } from '../data/collections.js'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__mark">
        <span className="monogram" aria-hidden="true">H</span>
        <div>
          <p className="wordmark">HIGH CREATIVITY</p>
          <p className="site-footer__line">Where creativity takes shape. {STORE_PLACE}.</p>
        </div>
      </div>
      <nav className="site-footer__cols" aria-label="Footer">
        <ul>
          {collections.map((c) => (
            <li key={c.slug}><Link to={`/collections/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
        <ul>
          <li><Link to="/visit">Visit the store</Link></li>
          <li><a href={MAPS_URL} target="_blank" rel="noreferrer">Directions</a></li>
          <li><a href={whatsappLink('Hello High Creativity, I have a question.')} target="_blank" rel="noreferrer">WhatsApp</a></li>
          <li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a></li>
        </ul>
      </nav>
      <p className="site-footer__legal">© {new Date().getFullYear()} High Creativity</p>
    </footer>
  )
}
