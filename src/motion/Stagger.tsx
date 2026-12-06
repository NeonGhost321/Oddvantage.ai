import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react"
import type { ReactNode } from "react"
import { reducedStaggerItem, staggerContainer, staggerItem } from "./presets"

type StaggerProps = HTMLMotionProps<"div"> & {
  children?: ReactNode
  delay?: number
  gap?: number
}

export function Stagger({ children, className = "", delay = 0.04, gap = 0.055, ...props }: StaggerProps) {
  const reduced = Boolean(useReducedMotion())
  return (
    <motion.div
      className={className}
      variants={staggerContainer(reduced, delay, gap)}
      initial="hidden"
      animate="show"
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className = "", ...props }: HTMLMotionProps<"div"> & { children?: ReactNode }) {
  const reduced = Boolean(useReducedMotion())
  return (
    <motion.div className={className} variants={reduced ? reducedStaggerItem : staggerItem} {...props}>
      {children}
    </motion.div>
  )
}
