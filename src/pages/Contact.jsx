import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { site } from '../data/site.js'
import {
  ArrowRight,
  CheckCircle,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
} from '../components/Icons.jsx'

const interests = [
  'Buying a home',
  'Selling a home',
  'Property investment',
  'Property valuation',
  'Relocation',
  'General enquiry',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function ContactForm() {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    interest: interests[0],
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!emailPattern.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (values.message.trim().length < 10) next.message = 'A sentence or two helps us prepare.'
    setErrors(next)
    if (Object.keys(next).length > 0) {
      document.getElementById(`contact-${Object.keys(next)[0]}`)?.focus()
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="form-success form-success--panel" role="status">
        <CheckCircle className="form-success__icon" />
        <h3>Thank you, {values.name.split(' ')[0]}.</h3>
        <p>
          Your enquiry is with the team that handles {values.interest.toLowerCase()}. We reply to
          every message within one business day — usually sooner.
        </p>
        <div className="form-success__actions">
          <Button variant="primary" onClick={() => setSent(false)}>
            Send another message
          </Button>
          <Button href={site.phoneHref} variant="ghost">
            <Phone /> {site.phone}
          </Button>
        </div>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="contact-name">Full name</label>
        <input
          id="contact-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={set('name')}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
        />
        {errors.name && (
          <p className="field-error" id="contact-name-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="contact-email">Email</label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={set('email')}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errors.email && (
          <p className="field-error" id="contact-email-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="contact-phone">Phone (optional)</label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={set('phone')}
        />
      </div>

      <div className="field">
        <label htmlFor="contact-interest">I am interested in</label>
        <div className="select-wrap">
          <select id="contact-interest" name="interest" value={values.interest} onChange={set('interest')}>
            {interests.map((interest) => (
              <option key={interest} value={interest}>
                {interest}
              </option>
            ))}
          </select>
          <ChevronDown />
        </div>
      </div>

      <div className="field field--full">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows="5"
          placeholder="Tell us a little about what you are looking for, and when."
          value={values.message}
          onChange={set('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <p className="field-error" id="contact-message-error">
            {errors.message}
          </p>
        )}
      </div>

      <div className="contact-form__submit field--full">
        <Button variant="primary" type="submit" size="lg">
          Send Enquiry <ArrowRight />
        </Button>
        <p className="form-note">We never share your details. No mailing list unless you ask.</p>
      </div>
    </form>
  )
}

export default function Contact() {
  usePageTitle('Contact')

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
            <span aria-current="page">Contact</span>
          </nav>
          <h1>Start a conversation.</h1>
          <p>
            Tell us what you are looking for, or simply ask a question. One of our advisors will
            reply personally within one business day.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-form-wrap">
            <p className="eyebrow">Enquiries</p>
            <h2 className="section-title">Tell us what you are looking for</h2>
            <p className="lede">
              Buying, selling, investing or simply considering a move — we are happy to talk it
              through before anything is listed.
            </p>
            <ContactForm />
          </Reveal>

          <Reveal className="contact-aside" delay={120}>
            <div className="contact-block">
              <h2>Visit</h2>
              <p>{site.address}</p>
              <p className="small">Private parking available. Please call ahead.</p>
            </div>
            <div className="contact-block">
              <h2>Speak to us</h2>
              <a href={site.phoneHref}>
                <Phone /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`}>
                <Mail /> {site.email}
              </a>
            </div>
            <div className="contact-block">
              <h2>Hours</h2>
              <p>
                <Clock /> {site.hours}
              </p>
            </div>
            <div className="media contact-image">
              <SmartImage
                src={site.aboutMain}
                alt="A modern white villa with a pool, one of the residences represented by Horizon"
                sizes="(min-width: 1024px) 34vw, 92vw"
              />
              <p className="contact-image__caption">
                <MapPin /> Westlake · Austin, Texas
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
