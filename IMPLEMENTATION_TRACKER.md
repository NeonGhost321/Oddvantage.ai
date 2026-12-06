# Implementation tracker

Legend: ✅ verified · 🚧 in progress · ⏳ not started · ⛔ blocked

## Phase 01 — Foundation, design system & navigation

| Item | Status | Notes |
|---|---|---|
| Full repository audit | ✅ | Current app, extracted reference, design sites, build/APK checked |
| Report framework/architecture | ✅ | React 19 + Vite 8 SPA; no migration |
| Report routes/pages | ✅ | One route originally; reference has 16 routes |
| Report components | ✅ | Inventoried in `PAGE_INVENTORY.md` |
| Report database models | ✅ | None in current app; reference has unused auth schema only |
| Report API integrations | ✅ | None in current app; reference has optional unused xAI server fn |
| Report authentication | ✅ | None in current app; reference `/auth` is local-only |
| Report navigation implementation | ✅ | Marketing anchors originally; now app shell added |
| Report build/runtime status | ✅ | Typecheck + production build pass |
| Report Android packaging readiness | ✅ | Signed, aligned APK verified; asset path corrected |
| Create required status docs | ✅ | Six docs written/updated |
| Design tokens (single source) | ✅ | `src/styles/tokens.css` imported by `global.css`; no duplicate `:root` |
| Dark/light theme provider | ✅ | `data-theme`, localStorage, OS preference, early inline script |
| Reusable UI components | ✅ | `GlassCard`, `Chip`, `IconButton`, `ThemeToggle` |
| Motion compatibility verification | ✅ | `motion@14.14.0`, React 19 compatible, build passes |
| Reusable animation primitives | ✅ | `PageTransition`, `DirectionalTransition`, `Stagger`, `InteractiveCard`, `Pressable`, `ModalTransition`, presets |
| Navigation registry/state | ✅ | 21 destination ids, submenus, history, direction, scroll offsets |
| Expanded/collapsed navbar | ✅ | `AdvantageDock` compact pill and expanded grid |
| Directional gestures | ✅ | Pointer events for up/down/left/right with 48px threshold |
| Long-press detection | ✅ | 450ms, collapsed state only, cancels on movement |
| AVIS AI popup | ✅ | `ModalTransition` shell with explicit no-backend note |
| Android back bridge | ✅ | Native flag + JS `handleBack()` + WebView history fallback |
| State preservation | ✅ | Theme, dock/menu state, history, per-destination scroll, prediction-board tab |
| Theme-aware live component colors | ✅ | PredictionBoard/Ticker use shared tokens; stale dark-only values removed |
| Rebuild + verify APK | ✅ | v1/v2/v3 signatures pass; `assets/www/index.html` present |
| APK alignment before signing | ✅ | `android/align_apk.py` self-verifies 4-byte stored-entry alignment |
| Dependency lockfile verified | ✅ | `bun install --frozen-lockfile`, no changes |
| Automated QA pass | ✅ | Typecheck, build, APK alignment, signature, bundle/dex string checks |
| Live APK install page + server | ✅ | `android/download.html`, `android/serve_apk.py`, correct APK MIME type |
| Public tunnel helper | ✅ | `android/tunnel.mjs` + `android/keep_exposed.sh` auto-restart; public URL verified |
| On-device manual QA | ⏳ | Browser install link is live; gesture/back/theme spot-check still needed |

## Phase 02 — Live-reference content population

| Item | Status | Notes |
|---|---|---|
| Visit live Lovable app | ✅ | `https://oddvantage.lovable.app` fetched; route bundles downloaded and parsed |
| Extract genuine reference copy | ✅ | How to Use, About, Support, Research, Weather, Live, Status, Profile, Disclaimer, Browse, Landing |
| Reusable content surface system | ✅ | `ContentSurface`, typed blocks, shared glass/motion primitives |
| Complete ten-topic How to Use | ✅ | Platform, navigation, modules, Research Gate, intelligence, predictions, selections, history, risk, effective use |
| Populate More subpages | ✅ | Support, FAQs, About, What Is ODD-Vantage, How to Use |
| Populate Profile subpages | ✅ | Settings, Account Info, Advanced Settings, Slip, Progression X Level |
| Interactive Browser + Feeds | ✅ | Search, sport and window filters, risk-aware desk, add-to-slip from existing sample data |
| Interactive Research Gate | ✅ | Depth tabs, fixture profile, structured read, explicit uncertainty, no fake AI output |
| On-device preferences | ✅ | Favourite sports, format, depth, risk appetite and picks persisted locally |
| AVIS popup + page | ✅ | Reference guidance and honest no-model state; hold gesture unchanged |
| Gestures / dock / back preserved | ✅ | Navigation shell untouched apart from surface routing |
| Typecheck + production build | ✅ | `bun run check`, `bun run build`; 487 modules |
| Rebuild + verify APK | ✅ | v1/v2/v3 true; web bundle contains the new copy |
| Six additional page specifications | ⏳ | Not supplied; nothing invented |

## Deferred / do not invent

- Six additional page specifications from the project owner.
- No backend, database, auth provider, live odds, live news, weather, traffic, media or generated AI answers.
- No TanStack migration.
