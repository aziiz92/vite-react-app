import type { ReactNode } from 'react'
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

type Theme = 'light' | 'dark'

type AppUIState = {
  sidebarOpen: boolean
  theme: Theme
}

type AppUIContextValue = {
  state: AppUIState
  toggleSidebar: () => void
  setTheme: (theme: Theme) => void
}

const THEME_KEY = 'app_theme'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const persisted = window.localStorage.getItem(THEME_KEY)
  if (persisted === 'light' || persisted === 'dark') return persisted
  return window.matchMedia?.('(prefers-color-scheme: dark)')?.matches ? 'dark' : 'light'
}

const AppUIContext = createContext<AppUIContextValue | null>(null)

export function AppUIProvider({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setThemeState] = useState<Theme>(() => getInitialTheme())

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem(THEME_KEY, theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((v) => !v)
  }, [])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
  }, [])

  const value = useMemo<AppUIContextValue>(
    () => ({ state: { sidebarOpen, theme }, toggleSidebar, setTheme }),
    [sidebarOpen, theme, toggleSidebar, setTheme],
  )

  return <AppUIContext.Provider value={value}>{children}</AppUIContext.Provider>
}

export function useAppUI(): AppUIContextValue {
  const ctx = useContext(AppUIContext)
  if (!ctx) {
    throw new Error('useAppUI must be used within <AppUIProvider>.')
  }
  return ctx
}

