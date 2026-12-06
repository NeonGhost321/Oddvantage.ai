import type { HTMLAttributes, ReactNode } from "react"

type Tone = "neutral" | "lime" | "sky" | "amber"

type ChipProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: Tone
  children?: ReactNode
}

export function Chip({ tone = "neutral", className = "", children, ...props }: ChipProps) {
  const classes = ["chip", `chip--${tone}`, className].filter(Boolean).join(" ")
  return <span className={classes} {...props}>{children}</span>
}
