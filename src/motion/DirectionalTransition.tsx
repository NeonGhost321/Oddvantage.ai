import { useReducedMotion } from "motion/react"
import type { ReactNode } from "react"
import { PageTransition } from "./PageTransition"
import { directionalVariants, type Direction } from "./presets"

type DirectionalTransitionProps = {
  pageKey: string
  direction: Direction
  children: ReactNode
  className?: string
  mode?: "wait" | "sync" | "popLayout"
}

export function DirectionalTransition({ pageKey, direction, children, className = "", mode = "wait" }: DirectionalTransitionProps) {
  const reduced = Boolean(useReducedMotion())
  return (
    <PageTransition
      pageKey={pageKey}
      className={className}
      mode={mode}
      variants={directionalVariants(direction, reduced)}
    >
      {children}
    </PageTransition>
  )
}
