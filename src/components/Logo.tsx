type LogoProps = { className?: string }

/** Reference ODD mark — masked from the original odd-mark.png asset. */
export function OddMark({ className = "" }: LogoProps) {
  return <span className={`logo-odd ${className}`} role="img" aria-label="ODD" />
}

/** Reference full lockup — masked from the original odd-lockup.png asset. */
export function OddLockup({ className = "" }: LogoProps) {
  return <span className={`logo-lockup ${className}`} role="img" aria-label="ODD Vantage" />
}
