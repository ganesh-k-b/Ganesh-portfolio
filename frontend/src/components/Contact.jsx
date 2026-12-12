import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
<<<<<<< HEAD
import { FiDownload, FiMail, FiPhone, FiSend, FiUser } from 'react-icons/fi'
=======
import { FiMail, FiSend } from 'react-icons/fi'
>>>>>>> origin/main
import Section from './ui/Section'
import { profile } from '../data/portfolio'
import { parseApiError, sendContact } from '../services/api'
import { FIELDS, LIMITS, validateContact, validateField } from '../utils/validation'
import './Contact.css'

const EMPTY_FORM = { name: '', email: '', subject: '', message: '', website: '' }

const FIELD_CONFIG = {
  name: { label: 'Name', type: 'text', autoComplete: 'name' },
  email: { label: 'Email', type: 'email', autoComplete: 'email' },
  subject: { label: 'Subject', type: 'text', autoComplete: 'off' },
}

function Contact({ onNotify }) {
  const [values, setValues] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    // Once a field shows an error, re-check it as the visitor fixes it.
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target
    if (!FIELDS.includes(name)) return
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length > 0) {
      onNotify('error', 'Please fix the highlighted fields and try again.')
      // Move focus to the first invalid field.
      const firstInvalid = FIELDS.find((field) => found[field])
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setSubmitting(true)
    try {
      const data = await sendContact({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        website: values.website, // honeypot: empty for real visitors
      })
      onNotify('success', data?.message || 'Thank you! Your message has been sent.')
      setValues(EMPTY_FORM)
      setErrors({})
    } catch (error) {
      const { message, fieldErrors } = parseApiError(error)
      setErrors(fieldErrors)
      onNotify('error', message)
    } finally {
      setSubmitting(false)
    }
  }

  const messageLength = values.message.trim().length

  return (
    <Section
      id="contact"
<<<<<<< HEAD
      index={8}
=======
      index={7}
>>>>>>> origin/main
      eyebrow="contact"
      title="Get in touch"
      intro="I'm open to Software Developer Trainee and related roles. Send me a message and I'll reply by email."
    >
      <div className="contact">
        <form className="card contact__form reveal" onSubmit={handleSubmit} noValidate>
          {Object.entries(FIELD_CONFIG).map(([name, config]) => {
            const error = errors[name]
            return (
              <div key={name} className="field">
                <label htmlFor={`contact-${name}`}>{config.label}</label>
                <input
                  id={`contact-${name}`}
                  name={name}
                  type={config.type}
                  autoComplete={config.autoComplete}
                  value={values[name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  maxLength={LIMITS[name].max}
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? `contact-${name}-error` : undefined}
                  disabled={submitting}
                />
                {error && (
                  <p id={`contact-${name}-error`} className="field__error">
                    {error}
                  </p>
                )}
              </div>
            )
          })}

          <div className="field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={LIMITS.message.max}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={
                errors.message ? 'contact-message-error contact-message-count' : 'contact-message-count'
              }
              disabled={submitting}
            />
            <div className="field__footer">
              {errors.message ? (
                <p id="contact-message-error" className="field__error">
                  {errors.message}
                </p>
              ) : (
                <span />
              )}
              <p id="contact-message-count" className="field__count">
                {messageLength} / {LIMITS.message.max}
              </p>
            </div>
          </div>

          {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
          <div className="contact__honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Website (leave this field empty)</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-primary contact__submit" disabled={submitting}>
            {submitting ? (
              <>
                <span className="spinner" aria-hidden="true" /> Sending…
              </>
            ) : (
              <>
                <FiSend aria-hidden="true" /> Send message
              </>
            )}
          </button>
        </form>

        <aside className="contact__info reveal" aria-label="Other ways to reach me">
          <h3>Other ways to reach me</h3>
          <ul>
<<<<<<< HEAD
            <li className="contact__name">
              <FiUser aria-hidden="true" /> {profile.name}
            </li>
=======
>>>>>>> origin/main
            <li>
              <a href={`mailto:${profile.email}`}>
                <FiMail aria-hidden="true" /> {profile.email}
              </a>
            </li>
            <li>
<<<<<<< HEAD
              <a href={profile.phoneHref}>
                <FiPhone aria-hidden="true" /> {profile.phone}
              </a>
            </li>
            <li>
=======
>>>>>>> origin/main
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <FaGithub aria-hidden="true" /> github.com/ganesh-k-b
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin aria-hidden="true" /> LinkedIn profile
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </li>
<<<<<<< HEAD
            <li>
              <a href={profile.resumeUrl} download={profile.resumeFileName}>
                <FiDownload aria-hidden="true" /> Download Resume (PDF)
              </a>
            </li>
=======
>>>>>>> origin/main
          </ul>
        </aside>
      </div>
    </Section>
  )
}

export default Contact
