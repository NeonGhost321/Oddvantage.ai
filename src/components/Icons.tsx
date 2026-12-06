import type { SVGProps } from "react"

export type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Base({ size = 18, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const ArrowRight = (p: IconProps) => (
  <Base {...p}><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></Base>
)

export const ArrowUpRight = (p: IconProps) => (
  <Base {...p}><path d="M7 17 17 7" /><path d="M8 7h9v9" /></Base>
)

export const Sparkles = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
    <path d="m19 15 .7 1.8L21.5 17.5l-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7L19 15Z" />
  </Base>
)

export const Radar = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <path d="M12 12 18.4 5.6" />
  </Base>
)

export const Layers = (p: IconProps) => (
  <Base {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5" /><path d="m3 16 9 5 9-5" /></Base>
)

export const Pulse = (p: IconProps) => (
  <Base {...p}><path d="M3 12h4l2.5-7 4 14 2.5-7H21" /></Base>
)

export const Check = (p: IconProps) => (
  <Base {...p}><path d="m5 12 4.5 4.5L19 7" /></Base>
)

export const Menu = (p: IconProps) => (
  <Base {...p}><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></Base>
)

export const Close = (p: IconProps) => (
  <Base {...p}><path d="M6 6 18 18" /><path d="M18 6 6 18" /></Base>
)

export const Shield = (p: IconProps) => (
  <Base {...p}><path d="M12 3 5 6v5.5c0 4.3 2.8 7.7 7 9.5 4.2-1.8 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></Base>
)

export const Trend = (p: IconProps) => (
  <Base {...p}><path d="m3 17 6-6 4 4 8-8" /><path d="M15 7h6v6" /></Base>
)

export const Clock = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Base>
)

export const MessageCircle = (p: IconProps) => (
  <Base {...p}><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.3-.6L3 21l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" /></Base>
)

export const ShieldCheck = (p: IconProps) => (
  <Base {...p}><path d="M12 3 5 6v5.5c0 4.3 2.8 7.7 7 9.5 4.2-1.8 7-5.2 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></Base>
)

export const Mail = (p: IconProps) => (
  <Base {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Base>
)

export const Sun = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Base>
)

export const Moon = (p: IconProps) => (
  <Base {...p}><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" /></Base>
)

export const Home = (p: IconProps) => (
  <Base {...p}><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></Base>
)

export const CloudSun = (p: IconProps) => (
  <Base {...p}>
    <path d="M7 4v2M4.2 6.2l1.4 1.4M2 11h2M12 2v2M17.8 6.2l-1.4 1.4" />
    <path d="M8 17h9a3 3 0 0 0 .3-6 4 4 0 0 0-7.6-1A3.5 3.5 0 0 0 8 17Z" />
  </Base>
)

export const Newspaper = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 5h13v14H5a1 1 0 0 1-1-1V5Z" />
    <path d="M17 9h3v9a1 1 0 0 1-1 1h-2" />
    <path d="M7 9h7M7 13h7M7 17h4" />
  </Base>
)

export const Play = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4V8Z" fill="currentColor" stroke="none" /></Base>
)

export const Gate = (p: IconProps) => (
  <Base {...p}><path d="M4 21V10a8 8 0 0 1 16 0v11" /><path d="M9 21v-8a3 3 0 0 1 6 0v8" /><circle cx="12" cy="14" r="1" fill="currentColor" stroke="none" /></Base>
)

export const Bot = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="7" width="16" height="13" rx="4" />
    <path d="M12 3v4M9 7V5M15 7V5" />
    <circle cx="9" cy="13" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="13" r="1" fill="currentColor" stroke="none" />
    <path d="M9 17h6" />
  </Base>
)

export const Globe = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.4 3.8 5.4 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z" /></Base>
)

export const Rss = (p: IconProps) => (
  <Base {...p}><path d="M5 12a7 7 0 0 1 7 7M5 5a14 14 0 0 1 14 14" /><circle cx="5" cy="19" r="1" fill="currentColor" stroke="none" /></Base>
)

export const More = (p: IconProps) => (
  <Base {...p}>
    <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
  </Base>
)

export const Settings = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21h-4v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1H21v4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </Base>
)

export const User = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></Base>
)

export const Sliders = (p: IconProps) => (
  <Base {...p}><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="9" cy="6" r="2" fill="var(--ink)" /><circle cx="15" cy="12" r="2" fill="var(--ink)" /><circle cx="8" cy="18" r="2" fill="var(--ink)" /></Base>
)

export const Ticket = (p: IconProps) => (
  <Base {...p}><path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3v4Z" /><path d="M12 4v4M12 12v4" strokeDasharray="2 2" /></Base>
)

export const Trophy = (p: IconProps) => (
  <Base {...p}><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" /><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3M12 13v4M9 21h6M10 17h4v4h-4v-4Z" /></Base>
)

export const LifeBuoy = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="m5.6 5.6 4 4M18.4 5.6l-4 4M5.6 18.4l4-4M18.4 18.4l-4-4" /></Base>
)

export const Help = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.9.7-1.5 1.2-1.5 2.5" /><circle cx="12" cy="17" r="0.8" fill="currentColor" stroke="none" /></Base>
)

export const Info = (p: IconProps) => (
  <Base {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><circle cx="12" cy="8" r="0.8" fill="currentColor" stroke="none" /></Base>
)

export const Book = (p: IconProps) => (
  <Base {...p}><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" /><path d="M4 19a2 2 0 0 1 2-2h13" /></Base>
)

export const ChevronRight = (p: IconProps) => (<Base {...p}><path d="m9 5 7 7-7 7" /></Base>)
export const ChevronLeft = (p: IconProps) => (<Base {...p}><path d="m15 5-7 7 7 7" /></Base>)
export const ChevronUp = (p: IconProps) => (<Base {...p}><path d="m5 15 7-7 7 7" /></Base>)
export const ChevronDown = (p: IconProps) => (<Base {...p}><path d="m5 9 7 7 7-7" /></Base>)

export const Expand = (p: IconProps) => (
  <Base {...p}><path d="M9 4H4v5M15 4h5v5M20 15v5h-5M4 15v5h5" /></Base>
)

export const Collapse = (p: IconProps) => (
  <Base {...p}><path d="M4 9h5V4M20 9h-5V4M20 15h-5v5M4 15h5v5" /></Base>
)

export const ArrowLeft = (p: IconProps) => (
  <Base {...p}><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></Base>
)
