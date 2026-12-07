import { Link, useParams } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import Plate from '../components/Plate.jsx'
import NotFound from './NotFound.jsx'
import { nichePlates } from '../data/plates.js'
import { collections, findCollection, whatsappLink, pieceMessage } from '../data/collections.js'

export default function Collection() {
  const { slug } = useParams()
  const c = findCollection(slug)
  if (!c) return <NotFound />
  const others = collections.filter((o) => o.slug !== c.slug)
  return (
    <>
      <SiteHeader />
      <main className="page">
        <section className="col-intro">
          <span className={`niche-seat col-intro__niche arch--${c.slug}`}><Plate plate={nichePlates[c.slug]} className="arch" sizes="(min-width: 900px) 28vw, 70vw" /></span>
          <div className="col-intro__body">
            <h1>{c.name}</h1>
            <p className="lede">{c.line}</p>
            <p className="col-intro__count">{c.pieces.length} pieces on the shelf. Ask us about any of them on WhatsApp.</p>
          </div>
        </section>

        <ul className="pieces" aria-label={`${c.name} pieces`}>
          {c.pieces.map((p) => (
            <li key={p.slug} className="piece-card">
              <Link to={`/collections/${c.slug}/${p.slug}`} className="piece-card__link">
                <span className="piece-card__stand"><span className="piece-card__mat"><img src={p.image} alt={p.alt} loading="lazy" decoding="async" /></span></span>
                <span className="piece-card__name">{p.name}</span>
              </Link>
              <p className="piece-card__note">{p.note}</p>
              <a className="piece-card__ask" href={whatsappLink(pieceMessage(p, c))} target="_blank" rel="noreferrer">Ask about this piece</a>
            </li>
          ))}
        </ul>

        <section className="other-niches" aria-labelledby="other-title">
          <h2 id="other-title">Further along the wall</h2>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link to={`/collections/${o.slug}`}>
                  <span className={`niche-seat arch--${o.slug}`}><Plate plate={nichePlates[o.slug]} className="arch" sizes="(min-width: 900px) 14vw, 40vw" loading="lazy" /></span>
                  <span>{o.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
