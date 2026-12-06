# Page & surface inventory

## Current app after Phase 01

The app has one shell (`src/App.tsx`) with a keyed active surface. There is no external router; navigation state is held by `NavigationProvider`.

### Home — implemented

`src/components/LandingHome.tsx` preserves the original landing page exactly in structure:

| Section id | Component | Purpose |
|---|---|---|
| splash | `Splash.tsx` | One-session branded ODD/Vantage intro |
| top / hero | `Hero.tsx` | Headline, CTAs, sample research card, sports marquee |
| about | `Features.tsx` | “An edge. Not a guess.” feature cards |
| how | `HowItWorks.tsx` | Three-step guide |
| signals | `PredictionBoard.tsx` | Sample model-vs-market board with session-persisted tabs |
| team/testimonials | `SocialProof.tsx` | Team and user quotes |
| support | `SocialProof.tsx` | Support bot / help centre cards |
| newsletter | `EarlyAccess.tsx` | Preview-only weekly picks signup |
| footer | `Footer.tsx` | Links, disclaimer |

Shared components: `Ambient`, `Nav`, `Logo`, `Reveal`, `Counter`, `Icons`, `SportsMarquee`, plus legacy unused but token-corrected `Ticker` and `Proof`.

## Advantage primary destinations

Non-Home destinations are routed by `src/content/SurfaceRouter.tsx`: interactive modules use `InteractiveSurfaces.tsx`, editorial pages use the `ContentSurface` renderer and `contentPages` copy map, and `ReservedSurface` remains only as an unknown-id fallback.

| Destination | Status | Notes |
|---|---|---|
| Home | Implemented | Preserved landing surface |
| Messages | Populated | Gesture target: RIGHT; honest inbox-unavailable state and Support links |
| Profile | Populated | On-device preference stats and links to all five Profile subpages |
| Weather | Populated | Gesture target: DOWN; reference copy, no invented readings |
| News | Populated | Honest feed-unavailable state and reference context |
| Now Playing | Populated | Gesture target: UP; honest media-unavailable state |
| Research Gate | Populated | Quick/Balanced/Deep depth, fixture profile, structured read, uncertainty |
| AVIS Intelligence | Populated | Assistant capability page plus hold popup; no model connected |
| Browser | Populated | Gesture target: LEFT; working search, sport filter and fixture windows |
| Feeds | Populated | Curation-desk view filtered by on-device risk appetite |
| More | Populated | More submenu hub with quick access from the compact dock |

### Profile submenu (populated)

Settings · Account Info · Advanced Settings · Slip · Progression X Level

### More submenu (populated)

Support · FAQs · About · What Is ODD-Vantage · How to Use

### Content system

- `src/content/types.ts` — block model for editorial surfaces.
- `src/content/pages.ts` — reference-derived copy for How to Use, About, What Is ODD-Vantage, Support, FAQs and Account Info.
- `src/content/ContentSurface.tsx` — shared renderer using existing glass cards, chips and motion primitives.
- `src/state/Preferences.tsx` — local-only preferences and sample picks; no account or server.

## Reference app

The extracted reference declares `/`, `/landing`, `/home`, `/browse`, `/news`, `/live`, `/research`, `/history`, `/profile`, `/match/$eventId`, `/about`, `/how-to-use`, `/disclaimer`, `/auth`, `/support`, `/status`. Its dock exposes only Feed/Home/Research and has no swipe gestures. No explicit “six outstanding pages” list was found in the reference.

## Live-test download surface

`android/download.html` is a standalone install page, not a navigation destination. `android/serve_apk.py` exposes only the page, the APK and a health check. `bun run expose:apk` adds a temporary public localtunnel URL for browser-based installation and live QA.

## Navigation policy

- Preserve existing landing anchors and sample-board behaviour.
- The selected prediction-board sport is retained for the current WebView session via `sessionStorage`.
- New destinations are navigation targets; each has real, reference-derived content or an explicitly unavailable state.
- Future live data, auth, or AI claims must be explicitly connected before appearing in the UI.
- The six additional page specifications are not supplied and were not invented; the registry can accept them without duplication.
