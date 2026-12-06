import { useEffect } from "react"

/** Moves a soft cyan light layer with the pointer. Never runs for reduced-motion users. */
export function usePointerGlow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    let x = 0
    let y = 0

    const paint = () => {
      document.documentElement.style.setProperty("--mx", `${x}px`)
      document.documentElement.style.setProperty("--my", `${y}px`)
      frame = 0
    }

    const onMove = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])
}
