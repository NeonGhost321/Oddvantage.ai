import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import type { Direction } from "../motion/presets"
import { directionFromIds, type MenuParent } from "./registry"

declare global {
  interface Window {
    OddVantage?: { handleBack: () => boolean }
    OddVantageBridge?: { setBackHandler: (available: boolean) => void }
  }
}

type NavigationContextValue = {
  activeId: string
  direction: Direction
  history: string[]
  collapsed: boolean
  menu: MenuParent | null
  avisOpen: boolean
  navigate: (id: string, direction?: Direction) => void
  goBack: () => boolean
  handleBack: () => boolean
  setCollapsed: (collapsed: boolean) => void
  toggleCollapsed: () => void
  setMenu: (menu: MenuParent | null) => void
  setAvisOpen: (open: boolean) => void
  getScroll: (id: string) => number
  saveScroll: (id: string, y: number) => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState("home")
  const [direction, setDirection] = useState<Direction>("none")
  const [history, setHistory] = useState<string[]>(["home"])
  const [collapsed, setCollapsedState] = useState(true)
  const [menu, setMenu] = useState<MenuParent | null>(null)
  const [avisOpen, setAvisOpen] = useState(false)
  const scrollPositions = useRef<Record<string, number>>({})

  const saveScroll = useCallback((id: string, y: number) => {
    scrollPositions.current[id] = y
  }, [])

  const getScroll = useCallback((id: string) => scrollPositions.current[id] ?? 0, [])

  useEffect(() => {
    if (typeof window === "undefined") return
    const onScroll = () => saveScroll(activeId, window.scrollY)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [activeId, saveScroll])

  const setCollapsed = useCallback((value: boolean) => setCollapsedState(value), [])

  const toggleCollapsed = useCallback(() => setCollapsedState((value) => !value), [])

  const navigate = useCallback((id: string, explicitDirection?: Direction) => {
    if (id === activeId) {
      setMenu(null)
      return
    }
    saveScroll(activeId, window.scrollY)
    setDirection(explicitDirection ?? directionFromIds(activeId, id))
    setHistory((current) => [...current, id].slice(-20))
    setActiveId(id)
    setMenu(null)
    setAvisOpen(false)
    setCollapsedState(true)
  }, [activeId, saveScroll])

  const goBack = useCallback(() => {
    if (history.length < 2) return false
    const target = history[history.length - 2]
    saveScroll(activeId, window.scrollY)
    setDirection(directionFromIds(activeId, target))
    setHistory((current) => current.slice(0, -1))
    setActiveId(target)
    setMenu(null)
    setAvisOpen(false)
    setCollapsedState(true)
    return true
  }, [activeId, history, saveScroll])

  const handleBack = useCallback(() => {
    if (avisOpen) {
      setAvisOpen(false)
      return true
    }
    if (menu) {
      setMenu(null)
      return true
    }
    if (!collapsed) {
      setCollapsedState(true)
      return true
    }
    return goBack()
  }, [avisOpen, menu, collapsed, goBack])

  const canHandleBack = avisOpen || menu !== null || !collapsed || history.length > 1

  useEffect(() => {
    if (typeof window === "undefined") return
    const api = { handleBack }
    window.OddVantage = api
    return () => {
      if (window.OddVantage === api) delete window.OddVantage
    }
  }, [handleBack])

  useEffect(() => {
    window.OddVantageBridge?.setBackHandler(canHandleBack)
  }, [canHandleBack])

  const value = useMemo(() => ({
    activeId,
    direction,
    history,
    collapsed,
    menu,
    avisOpen,
    navigate,
    goBack,
    handleBack,
    setCollapsed,
    toggleCollapsed,
    setMenu,
    setAvisOpen,
    getScroll,
    saveScroll,
  }), [
    activeId,
    direction,
    history,
    collapsed,
    menu,
    avisOpen,
    navigate,
    goBack,
    handleBack,
    setCollapsed,
    toggleCollapsed,
    getScroll,
    saveScroll,
  ])

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export function useNavigation() {
  const context = useContext(NavigationContext)
  if (!context) throw new Error("useNavigation must be used inside NavigationProvider")
  return context
}
