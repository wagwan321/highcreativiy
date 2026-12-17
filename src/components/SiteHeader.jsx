import { Link, NavLink } from 'react-router-dom'
import Monogram from './Monogram.jsx'

// The compact top of the wall for every page after the first screen.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link viewTransition to="/" className="site-header__brand" aria-label="High Creativity, home">
        <Monogram />
        <span className="wordmark">HIGH CREATIVITY</span>
      </Link>
      <nav className="site-header__nav" aria-label="Main">
        <Link viewTransition to="/#collections">Collections</Link>
        <NavLink viewTransition to="/visit">Visit</NavLink>
      </nav>
    </header>
  )
}
