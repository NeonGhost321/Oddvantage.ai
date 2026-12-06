# Animation system

## Verified implementation

- Dependency: `motion@14.14.0`, imported as `motion/react`. Compatible with React 19 and the current Vite build.
- Existing landing motion retained: `Reveal`, `Splash`, `PredictionBoard`, `Counter`, `usePointerGlow`, ambient/marquee/card CSS.
- New primitives in `src/motion/`:
  - `presets.ts` — shared durations/easings, fade/page variants, directional variants, stagger, card/button feedback, modal variants.
  - `PageTransition.tsx` — keyed `AnimatePresence` wrapper.
  - `DirectionalTransition.tsx` — direction-aware page wrapper.
  - `Stagger.tsx` / `StaggerItem.tsx` — list/grid stagger used by all populated content surfaces.
  - `InteractiveCard.tsx` — hover lift, tap feedback, glass-card tone support.
  - `Pressable.tsx` — button hover/tap feedback.
  - `ModalTransition.tsx` — backdrop/dialog transition with Escape and backdrop close.
- `src/motion/index.ts` is the single barrel for motion imports.
- The latest state/color/APK fixes did not change the motion primitives.

## Design principles

1. Motion communicates hierarchy, direction, and feedback; it never conceals missing data.
2. One entrance language across surfaces; no competing reveal styles.
3. Prefer `transform`/`opacity`/`filter`; avoid layout-triggering properties.
4. Interactive feedback 140–200ms; entrances 320ms; ambient loops 20–50s.
5. One dominant glow hue per viewport; never behind body copy.
6. `prefers-reduced-motion` disables loops and replaces movement with fades.
7. Android WebView optimization: 28px transition offsets, no large blurred surfaces animated per frame, `will-change` avoided except existing small hover targets.

## Directional contract

| Gesture | Destination | Incoming | Outgoing |
|---|---|---|---|
| UP | Now Playing | rises from below | exits upward |
| DOWN | Weather | drops from above | exits downward |
| LEFT | Browser | enters from right | exits left |
| RIGHT | Messages | enters from left | exits right |
| HOLD | AVIS modal | popup, collapsed dock only | — |

Explicit menu links use the shortest forward/backward index direction. Same-destination taps do not animate.

## Reduced motion

- JS primitives call `useReducedMotion()` and switch to opacity-only variants.
- `ModalTransition`, `Stagger`, `InteractiveCard`, `Pressable`, and `DirectionalTransition` all have reduced-motion paths.
- `global.css` retains the blanket CSS rule for animations/transitions and hides the pointer glow/splash for reduced-motion users.

## Verification gate

| Check | Result |
|---|---|
| `bun run check` | PASS |
| `bun run build` | PASS — 487 modules |
| Motion primitives present in bundle | PASS — bundle strings include navigation and modal primitives |
| Reduced-motion code paths | PASS — source inspection |
| Final rebuild after state/color/APK fixes | PASS — check, build, APK alignment, v1/v2/v3 signatures |
| Rebuild after live-test tooling additions | PASS — frozen lockfile, check, build, APK verified |
| On-device animation smoothness and reduced-motion spot-check | ⏳ Install link is live; manual device check still needed |
