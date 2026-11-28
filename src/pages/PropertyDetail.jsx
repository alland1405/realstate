import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Gallery from '../components/Gallery.jsx'
import Lightbox from '../components/Lightbox.jsx'
import Modal from '../components/Modal.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import Reveal from '../components/Reveal.jsx'
import ViewingForm from '../components/ViewingForm.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import {
  formatNumber,
  formatPrice,
  formatPriceLong,
  getAgent,
  getProperty,
  similarProperties,
} from '../data/properties.js'
import {
  Area,
  ArrowRight,
  Bath,
  Bed,
  Calendar,
  Check,
  Heart,
  Mail,
  MapPin,
  Phone,
} from '../components/Icons.jsx'
import NotFound from './NotFound.jsx'

export default function PropertyDetail() {
  const { slug } = useParams()
  const property = getProperty(slug)
  const { isFavorite, toggle } = useFavorites()
  const [modalMode, setModalMode] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  usePageTitle(property ? `${property.name}, ${property.location}` : 'Property not found')

  // Leaves room for the mobile enquiry bar above the footer.
  useEffect(() => {
    document.body.classList.add('has-detail-bar')
    return () => document.body.classList.remove('has-detail-bar')
  }, [])

  if (!property) return <NotFound />

  const agent = getAgent(property.agentId)
  const saved = isFavorite(property.slug)
  const similar = similarProperties(property, 3)

  return (
    <>
      <div className="detail-head">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/properties">Properties</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{property.name}</span>
          </nav>
        </div>
      </div>

      <section className="detail">
        <div className="container detail-layout">
          <aside className="detail-panel">
            <p className="eyebrow">
              {property.type} · {property.status}
            </p>
            <h1 className="detail-title">{property.name}</h1>
            <p className="detail-loc">
              <MapPin /> {property.location}
            </p>

            <div className="detail-price">
              <span className="detail-price__value">{formatPriceLong(property.price)}</span>
              <span className="detail-price__label">Guide price</span>
            </div>

            <dl className="detail-facts">
              <div>
                <dt>
                  <Bed /> Bedrooms
                </dt>
                <dd>{property.beds}</dd>
              </div>
              <div>
                <dt>
                  <Bath /> Bathrooms
                </dt>
                <dd>{property.baths}</dd>
              </div>
              <div>
                <dt>
                  <Area /> Interior
                </dt>
                <dd>{formatNumber(property.sqft)} sq ft</dd>
              </div>
              <div>
                <dt>
                  <MapPin /> Lot
                </dt>
                <dd>{property.lot}</dd>
              </div>
            </dl>

            <p className="detail-tagline">{property.tagline}</p>

            <div className="detail-actions">
              <Button variant="primary" block onClick={() => setModalMode('viewing')}>
                <Calendar /> Schedule a Viewing
              </Button>
              <Button variant="ghost" block onClick={() => setModalMode('contact')}>
                <Mail /> Contact Agent
              </Button>
            </div>

            <button
              type="button"
              className={`detail-save ${saved ? 'is-active' : ''}`}
              aria-pressed={saved}
              onClick={() => toggle(property.slug)}
            >
              <Heart filled={saved} />
              {saved ? 'Saved to your collection' : 'Save this property'}
            </button>

            <div className="detail-agent-mini">
              <img src={`${agent.photo}?auto=format&fit=crop&w=160&h=160&q=70`} alt="" width="56" height="56" />
              <div>
                <p className="detail-agent-mini__label">Represented by</p>
                <p className="detail-agent-mini__name">{agent.name}</p>
                <a href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}>{agent.phone}</a>
              </div>
            </div>
          </aside>

          <div className="detail-content">
            <Gallery images={property.images} name={property.name} onOpen={setLightboxIndex} />

            <section className="detail-block">
              <p className="eyebrow">The Residence</p>
              <h2 className="detail-block__title">About this home</h2>
              {property.description.map((paragraph) => (
                <p className="detail-paragraph" key={paragraph.slice(0, 24)}>
                  {paragraph}
                </p>
              ))}
            </section>

            <section className="detail-block detail-specs">
              <div>
                <p className="eyebrow">Key features</p>
                <h2 className="detail-block__title">What makes it special</h2>
                <ul className="feature-list">
                  {property.features.map((feature) => (
                    <li key={feature}>
                      <Check /> {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow">Amenities</p>
                <h2 className="detail-block__title">Comfort &amp; convenience</h2>
                <ul className="amenity-grid">
                  {property.amenities.map((amenity) => (
                    <li key={amenity}>{amenity}</li>
                  ))}
                </ul>
                <dl className="detail-table">
                  <div>
                    <dt>Property type</dt>
                    <dd>{property.type}</dd>
                  </div>
                  <div>
                    <dt>Year built</dt>
                    <dd>{property.year}</dd>
                  </div>
                  <div>
                    <dt>Status</dt>
                    <dd>{property.status}</dd>
                  </div>
                  <div>
                    <dt>Reference</dt>
                    <dd>HP-{String(property.year).slice(2)}{property.beds}{property.baths}</dd>
                  </div>
                </dl>
              </div>
            </section>

            <section className="detail-block agent-card">
              <img
                src={`${agent.photo}?auto=format&fit=crop&w=520&q=75`}
                alt={`${agent.name}, ${agent.role}`}
                loading="lazy"
              />
              <div className="agent-card__body">
                <p className="eyebrow">Your advisor</p>
                <h2 className="detail-block__title">{agent.name}</h2>
                <p className="agent-card__role">{agent.role}</p>
                <p className="detail-paragraph">{agent.bio}</p>
                <div className="agent-card__actions">
                  <a className="text-link" href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}>
                    <Phone /> {agent.phone}
                  </a>
                  <a className="text-link" href={`mailto:${agent.email}`}>
                    <Mail /> Email
                  </a>
                </div>
                <Button variant="primary" onClick={() => setModalMode('contact')}>
                  Arrange a private viewing <ArrowRight />
                </Button>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="section section--mist similar">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Continue browsing</p>
              <h2 className="section-title">Similar properties</h2>
            </div>
            <Button to="/properties" variant="ghost">
              View all <ArrowRight />
            </Button>
          </div>
          <div className="property-grid property-grid--3">
            {similar.map((item, index) => (
              <Reveal key={item.slug} delay={index * 80}>
                <PropertyCard
                  property={item}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 44vw, 88vw"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="detail-mobilebar">
        <div>
          <p className="detail-mobilebar__price">{formatPrice(property.price)}</p>
          <p className="detail-mobilebar__meta">
            {property.beds} bd · {property.baths} ba · {formatNumber(property.sqft)} sq ft
          </p>
        </div>
        <Button variant="primary" onClick={() => setModalMode('viewing')}>
          Schedule Viewing
        </Button>
      </div>

      {modalMode && (
        <Modal
          eyebrow={property.location}
          title={modalMode === 'viewing' ? 'Schedule a private viewing' : `Contact ${agent.name}`}
          subtitle={
            modalMode === 'viewing'
              ? `Tell us when suits you and we will confirm ${property.name} with ${agent.name}.`
              : `Ask anything about ${property.name} — floor plans, offers, or a private appointment.`
          }
          onClose={() => setModalMode(null)}
        >
          <ViewingForm property={property} agent={agent} mode={modalMode} />
        </Modal>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          images={property.images}
          index={lightboxIndex}
          name={property.name}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </>
  )
}
