import { Link, useParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Photo from '../components/Photo.jsx'
import Shelf from '../components/Shelf.jsx'
import NotFound from './NotFound.jsx'
import { findPiece, orderLabel, orderLink } from '../data/collections.js'

export default function Piece() {
  const { slug, piece: pieceSlug } = useParams()
  const { collection: c, piece: p } = findPiece(slug, pieceSlug)
  if (!c || !p) return <NotFound />
  const rest = c.pieces.filter((x) => x.slug !== p.slug && x.season === p.season)
  return (
    <>
      <SiteHeader />
      <main className="page">
        <article className="piece" key={p.slug}>
          <div className="piece__mat" data-tilt data-morph="piece" style={{ viewTransitionName: 'piece' }}><Photo photo={p.photo} alt={p.alt} sizes="(min-width: 900px) 52vw, 92vw" loading="eager" fetchPriority="high" /></div>
          <div className="piece__body">
            <h1>{p.name ?? c.name}</h1>
            {p.note && <p className="lede">{p.note}</p>}
            {p.price && <p className="piece__price">{p.price}</p>}
            {p.name
              ? <p className="piece__from">From the <Link viewTransition to={`/collections/${c.slug}`}>{c.name.toLowerCase()}</Link> collection</p>
              : <p className="piece__from">One of {c.pieces.length} pieces in this collection. <Link viewTransition to={`/collections/${c.slug}`}>See them all</Link></p>}
            <p>Sizes, finishes and availability change with each piece. Message us on WhatsApp {p.price ? 'to order' : 'for the price or to order'}, and we will answer with the details and a photo from the store.</p>
            <a className="pill pill--solid pill--large" href={orderLink(p, c)} target="_blank" rel="noreferrer">{orderLabel(p)}</a>
            <p className="piece__visit">Or see it in person at our store. <Link viewTransition to="/visit">Plan your visit</Link></p>
          </div>
        </article>
        {rest.length > 0 && (
          <section className="more" aria-labelledby="more-title">
            <h2 id="more-title">{p.season ? `More for ${p.season}` : `More from ${c.name.toLowerCase()}`}</h2>
            <Shelf collection={c} pieces={rest} />
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
