import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, type ReactNode } from "react"
import { Close } from "../components/Icons"
import { Chip } from "../components/ui/Chip"
import { IconButton } from "../components/ui/IconButton"
import { durations, modalBackdrop, modalPanel, motionTransition } from "./presets"

type ModalTransitionProps = {
  open: boolean
  onClose: () => void
  title: string
  eyebrow?: string
  children?: ReactNode
  className?: string
}

export function ModalTransition({ open, onClose, title, eyebrow, children, className = "" }: ModalTransitionProps) {
  const reduced = Boolean(useReducedMotion())

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          variants={modalBackdrop}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={motionTransition(reduced, durations.fast)}
          onClick={onClose}
        >
          <motion.div
            className={`modal-panel glass-card glass-card--sky ${className}`.trim()}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            variants={modalPanel(reduced)}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={motionTransition(reduced, durations.base)}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-panel__head">
              <Chip tone="sky">{eyebrow ?? "Panel"}</Chip>
              <IconButton label="Close panel" size="sm" onClick={onClose}>
                <Close size={16} />
              </IconButton>
            </div>
            <h2 className="modal-panel__title">{title}</h2>
            <div className="modal-panel__body">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
