# Motion tokens & patterns

## Durations

| Token | Value | Use |
|-------|-------|-----|
| `--dur-instant` | 140ms | hover color, icon shift |
| `--dur-fast` | 200ms | buttons, chips, underline |
| `--dur-base` | 320ms | card lift, tab pill |
| `--dur-slow` | 600ms | scroll reveal |
| `--dur-loop` | 6–9s | float / pulse |
| `--dur-ambient` | 20–40s | aurora, orbit, marquee |

## Easing

- Entrance / reveal: `cubic-bezier(0.22, 1, 0.36, 1)` (expressive ease-out)
- Interaction: `cubic-bezier(0.2, 0.8, 0.2, 1)`
- Loops: `ease-in-out` with alternate direction
- Never `linear` for UI feedback; marquee may be linear.

## Standard reveal (motion/react)

```tsx
<motion.div
  initial={{ opacity: 0, y: 18 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
>
```

## Reduced motion

```tsx
const reduce = useReducedMotion()
const reveal = reduce
  ? { initial: { opacity: 0 }, whileInView: { opacity: 1 } }
  : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } }
```

Global fallback in `src/styles/global.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

## Micro-interaction recipes

- Button: `translateY(-2px)` + `box-shadow: 0 10px 30px -12px var(--glow-lime)` on hover; `translateY(0) scale(0.985)` on active.
- Card: `translateY(-4px)`, border opacity `0.4 → 0.8`, one radial glow layer becomes visible.
- Nav link: pseudo-element underline `scaleX(0) → scaleX(1)` from `transform-origin: left`.
- Icon chip: inner icon rotates `0 → -8deg → 0` on hover over 320ms.
- Tabs: shared `layoutId` pill in `motion/react` for the active indicator.
- Counters: `useMotionValue` + `animate` + `useTransform` to round integers; duration 1.4s.

## Anti-patterns

- Parallax that fights scrolling on mobile.
- Auto-changing tabs/carousels that move content under the user's cursor.
- Animated gradient text on long paragraphs (readability + GPU cost).
- Glow that changes color rapidly (photosensitivity risk).
