import { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { nav, services, site } from '../data/site.js'
import { ArrowRight, Instagram, Linkedin, Mail, MapPin, Phone } from './Icons.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Footer() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [status, setStatus] = useState('idle')

  const onSubmit = (event) => {
    event.preventDefault()
    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.')
      setStatus('error')
      return
    }
    setError('')
    setStatus('done')
    setEmail('')
  }

  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>{site.description}</p>
            <div className="footer-socials">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Horizon Properties on Instagram">
                <Instagram />
              </a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="Horizon Properties on LinkedIn">
                <Linkedin />
              </a>
              <a href={`mailto:${site.email}`} aria-label="Email Horizon Properties">
                <Mail />
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h2 className="footer-col__title">Explore</h2>
            <ul className="footer-links">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h2 className="footer-col__title">Services</h2>
            <ul className="footer-links">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link to={`/services#${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-contact">
            <h2 className="footer-col__title">Get in touch</h2>
            <ul>
              <li>
                <Phone />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <Mail />
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <MapPin />
                <span>{site.address}</span>
              </li>
            </ul>

            <div className="footer-newsletter">
              <p className="footer-newsletter__label">New listings, quietly announced.</p>
              {status === 'done' ? (
                <p className="footer-newsletter__success" role="status">
                  You’re on the list — welcome to Horizon.
                </p>
              ) : (
                <form className="newsletter-form" onSubmit={onSubmit} noValidate>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    name="email"
                    placeholder="Your email address"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (status === 'error') setStatus('idle')
                    }}
                    aria-invalid={status === 'error'}
                    aria-describedby={status === 'error' ? 'newsletter-error' : undefined}
                    autoComplete="email"
                  />
                  <button type="submit" aria-label="Subscribe to the newsletter">
                    <ArrowRight />
                  </button>
                </form>
              )}
              {status === 'error' && (
                <p className="footer-newsletter__error" id="newsletter-error" role="alert">
                  {error}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Horizon Properties. All rights reserved.</p>
          <p>Licensed Texas Real Estate Brokerage · Licence #0901234</p>
        </div>
      </div>
    </footer>
  )
}
