import type { Transition, Variants } from "motion/react"

export type Direction = "up" | "down" | "left" | "right" | "none"

export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const EASE_UI: [number, number, number, number] = [0.2, 0.8, 0.2, 1]

export const durations = {
  instant: 0.14,
  fast: 0.2,
  base: 0.32,
  slow: 0.6,
} as const

export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

/** Direction follows the gesture contract: up = Now Playing, down = Weather, left = Browser, right = Messages. */
export function directionalVariants(direction: Direction, reduced = false): Variants {
  if (reduced || direction === "none") return fadeVariants

  const distance = 28
  const offset =
    direction === "up" ? { y: distance }
    : direction === "down" ? { y: -distance }
    : direction === "left" ? { x: distance }
    : { x: -distance }

  const exitOffset =
    direction === "up" ? { y: -distance }
    : direction === "down" ? { y: distance }
    : direction === "left" ? { x: -distance }
    : { x: distance }

  return {
    initial: { opacity: 0, ...offset },
    animate: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, ...exitOffset },
  }
}

export function staggerContainer(reduced = false, delayChildren = 0.04, staggerChildren = 0.055): Variants {
  return {
    hidden: {},
    show: {
      transition: {
        delayChildren: reduced ? 0 : delayChildren,
        staggerChildren: reduced ? 0 : staggerChildren,
      },
    },
  }
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: durations.base, ease: EASE_OUT } },
}

export const reducedStaggerItem: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: durations.fast } },
}

export const cardFeedback: Variants = {
  rest: { y: 0, scale: 1 },
  hover: { y: -4, scale: 1.01, transition: { duration: durations.fast, ease: EASE_UI } },
  press: { y: -1, scale: 0.985, transition: { duration: durations.instant, ease: EASE_UI } },
}

export const modalBackdrop: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export function modalPanel(reduced = false): Variants {
  return {
    initial: { opacity: 0, scale: reduced ? 1 : 0.96, y: reduced ? 0 : 14 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: reduced ? 1 : 0.98, y: reduced ? 0 : 8 },
  }
}

export function motionTransition(reduced = false, duration: number = durations.base, ease = EASE_OUT): Transition {
  return reduced ? { duration: durations.fast, ease: "linear" } : { duration, ease }
}
