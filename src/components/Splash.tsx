import { useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"
import { OddMark } from "./Logo"

export function Splash() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false
    return !sessionStorage.getItem("ov-splash-seen")
  })

  useEffect(() => {
    if (reduce) {
      setVisible(false)
      return
    }
    if (!visible) return
    try {
      sessionStorage.setItem("ov-splash-seen", "1")
    } catch {
      // sessionStorage unavailable; still auto-hide after timeout.
    }
    const timer = window.setTimeout(() => setVisible(false), 2700)
    const hardTimer = window.setTimeout(() => setVisible(false), 5000)
    return () => {
      window.clearTimeout(timer)
      window.clearTimeout(hardTimer)
    }
  }, [visible, reduce])

  if (!visible) return null

  return (
    <div className="splash" role="status" aria-label="ODD Vantage is loading">
      <div className="splash__inner">
        <div className="splash__odd-wrap">
          <OddMark className="logo-glow" />
          <OddMark className="splash__ghost splash__ghost--lime" />
          <OddMark className="splash__ghost splash__ghost--amber" />
        </div>
        <div className="splash__vantage signature">Vantage</div>
        <span className="splash__pen" aria-hidden="true" />
      </div>
    </div>
  )
}
