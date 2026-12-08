import axios from 'axios'

// In development this falls back to the local Django server. In production the
// URL must be provided through VITE_API_BASE_URL (set in the Vercel dashboard).
const configuredBase = import.meta.env.VITE_API_BASE_URL
const baseURL = (configuredBase || (import.meta.env.DEV ? 'http://127.0.0.1:8000' : ''))
  .replace(/\/+$/, '')

if (!baseURL && !import.meta.env.DEV) {
  console.error('VITE_API_BASE_URL is not set: the contact form cannot reach the backend.')
}

const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

/** POST /api/contact/ : resolves with the JSON body, rejects with an axios error. */
export async function sendContact(payload) {
  const { data } = await api.post('/api/contact/', payload)
  return data
}

/**
 * Turns an axios error into something the UI can show:
 *   { message: 'text for the toast', fieldErrors: { email: 'text', ... } }
 */
export function parseApiError(error) {
  const fallback = { message: 'Something went wrong. Please try again.', fieldErrors: {} }
  const response = error?.response

  // No response at all: server down, wrong URL, CORS failure, offline, timeout.
  if (!response) {
    return {
      message: 'Could not reach the server. Please check your connection and try again.',
      fieldErrors: {},
    }
  }

  if (response.status === 400 && response.data && typeof response.data === 'object') {
    const fieldErrors = {}
    Object.entries(response.data).forEach(([field, messages]) => {
      fieldErrors[field] = Array.isArray(messages) ? messages[0] : String(messages)
    })
    return { message: 'Please check the highlighted fields and try again.', fieldErrors }
  }

  if (response.status === 429) {
    return {
      message: 'Too many messages sent. Please try again a little later.',
      fieldErrors: {},
    }
  }

  return fallback
}
