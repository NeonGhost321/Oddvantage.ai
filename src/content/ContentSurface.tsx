import { GlassCard, Chip } from "../components/ui"
import { Pressable, Stagger, StaggerItem } from "../motion"
import { getDestination } from "../navigation/registry"
import { useNavigation } from "../navigation/NavigationProvider"
import { contentPages } from "./pages"
import type { ContentBlock } from "./types"

function BlockView({ block }: { block: ContentBlock }) {
  const { navigate } = useNavigation()

  switch (block.kind) {
    case "lead":
      return <p className="content-lead">{block.text}</p>
    case "heading":
      return <h2 className="content-heading">{block.text}</h2>
    case "text":
      return <p className="content-text">{block.text}</p>
    case "list": {
      const items = block.items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)
      return block.ordered ? <ol className="content-list">{items}</ol> : <ul className="content-list">{items}</ul>
    }
    case "steps":
      return (
        <div className="content-steps">
          {block.items.map((item, index) => (
            <GlassCard key={item.title} className="content-step">
              <span className="content-step__num">STEP {String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </GlassCard>
          ))}
        </div>
      )
    case "cards":
      return (
        <div className={`content-grid content-grid--${block.columns ?? 2}`}>
          {block.items.map((item) => (
            <GlassCard key={item.title} tone={item.tone ?? "default"} className="content-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </GlassCard>
          ))}
        </div>
      )
    case "note":
      return (
        <div className={`content-note content-note--${block.tone ?? "info"}`} role="note">
          <strong>{block.title}</strong>
          <p>{block.text}</p>
        </div>
      )
    case "faq":
      return (
        <div className="content-faq">
          {block.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      )
    case "stats":
      return (
        <div className="content-stats">
          {block.items.map((item) => (
            <div key={item.label} className="content-stat">
              <b>{item.value}</b>
              <span>{item.label}</span>
              {item.detail && <small>{item.detail}</small>}
            </div>
          ))}
        </div>
      )
    case "actions":
      return (
        <div className="content-actions">
          {block.items.map((item) => item.href ? (
            <a key={item.label} className="btn btn--ghost btn--sm" href={item.href} rel="noreferrer">
              {item.label}
            </a>
          ) : (
            <Pressable key={item.label} variant="ghost" size="sm" onClick={() => item.to && navigate(item.to)}>
              {item.label}
            </Pressable>
          ))}
        </div>
      )
    case "chips":
      return (
        <div className="content-actions">
          {block.items.map((item) => <Chip key={item}>{item}</Chip>)}
        </div>
      )
    case "tiers":
      return (
        <div className="content-tiers">
          {block.items.map((item) => (
            <div key={item.tier} className="content-tier">
              <Chip tone={item.tier === "Tier 1" ? "lime" : item.tier === "Tier 4" ? "amber" : "sky"}>{item.tier}</Chip>
              <div>
                <strong>{item.title}</strong>
                <p>{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      )
    case "quote":
      return (
        <blockquote className="content-quote">
          <p>{block.text}</p>
          {block.source && <cite>{block.source}</cite>}
        </blockquote>
      )
    default:
      return null
  }
}

export function ContentSurface({ id }: { id: string }) {
  const page = contentPages[id]
  if (!page) return null
  const destination = getDestination(id)
  const Icon = destination.icon

  return (
    <section className="content-surface" aria-labelledby="content-title">
      <div className="container content-surface__inner">
        <Stagger>
          <StaggerItem className="content-header">
            <div className="content-header__icon"><Icon size={26} /></div>
            <div>
              <div className="content-header__eyebrow">{page.eyebrow}</div>
              <h1 id="content-title">{page.title}</h1>
              <p>{page.subtitle}</p>
              {page.chips && (
                <div className="content-header__chips">
                  {page.chips.map((chip) => <Chip key={chip} tone="sky">{chip}</Chip>)}
                </div>
              )}
            </div>
          </StaggerItem>
          {page.blocks.map((block, index) => (
            <StaggerItem key={`${block.kind}-${index}`} className="content-block">
              <BlockView block={block} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
