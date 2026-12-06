import type { ComponentType } from "react"
import {
  Bot,
  Book,
  CloudSun,
  Gate,
  Globe,
  Help,
  Home,
  Info,
  LifeBuoy,
  MessageCircle,
  More,
  Newspaper,
  Play,
  Rss,
  Settings,
  Sliders,
  Sparkles,
  Ticket,
  Trophy,
  User,
  type IconProps,
} from "../components/Icons"
import type { Direction } from "../motion/presets"

export type MenuParent = "profile" | "more"
export type DestinationGroup = "primary" | "profile" | "more"

export type Destination = {
  id: string
  label: string
  icon: ComponentType<IconProps>
  group: DestinationGroup
  parent?: MenuParent
  hint: string
}

export const primaryDestinations: Destination[] = [
  { id: "home", label: "Home", icon: Home, group: "primary", hint: "Original ODD-Vantage landing page, preserved." },
  { id: "messages", label: "Messages", icon: MessageCircle, group: "primary", hint: "Inbox surface; no messaging backend is connected." },
  { id: "profile", label: "Profile", icon: User, group: "primary", hint: "On-device preferences, sample slip and profile subpages." },
  { id: "weather", label: "Weather", icon: CloudSun, group: "primary", hint: "Match-day intelligence; no weather or traffic provider is connected." },
  { id: "news", label: "News", icon: Newspaper, group: "primary", hint: "News surface; no public feed is connected." },
  { id: "now-playing", label: "Now Playing", icon: Play, group: "primary", hint: "Swipe-up target; no media source is connected." },
  { id: "research-gate", label: "Research Gate", icon: Gate, group: "primary", hint: "Quick, balanced and deep research workflow with uncertainty stated." },
  { id: "avis-intelligence", label: "AVIS Intelligence", icon: Bot, group: "primary", hint: "Assistant surface and hold popup; no AI model is connected." },
  { id: "browser", label: "Browser", icon: Globe, group: "primary", hint: "Search the clearly labelled illustrative fixture set." },
  { id: "feeds", label: "Feeds", icon: Rss, group: "primary", hint: "Curation-desk view of the sample fixtures, filtered by risk appetite." },
  { id: "more", label: "More", icon: More, group: "primary", hint: "Support, FAQs, About, What Is ODD-Vantage and How to Use." },
]

export const profileDestinations: Destination[] = [
  { id: "settings", label: "Settings", icon: Settings, group: "profile", parent: "profile", hint: "On-device preferences for sports, format, depth and risk." },
  { id: "account-info", label: "Account Info", icon: User, group: "profile", parent: "profile", hint: "No account, payment, stake or credentials in this build." },
  { id: "advanced-settings", label: "Advanced Settings", icon: Sliders, group: "profile", parent: "profile", hint: "Provider adapter information and local reset controls." },
  { id: "slip", label: "Slip", icon: Ticket, group: "profile", parent: "profile", hint: "Sample selections with illustrative shared-risk analysis." },
  { id: "progression-x-level", label: "Progression X Level", icon: Trophy, group: "profile", parent: "profile", hint: "No progression model is connected; no levels are invented." },
]

export const moreDestinations: Destination[] = [
  { id: "support", label: "Support", icon: LifeBuoy, group: "more", parent: "more", hint: "Quick answers and support@oddvantage.app." },
  { id: "faqs", label: "FAQs", icon: Help, group: "more", parent: "more", hint: "Estimates, demo data, tiers, assistant and responsible use." },
  { id: "about", label: "About", icon: Info, group: "more", parent: "more", hint: "Mission, data provenance and confidence tiers." },
  { id: "what-is-odd-vantage", label: "What Is ODD-Vantage", icon: Sparkles, group: "more", parent: "more", hint: "What the platform is — and what it is not." },
  { id: "how-to-use", label: "How to Use", icon: Book, group: "more", parent: "more", hint: "Complete ten-topic platform guide." },
]

export const destinations: Destination[] = [...primaryDestinations, ...profileDestinations, ...moreDestinations]

const destinationMap = new Map(destinations.map((destination) => [destination.id, destination]))

export function getDestination(id: string): Destination {
  return destinationMap.get(id) ?? primaryDestinations[0]
}

export function getParentId(id: string): string {
  const destination = getDestination(id)
  return destination.parent ?? destination.id
}

export function menuDestinations(parent: MenuParent): Destination[] {
  return parent === "profile" ? profileDestinations : moreDestinations
}

export const gestureTargets: Record<Exclude<Direction, "none">, string> = {
  up: "now-playing",
  down: "weather",
  left: "browser",
  right: "messages",
}

const primaryOrder = primaryDestinations.map((destination) => destination.id)

/** Explicit gestures win; menu links use the shortest forward/backward index direction. */
export function directionFromIds(from: string, to: string): Direction {
  const fromIndex = primaryOrder.indexOf(getParentId(from))
  const toIndex = primaryOrder.indexOf(getParentId(to))
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) return "none"
  return toIndex > fromIndex ? "left" : "right"
}
