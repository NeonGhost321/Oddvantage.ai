import { useEffect } from "react"
import { Ambient } from "../components/Ambient"
import { LandingHome } from "../components/LandingHome"
import { SurfaceRouter } from "../content/SurfaceRouter"
import { DirectionalTransition } from "../motion"
import { AdvantageDock } from "./AdvantageDock"
import { AvisPopup } from "./AvisPopup"
import { useNavigation } from "./NavigationProvider"

function SurfaceView({ id }: { id: string }) {
  const { getScroll } = useNavigation()

  useEffect(() => {
    const y = getScroll(id)
    const frame = requestAnimationFrame(() => window.scrollTo(0, y))
    return () => cancelAnimationFrame(frame)
  }, [id, getScroll])

  return id === "home" ? <LandingHome /> : <SurfaceRouter id={id} />
}

export function AppShell() {
  const { activeId, direction } = useNavigation()

  return (
    <>
      <Ambient />
      <div className="app-surface">
        <DirectionalTransition pageKey={activeId} direction={direction}>
          <SurfaceView id={activeId} />
        </DirectionalTransition>
      </div>
      <AdvantageDock />
      <AvisPopup />
    </>
  )
}
