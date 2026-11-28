const U = 'https://images.unsplash.com/'

export const site = {
  name: 'Horizon Properties',
  phone: '(555) 246-7890',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: '4200 Westlake Avenue, Suite 900, Austin, TX 78746',
  hours: 'Monday – Friday, 9:00 – 18:00. Saturdays by appointment.',
  established: 'Est. 2009',
  description:
    'A boutique real estate house representing exceptional homes and considered investments across the United States.',
  heroImage: U + 'photo-1613490493576-7fde63acd811',
  aboutMain: U + 'photo-1600596542815-ffad4c1539a9',
  aboutSide: U + 'photo-1600607688960-e095ff83135c',
  ctaImage: U + 'photo-1600585154340-be6161a56a0c',
  contactImage: U + 'photo-1600607687939-ce8a6c25118c',
  teamImage: U + 'photo-1512917774080-9991f1c4c750',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
]

export const services = [
  {
    id: 'luxury-home-sales',
    title: 'Luxury Home Sales',
    summary: 'Curated representation for buyers and sellers of architecturally significant homes.',
    detail:
      'We take a limited number of instructions each year so every home receives genuine attention. That means editorial photography and film, a considered pricing strategy, and private introductions to qualified buyers rather than an open-door campaign.',
    image: U + 'photo-1600585154340-be6161a56a0c',
  },
  {
    id: 'property-investment',
    title: 'Property Investment',
    summary: 'Acquisition strategy, portfolio structuring and yield analysis for private investors.',
    detail:
      'From single-asset acquisitions to multi-property portfolios, we model the numbers before the emotion. Our advisory covers hold strategy, financing introductions, and exit planning across prime US markets.',
    image: U + 'photo-1580587771525-78b9dba3b914',
  },
  {
    id: 'property-marketing',
    title: 'Property Marketing',
    summary: 'Editorial photography, film and targeted campaigns that present a home at its best.',
    detail:
      'A property is presented once. We commission architectural photographers, produce film and stills at golden hour, and place the campaign in front of the right audience — quietly and precisely.',
    image: U + 'photo-1600607687939-ce8a6c25118c',
  },
  {
    id: 'real-estate-advisory',
    title: 'Real Estate Advisory',
    summary: 'Market intelligence and confidential counsel for families, funds and developers.',
    detail:
      'Independent advice on acquisition, disposition and development, informed by transaction data and a network that spans the country. Engagements are confidential by default.',
    image: U + 'photo-1600566753086-00f18fb6b3ea',
  },
  {
    id: 'property-valuation',
    title: 'Property Valuation',
    summary: 'Precise, evidence-based appraisals grounded in comparable sales and current demand.',
    detail:
      'A valuation from Horizon is a document you can rely on: comparable evidence, condition assessment, and a clear view of where the market is moving. Suitable for sale, probate, or portfolio reporting.',
    image: U + 'photo-1600210492486-724fe5c67fb0',
  },
  {
    id: 'relocation-services',
    title: 'Relocation Services',
    summary: 'Neighbourhood guidance, school research and end-to-end settling-in support.',
    detail:
      'Moving is more than a transaction. We help with neighbourhood selection, schools, interiors and household logistics, so the first week in a new city feels like arriving rather than adjusting.',
    image: U + 'photo-1512917774080-9991f1c4c750',
  },
]

export const whyPoints = [
  {
    title: 'A considered selection',
    text: 'Every listing is personally vetted for architecture, location and long-term value — no filler, no volume.',
  },
  {
    title: 'Advisors, not agents',
    text: 'One senior advisor guides you from the first viewing to the final signature, with no hand-offs.',
  },
  {
    title: 'Discretion by default',
    text: 'Private viewings, confidential negotiations and off-market introductions for every client.',
  },
  {
    title: 'Global reach, local knowledge',
    text: 'An international network anchored in deep neighbourhood expertise across our core markets.',
  },
]

export const stats = [
  { value: '15+', label: 'Years of practice' },
  { value: '480', label: 'Homes placed' },
  { value: '$1.2B', label: 'Transaction volume' },
  { value: '98%', label: 'Client satisfaction' },
]

export const values = [
  {
    title: 'Integrity',
    text: 'We advise as if the decision were our own — including when the right answer is to wait.',
  },
  {
    title: 'Precision',
    text: 'Evidence, not instinct, drives our valuations, negotiations and recommendations.',
  },
  {
    title: 'Discretion',
    text: 'Most of what we do never appears on a website. Privacy is part of the service.',
  },
]

export const team = [
  {
    id: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    photo: U + 'photo-1560250097-0b93528c311a',
    email: 'daniel@horizonproperties.com',
    phone: '(555) 246-7890',
    focus: 'Waterfront & hillside estates',
  },
  {
    id: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    photo: U + 'photo-1573496359142-b8d87734a5a2',
    email: 'olivia@horizonproperties.com',
    phone: '(555) 246-7891',
    focus: 'Coastal California',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    photo: U + 'photo-1519085360753-af0119f7cbe7',
    email: 'james@horizonproperties.com',
    phone: '(555) 246-7892',
    focus: 'Private capital & portfolios',
  },
  {
    id: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    photo: U + 'photo-1580489944761-15a19d654956',
    email: 'sophia@horizonproperties.com',
    phone: '(555) 246-7893',
    focus: 'Lake & mountain residences',
  },
]

export const testimonials = [
  {
    quote:
      'Horizon found us a house we had walked past for years and never known was for sale. The whole process felt unhurried and completely discreet.',
    name: 'Sarah & James Whitfield',
    location: 'Austin, Texas',
  },
  {
    quote:
      'The valuation was the most rigorous we received — and the only one that held up when we came to sell eighteen months later.',
    name: 'Marcus Ellery',
    location: 'Malibu, California',
  },
  {
    quote:
      'They advised us against two properties before recommending the third. That honesty is why we have used them three times since.',
    name: 'Priya Raman',
    location: 'Miami, Florida',
  },
]
