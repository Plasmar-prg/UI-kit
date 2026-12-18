import { useEffect, useState } from 'react'
import { ThemeContext } from './theme-context'

function ThemeProvider({
  theme: controlledTheme,
  defaultTheme = 'light',
  onThemeChange,
  children,
}) {
  const [internalTheme, setInternalTheme] = useState(defaultTheme)
  const theme = controlledTheme ?? internalTheme

  const setTheme = (nextTheme) => {
    if (controlledTheme === undefined) {
      setInternalTheme(nextTheme)
    }

    onThemeChange?.(nextTheme)
  }

  useEffect(() => {
    const root = document.documentElement
    const previousTheme = root.getAttribute('data-theme')
    const previousColorScheme = root.style.colorScheme

    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme

    return () => {
      if (previousTheme === null) {
        root.removeAttribute('data-theme')
      } else {
        root.setAttribute('data-theme', previousTheme)
      }

      root.style.colorScheme = previousColorScheme
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider
