import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type Theme = "dark" | "light"

export const THEME_STORAGE_KEY = "oddvantage-theme"

type ThemeContextValue = {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

function readInitialTheme(): Theme {
  if (typeof document !== "undefined") {
    const attr = document.documentElement.dataset.theme
    if (attr === "light" || attr === "dark") return attr
  }
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY)
      if (saved === "light" || saved === "dark") return saved
    } catch {
      // Storage can be unavailable in restricted WebViews; fall back to OS/dark.
    }
    if (window.matchMedia("(prefers-color-scheme: light)").matches) return "light"
  }
  return "dark"
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
    if (meta) meta.content = theme === "light" ? "#f2f4f0" : "#16181c"
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)")
    const onChange = (event: MediaQueryListEvent) => {
      try {
        if (window.localStorage.getItem(THEME_STORAGE_KEY)) return
      } catch {
        // If storage is unavailable, follow the OS preference.
      }
      setThemeState(event.matches ? "light" : "dark")
    }
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [])

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Theme still works for the current session without persistence.
    }
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark")
  }, [theme, setTheme])

  const value = useMemo(() => ({ theme, setTheme, toggleTheme }), [theme, setTheme, toggleTheme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside ThemeProvider")
  return context
}
