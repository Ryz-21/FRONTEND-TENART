import { createContext, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { dictionaries, type Language } from '../i18n'

type ThemeContextValue = {
  language: Language
  theme: number
  copy: typeof dictionaries.es
  transitionPhase: 'idle' | 'exit' | 'enter'
  changeLanguage: (language: Language) => void
  changeTheme: (theme: number) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('es')
  const [theme, setTheme] = useState(0)
  const [transitionPhase, setTransitionPhase] = useState<'idle' | 'exit' | 'enter'>('idle')
  const timer = useRef<number | null>(null)

  const transitionTo = useCallback((apply: () => void) => {
    if (timer.current !== null) window.clearTimeout(timer.current)
    setTransitionPhase('exit')
    timer.current = window.setTimeout(() => {
      apply()
      setTransitionPhase('enter')
      timer.current = window.setTimeout(() => {
        setTransitionPhase('idle')
        timer.current = null
      }, 560)
    }, 220)
  }, [])

  const changeLanguage = useCallback((next: Language) => {
    if (next === language || transitionPhase !== 'idle') return
    transitionTo(() => setLanguage(next))
  }, [language, transitionPhase, transitionTo])

  const changeTheme = useCallback((next: number) => {
    if (next === theme || transitionPhase !== 'idle') return
    transitionTo(() => setTheme(next))
  }, [theme, transitionPhase, transitionTo])

  useEffect(() => () => {
    if (timer.current !== null) window.clearTimeout(timer.current)
  }, [])

  return <ThemeContext.Provider value={{ language, theme, copy: dictionaries[language], transitionPhase, changeLanguage, changeTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}
