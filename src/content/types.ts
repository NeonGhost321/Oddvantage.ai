export type BlockTone = "default" | "lime" | "sky" | "amber"

export type ContentBlock =
  | { kind: "lead"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "steps"; items: { title: string; body: string }[] }
  | { kind: "cards"; items: { title: string; body: string; tone?: BlockTone }[]; columns?: 2 | 3 }
  | { kind: "note"; title: string; text: string; tone?: "demo" | "risk" | "info" }
  | { kind: "faq"; items: { question: string; answer: string }[] }
  | { kind: "stats"; items: { value: string; label: string; detail?: string }[] }
  | { kind: "actions"; items: { label: string; to?: string; href?: string }[] }
  | { kind: "chips"; items: string[] }
  | { kind: "tiers"; items: { tier: string; title: string; body: string }[] }
  | { kind: "quote"; text: string; source?: string }

export type ContentPage = {
  eyebrow: string
  title: string
  subtitle: string
  chips?: string[]
  blocks: ContentBlock[]
}
