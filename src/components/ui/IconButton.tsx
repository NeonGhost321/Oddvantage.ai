import type { ButtonHTMLAttributes, ReactNode } from "react"

type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  label: string
  children: ReactNode
  variant?: "ghost" | "solid"
  size?: "sm" | "md"
}

export function IconButton({
  label,
  children,
  variant = "ghost",
  size = "md",
  className = "",
  type = "button",
  ...props
}: IconButtonProps) {
  const classes = ["icon-button", `icon-button--${variant}`, `icon-button--${size}`, className]
    .filter(Boolean)
    .join(" ")

  return (
    <button className={classes} type={type} aria-label={label} title={label} {...props}>
      {children}
    </button>
  )
}
