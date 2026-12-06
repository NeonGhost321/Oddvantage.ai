import { Chip } from "../components/ui/Chip"
import { GlassCard } from "../components/ui/GlassCard"
import { Stagger, StaggerItem } from "../motion"
import { getDestination, getParentId } from "./registry"

export function ReservedSurface({ id }: { id: string }) {
  const destination = getDestination(id)
  const parentId = getParentId(id)
  const parent = parentId === id ? null : getDestination(parentId)
  const Icon = destination.icon

  return (
    <section className="reserved-surface" aria-labelledby="reserved-title">
      <div className="container reserved-surface__inner">
        <Stagger>
          <StaggerItem className="reserved-surface__meta">
            <Chip tone="lime">Advantage</Chip>
            <Chip tone="sky">Reserved</Chip>
            {parent && <Chip>{parent.label}</Chip>}
          </StaggerItem>
          <StaggerItem>
            <GlassCard tone="sky" className="reserved-surface__card">
              <div className="reserved-surface__icon"><Icon size={26} /></div>
              <h1 id="reserved-title">{destination.label}</h1>
              <p>{destination.hint}</p>
              <p className="reserved-surface__note">
                Navigation, gestures, transitions and back handling are active. Content will be added only when its data source is specified.
              </p>
            </GlassCard>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  )
}
