import { Link, NavLink } from 'react-router-dom'
import { whatsappLink } from '../data/collections.js'

// The compact top of the wall for every page after the first screen.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__brand" aria-label="High Creativity, home">
        <span className="monogram" aria-hidden="true">H</span>
        <span className="wordmark">HIGH CREATIVITY</span>
      </Link>
      <nav className="site-header__nav" aria-label="Main">
        <Link to="/#collections">Collections</Link>
        <NavLink to="/visit">Visit</NavLink>
        <a href={whatsappLink('Hello High Creativity, I have a question.')} target="_blank" rel="noreferrer">WhatsApp</a>
      </nav>
    </header>
  )
}
