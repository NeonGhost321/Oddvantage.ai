import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import type { ReactNode } from "react"
import { durations, motionTransition } from "./presets"

type Tone = "default" | "lime" | "sky" | "amber"

type InteractiveCardProps = HTMLMotionProps<"div"> & {
  tone?: Tone
  interactive?: boolean
  children?: ReactNode
}

export function InteractiveCard({ tone = "default", interactive = true, className = "", children, ...props }: InteractiveCardProps) {
  const reduced = Boolean(useReducedMotion())
  const classes = ["glass-card", `glass-card--${tone}`, interactive ? "glass-card--interactive" : "", className]
    .filter(Boolean)
    .join(" ")

  return (
    <motion.div
      className={classes}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      whileHover={!reduced && interactive ? { y: -4, scale: 1.01 } : undefined}
      whileTap={!reduced && interactive ? { scale: 0.985 } : undefined}
      transition={motionTransition(reduced, durations.fast)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
