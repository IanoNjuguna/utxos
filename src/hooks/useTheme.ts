import { useCallback, useEffect, useState } from 'react'

export type Theme = 'dark' | 'light'

/**
 * Theme lives on <html class="light">. The class is set before first paint by a
 * tiny inline script in index.html, so there is no flash of the wrong mode.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('light')
      ? 'light'
      : 'dark',
  )

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('light', theme === 'light')
    try {
      localStorage.setItem('utxos-theme', theme)
    } catch {
      /* storage can be blocked; the CSS class is what matters */
    }
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#050505' : '#F5F2EE')
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])

  return { theme, toggle }
}
