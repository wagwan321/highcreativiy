import MorphLink from './MorphLink.jsx'
import Photo from './Photo.jsx'

// Pieces standing on a glass shelf: each photo sits in a plaster mat on the ledge.
export default function Shelf({ collection, pieces = collection.pieces, size = 'md', label }) {
  return (
    <ul className={`shelf shelf--${size}`} aria-label={label}>
      {pieces.map((p, i) => (
        <li key={p.slug} className="shelf__item" style={{ '--i': i }}>
          <MorphLink to={`/collections/${collection.slug}/${p.slug}`} morph="piece" className="shelf__link">
            <span className="shelf__mat" data-morph="piece" data-tilt>
              <Photo photo={p.photo} alt={p.alt} sizes="240px" />
            </span>
            {p.name && <span className="shelf__name">{p.name}</span>}
            {p.note && <span className="shelf__note">{p.note}</span>}
            {p.price && <span className="shelf__price">{p.price}</span>}
          </MorphLink>
        </li>
      ))}
    </ul>
  )
}
