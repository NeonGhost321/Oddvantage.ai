import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"

export type OddsFormat = "decimal" | "fractional"
export type ResearchDepth = "quick" | "balanced" | "deep"
export type RiskAppetite = "conservative" | "balanced" | "exploratory"

export type Preferences = {
  /** Favourite sports pre-filter the desk; every sport stays browsable. */
  favouriteSports: string[]
  oddsFormat: OddsFormat
  researchDepth: ResearchDepth
  riskAppetite: RiskAppetite
  /** Sample-fixture ids saved on this device. No stakes, no account, no payment. */
  picks: string[]
}

const STORAGE_KEY = "oddvantage-preferences-v1"

const defaults: Preferences = {
  favouriteSports: ["Football"],
  oddsFormat: "decimal",
  researchDepth: "balanced",
  riskAppetite: "balanced",
  picks: [],
}

const sports = ["Football", "Basketball", "Tennis", "Baseball"]

function readStored(): Preferences {
  if (typeof window === "undefined") return defaults
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw) as Partial<Preferences>
    return {
      favouriteSports: Array.isArray(parsed.favouriteSports)
        ? parsed.favouriteSports.filter((sport): sport is string => typeof sport === "string" && sports.includes(sport))
        : defaults.favouriteSports,
      oddsFormat: parsed.oddsFormat === "fractional" ? "fractional" : "decimal",
      researchDepth: parsed.researchDepth === "quick" || parsed.researchDepth === "deep" ? parsed.researchDepth : "balanced",
      riskAppetite: parsed.riskAppetite === "conservative" || parsed.riskAppetite === "exploratory" ? parsed.riskAppetite : "balanced",
      picks: Array.isArray(parsed.picks) ? parsed.picks.filter((id): id is string => typeof id === "string") : [],
    }
  } catch {
    return defaults
  }
}

type PreferencesContextValue = {
  preferences: Preferences
  setOddsFormat: (value: OddsFormat) => void
  setResearchDepth: (value: ResearchDepth) => void
  setRiskAppetite: (value: RiskAppetite) => void
  toggleSport: (sport: string) => void
  togglePick: (id: string) => void
  clearPicks: () => void
  reset: () => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(readStored)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
    } catch {
      // Storage can be unavailable in private WebView modes; preferences stay in memory.
    }
  }, [preferences])

  const toggleSport = useCallback((sport: string) => {
    if (!sports.includes(sport)) return
    setPreferences((current) => ({
      ...current,
      favouriteSports: current.favouriteSports.includes(sport)
        ? current.favouriteSports.filter((item) => item !== sport)
        : [...current.favouriteSports, sport],
    }))
  }, [])

  const togglePick = useCallback((id: string) => {
    setPreferences((current) => ({
      ...current,
      picks: current.picks.includes(id) ? current.picks.filter((item) => item !== id) : [...current.picks, id],
    }))
  }, [])

  const clearPicks = useCallback(() => setPreferences((current) => ({ ...current, picks: [] })), [])
  const reset = useCallback(() => setPreferences({ ...defaults, favouriteSports: [...defaults.favouriteSports], picks: [] }), [])

  const value = useMemo<PreferencesContextValue>(() => ({
    preferences,
    setOddsFormat: (oddsFormat) => setPreferences((current) => ({ ...current, oddsFormat })),
    setResearchDepth: (researchDepth) => setPreferences((current) => ({ ...current, researchDepth })),
    setRiskAppetite: (riskAppetite) => setPreferences((current) => ({ ...current, riskAppetite })),
    toggleSport,
    togglePick,
    clearPicks,
    reset,
  }), [preferences, toggleSport, togglePick, clearPicks, reset])

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>
}

export function usePreferences() {
  const context = useContext(PreferencesContext)
  if (!context) throw new Error("usePreferences must be used inside PreferencesProvider")
  return context
}

export const availableSports = sports
