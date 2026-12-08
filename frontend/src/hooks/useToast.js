import { useCallback, useEffect, useRef, useState } from 'react'

const AUTO_DISMISS_MS = 5000

/** Holds one toast message at a time and removes it automatically. */
function useToast() {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)

  const dismiss = useCallback(() => {
    clearTimeout(timer.current)
    setToast(null)
  }, [])

  const notify = useCallback((type, message) => {
    clearTimeout(timer.current)
    setToast({ type, message, id: Date.now() })
    timer.current = setTimeout(() => setToast(null), AUTO_DISMISS_MS)
  }, [])

  useEffect(() => () => clearTimeout(timer.current), [])

  return { toast, notify, dismiss }
}

export default useToast
