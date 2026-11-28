/**
 * Property collection.
 *
 * Shaped as a flat, serialisable list so it can be swapped for an API or
 * database query without touching any component: each record carries its own
 * gallery, facts, agent reference and narrative copy.
 */

const U = 'https://images.unsplash.com/'

export const agents = [
  {
    id: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    phone: '(555) 246-7890',
    email: 'daniel@horizonproperties.com',
    photo: U + 'photo-1560250097-0b93528c311a',
    bio: 'Fifteen years representing architecturally significant homes across the Southwest, with a focus on waterfront and hillside estates.',
  },
  {
    id: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    phone: '(555) 246-7891',
    email: 'olivia@horizonproperties.com',
    photo: U + 'photo-1573496359142-b8d87734a5a2',
    bio: 'Olivia guides private buyers through the most competitive coastal markets in California, from first viewing to final signature.',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    phone: '(555) 246-7892',
    email: 'james@horizonproperties.com',
    photo: U + 'photo-1519085360753-af0119f7cbe7',
    bio: 'James advises family offices and private investors on acquisition strategy, portfolio structuring and yield across US markets.',
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    phone: '(555) 246-7893',
    email: 'sophia@horizonproperties.com',
    photo: U + 'photo-1580489944761-15a19d654956',
    bio: 'Sophia specialises in lakefront and mountain residences, pairing meticulous market research with a calm, discreet process.',
  },
]

export const properties = [
  {
    slug: 'lakeside-modern-villa',
    name: 'Lakeside Modern Villa',
    city: 'Austin',
    region: 'Texas',
    country: 'USA',
    location: 'Austin, Texas, USA',
    price: 2350000,
    type: 'Villa',
    status: 'For Sale',
    beds: 4,
    baths: 4,
    sqft: 3480,
    lot: '0.62 acres',
    year: 2021,
    featured: true,
    agentId: 'daniel-morgan',
    tagline: 'A glass-walled residence suspended above the waterline.',
    description: [
      'Set on a quiet stretch of Lake Austin, this architectural villa was designed around a single idea: let the water in. Floor-to-ceiling glazing runs the length of the living level, framing the pool terrace and the cypress-lined shore beyond.',
      'The interior is restrained and warm — wide-plank oak, honed limestone, and a kitchen composed around a monolithic island. Four suites open to private terraces, while the lower level holds a media room, wine store and a covered lounge that steps directly onto the infinity edge.',
    ],
    features: [
      'Floor-to-ceiling glazing',
      'Infinity-edge pool',
      'Private boat dock',
      'Chef’s kitchen with pantry',
      'Primary suite with terrace',
      'Home cinema and wine store',
      'Oak and limestone interiors',
      'Three-car garage',
    ],
    amenities: ['Smart home control', 'Heated floors', 'Outdoor kitchen', 'Fire pit lounge', 'Gym', 'Guest suite', 'Security system', 'Landscaped gardens'],
    images: [
      U + 'photo-1512917774080-9991f1c4c750',
      U + 'photo-1613490493576-7fde63acd811',
      U + 'photo-1600607687939-ce8a6c25118c',
      U + 'photo-1600566753086-00f18fb6b3ea',
      U + 'photo-1600210492486-724fe5c67fb0',
    ],
  },
  {
    slug: 'pacific-glass-house',
    name: 'Pacific Glass House',
    city: 'Malibu',
    region: 'California',
    country: 'USA',
    location: 'Malibu, California, USA',
    price: 4800000,
    type: 'Residence',
    status: 'For Sale',
    beds: 5,
    baths: 5,
    sqft: 4120,
    lot: '0.84 acres',
    year: 2022,
    featured: true,
    agentId: 'olivia-carter',
    tagline: 'Ocean-front modernism, reduced to light and horizon.',
    description: [
      'Perched on a bluff above the Pacific, Pacific Glass House is a study in transparency. A double-height living volume opens entirely to the ocean, with a cantilevered terrace that appears to float above the coastline.',
      'Materials are deliberately quiet — pale travertine, bleached oak, and bronze detailing — allowing the changing light to become the dominant finish. The primary suite occupies its own wing with a private deck and an outdoor soaking tub.',
    ],
    features: [
      'Uninterrupted ocean views',
      'Cantilevered terrace',
      'Double-height living room',
      'Primary wing with private deck',
      'Outdoor soaking tub',
      'Bleached oak and travertine',
      'Solar and battery backup',
      'Direct beach access',
    ],
    amenities: ['Heated pool', 'Spa', 'Outdoor shower', 'Wine cellar', 'Home office', 'Two-car garage', 'Gated entry', 'Fireplace'],
    images: [
      U + 'photo-1600585154340-be6161a56a0c',
      U + 'photo-1615529182904-14819c35db37',
      U + 'photo-1512918728675-ed5a9ecdebfd',
      U + 'photo-1600566753190-17f0baa2a6c3',
      U + 'photo-1502672260266-1c1ef2d93688',
    ],
  },
  {
    slug: 'desert-horizon-estate',
    name: 'Desert Horizon Estate',
    city: 'Scottsdale',
    region: 'Arizona',
    country: 'USA',
    location: 'Scottsdale, Arizona, USA',
    price: 3150000,
    type: 'Estate',
    status: 'For Sale',
    beds: 5,
    baths: 4,
    sqft: 4560,
    lot: '1.4 acres',
    year: 2020,
    featured: true,
    agentId: 'james-wilson',
    tagline: 'Low-slung architecture drawn against the Sonoran sky.',
    description: [
      'A single-storey estate composed of stone volumes and deep shaded terraces, Desert Horizon sits low in the landscape and opens to a long view of the McDowell Mountains.',
      'Interiors pair warm plaster with walnut and natural stone, and every principal room connects to a courtyard or terrace. The grounds are planted with native species and organised around a central pool court that becomes the heart of the home at dusk.',
    ],
    features: [
      'Mountain views from every room',
      'Central pool court',
      'Deep shaded terraces',
      'Walnut and plaster interiors',
      'Casita for guests',
      'Native desert planting',
      'Motor court and four-car garage',
      'Outdoor dining pavilion',
    ],
    amenities: ['Pool and spa', 'Fireplace', 'Outdoor kitchen', 'Casita', 'Gym', 'Office', 'Gated entry', 'Solar array'],
    images: [
      U + 'photo-1600047509807-ba8f99d2cdde',
      U + 'photo-1600585152220-90363fe7e115',
      U + 'photo-1600573472550-8090b5e0745e',
      U + 'photo-1600607688969-a5bfcd646154',
      U + 'photo-1493809842364-78817add7ffb',
    ],
  },
  {
    slug: 'oceanfront-residence',
    name: 'Oceanfront Residence',
    city: 'Miami',
    region: 'Florida',
    country: 'USA',
    location: 'Miami, Florida, USA',
    price: 5200000,
    type: 'Residence',
    status: 'For Sale',
    beds: 4,
    baths: 5,
    sqft: 3890,
    lot: '0.35 acres',
    year: 2023,
    featured: true,
    agentId: 'olivia-carter',
    tagline: 'A private waterfront address with a 90-foot dock.',
    description: [
      'On a protected bayfront lot, this newly completed residence pairs a crisp white exterior with interiors finished in pale oak and marble. The living level opens across its full width to a pool terrace and private dock.',
      'A floating staircase connects to three guest suites and a generous primary suite with dual dressing rooms. The roof terrace captures the skyline and the sunset in equal measure.',
    ],
    features: [
      '90-foot private dock',
      'Full-width sliding glazing',
      'Roof terrace with skyline views',
      'Dual dressing rooms',
      'Marble and pale oak finishes',
      'Summer kitchen',
      'Elevator to all levels',
      'Two-car garage',
    ],
    amenities: ['Pool and spa', 'Dock', 'Outdoor kitchen', 'Elevator', 'Smart home', 'Security', 'Gym', 'Guest suite'],
    images: [
      U + 'photo-1613977257363-707ba9348227',
      U + 'photo-1600596542815-ffad4c1539a9',
      U + 'photo-1560448204-e02f11c3d0e2',
      U + 'photo-1600607688960-e095ff83135c',
      U + 'photo-1600210491892-03d54c0aaf87',
    ],
  },
  {
    slug: 'modern-hillside-retreat',
    name: 'Modern Hillside Retreat',
    city: 'Los Angeles',
    region: 'California',
    country: 'USA',
    location: 'Los Angeles, California, USA',
    price: 3750000,
    type: 'Villa',
    status: 'For Sale',
    beds: 4,
    baths: 3,
    sqft: 3240,
    lot: '0.51 acres',
    year: 2019,
    featured: false,
    agentId: 'daniel-morgan',
    tagline: 'Canyon living with a pool that meets the horizon.',
    description: [
      'Tucked into a quiet canyon street, this hillside villa was built around a 40-foot pool terrace that looks straight down the ridge. Sliding walls dissolve the boundary between the living room and the deck.',
      'The material palette is deliberately simple: white plaster, warm timber and blackened steel. A lower level holds a studio and guest suite, both opening to a shaded garden.',
    ],
    features: [
      '40-foot pool terrace',
      'Disappearing glass walls',
      'Canyon and ridge views',
      'Blackened steel detailing',
      'Studio and guest suite',
      'Shaded lower garden',
      'Two-car garage',
      'Outdoor fireplace',
    ],
    amenities: ['Pool', 'Fireplace', 'Outdoor kitchen', 'Studio', 'Gym', 'Smart home', 'Security', 'Garden'],
    images: [
      U + 'photo-1512915922686-57c11dde9b6b',
      U + 'photo-1600047509358-9dc75507daeb',
      U + 'photo-1600566753051-f0b89df2dd90',
      U + 'photo-1600566753086-00f18fb6b3ea',
      U + 'photo-1493809842364-78817add7ffb',
    ],
  },
  {
    slug: 'palm-garden-residence',
    name: 'Palm Garden Residence',
    city: 'Beverly Hills',
    region: 'California',
    country: 'USA',
    location: 'Beverly Hills, California, USA',
    price: 6400000,
    type: 'Estate',
    status: 'For Sale',
    beds: 6,
    baths: 6,
    sqft: 6800,
    lot: '0.9 acres',
    year: 2018,
    featured: true,
    agentId: 'sophia-bennett',
    tagline: 'A walled garden estate, five minutes from the boulevard.',
    description: [
      'Behind mature hedges and a private gate, Palm Garden Residence unfolds across a series of courtyards, loggias and lawns. The principal rooms are generous but never grand for its own sake.',
      'A guest house, pool pavilion and screening room support an easy indoor-outdoor life. The garden — designed by a noted landscape architect — holds mature palms and a long reflecting pool.',
    ],
    features: [
      'Walled and gated grounds',
      'Reflecting pool and pavilion',
      'Guest house',
      'Screening room',
      'Formal and family living rooms',
      'Landscape architecture by design',
      'Six-car motor court',
      'Staff quarters',
    ],
    amenities: ['Pool', 'Spa', 'Tennis-ready lawn', 'Guest house', 'Screening room', 'Wine cellar', 'Gym', 'Security'],
    images: [
      U + 'photo-1600585154526-990dced4db0d',
      U + 'photo-1580587771525-78b9dba3b914',
      U + 'photo-1600607687939-ce8a6c25118c',
      U + 'photo-1600210492486-724fe5c67fb0',
      U + 'photo-1600607688969-a5bfcd646154',
    ],
  },
  {
    slug: 'contemporary-lake-house',
    name: 'Contemporary Lake House',
    city: 'Lake Tahoe',
    region: 'Nevada',
    country: 'USA',
    location: 'Lake Tahoe, Nevada, USA',
    price: 2950000,
    type: 'House',
    status: 'For Sale',
    beds: 4,
    baths: 3,
    sqft: 2980,
    lot: '0.73 acres',
    year: 2021,
    featured: false,
    agentId: 'sophia-bennett',
    tagline: 'Timber, stone and still water at the edge of the pines.',
    description: [
      'A contemporary reading of the classic lake house: steep gables outside, calm horizontal interiors within. The great room is anchored by a stone hearth and opens to a deck above the shoreline.',
      'Four bedrooms are arranged for privacy, with the primary suite taking the best of the water view. A bunk room, mud room and heated ski store make the house as practical in February as it is in July.',
    ],
    features: [
      'Direct lake access',
      'Stone hearth great room',
      'Deck above the shoreline',
      'Primary suite with water view',
      'Bunk room and ski store',
      'Radiant heated floors',
      'Two-car garage plus store',
      'Mature pine setting',
    ],
    amenities: ['Private beach', 'Dock', 'Fireplace', 'Ski store', 'Radiant heat', 'Outdoor deck', 'Smart home', 'Guest suite'],
    images: [
      U + 'photo-1568605114967-8130f3a36994',
      U + 'photo-1523217582562-09d0def993a6',
      U + 'photo-1493809842364-78817add7ffb',
      U + 'photo-1600566753190-17f0baa2a6c3',
      U + 'photo-1600573472550-8090b5e0745e',
    ],
  },
  {
    slug: 'architectural-downtown-penthouse',
    name: 'Architectural Downtown Penthouse',
    city: 'Austin',
    region: 'Texas',
    country: 'USA',
    location: 'Austin, Texas, USA',
    price: 1850000,
    type: 'Penthouse',
    status: 'For Sale',
    beds: 3,
    baths: 2,
    sqft: 2140,
    lot: '—',
    year: 2022,
    featured: false,
    agentId: 'james-wilson',
    tagline: 'A full-floor penthouse above the city’s cultural district.',
    description: [
      'Occupying the entire top floor of a boutique tower, this penthouse is wrapped in glass on three sides. A 60-foot terrace runs the length of the living space, with the skyline as a permanent backdrop.',
      'Interiors were completed by an award-winning local studio: blackened oak joinery, brushed brass, and a kitchen that disappears behind full-height doors when not in use.',
    ],
    features: [
      'Full-floor privacy',
      '60-foot wraparound terrace',
      'Skyline views on three sides',
      'Blackened oak and brass joinery',
      'Concealed kitchen',
      'Two deeded parking spaces',
      'Concierge and valet',
      'Private lift access',
    ],
    amenities: ['Concierge', 'Residents’ gym', 'Pool deck', 'Private lift', 'Wine storage', 'Smart home', 'Storage room', 'Security'],
    images: [
      U + 'photo-1502672260266-1c1ef2d93688',
      U + 'photo-1560448204-e02f11c3d0e2',
      U + 'photo-1600566753051-f0b89df2dd90',
      U + 'photo-1600566753086-00f18fb6b3ea',
      U + 'photo-1600607687939-ce8a6c25118c',
    ],
  },
]

export const propertyTypes = [...new Set(properties.map((p) => p.type))].sort()

export const propertyCities = [...new Set(properties.map((p) => p.city))].sort()

export const priceBands = [
  { id: 'under-2-5', label: 'Under $2.5M', min: 0, max: 2500000 },
  { id: '2-5-4', label: '$2.5M – $4M', min: 2500000, max: 4000000 },
  { id: '4-6', label: '$4M – $6M', min: 4000000, max: 6000000 },
  { id: '6-plus', label: '$6M and above', min: 6000000, max: Infinity },
]

export const sortOptions = [
  { id: 'featured', label: 'Featured first' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'size-desc', label: 'Largest first' },
  { id: 'newest', label: 'Newest first' },
]

export const getProperty = (slug) => properties.find((p) => p.slug === slug)

export const getAgent = (id) => agents.find((a) => a.id === id) ?? agents[0]

export const formatPrice = (value) => {
  if (value >= 1000000) {
    const millions = value / 1000000
    return `$${millions.toFixed(millions % 1 === 0 ? 0 : 2)}M`
  }
  return `$${Math.round(value / 1000)}K`
}

export const formatPriceLong = (value) =>
  value.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const formatNumber = (value) => value.toLocaleString('en-US')

export const similarProperties = (property, limit = 3) =>
  properties
    .filter((p) => p.slug !== property.slug)
    .sort((a, b) => {
      const score = (p) =>
        (p.city === property.city ? 2 : 0) + (p.type === property.type ? 1 : 0)
      return score(b) - score(a) || Math.abs(a.price - property.price) - Math.abs(b.price - property.price)
    })
    .slice(0, limit)
