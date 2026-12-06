import type { HTMLAttributes, ReactNode } from "react"

type Tone = "default" | "lime" | "sky" | "amber"

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: Tone
  interactive?: boolean
  children?: ReactNode
}

export function GlassCard({ tone = "default", interactive = false, className = "", children, ...props }: GlassCardProps) {
  const classes = ["glass-card", `glass-card--${tone}`, interactive ? "glass-card--interactive" : "", className]
    .filter(Boolean)
    .join(" ")

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}
