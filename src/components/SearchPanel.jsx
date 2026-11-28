import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { propertyCities, propertyTypes, priceBands } from '../data/properties.js'
import { ChevronDown, Search } from './Icons.jsx'

/**
 * The hero search panel. Filters are carried to /properties as query params,
 * so a search is shareable and the results page stays the single source of truth.
 */
export default function SearchPanel({ idPrefix = 'hero' }) {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [type, setType] = useState('')
  const [price, setPrice] = useState('')

  const onSubmit = (event) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (location) params.set('location', location)
    if (type) params.set('type', type)
    if (price) params.set('price', price)
    navigate(`/properties${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <form className="search-card" onSubmit={onSubmit} role="search" aria-label="Property search">
      <div className="search-field">
        <label htmlFor={`${idPrefix}-location`}>Location</label>
        <div className="select-wrap">
          <select
            id={`${idPrefix}-location`}
            value={location}
            onChange={(event) => setLocation(event.target.value)}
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

      <div className="search-field">
        <label htmlFor={`${idPrefix}-type`}>Property type</label>
        <div className="select-wrap">
          <select id={`${idPrefix}-type`} value={type} onChange={(event) => setType(event.target.value)}>
            <option value="">All types</option>
            {propertyTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <div className="search-field">
        <label htmlFor={`${idPrefix}-price`}>Budget</label>
        <div className="select-wrap">
          <select id={`${idPrefix}-price`} value={price} onChange={(event) => setPrice(event.target.value)}>
            <option value="">Any budget</option>
            {priceBands.map((band) => (
              <option key={band.id} value={band.id}>
                {band.label}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <button type="submit" className="btn btn--gold search-submit">
        <Search />
        <span>Search Properties</span>
      </button>
    </form>
  )
}
