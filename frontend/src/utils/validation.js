/**
 * Client-side validation for the contact form.
 * The limits mirror the Django serializer (backend/portfolio_api/serializers.py),
 * which validates again on the server: never rely on the browser alone.
 */

export const LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 254 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
}

// Deliberately simple: the server performs the authoritative check.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateField(field, rawValue) {
  const value = (rawValue ?? '').trim()

  switch (field) {
    case 'name':
      if (!value) return 'Please enter your name.'
      if (value.length < LIMITS.name.min) return `Name must be at least ${LIMITS.name.min} characters.`
      if (value.length > LIMITS.name.max) return `Name must be ${LIMITS.name.max} characters or fewer.`
      return ''
    case 'email':
      if (!value) return 'Please enter your email address.'
      if (value.length > LIMITS.email.max || !EMAIL_PATTERN.test(value)) {
        return 'Please enter a valid email address.'
      }
      return ''
    case 'subject':
      if (!value) return 'Please enter a subject.'
      if (value.length < LIMITS.subject.min) return `Subject must be at least ${LIMITS.subject.min} characters.`
      if (value.length > LIMITS.subject.max) return `Subject must be ${LIMITS.subject.max} characters or fewer.`
      return ''
    case 'message':
      if (!value) return 'Please enter a message.'
      if (value.length < LIMITS.message.min) return `Message must be at least ${LIMITS.message.min} characters.`
      if (value.length > LIMITS.message.max) return `Message must be ${LIMITS.message.max} characters or fewer.`
      return ''
    default:
      return ''
  }
}

export const FIELDS = ['name', 'email', 'subject', 'message']

/** Returns an object with an error message for each invalid field. */
export function validateContact(values) {
  const errors = {}
  FIELDS.forEach((field) => {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  })
  return errors
}
