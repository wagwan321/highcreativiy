import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import VisitBand from '../components/VisitBand.jsx'
import { INSTAGRAM_URL } from '../data/collections.js'

export default function Visit() {
  return (
    <>
      <SiteHeader />
      <main className="page">
        <VisitBand heading="h1" title={'Visit the\u00a0store'} loading="eager">
          <p>If you are looking for a particular piece, call us before you come and we will keep it ready. New pieces arrive on <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a> first.</p>
        </VisitBand>
      </main>
      <SiteFooter />
    </>
  )
}
