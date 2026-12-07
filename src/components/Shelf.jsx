import { Link } from 'react-router-dom'

// Pieces standing on a glass shelf: each photo sits in a plaster mat on the ledge.
export default function Shelf({ collection, pieces = collection.pieces, size = 'md', label }) {
  return (
    <ul className={`shelf shelf--${size}`} aria-label={label}>
      {pieces.map((p, i) => (
        <li key={p.slug} className="shelf__item" style={{ '--i': i }}>
          <Link to={`/collections/${collection.slug}/${p.slug}`} className="shelf__link">
            <span className="shelf__mat">
              <img src={p.image} alt={p.alt} loading="lazy" decoding="async" />
            </span>
            <span className="shelf__name">{p.name}</span>
            <span className="shelf__note">{p.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
