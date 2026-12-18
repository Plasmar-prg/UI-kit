import { createContext, useContext } from 'react'

const ThemeContext = createContext({
  theme: 'light',
  setTheme: () => {},
})

function useTheme() {
  return useContext(ThemeContext)
}

export { ThemeContext, useTheme }
