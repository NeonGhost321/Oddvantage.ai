import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import type { ReactNode } from "react"
import { durations, motionTransition } from "./presets"

type PressableProps = HTMLMotionProps<"button"> & {
  variant?: "primary" | "ghost"
  size?: "sm" | "md"
  children?: ReactNode
}

export function Pressable({ variant = "ghost", size = "md", className = "", children, ...props }: PressableProps) {
  const reduced = Boolean(useReducedMotion())
  const classes = [
    "btn",
    variant === "primary" ? "btn--primary" : "btn--ghost",
    size === "sm" ? "btn--sm" : "",
    className,
  ].filter(Boolean).join(" ")

  return (
    <motion.button
      className={classes}
      whileHover={reduced ? undefined : { y: -2 }}
      whileTap={reduced ? undefined : { scale: 0.97 }}
      transition={motionTransition(reduced, durations.instant)}
      {...props}
    >
      {children}
    </motion.button>
  )
}
