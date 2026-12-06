---
name: Landing Audit
description: Audit the Odd Vantage landing page for animation quality, accessibility, honesty of claims, performance, and conversion clarity before shipping.
---

# Landing Audit

Run this skill when the landing page is changed or before a build is called done. Work through each section and report findings with file/line references.

## 1. Narrative & conversion

- One clear headline: what the product is and who it is for.
- Above-the-fold CTA is visible on 375px, 768px, and 1440px widths.
- Secondary CTA does not compete visually with the primary CTA.
- Each section answers one question; no duplicated value propositions.
- **Honesty:** any numbers shown (accuracy, odds, bankroll, users) are explicitly labeled as sample/illustrative unless backed by data in the repo. Never present demo data as live.

## 2. Motion

- Load `motion-design` skill and check its checklist.
- Reduced-motion path works with OS setting toggled.
- No animation blocks interaction or traps focus.
- Continuous loops are limited to ambient background/decorative elements.

## 3. Accessibility

- Semantic landmarks: `header`, `main`, `section` with `aria-labelledby`, `footer`.
- All interactive elements are real `<button>`/`<a>` with visible `:focus-visible` ring.
- Color contrast: body text ≥ 4.5:1; large headings ≥ 3:1.
- Decorative glow layers are `aria-hidden="true"`.
- Form inputs have labels; submission state is announced.
- Touch targets ≥ 40px.

## 4. Performance

- No layout-triggering animation properties.
- `will-change` only on a small number of elements.
- Images (if any) have explicit dimensions and lazy loading below the fold.
- Bundle stays lean; avoid adding animation libraries that duplicate `motion`.

## 5. Output format

```
PASS / FIX — <area>
<file:line> — <issue or confirmation>
```

Fix issues directly when they are small and unambiguous; ask before large design changes.
