import { Link, useParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Shelf from '../components/Shelf.jsx'
import NotFound from './NotFound.jsx'
import { findPiece, whatsappLink, pieceMessage } from '../data/collections.js'

export default function Piece() {
  const { slug, piece: pieceSlug } = useParams()
  const { collection: c, piece: p } = findPiece(slug, pieceSlug)
  if (!c || !p) return <NotFound />
  const rest = c.pieces.filter((x) => x.slug !== p.slug)
  return (
    <>
      <SiteHeader />
      <main className="page">
        <article className="piece">
          <div className="piece__mat"><img src={p.image} alt={p.alt} /></div>
          <div className="piece__body">
            <h1>{p.name}</h1>
            <p className="lede">{p.note}</p>
            <p className="piece__from">From the <Link to={`/collections/${c.slug}`}>{c.name.toLowerCase()}</Link> collection</p>
            <p>Sizes, finishes and availability change with each piece. Send us a message and we will answer with the details and a photo from the store.</p>
            <a className="pill pill--solid pill--large" href={whatsappLink(pieceMessage(p, c))} target="_blank" rel="noreferrer">Ask about this piece on WhatsApp</a>
            <p className="piece__visit">Or see it in person at our store. <Link to="/visit">Plan your visit</Link></p>
          </div>
        </article>
        {rest.length > 0 && (
          <section className="more" aria-labelledby="more-title">
            <h2 id="more-title">More from {c.name.toLowerCase()}</h2>
            <Shelf collection={c} pieces={rest} />
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  )
}
