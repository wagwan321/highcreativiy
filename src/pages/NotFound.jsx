import { Link } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="page empty">
        <h1>This shelf is empty.</h1>
        <p className="lede">The piece or page you followed is no longer here. Everything we carry is on the wall.</p>
        <Link viewTransition className="pill" to="/#collections">Walk the collections</Link>
      </main>
      <SiteFooter />
    </>
  )
}
