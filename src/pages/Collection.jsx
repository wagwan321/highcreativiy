import { useParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Photo from '../components/Photo.jsx'
import MorphLink from '../components/MorphLink.jsx'
import NotFound from './NotFound.jsx'
import { collections, findCollection, orderLabel, orderLink } from '../data/collections.js'

function Pieces({ collection: c, pieces, label }) {
  return (
    <ul className="pieces" aria-label={label}>
      {pieces.map((p) => (
        <li key={p.slug} className="piece-card">
          <MorphLink to={`/collections/${c.slug}/${p.slug}`} morph="piece" className="piece-card__link">
            <span className="piece-card__stand"><span className="piece-card__mat" data-morph="piece" data-tilt><Photo photo={p.photo} alt={p.alt} sizes="(min-width: 1100px) 28vw, (min-width: 700px) 42vw, 90vw" /></span></span>
            {p.name && <span className="piece-card__name">{p.name}</span>}
          </MorphLink>
          {p.note && <p className="piece-card__note">{p.note}</p>}
          {p.price && <p className="piece-card__price">{p.price}</p>}
          <a className="piece-card__ask" href={orderLink(p, c)} target="_blank" rel="noreferrer">{orderLabel(p)}</a>
        </li>
      ))}
    </ul>
  )
}

export default function Collection() {
  const { slug } = useParams()
  const c = findCollection(slug)
  if (!c) return <NotFound />
  const seasonal = c.pieces.filter((p) => p.season)
  const everyday = c.pieces.filter((p) => !p.season)
  const others = collections.filter((o) => o.slug !== c.slug)
  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="col-intro" key={c.slug}>
          <span className="niche-seat col-intro__niche"><span className="arch" data-morph="niche" style={{ viewTransitionName: 'niche' }}><Photo photo={c.niche} sizes="(min-width: 900px) 28vw, 70vw" loading="eager" fetchPriority="high" /></span></span>
          <div className="col-intro__body">
            <h1>{c.name}</h1>
            <p className="lede">{c.line}</p>
            <p className="col-intro__count">{c.pieces.length} pieces on the shelf. {c.pieces.every((p) => p.price) ? 'Order' : 'Ask the price or order'} on WhatsApp.</p>
          </div>
        </section>

        {seasonal.length > 0 && (
          <section className="season" aria-labelledby="season-title">
            <h2 id="season-title">For {seasonal[0].season}</h2>
            <p className="season__line">Arrangements made to give, or to put in the middle of the table.</p>
            <Pieces collection={c} pieces={seasonal} label={`${seasonal[0].season} ${c.name.toLowerCase()}`} />
            <h2>All year round</h2>
          </section>
        )}
        <Pieces collection={c} pieces={everyday} label={`${c.name} pieces`} />

        <section className="other-niches" aria-labelledby="other-title">
          <h2 id="other-title">Further along the wall</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <MorphLink to={`/collections/${o.slug}`} morph="niche">
                  <span className="niche-seat"><span className="arch" data-morph="niche"><Photo photo={o.niche} sizes="(min-width: 900px) 220px, 40vw" /></span></span>
                  <span>{o.name}</span>
                </MorphLink>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
