---
name: Glow System
description: Use the ODD-Vantage reference dark glass + lime/amber glow design language: palette tokens, aurora backdrops, gradient borders, and restrained accent placement across the site.
---

# Glow System — ODD-Vantage

Use this skill when adding color, gradients, borders, or glow anywhere in the landing page. Values are extracted from `https://oddvantage.lovable.app`.

## Palette

| Token | Hex | Role |
|-------|-----|------|
| `--ink` | `#16181c` | page background / theme-color |
| `--ink-deep` | `#101216` | footer / deepest surface |
| `--surface` | `#1c1f24` | card base |
| `--lime` | `#bef53e` | primary signal / confidence / logo |
| `--amber` | `#e3b46a` | accent / caution / neutral |
| `--teal` | `#6fd3c4` | tier 2 / secondary data |
| `--violet` | `#b39bf0` | tier 4 / model data |
| `--red` | `#ef6b5a` | live / negative |
| `--text` | `#f2f4f0` | primary text |
| `--muted` | `#9aa0a6` | secondary text |

## Rules

1. Dark base first. Glow only reads on charcoal `#16181c` / `#101216`.
2. Every glow has three layers: **source** (small bright core), **halo** (`filter: blur(28–100px)`, low alpha), **spill** (radial gradient on the parent at 5–10% alpha).
3. One dominant hue per section. Lime for primary/edge, amber for secondary, teal/violet only for data tiers.
4. Gradient borders use a masked pseudo-element: `padding: 1px; background: linear-gradient(...); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude;`
5. Keep text contrast ≥ 4.5:1. Never put glow behind body copy; place it at section edges or behind cards.
6. Surface glow intensity on hover, never on scroll by default.
7. Logo marks are CSS masks from the reference ODD PNGs; tint with `currentColor` (lime or white), never recolour the bitmap itself.

## Reusable classes

- `.ambient__orb` — blurred ambient orb; fixed background layer.
- `.section-glow` — section-local blurred layer; place inside `position: relative; overflow: hidden`.
- `.feature-card__glow` — hover-only glow layer inside a card.
- `.logo-odd` / `.logo-lockup` — masked reference logo assets.
- `.gradient-text` — lime → amber headline treatment.

See `references/tokens.css` for exact CSS variables and snippets.
