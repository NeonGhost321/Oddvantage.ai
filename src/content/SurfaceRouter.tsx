import { ModuleView, hasModuleView } from "../components/surfaces/InteractiveSurfaces"
import { ContentSurface } from "./ContentSurface"
import { contentPages } from "./pages"
import { ReservedSurface } from "../navigation/ReservedSurface"

export function SurfaceRouter({ id }: { id: string }) {
  if (id === "home") return null // LandingHome is rendered by AppShell.
  if (hasModuleView(id)) return <ModuleView id={id} />
  if (contentPages[id]) return <ContentSurface id={id} />
  return <ReservedSurface id={id} />
}
