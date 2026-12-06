import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react"
import { useEffect, useRef } from "react"

type CounterProps = {
  value: number
  suffix?: string
  prefix?: string
}

export function Counter({ value, suffix = "", prefix = "" }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const count = useMotionValue(0)
  const display = useTransform(count, (latest) => `${prefix}${Math.round(latest).toLocaleString()}${suffix}`)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      count.set(value)
      return
    }
    const controls = animate(count, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] })
    return () => controls.stop()
  }, [inView, count, reduce, value])

  return <motion.span ref={ref}>{display}</motion.span>
}
