import { Link } from 'react-router-dom'
import SmartImage from './SmartImage.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { Area, Bath, Bed, Heart, MapPin } from './Icons.jsx'
import { formatPrice } from '../data/properties.js'

/**
 * The Monolith Card: borderless, image-led, with the essential facts kept
 * quiet underneath. Used by the carousel and every property grid.
 */
export default function PropertyCard({
  property,
  sizes = '(min-width: 1280px) 380px, (min-width: 768px) 44vw, 82vw',
  priority = false,
}) {
  const { isFavorite, toggle } = useFavorites()
  const saved = isFavorite(property.slug)
  const href = `/properties/${property.slug}`

  return (
    <article className="p-card">
      <div className="p-card-media">
        <Link to={href} className="p-card-media__link" tabIndex={-1} aria-hidden="true">
          <SmartImage
            src={property.images[0]}
            alt={`${property.name}, ${property.location}`}
            sizes={sizes}
            priority={priority}
          />
        </Link>
        <span className="p-card-badge">{property.status}</span>
        <button
          type="button"
          className={`p-card-fav ${saved ? 'is-active' : ''}`}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${property.name} from saved properties` : `Save ${property.name}`}
          onClick={() => toggle(property.slug)}
        >
          <Heart filled={saved} />
        </button>
      </div>

      <div className="p-card-body">
        <div className="p-card-head">
          <h3 className="p-card-title">
            <Link to={href}>{property.name}</Link>
          </h3>
          <p className="p-card-price">{formatPrice(property.price)}</p>
        </div>
        <p className="p-card-loc">
          <MapPin /> {property.location}
        </p>
        <ul className="p-card-meta">
          <li>
            <Bed /> {property.beds} bd
          </li>
          <li>
            <Bath /> {property.baths} ba
          </li>
          <li>
            <Area /> {property.sqft.toLocaleString('en-US')} sq ft
          </li>
        </ul>
      </div>
    </article>
  )
}
