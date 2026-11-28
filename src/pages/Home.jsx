import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import PropertyCarousel from '../components/PropertyCarousel.jsx'
import SearchPanel from '../components/SearchPanel.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { properties } from '../data/properties.js'
import { services, site, stats, team, whyPoints } from '../data/site.js'
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Handshake,
  HomeIcon,
  Key,
  Shield,
} from '../components/Icons.jsx'

const whyIcons = [HomeIcon, Handshake, Shield, Compass]
const featured = properties.filter((property) => property.featured)

export default function Home() {
  const [activeService, setActiveService] = useState(0)

  return (
    <>
      {/* 1 — Hero ------------------------------------------------------- */}
      <section className="hero" id="top">
        <div className="hero-media" aria-hidden="true">
          <SmartImage
            src={site.heroImage}
            alt=""
            priority
            sizes="100vw"
            widths={[768, 1280, 1920, 2560]}
          />
        </div>
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container">
          <div className="hero-inner">
            <p className="eyebrow">Horizon Properties · {site.established}</p>
            <h1 className="hero-title">
              Discover Exceptional
              <br /> Homes &amp; Investments
            </h1>
            <p className="hero-lede">
              Premium properties in prime locations. Find your dream home or the perfect
              investment with confidence.
            </p>
            <div className="hero-actions">
              <Button to="/properties" variant="gold" size="lg">
                Explore Properties <ArrowRight />
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Book a Consultation
              </Button>
            </div>
          </div>
        </div>

        <div className="hero-search">
          <div className="container">
            <SearchPanel />
          </div>
        </div>
      </section>

      {/* 2 — Who We Are ------------------------------------------------ */}
      <section className="section about" id="about">
        <div className="container about-grid">
          <Reveal className="about-copy">
            <p className="eyebrow">About Us</p>
            <h2 className="section-title">Who We Are</h2>
            <p className="lede">
              At Horizon Properties, we connect people with extraordinary homes and smart
              investments. Integrity, transparency, and client satisfaction are at the heart of
              everything we do.
            </p>
            <p className="about-copy__extra">
              From private waterfront estates to architectural penthouses, our advisors bring
              fifteen years of market insight to every search — and a quiet, considered approach
              to every negotiation.
            </p>
            <Button to="/about" variant="ghost">
              Learn More <ArrowRight />
            </Button>

            <div className="about-facts">
              <div>
                <strong>15+</strong>
                <span>Years of practice</span>
              </div>
              <div>
                <strong>480</strong>
                <span>Homes placed</span>
              </div>
              <div>
                <strong>$1.2B</strong>
                <span>Transaction volume</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="about-media" delay={120}>
            <div className="media media--hover reveal-img about-media__main">
              <SmartImage
                src={site.aboutMain}
                alt="A modern villa with an illuminated pool at dusk"
                sizes="(min-width: 1024px) 40vw, 70vw"
              />
            </div>
            <div className="media media--hover reveal-img about-media__side">
              <SmartImage
                src={site.aboutSide}
                alt="A shaded garden terrace with mature trees at a private residence"
                sizes="(min-width: 1024px) 20vw, 32vw"
              />
            </div>
            <Link to="/properties" className="about-media__cta" aria-label="Browse the property collection">
              <ArrowUpRight />
            </Link>
            <p className="about-media__caption">Private commission · Lake Austin, Texas</p>
          </Reveal>
        </div>
      </section>

      {/* 3 — Featured properties --------------------------------------- */}
      <section className="section featured" id="featured">
        <div className="container section-head">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="section-title">Featured Properties</h2>
          </div>
          <Button to="/properties" variant="ghost">
            View All Properties <ArrowRight />
          </Button>
        </div>

        <PropertyCarousel properties={featured} label="Featured properties" />
      </section>

      {/* 4 — Services --------------------------------------------------- */}
      <section className="section section--mist services" id="services">
        <div className="container services-grid">
          <Reveal className="services-intro">
            <p className="eyebrow">Services</p>
            <h2 className="section-title">A quieter way to buy and sell</h2>
            <p className="lede">
              Six disciplines, one standard. Whether you are acquiring a first home or
              restructuring a portfolio, the process is considered, private and precise.
            </p>

            <div className="services-preview" aria-hidden="true">
              {services.map((service, index) => (
                <img
                  key={service.id}
                  src={service.image + '?auto=format&fit=crop&w=900&q=70'}
                  alt=""
                  loading="lazy"
                  className={index === activeService ? 'is-active' : ''}
                />
              ))}
            </div>

            <Button to="/services" variant="ghost">
              All Services <ArrowRight />
            </Button>
          </Reveal>

          <Reveal delay={100}>
            <ul className="services-list">
              {services.map((service, index) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="service-row"
                    onMouseEnter={() => setActiveService(index)}
                    onFocus={() => setActiveService(index)}
                  >
                    <span className="service-row__index">0{index + 1}</span>
                    <span>
                      <span className="service-row__title">{service.title}</span>
                      <span className="service-row__text">{service.summary}</span>
                    </span>
                    <ArrowUpRight />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 5 — Why Horizon ------------------------------------------------ */}
      <section className="section section--navy why on-dark" id="why">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow eyebrow--plain">Why Horizon</p>
            <h2 className="section-title">The difference is in the detail</h2>
            <p className="lede" style={{ marginInline: 'auto' }}>
              A boutique practice built on evidence, discretion and the belief that a home
              should be chosen slowly.
            </p>
          </div>

          <div className="why-grid">
            {whyPoints.map((point, index) => {
              const Icon = whyIcons[index % whyIcons.length]
              return (
                <Reveal key={point.title} className="why-item" delay={index * 80}>
                  <Icon className="why-item__icon" />
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </Reveal>
              )
            })}
          </div>

          <div className="stats-row">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} className="stat" delay={index * 70}>
                <p className="stat__value">{stat.value}</p>
                <p className="stat__label">{stat.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Team ------------------------------------------------------- */}
      <section className="section" id="team">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our People</p>
              <h2 className="section-title">Advisors, not agents</h2>
            </div>
            <Button to="/team" variant="ghost">
              Meet the Team <ArrowRight />
            </Button>
          </div>

          <div className="team-grid">
            {team.map((member, index) => (
              <Reveal key={member.id} delay={index * 90}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7 — CTA -------------------------------------------------------- */}
      <section className="cta-band" id="contact-cta">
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
