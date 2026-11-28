import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Button from '../components/Button.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import { useFavorites } from '../context/FavoritesContext.jsx'
import { useBodyLock, useEscape } from '../hooks/useOverlay.js'
import {
  properties,
  propertyCities,
  propertyTypes,
  priceBands,
  sortOptions,
} from '../data/properties.js'
import { site } from '../data/site.js'
import {
  ChevronDown,
  Close,
  Heart,
  MapPin,
  Search,
  Sliders,
} from '../components/Icons.jsx'

const bedOptions = [1, 2, 3, 4]
const bathOptions = [1, 2, 3, 4]

function FilterPanel({ filters, update, reset, savedCount }) {
  return (
    <div className="filters-body">
      <div className="filter-group">
        <h3>Location</h3>
        <div className="select-wrap">
          <select
            aria-label="Filter by location"
            value={filters.location}
            onChange={(event) => update('location', event.target.value)}
          >
            <option value="">All locations</option>
            {propertyCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <div className="filter-group">
        <h3>Property type</h3>
        <div className="select-wrap">
          <select
            aria-label="Filter by property type"
            value={filters.type}
            onChange={(event) => update('type', event.target.value)}
          >
            <option value="">All types</option>
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <div className="filter-group">
        <h3>Price range</h3>
        <div className="select-wrap">
          <select
            aria-label="Filter by price range"
            value={filters.price}
            onChange={(event) => update('price', event.target.value)}
          >
            <option value="">Any price</option>
            {priceBands.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <div className="filter-group">
        <h3>Bedrooms</h3>
        <div className="chips">
          {bedOptions.map((value) => (
            <button
              key={value}
              type="button"
              className={`chip ${filters.beds === String(value) ? 'is-active' : ''}`}
              aria-pressed={filters.beds === String(value)}
              onClick={() => update('beds', filters.beds === String(value) ? '' : value)}
            >
              {value}+
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3>Bathrooms</h3>
        <div className="chips">
          {bathOptions.map((value) => (
            <button
              key={value}
              type="button"
              className={`chip ${filters.baths === String(value) ? 'is-active' : ''}`}
              aria-pressed={filters.baths === String(value)}
              onClick={() => update('baths', filters.baths === String(value) ? '' : value)}
            >
              {value}+
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3>Your collection</h3>
        <button
          type="button"
          className={`chip chip--wide ${filters.saved ? 'is-active' : ''}`}
          aria-pressed={filters.saved}
          onClick={() => update('saved', filters.saved ? '' : '1')}
        >
          Saved properties {savedCount > 0 ? `(${savedCount})` : ''}
        </button>
      </div>

      <div className="filter-group filter-group--actions">
        <button type="button" className="text-link" onClick={reset}>
          Reset all filters
        </button>
      </div>
    </div>
  )
}

export default function Properties() {
  const [params, setParams] = useSearchParams()
  const { ids } = useFavorites()
  const [drawerOpen, setDrawerOpen] = useState(false)

  useBodyLock(drawerOpen)
  useEscape(drawerOpen, () => setDrawerOpen(false))

  const filters = useMemo(
    () => ({
      q: params.get('q') || '',
      location: params.get('location') || '',
      type: params.get('type') || '',
      price: params.get('price') || '',
      beds: params.get('beds') || '',
      baths: params.get('baths') || '',
      sort: params.get('sort') || 'featured',
      saved: params.get('saved') === '1',
    }),
    [params],
  )

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (value === '' || value == null) next.delete(key)
    else next.set(key, String(value))
    setParams(next, { replace: true })
  }

  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const results = useMemo(() => {
    const query = filters.q.trim().toLowerCase()
    const band = priceBands.find((item) => item.id === filters.price)

    const list = properties.filter((property) => {
      if (
        query &&
        !`${property.name} ${property.location} ${property.type} ${property.city}`
          .toLowerCase()
          .includes(query)
      ) {
        return false
      }
      if (filters.location && property.city !== filters.location) return false
      if (filters.type && property.type !== filters.type) return false
      if (band && !(property.price >= band.min && property.price < band.max)) return false
      if (filters.beds && property.beds < Number(filters.beds)) return false
      if (filters.baths && property.baths < Number(filters.baths)) return false
      if (filters.saved && !ids.includes(property.slug)) return false
      return true
    })

    switch (filters.sort) {
      case 'price-asc':
        return [...list].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.price - a.price)
      case 'size-desc':
        return [...list].sort((a, b) => b.sqft - a.sqft)
      case 'newest':
        return [...list].sort((a, b) => b.year - a.year)
      default:
        return [...list].sort((a, b) => Number(b.featured) - Number(a.featured) || b.price - a.price)
    }
  }, [filters, ids])

  const activeChips = []
  if (filters.location) activeChips.push({ key: 'location', label: filters.location })
  if (filters.type) activeChips.push({ key: 'type', label: filters.type })
  if (filters.price) {
    const band = priceBands.find((item) => item.id === filters.price)
    if (band) activeChips.push({ key: 'price', label: band.label })
  }
  if (filters.beds) activeChips.push({ key: 'beds', label: `${filters.beds}+ beds` })
  if (filters.baths) activeChips.push({ key: 'baths', label: `${filters.baths}+ baths` })
  if (filters.saved) activeChips.push({ key: 'saved', label: 'Saved only' })

  const hasFilters = activeChips.length > 0 || filters.q !== ''

  return (
    <>
      <header className="page-intro">
        <div className="page-intro__media" aria-hidden="true">
          <SmartImage src={site.aboutMain} alt="" priority sizes="100vw" />
        </div>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>{filters.saved ? 'Saved properties' : 'Properties'}</span>
          </nav>
          <h1>{filters.saved ? 'Your saved collection' : 'The Collection'}</h1>
          <p>
            {filters.saved
              ? 'The homes you have set aside. Saved properties are kept on this device so you can return to them at any time.'
              : 'A curated selection of villas, estates and residences — each one visited, vetted and represented by Horizon.'}
          </p>
        </div>
      </header>

      <section className="properties-section">
        <div className="container">
          <div className="results-toolbar">
            <div className="results-search">
              <Search aria-hidden="true" />
              <label htmlFor="property-search" className="sr-only">
                Search properties
              </label>
              <input
                id="property-search"
                type="search"
                placeholder="Search by name, city or type"
                value={filters.q}
                onChange={(event) => update('q', event.target.value)}
              />
              {filters.q && (
                <button
                  type="button"
                  className="results-search__clear"
                  aria-label="Clear search"
                  onClick={() => update('q', '')}
                >
                  <Close />
                </button>
              )}
            </div>

            <div className="results-actions">
              <button
                type="button"
                className="btn btn--ghost btn--sm filters-open"
                onClick={() => setDrawerOpen(true)}
              >
                <Sliders /> Refine
              </button>
              <div className="select-wrap sort-select">
                <label htmlFor="sort" className="sr-only">
                  Sort properties
                </label>
                <select
                  id="sort"
                  value={filters.sort}
                  onChange={(event) => update('sort', event.target.value)}
                >
                  {sortOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown />
              </div>
            </div>
          </div>

          <div className="results-meta">
            <p className="results-count" role="status">
              <strong>{results.length}</strong> of {properties.length} properties
            </p>
            {hasFilters && (
              <ul className="active-chips">
                {filters.q && (
                  <li>
                    <button type="button" className="chip chip--active" onClick={() => update('q', '')}>
                      “{filters.q}” <Close />
                    </button>
                  </li>
                )}
                {activeChips.map((chip) => (
                  <li key={chip.key}>
                    <button type="button" className="chip chip--active" onClick={() => update(chip.key, '')}>
                      {chip.label} <Close />
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" className="text-link results-reset" onClick={reset}>
                    Clear all
                  </button>
                </li>
              </ul>
            )}
          </div>

          <div className="properties-layout">
            <aside className="filters filters--desktop" aria-label="Property filters">
              <div className="filters-head">
                <h2>Refine selection</h2>
                <MapPin />
              </div>
              <FilterPanel filters={filters} update={update} reset={reset} savedCount={ids.length} />
            </aside>

            <div className="results">
              {results.length > 0 ? (
                <div className="property-grid">
                  {results.map((property, index) => (
                    <Reveal key={property.slug} delay={(index % 3) * 70}>
                      <PropertyCard
                        property={property}
                        sizes="(min-width: 1280px) 320px, (min-width: 1024px) 28vw, (min-width: 640px) 44vw, 88vw"
                        priority={index === 0}
                      />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <span className="empty-state__icon" aria-hidden="true">
                    {filters.saved ? <Heart /> : <Search />}
                  </span>
                  <h2>{filters.saved ? 'Nothing saved yet' : 'No properties match those filters'}</h2>
                  <p>
                    {filters.saved
                      ? 'Tap the heart on any property to keep it here. Your collection is stored on this device, so it is waiting when you return.'
                      : 'Try widening the location, raising the budget or removing a bedroom requirement. Our advisors can also search off-market.'}
                  </p>
                  <div className="empty-state__actions">
                    {filters.saved ? (
                      <Button to="/properties" variant="primary">
                        Browse all properties
                      </Button>
                    ) : (
                      <>
                        <Button variant="primary" onClick={reset}>
                          Reset filters
                        </Button>
                        <Button to="/contact" variant="ghost">
                          Speak to an advisor
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {drawerOpen && (
        <div className="filters-drawer-wrap">
          <button
            type="button"
            className="drawer-backdrop"
            aria-label="Close filters"
            onClick={() => setDrawerOpen(false)}
          />
          <div
            className="filters-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Refine selection"
          >
            <div className="filters-drawer__head">
              <h2>Refine selection</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
              >
                <Close />
              </button>
            </div>
            <div className="filters-drawer__scroll">
              <FilterPanel filters={filters} update={update} reset={reset} savedCount={ids.length} />
            </div>
            <div className="filters-drawer__foot">
              <Button variant="primary" block onClick={() => setDrawerOpen(false)}>
                Show {results.length} {results.length === 1 ? 'property' : 'properties'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
