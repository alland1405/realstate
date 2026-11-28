import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { site, stats, team, testimonials, values } from '../data/site.js'
import { ArrowRight, Key, Quote } from '../components/Icons.jsx'

export default function About() {
  usePageTitle('About Us')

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
            <span aria-current="page">About Us</span>
          </nav>
          <h1>Quietly exceptional, by design.</h1>
          <p>
            Horizon Properties is a boutique house representing exceptional homes and considered
            investments across the United States.
          </p>
        </div>
      </header>

      <section className="section about-story">
        <div className="container about-story__grid">
          <Reveal className="about-story__copy">
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">Fifteen years of considered work</h2>
            <p className="lede">
              Horizon was founded in 2009 with a simple premise: that buying a home deserves the
              same rigour as any other significant investment — and considerably more care.
            </p>
            <p className="about-story__text">
              We began with three clients and one instruction: a house on Lake Austin that had
              never been listed. That sale set the pattern for everything since. Most of our work
              arrives by introduction, and a meaningful share of it never appears publicly at all.
            </p>
            <p className="about-story__text">
              Today the practice represents villas, estates and penthouses in six states, with a
              team of four senior advisors and a network of photographers, surveyors and lawyers we
              have worked with for a decade. We remain deliberately small.
            </p>

            <div className="about-facts">
              {stats.slice(0, 3).map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="about-story__media" delay={120}>
            <div className="media media--hover reveal-img about-story__media-main">
              <SmartImage
                src={site.aboutSide}
                alt="A shaded garden terrace with mature trees at a private residence"
                sizes="(min-width: 1024px) 40vw, 90vw"
              />
            </div>
            <div className="media media--hover reveal-img about-story__media-small">
              <SmartImage
                src={site.teamImage}
                alt="A modern villa and pool photographed at dusk"
                sizes="(min-width: 1024px) 24vw, 60vw"
              />
            </div>
            <p className="about-media__caption">Private commission · Beverly Hills, California</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--mist">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">What we stand for</p>
              <h2 className="section-title">Three principles, no exceptions</h2>
            </div>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} className="value-card" delay={index * 80}>
                <span className="value-card__index">0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy on-dark">
        <div className="container about-quote">
          <div className="stats-row about-quote__stats">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} className="stat" delay={index * 70}>
                <p className="stat__value">{stat.value}</p>
                <p className="stat__label">{stat.label}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="about-quote__block" delay={120}>
            <Quote className="about-quote__mark" />
            <blockquote>{testimonials[0].quote}</blockquote>
            <p className="about-quote__author">
              {testimonials[0].name} <span>·</span> {testimonials[0].location}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our people</p>
              <h2 className="section-title">The advisors behind the addresses</h2>
            </div>
            <Button to="/team" variant="ghost">
              Meet the Team <ArrowRight />
            </Button>
          </div>
          <div className="team-grid">
            {team.map((member, index) => (
              <Reveal key={member.id} delay={index * 80}>
                <TeamCard member={member} />
              </Reveal>
            ))}
          </div>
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
