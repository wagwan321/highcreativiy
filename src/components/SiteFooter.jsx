import { Link } from 'react-router-dom'
import Monogram from './Monogram.jsx'
import Wordmark from './Wordmark.jsx'
import { collections, INSTAGRAM_URL, PHONE, PHONE_URL, STORE_ADDRESS, STORE_HOURS } from '../data/collections.js'

// The foot of the wall: the orange shelf, and under it the store's logo on its own brown, lit from above.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__mark">
        <Monogram />
        <Wordmark />
        <p className="site-footer__line">Where creativity takes shape.</p>
      </div>
      <nav aria-label="Collections">
        <ul className="site-footer__names">
          {collections.map((c) => (
            <li key={c.slug}><Link viewTransition to={`/collections/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
      </nav>
      <div className="site-footer__base">
        <p><Link viewTransition to="/visit">{STORE_ADDRESS}</Link><br />{STORE_HOURS}</p>
        <p className="site-footer__legal">© {new Date().getFullYear()} High Creativity<br />Made with Envision</p>
        <p><a href={PHONE_URL}>{PHONE}</a><br /><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a></p>
      </div>
    </footer>
  )
}
