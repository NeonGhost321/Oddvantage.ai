import { AnimatePresence, motion, useReducedMotion, type Variants } from "motion/react"
import type { ReactNode } from "react"
import { fadeVariants, motionTransition, pageVariants } from "./presets"

type PageTransitionProps = {
  pageKey: string
  children: ReactNode
  className?: string
  mode?: "wait" | "sync" | "popLayout"
  variants?: Variants
}

export function PageTransition({ pageKey, children, className = "", mode = "wait", variants }: PageTransitionProps) {
  const reduced = Boolean(useReducedMotion())
  const active = variants ?? (reduced ? fadeVariants : pageVariants)

  return (
    <AnimatePresence mode={mode} initial={false}>
      <motion.div
        key={pageKey}
        className={`page-transition ${className}`.trim()}
        variants={active}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={motionTransition(reduced)}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
