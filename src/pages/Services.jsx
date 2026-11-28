import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { services, site } from '../data/site.js'
import { ArrowRight, Key } from '../components/Icons.jsx'

const process = [
  {
    step: '01',
    title: 'A conversation',
    text: 'We begin with what you actually need — location, budget, timing and the non-negotiables — before a single property is shown.',
  },
  {
    step: '02',
    title: 'A considered search',
    text: 'A shortlist of four or five homes, each visited in person and documented honestly. Off-market introductions where appropriate.',
  },
  {
    step: '03',
    title: 'Negotiation & completion',
    text: 'We manage the offer, survey, legal and finance timeline with one senior point of contact from start to keys.',
  },
]

export default function Services() {
  usePageTitle('Services')

  return (
    <>
      <header className="page-intro">
        <div className="page-intro__media" aria-hidden="true">
          <SmartImage src={site.contactImage} alt="" priority sizes="100vw" />
        </div>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <h1>Six disciplines. One standard.</h1>
          <p>
            From a first viewing to a full portfolio review, every engagement is led by a senior
            advisor and documented with the same care we would want for ourselves.
          </p>
        </div>
      </header>

      <section className="section services-detail-section">
        <div className="container">
          <div className="services-detail-list">
            {services.map((service, index) => (
              <article
                key={service.id}
                id={service.id}
                className={`service-detail ${index % 2 === 1 ? 'service-detail--reverse' : ''}`}
              >
                <Reveal className="service-detail__media media media--hover reveal-img">
                  <SmartImage
                    src={service.image}
                    alt={`${service.title} — Horizon Properties`}
                    sizes="(min-width: 1024px) 46vw, 92vw"
                  />
                </Reveal>
                <Reveal className="service-detail__body" delay={100}>
                  <span className="service-detail__index">0{index + 1}</span>
                  <h2>{service.title}</h2>
                  <p className="lede">{service.summary}</p>
                  <p className="service-detail__text">{service.detail}</p>
                  <Button to="/contact" variant="ghost" size="sm">
                    Enquire about this service <ArrowRight />
                  </Button>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="section-title">A process without surprises</h2>
            </div>
          </div>
          <ol className="process-grid">
            {process.map((item, index) => (
              <Reveal key={item.step} className="process-step" delay={index * 90}>
                <span className="process-step__number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <span className="cta-icon" aria-hidden="true">
            <Key />
          </span>
          <div className="cta-copy">
            <h2>Ready to Find Your Perfect Property?</h2>
            <p>Let our experts guide you to the right home or investment.</p>
          </div>
          <Button to="/contact" variant="primary" size="lg">
            Get in Touch <ArrowRight />
          </Button>
        </div>
      </section>
    </>
  )
}
