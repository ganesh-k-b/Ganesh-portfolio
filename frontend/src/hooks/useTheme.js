import { useEffect, useState } from 'react'

const STORAGE_KEY = 'theme'

// The inline script in index.html has already set data-theme before React
// loads, so we only need to read it.
function getInitialTheme() {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* storage blocked: the theme still works for this visit */
    }
  }

  return { theme, toggleTheme }
}

export default useTheme
