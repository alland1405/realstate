import { useState } from 'react'
import Button from './Button.jsx'
import { ArrowRight, CheckCircle, Mail, Phone } from './Icons.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const today = new Date().toISOString().split('T')[0]

const times = ['Morning (9 – 12)', 'Afternoon (12 – 16)', 'Evening (16 – 19)']

const prettyDate = (iso) => {
  if (!iso) return ''
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

/**
 * Enquiry form used inside the viewing / contact dialog on a property page.
 * Submits locally and confirms with the exact details the visitor supplied.
 */
export default function ViewingForm({ property, agent, mode = 'viewing' }) {
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: times[0],
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (key) => (event) => {
    setValues((current) => ({ ...current, [key]: event.target.value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Please tell us your name.'
    if (!emailPattern.test(values.email.trim())) next.email = 'Please enter a valid email address.'
    if (values.phone.trim().length < 6) next.phone = 'Please add a contact number.'
    if (mode === 'viewing' && !values.date) next.date = 'Choose a preferred date.'
    return next
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) {
      const firstKey = Object.keys(next)[0]
      document.getElementById(`enquiry-${firstKey}`)?.focus()
      return
    }
    setSent(true)
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <CheckCircle className="form-success__icon" />
        <h3>{mode === 'viewing' ? 'Viewing request received' : 'Message received'}</h3>
        <p>
          Thank you, {values.name.split(' ')[0]}. {agent.name} will reply within one business
          day
          {mode === 'viewing' && values.date
            ? ` to confirm ${prettyDate(values.date)} — ${values.time.toLowerCase()}`
            : ''}
          .
        </p>
        <div className="form-success__actions">
          <a className="btn btn--ghost" href={`mailto:${agent.email}`}>
            <Mail /> Email {agent.name.split(' ')[0]}
          </a>
          <a className="btn btn--primary" href={`tel:${agent.phone.replace(/[^\d+]/g, '')}`}>
            <Phone /> Call the office
          </a>
        </div>
      </div>
    )
  }

  return (
    <form className="enquiry-form" onSubmit={onSubmit} noValidate>
      <div className="enquiry-grid">
        <div className="field">
          <label htmlFor="enquiry-name">Full name</label>
          <input
            id="enquiry-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={set('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
          />
          {errors.name && (
            <p className="field-error" id="enquiry-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="enquiry-email">Email</label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={set('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
          />
          {errors.email && (
            <p className="field-error" id="enquiry-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="enquiry-phone">Phone</label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={set('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
          />
          {errors.phone && (
            <p className="field-error" id="enquiry-phone-error">
              {errors.phone}
            </p>
          )}
        </div>

        {mode === 'viewing' && (
          <>
            <div className="field">
              <label htmlFor="enquiry-date">Preferred date</label>
              <input
                id="enquiry-date"
                name="date"
                type="date"
                min={today}
                value={values.date}
                onChange={set('date')}
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'enquiry-date-error' : undefined}
              />
              {errors.date && (
                <p className="field-error" id="enquiry-date-error">
                  {errors.date}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="enquiry-time">Preferred time</label>
              <div className="select-wrap">
                <select id="enquiry-time" name="time" value={values.time} onChange={set('time')}>
                  {times.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        <div className="field field--full">
          <label htmlFor="enquiry-message">Anything we should know?</label>
          <textarea
            id="enquiry-message"
            name="message"
            rows="3"
            placeholder={`I’d like to know more about ${property?.name ?? 'this property'}.`}
            value={values.message}
            onChange={set('message')}
          />
        </div>
      </div>

      <Button variant="primary" type="submit" block>
        {mode === 'viewing' ? 'Request Viewing' : 'Send Message'} <ArrowRight />
      </Button>
      <p className="form-note">
        Private viewings are arranged with {agent.name}. Your details are never shared.
      </p>
    </form>
  )
}
