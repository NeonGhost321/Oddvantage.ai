---
name: Motion Design
description: Apply the Odd Vantage motion system — subtle micro-interactions, scroll reveals, stagger, and reduced-motion-safe animations across the landing page.
---

# Motion Design — Odd Vantage

Use this skill whenever you add or review animation on the Odd Vantage landing page.

## Core rules

1. **Motion has a job.** Every animation should communicate hierarchy, feedback, or continuity. Never animate for its own sake.
2. **Small by default.** Hover lift 2–4px, scale 1.01–1.03, opacity shifts of 0.1–0.25, glow blur radius 16–48px. If it reads as "flashy", reduce it.
3. **Animate compositor-friendly properties.** Prefer `transform`, `opacity`, `filter`, and CSS custom properties. Avoid animating `width`, `height`, `top`, `left`, or `box-shadow` on large surfaces.
4. **One entrance language.** All scroll reveals use `motion/react` `whileInView` with `viewport={{ once: true, amount: 0.2 }}`, `y: 18`, `opacity: 0`, duration `0.6`, ease `[0.22, 1, 0.36, 1]`.
5. **Stagger lists and grids** by `0.06–0.09s` per item, capped at ~8 visible items so the page never feels sluggish.
6. **Continuous motion is slow and barely perceptible.** Float (`6–9s`), orbit (`18–30s`), marquee (`30–50s`), aurora drift (`20s+`). Continuous loops must be pausable with `prefers-reduced-motion`.
7. **Interactive feedback is instant.** Hover/press transitions `140–220ms`; nothing on an interactive control should take longer than 250ms.
8. **Always respect reduced motion.** Read `references/motion-tokens.md` and use the shared `useReducedMotion` hook plus the global CSS media query.

## Glow accents

- Glow is a **layer**: a blurred radial/orb behind the element, not a heavy inset shadow on the element itself.
- Keep one dominant lime glow and at most one amber/teal accent glow visible per viewport.
- Text glow only on hover/focus of interactive labels; never on body copy.
- Glow color must match the adjacent UI accent (see the `glow-system` skill).

## Check before finishing

- [ ] `prefers-reduced-motion: reduce` disables loops and replaces reveals with a simple fade or no animation.
- [ ] No layout-shifting animation; no content hidden forever if JS fails.
- [ ] Hover, focus-visible, active, and disabled states all have distinct feedback.
- [ ] Motion does not obscure or delay CTAs.
- [ ] Demo/sample data is labeled as such (no fabricated live odds or accuracy claims).

Read `references/motion-tokens.md` for exact durations, easings, and code patterns.
