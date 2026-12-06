import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react"
import { Close, Collapse, Expand, Globe, Home, MessageCircle, More, User } from "../components/Icons"
import { Chip } from "../components/ui/Chip"
import { IconButton } from "../components/ui/IconButton"
import type { Direction } from "../motion/presets"
import { useNavigation } from "./NavigationProvider"
import { gestureTargets, menuDestinations, primaryDestinations, type Destination, type MenuParent } from "./registry"

type GestureStart = { x: number; y: number; id: number; fromControl: boolean }

export function AdvantageDock() {
  const { activeId, collapsed, menu, navigate, setCollapsed, toggleCollapsed, setMenu, setAvisOpen } = useNavigation()
  const startRef = useRef<GestureStart | null>(null)
  const timerRef = useRef<number | null>(null)
  const suppressRef = useRef(false)
  const collapsedRef = useRef(collapsed)

  useEffect(() => {
    collapsedRef.current = collapsed
  }, [collapsed])

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const cancelGesture = useCallback(() => {
    clearTimer()
    startRef.current = null
  }, [clearTimer])

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement
    const fromControl = Boolean(target.closest("button, a, [role='button']"))
    startRef.current = { x: event.clientX, y: event.clientY, id: event.pointerId, fromControl }
    suppressRef.current = false
    clearTimer()

    if (collapsed && !fromControl) {
      timerRef.current = window.setTimeout(() => {
        if (!collapsedRef.current) return
        suppressRef.current = true
        setMenu(null)
        setAvisOpen(true)
        timerRef.current = null
      }, 450)
    }

    if (!fromControl) {
      try {
        event.currentTarget.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture is best-effort; swipe still works on browsers without it.
      }
    }
  }

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = startRef.current
    if (!start || start.id !== event.pointerId) return
    const distance = Math.hypot(event.clientX - start.x, event.clientY - start.y)
    if (distance > 10) clearTimer()
  }

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = startRef.current
    if (!start || start.id !== event.pointerId) return
    clearTimer()
    startRef.current = null

    if (suppressRef.current) {
      suppressRef.current = false
      return
    }

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    const absX = Math.abs(dx)
    const absY = Math.abs(dy)
    if (Math.max(absX, absY) < 48) return

    const direction: Exclude<Direction, "none"> = absX > absY
      ? (dx < 0 ? "left" : "right")
      : (dy < 0 ? "up" : "down")

    navigate(gestureTargets[direction], direction)
  }

  const renderTile = (destination: Destination) => {
    const Icon = destination.icon
    return (
      <button
        key={destination.id}
        type="button"
        className={`dock-tile${activeId === destination.id ? " dock-tile--active" : ""}`}
        aria-current={activeId === destination.id ? "page" : undefined}
        onClick={() => navigate(destination.id)}
      >
        <Icon size={20} />
        <span>{destination.label}</span>
      </button>
    )
  }

  const renderSubmenu = (parent: MenuParent) => (
    <div className="dock-submenu" role="menu" aria-label={`${parent === "profile" ? "Profile" : "More"} submenu`}>
      {menuDestinations(parent).map((destination) => {
        const Icon = destination.icon
        return (
          <button
            key={destination.id}
            type="button"
            role="menuitem"
            className="dock-submenu__item"
            onClick={() => navigate(destination.id)}
          >
            <Icon size={15} />
            {destination.label}
          </button>
        )
      })}
    </div>
  )

  return (
    <aside className={`advantage-dock ${collapsed ? "advantage-dock--collapsed" : "advantage-dock--expanded"}`} aria-label="Advantage navigation">
      <div
        className="advantage-dock__surface"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={cancelGesture}
        onContextMenu={(event) => event.preventDefault()}
      >
        {collapsed ? (
          <div className="dock-compact">
            <IconButton
              label="Home"
              size="sm"
              className={activeId === "home" ? "dock-icon--active" : ""}
              onClick={() => navigate("home")}
            >
              <Home size={18} />
            </IconButton>
            <IconButton
              label="Messages"
              size="sm"
              className={activeId === "messages" ? "dock-icon--active" : ""}
              onClick={() => navigate("messages")}
            >
              <MessageCircle size={18} />
            </IconButton>
            <div className="dock-compact__handle" aria-hidden="true" />
            <IconButton
              label="Browser"
              size="sm"
              className={activeId === "browser" ? "dock-icon--active" : ""}
              onClick={() => navigate("browser")}
            >
              <Globe size={18} />
            </IconButton>
            <IconButton label="Open More menu" size="sm" onClick={() => setMenu("more")}>
              <More size={18} />
            </IconButton>
            <IconButton label="Expand navigation" size="sm" onClick={() => setCollapsed(false)}>
              <Expand size={17} />
            </IconButton>
          </div>
        ) : (
          <div className="dock-expanded">
            <div className="dock-expanded__head">
              <Chip tone="lime">Advantage</Chip>
              <div className="dock-expanded__head-actions">
                <IconButton label="Open Profile menu" size="sm" onClick={() => setMenu("profile")}>
                  <User size={16} />
                </IconButton>
                <IconButton label="Open More menu" size="sm" onClick={() => setMenu("more")}>
                  <More size={16} />
                </IconButton>
                {menu && (
                  <IconButton label="Close submenu" size="sm" onClick={() => setMenu(null)}>
                    <Close size={16} />
                  </IconButton>
                )}
                <IconButton label="Collapse navigation" size="sm" onClick={toggleCollapsed}>
                  <Collapse size={16} />
                </IconButton>
              </div>
            </div>
            <div className="dock-grid">{primaryDestinations.map(renderTile)}</div>
            {menu && renderSubmenu(menu)}
            <p className="dock-hint">Swipe ↑ now playing · ↓ weather · ← browser · → messages · hold for AVIS</p>
          </div>
        )}
      </div>
    </aside>
  )
}
