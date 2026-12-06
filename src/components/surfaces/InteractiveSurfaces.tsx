import { useMemo, useState, type ChangeEvent, type ReactNode } from "react"
import { Chip, GlassCard } from "../ui"
import { Pressable, Stagger, StaggerItem } from "../../motion"
import { fixtures, type Fixture, type Sport } from "../../data/sample"
import { availableSports, type AIProvider, usePreferences } from "../../state/Preferences"
import { useNavigation } from "../../navigation/NavigationProvider"
import { getDestination } from "../../navigation/registry"
import { ArrowRight, Mail } from "../Icons"

const allFixtures: { sport: Sport; fixture: Fixture }[] = Object.entries(fixtures).flatMap(([sport, list]) =>
  list.map((fixture) => ({ sport: sport as Sport, fixture })),
)

type HeaderProps = {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  chips?: string[]
}

function SurfaceHeader({ id, eyebrow, title, subtitle, chips }: HeaderProps) {
  const destination = getDestination(id)
  const Icon = destination.icon
  return (
    <StaggerItem className="content-header">
      <div className="content-header__icon"><Icon size={26} /></div>
      <div>
        <div className="content-header__eyebrow">{eyebrow}</div>
        <h1 id="content-title">{title}</h1>
        <p>{subtitle}</p>
        {chips && <div className="content-header__chips">{chips.map((chip) => <Chip key={chip} tone="sky">{chip}</Chip>)}</div>}
      </div>
    </StaggerItem>
  )
}

function ModuleShell({ header, children }: { header: HeaderProps; children: ReactNode }) {
  return (
    <section className="content-surface" aria-labelledby="content-title">
      <div className="container content-surface__inner">
        <Stagger>
          <SurfaceHeader {...header} />
          {children}
        </Stagger>
      </div>
    </section>
  )
}

function DemoNote({ text = "Illustrative sample data only — not live odds, not a real model output, and not a guarantee of any outcome." }: { text?: string }) {
  return <StaggerItem className="content-block"><div className="content-note content-note--demo" role="note"><strong>Demo data</strong><p>{text}</p></div></StaggerItem>
}

function LinkTiles({ items }: { items: { label: string; to: string; body: string }[] }) {
  const { navigate } = useNavigation()
  return (
    <StaggerItem className="content-block">
      <div className="content-grid content-grid--2">
        {items.map((item) => (
          <GlassCard key={item.to} tone="default" className="content-card content-card--link">
            <button type="button" onClick={() => navigate(item.to)}>
              <strong>{item.label}</strong>
              <ArrowRight size={16} />
            </button>
            <p>{item.body}</p>
          </GlassCard>
        ))}
      </div>
    </StaggerItem>
  )
}

function FixtureRow({ fixture, sport, showSport = false }: { fixture: Fixture; sport?: Sport; showSport?: boolean }) {
  const { preferences, togglePick } = usePreferences()
  const picked = preferences.picks.includes(fixture.id)
  return (
    <div className="fixture-row">
      <div className="fixture-row__main">
        <span className="fixture-row__league">{fixture.league}</span>
        <div className="fixture-row__teams">
          <strong>{fixture.home} <span>vs</span> {fixture.away}</strong>
          <small>{showSport && sport ? `${sport} · ` : ""}{fixture.time} · {fixture.signal} · {fixture.confidence}% sample confidence</small>
        </div>
      </div>
      <div className="fixture-row__side">
        <Chip tone="lime">{fixture.edge} edge</Chip>
        <button type="button" className={`fixture-row__pick${picked ? " is-picked" : ""}`} onClick={() => togglePick(fixture.id)}>
          {picked ? "Remove" : "Add to slip"}
        </button>
      </div>
    </div>
  )
}

function BrowserSurface() {
  const [search, setSearch] = useState("")
  const [sport, setSport] = useState<"All sports" | Sport>("All sports")
  const [windowTab, setWindowTab] = useState<"today" | "upcoming">("today")

  const rows = useMemo(() => allFixtures.filter(({ fixture, sport: fixtureSport }) => {
    if (sport !== "All sports" && fixtureSport !== sport) return false
    const hour = Number(fixture.time.split(":")[0])
    const inWindow = windowTab === "today" ? hour >= 6 : hour < 6
    if (!inWindow) return false
    const query = search.trim().toLowerCase()
    return !query || `${fixture.home} ${fixture.away} ${fixture.league} ${fixtureSport}`.toLowerCase().includes(query)
  }), [search, sport, windowTab])

  return (
    <ModuleShell header={{ id: "browser", eyebrow: "Browse", title: "Browser", subtitle: "Sports, competitions and fixtures across the illustrative dataset. Search a team, player, competition or venue.", chips: ["Search fixtures", "All sports", "Sample data"] }}>
      <DemoNote />
      <StaggerItem className="content-block">
        <div className="surface-toolbar">
          <label className="surface-search">
            <span className="sr-only">Search fixtures</span>
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a team, player, competition or venue" />
            {search && <button type="button" onClick={() => setSearch("")}>Clear search</button>}
          </label>
          <div className="surface-tabs" role="tablist" aria-label="Window">
            {(["today", "upcoming"] as const).map((tab) => (
              <button key={tab} type="button" role="tab" aria-selected={windowTab === tab} onClick={() => setWindowTab(tab)}>{tab === "today" ? "Today" : "Upcoming"}</button>
            ))}
          </div>
        </div>
        <div className="surface-filters">
          {(["All sports", ...availableSports] as ("All sports" | Sport)[]).map((item) => (
            <button key={item} type="button" className={`surface-filter${sport === item ? " is-active" : ""}`} onClick={() => setSport(item)}>{item === "All sports" ? "All sports" : item}</button>
          ))}
        </div>
        <p className="surface-helper">Fixture windows are derived from the sample kickoff times. No live dates or venues are connected.</p>
      </StaggerItem>
      <StaggerItem className="content-block">
        {rows.length === 0 ? (
          <GlassCard className="content-card">
            <h3>No fixtures found</h3>
            <p>Nothing matches that search or filter combination in the seeded dataset. Try a different sport or window.</p>
            <Pressable size="sm" onClick={() => { setSearch(""); setSport("All sports"); setWindowTab("today") }}>Reset filters</Pressable>
          </GlassCard>
        ) : (
          <div className="fixture-list">{rows.map(({ fixture, sport: fixtureSport }) => <FixtureRow key={fixture.id} fixture={fixture} sport={fixtureSport} showSport />)}</div>
        )}
      </StaggerItem>
    </ModuleShell>
  )
}

function FeedsSurface() {
  const { preferences } = usePreferences()
  const rows = useMemo(() => {
    const allowed = preferences.riskAppetite === "conservative"
      ? ["Strong"]
      : preferences.riskAppetite === "balanced"
        ? ["Strong", "Moderate"]
        : ["Strong", "Moderate", "Watch"]
    return allFixtures.filter(({ fixture }) => allowed.includes(fixture.signal)).sort((a, b) => b.fixture.confidence - a.fixture.confidence)
  }, [preferences.riskAppetite])

  return (
    <ModuleShell header={{ id: "feeds", eyebrow: "Curation desk", title: "Feeds", subtitle: "Highest-agreement selections across every sport today. Ranked by tier, then by edge. Estimate only.", chips: ["Curation desk", "Risk-aware", "Sample data"] }}>
      <DemoNote text="The reference desk uses seeded demo data. This surface shows the existing illustrative fixture set, filtered by your on-device risk appetite." />
      <StaggerItem className="content-block">
        <div className="content-note content-note--info" role="note"><strong>How tiers read</strong><p>Tiers describe how strongly the inputs agree, never how certain an outcome is. Conservative shows Strong signals, Balanced adds Moderate, Exploratory includes Watch.</p></div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="fixture-list">{rows.map(({ fixture, sport }) => <FixtureRow key={fixture.id} fixture={fixture} sport={sport} showSport />)}</div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <p className="surface-helper">Refresh fixtures is unavailable: no provider is connected, so there is nothing honest to refresh.</p>
      </StaggerItem>
    </ModuleShell>
  )
}

function ResearchSurface() {
  const { preferences, setResearchDepth } = usePreferences()
  const { setAvisOpen, navigate } = useNavigation()
  const [fixtureId, setFixtureId] = useState(allFixtures[0].fixture.id)
  const selected = allFixtures.find(({ fixture }) => fixture.id === fixtureId) ?? allFixtures[0]

  return (
    <ModuleShell header={{ id: "research-gate", eyebrow: "AI Research Desk", title: "Research Gate", subtitle: "Model probability vs market price · research desk workflow. Structured research with uncertainty stated.", chips: ["Quick", "Balanced", "Deep", "Demo data"] }}>
      <DemoNote text="All values in this build are seeded demo data, not a live feed. No probability here should be read as a guaranteed outcome." />
      <StaggerItem className="content-block">
        <div className="surface-tabs" role="tablist" aria-label="Research depth">
          {(["quick", "balanced", "deep"] as const).map((depth) => (
            <button key={depth} type="button" role="tab" aria-selected={preferences.researchDepth === depth} onClick={() => setResearchDepth(depth)}>{depth === "quick" ? "Quick" : depth === "balanced" ? "Balanced" : "Deep"}</button>
          ))}
        </div>
        <p className="surface-helper">Depth is saved on this device. The reference modes are Quick, Balanced and Deep; no AI model is called here.</p>
      </StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard tone="sky" className="content-card">
          <label className="surface-select">
            <span>Fixture profile</span>
            <select value={fixtureId} onChange={(event) => setFixtureId(event.target.value)}>
              {allFixtures.map(({ fixture, sport }) => <option key={fixture.id} value={fixture.id}>{sport} · {fixture.home} vs {fixture.away}</option>)}
            </select>
          </label>
          <p className="surface-helper">{selected.sport} · {selected.fixture.league} · sample kickoff {selected.fixture.time} · {selected.fixture.signal} signal · {selected.fixture.edge} illustrative edge.</p>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="research-grid">
          <GlassCard className="content-card"><h3>Findings</h3><p>Strongest current read in the sample set: {selected.fixture.signal.toLowerCase()} signal with {selected.fixture.edge} edge. This is illustrative, not a live observation.</p></GlassCard>
          <GlassCard className="content-card"><h3>Considerations</h3><p>What supports it and what counters it. Team form, head-to-head, availability and market trend must be checked against a real provider before any decision.</p></GlassCard>
          <GlassCard className="content-card"><h3>Relevant data</h3><p>Sample confidence {selected.fixture.confidence}%. Coverage, freshness and source are unavailable in this build, so they are not shown as numbers.</p></GlassCard>
          <GlassCard className="content-card"><h3>Uncertainty / missing data</h3><p>Several inputs are incomplete for this fixture, which widens the error band on every probability shown. No provider response is substituted.</p></GlassCard>
          <GlassCard className="content-card"><h3>Suggested next step</h3><p>Open the explainability panel on a fixture to see factor weights behind the estimate, re-check confirmed lineups about an hour before start, then track market movement.</p></GlassCard>
          <GlassCard className="content-card"><h3>Source</h3><p>Composed locally from the existing illustrative dataset. No external model or live feed was called, and nothing here is a guarantee of an outcome.</p></GlassCard>
        </div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-actions">
          <Pressable size="sm" onClick={() => setAvisOpen(true)}>Ask with screenshot</Pressable>
          <Pressable size="sm" onClick={() => navigate("how-to-use")}>Read the guide</Pressable>
        </div>
        <p className="surface-helper">Ask with screenshot opens the AVIS popup. Uploading or answering needs an AI backend, which is not connected.</p>
      </StaggerItem>
    </ModuleShell>
  )
}

const weatherImpacts = [
  { title: "Dry", body: "Dry conditions expected — true pitch, no weather edge either way." },
  { title: "Light rain", body: "Light rain possible — slightly faster surface, low disruption." },
  { title: "Moderate wind", body: "Moderate wind — minor effect on crossing accuracy and goal-kicks." },
  { title: "Heavy rain", body: "Heavy rain likely — slick pitch favours quick passing sides; higher error rate." },
  { title: "Strong wind", body: "Strong wind — long balls and set-pieces less reliable; expect more direct play." },
]

function WeatherSurface() {
  const { setAvisOpen } = useNavigation()
  return (
    <ModuleShell header={{ id: "weather", eyebrow: "Match-day intelligence", title: "Weather", subtitle: "Match-day conditions and stadium travel intelligence.", chips: ["Demo data", "No provider", "Travel guidance"] }}>
      <DemoNote text="Live weather and traffic providers aren't connected yet — figures are demo data. This build shows no invented readings." />
      <StaggerItem className="content-block">
        <GlassCard tone="sky" className="content-card">
          <h3>Your area</h3>
          <p>Based on your current position. Location permission and geolocation are not connected in this WebView build.</p>
          <div className="weather-fields">
            {["Temperature", "Feels like", "Wind", "Gusts", "Humidity", "Pressure", "Visibility", "UV index"].map((field) => (
              <div key={field}><span>{field}</span><b>—</b><small>no provider</small></div>
            ))}
          </div>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-grid content-grid--3">
          {weatherImpacts.map((item) => <GlassCard key={item.title} className="content-card"><h3>{item.title}</h3><p>{item.body}</p></GlassCard>)}
        </div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard className="content-card">
          <h3>Stadium traffic · Transit</h3>
          <p>Reference guidance: arrive 45–60, 60–90 or 90+ minutes before kickoff depending on conditions. Approach roads, parking, turnstiles, recommended gate and nearest stations are shown when a traffic provider is connected.</p>
          <p className="surface-helper">Nearest stations running on time and delay estimates are provider outputs, not statements about this build.</p>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-actions"><Pressable size="sm" onClick={() => setAvisOpen(true)}>Ask AVIS about conditions</Pressable></div>
      </StaggerItem>
    </ModuleShell>
  )
}

function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (value: T) => void }) {
  return (
    <div className="pref-row">
      <span>{label}</span>
      <div className="surface-tabs" role="group" aria-label={label}>
        {options.map((option) => (
          <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}>{option.label}</button>
        ))}
      </div>
    </div>
  )
}

function SettingsSurface() {
  const { preferences, toggleSport, setOddsFormat, setResearchDepth, setRiskAppetite } = usePreferences()
  const { navigate } = useNavigation()
  return (
    <ModuleShell header={{ id: "settings", eyebrow: "Profile & settings", title: "Settings", subtitle: "Shape which tiers the desk surfaces first. All preferences are stored on this device only.", chips: ["Local only", "No account"] }}>
      <StaggerItem className="content-block">
        <GlassCard tone="lime" className="content-card">
          <h3>Favourite sports</h3>
          <p>Used to pre-filter the desk. All sports stay browsable.</p>
          <div className="surface-filters">
            {availableSports.map((sport) => (
              <button key={sport} type="button" className={`surface-filter${preferences.favouriteSports.includes(sport) ? " is-active" : ""}`} aria-pressed={preferences.favouriteSports.includes(sport)} onClick={() => toggleSport(sport)}>{sport}</button>
            ))}
          </div>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard className="content-card">
          <h3>Research depth & format</h3>
          <Segmented label="Odds format" value={preferences.oddsFormat} options={[{ value: "decimal", label: "Decimal" }, { value: "fractional", label: "Fractional" }]} onChange={setOddsFormat} />
          <Segmented label="Default depth" value={preferences.researchDepth} options={[{ value: "quick", label: "Quick" }, { value: "balanced", label: "Balanced" }, { value: "deep", label: "Deep" }]} onChange={setResearchDepth} />
          <Segmented label="Risk appetite" value={preferences.riskAppetite} options={[{ value: "conservative", label: "Conservative" }, { value: "balanced", label: "Balanced" }, { value: "exploratory", label: "Exploratory" }]} onChange={setRiskAppetite} />
          <p className="surface-helper">Odds format is a display preference only: no odds provider is connected, so no conversion is shown.</p>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-note content-note--info" role="note"><strong>On-device only</strong><p>This build stores nothing on a server and takes no money. Clearing WebView storage removes these preferences and your sample picks.</p></div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-actions">
          <Pressable size="sm" onClick={() => navigate("slip")}>Open Slip</Pressable>
          <Pressable size="sm" onClick={() => navigate("advanced-settings")}>Advanced Settings</Pressable>
        </div>
      </StaggerItem>
    </ModuleShell>
  )
}

function AdvancedSettingsSurface() {
  const { reset, setAIProvider, setAIBaseUrl, setAIEndpoint, setAIApiKey, setAIModelName, setAILocalModelPath } = usePreferences()
  const { preferences } = usePreferences()
  const [confirming, setConfirming] = useState(false)
  const [localFile, setLocalFile] = useState<File | null>(null)

  const handleLocalFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null
    setLocalFile(file)
    if (file) {
      setAILocalModelPath(file.name)
      setAIProvider("local")
    }
  }

  return (
    <ModuleShell header={{ id: "advanced-settings", eyebrow: "Profile", title: "Advanced Settings", subtitle: "Provider wiring, local data controls and offline AI model setup.", chips: ["Adapter", "Offline AI", "No credentials stored"] }}>
      <StaggerItem className="content-block">
        <GlassCard className="content-card">
          <h3>Data provider</h3>
          <p>Seeded demo dataset — not connected.</p>
          <p>Live provider (api-sports.io) — not connected. It needs a server-side key before it can serve data. Football, basketball, hockey, MMA, American football, baseball, AFL, rugby, volleyball, handball and formula-1 endpoints map onto this interface.</p>
          <p>Every screen reads through one adapter interface, so replacing the seeded provider does not require any screen changes.</p>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard tone="sky" className="content-card">
          <h3>Offline AI Model Setup</h3>
          <p>Configure an AI provider for AVIS Intelligence and research assistance. No model is connected in this build — these settings are stored on this device only and are applied when a real backend is specified.</p>
          <div className="surface-filters">
            {["none", "cloud", "local"].map((provider) => (
              <button
                key={provider}
                type="button"
                className={`ai-provider-chip${preferences.aiProvider === provider ? " is-active" : ""}`}
                aria-pressed={preferences.aiProvider === provider}
                onClick={() => setAIProvider(provider as AIProvider)}
              >
                {provider === "none" ? "None" : provider === "cloud" ? "Cloud (base URL)" : "Local (file)"}
              </button>
            ))}
          </div>
          {preferences.aiProvider === "cloud" && (
            <div className="content-grid content-grid--1">
              <GlassCard className="content-card">
                <label className="surface-select"><span>Base URL</span><input type="url" placeholder="https://api.example.com/v1" value={preferences.aiBaseUrl} onChange={(e) => setAIBaseUrl(e.target.value)} /></label>
                <label className="surface-select"><span>Endpoint</span><input type="text" placeholder="/chat/completions" value={preferences.aiEndpoint} onChange={(e) => setAIEndpoint(e.target.value)} /></label>
                <label className="surface-select"><span>API Key</span><input type="password" placeholder="sk-..." value={preferences.aiApiKey} onChange={(e) => setAIApiKey(e.target.value)} /></label>
                <label className="surface-select"><span>Model name</span><input type="text" placeholder="gpt-4o-mini" value={preferences.aiModelName} onChange={(e) => setAIModelName(e.target.value)} /></label>
              </GlassCard>
            </div>
          )}
          {preferences.aiProvider === "local" && (
            <div className="content-grid content-grid--1">
              <GlassCard className="content-card">
                <label className="surface-select"><span>Model file (from device storage)</span><input type="file" accept=".gguf,.bin,.safetensors,.pt,.pth,.onnx" onChange={handleLocalFile} /></label>
                {localFile && <p className="surface-helper">Selected: {localFile.name} ({Math.round(localFile.size / 1024)} KB). Path stored locally only; no model is loaded or executed.</p>}
                <label className="surface-select"><span>Model name</span><input type="text" placeholder="llama-3.2-3b" value={preferences.aiModelName} onChange={(e) => setAIModelName(e.target.value)} /></label>
              </GlassCard>
            </div>
          )}
          <div className="content-note content-note--demo" role="note">
            <strong>Honest by design</strong>
            <p>API keys and model paths are stored in this WebView's local storage only. No model is downloaded, loaded or executed here. AVIS Intelligence and research features remain unavailable until a real AI backend is specified and connected.</p>
          </div>
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard tone="amber" className="content-card">
          <h3>Reset everything</h3>
          <p>Clears preferences, AI model settings, the betslip and saved slips on this device. No account or server data is involved.</p>
          {confirming ? (
            <div className="content-actions">
              <Pressable size="sm" variant="primary" onClick={() => { reset(); setConfirming(false) }}>Yes, reset</Pressable>
              <Pressable size="sm" onClick={() => setConfirming(false)}>Cancel</Pressable>
            </div>
          ) : (
            <div className="content-actions"><Pressable size="sm" onClick={() => setConfirming(true)}>Reset</Pressable></div>
          )}
        </GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-note content-note--demo" role="note"><strong>No credentials</strong><p>No API key, email or payment detail is requested or stored by this build beyond your locally saved AI configuration.</p></div>
      </StaggerItem>
    </ModuleShell>
  )
}

function SlipSurface() {
  const { preferences, clearPicks } = usePreferences()
  const { navigate } = useNavigation()
  const [analyzed, setAnalyzed] = useState(false)
  const picked = useMemo(() => allFixtures.filter(({ fixture }) => preferences.picks.includes(fixture.id)), [preferences.picks])
  const leagues = new Set(picked.map(({ fixture }) => fixture.league)).size
  const sports = new Set(picked.map(({ sport }) => sport)).size
  const average = picked.length ? Math.round(picked.reduce((sum, { fixture }) => sum + fixture.confidence, 0) / picked.length) : 0

  return (
    <ModuleShell header={{ id: "slip", eyebrow: "Profile", title: "Slip", subtitle: "Add selections from any fixture to analyze them together. No stakes, no account, no payment.", chips: ["On-device", "Shared risk", "Estimate only"] }}>
      <DemoNote text="Shared risks, how your picks interact, and overall uncertainty are computed from the illustrative sample set only." />
      <StaggerItem className="content-block">
        {picked.length === 0 ? (
          <GlassCard className="content-card"><h3>Add selections from any match to analyze them together.</h3><p>Use Browser or Feeds to add a sample fixture to this slip.</p></GlassCard>
        ) : (
          <div className="fixture-list">{picked.map(({ fixture, sport }) => <FixtureRow key={fixture.id} fixture={fixture} sport={sport} showSport />)}</div>
        )}
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-actions">
          <Pressable size="sm" variant="primary" onClick={() => setAnalyzed(true)}>Analyze selections</Pressable>
          <Pressable size="sm" onClick={() => { clearPicks(); setAnalyzed(false) }}>Clear slip</Pressable>
        </div>
      </StaggerItem>
      {analyzed && (
        <StaggerItem className="content-block">
          <GlassCard tone="sky" className="content-card">
            <h3>Sample analysis</h3>
            <div className="content-stats">
              <div className="content-stat"><b>{picked.length}</b><span>Legs</span></div>
              <div className="content-stat"><b>{leagues}</b><span>Leagues</span><small>Concentration check</small></div>
              <div className="content-stat"><b>{sports}</b><span>Sports</span><small>Diversification check</small></div>
              <div className="content-stat"><b>{average || "—"}{average ? "%" : ""}</b><span>Avg. sample confidence</span><small>Illustrative only</small></div>
            </div>
            <p className="surface-helper">Shared risk factors: multiple legs from the same league or sport increase correlation. Confidence values are seeded sample figures, not verified probabilities.</p>
          </GlassCard>
        </StaggerItem>
      )}
      <StaggerItem className="content-block">
        <div className="content-actions">
          <Pressable size="sm" onClick={() => navigate("browser")}>Browser</Pressable>
          <Pressable size="sm" onClick={() => navigate("feeds")}>Feeds</Pressable>
        </div>
      </StaggerItem>
    </ModuleShell>
  )
}

function AvisSurface() {
  const { setAvisOpen, navigate } = useNavigation()
  return (
    <ModuleShell header={{ id: "avis-intelligence", eyebrow: "AI assistant", title: "AVIS Intelligence", subtitle: "Conversational sports research, match analysis and platform guidance, integrated into the app experience.", chips: ["Hold to open", "No model connected"] }}>
      <DemoNote text="AVIS cannot answer here: no AI model, account or live sports feed is connected. The popup and hold gesture are active so the interaction can be tested." />
      <StaggerItem className="content-block">
        <div className="content-grid content-grid--2">
          {[
            { title: "Sports research assistance", body: "Ask about a fixture, compare two sides, explain a selection or summarise availability." },
            { title: "Match analysis", body: "Factor-level detail, head-to-head splits and structured uncertainty notes." },
            { title: "Platform navigation", body: "Ask where a module lives or how to complete a workflow." },
            { title: "Ask with screenshot", body: "Reference feature for image-based questions; upload needs an AI backend." },
          ].map((item) => <GlassCard key={item.title} className="content-card"><h3>{item.title}</h3><p>{item.body}</p></GlassCard>)}
        </div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-note content-note--info" role="note"><strong>Scroll down until the navbar shrinks, then press and hold it to chat or upload screenshots.</strong><p>Long-press only activates while the navbar is collapsed, preventing accidental opening during scrolling or nested controls.</p></div>
      </StaggerItem>
      <StaggerItem className="content-block">
        <div className="content-actions">
          <Pressable size="sm" variant="primary" onClick={() => setAvisOpen(true)}>Open AVIS popup</Pressable>
          <Pressable size="sm" onClick={() => navigate("research-gate")}>Research Gate</Pressable>
        </div>
      </StaggerItem>
    </ModuleShell>
  )
}

function MessagesSurface() {
  const { navigate } = useNavigation()
  return (
    <ModuleShell header={{ id: "messages", eyebrow: "Inbox", title: "Messages", subtitle: "A destination for assistant and desk conversations.", chips: ["Unavailable", "No messaging backend"] }}>
      <StaggerItem className="content-block"><div className="content-note content-note--demo" role="note"><strong>Inbox unavailable</strong><p>No messaging service or account is connected. No conversations are shown because none exist.</p></div></StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard className="content-card"><h3>Need to reach the team?</h3><p>Use Support for the FAQ and email address, or open AVIS when a model backend is available.</p></GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block"><div className="content-actions"><Pressable size="sm" onClick={() => navigate("support")}>Open Support</Pressable><Pressable size="sm" onClick={() => navigate("avis-intelligence")}>AVIS Intelligence</Pressable></div></StaggerItem>
    </ModuleShell>
  )
}

function NewsSurface() {
  const { navigate } = useNavigation()
  return (
    <ModuleShell header={{ id: "news", eyebrow: "Newsroom", title: "News", subtitle: "Sports news and team-news context for research.", chips: ["Unavailable", "No public feed"] }}>
      <DemoNote text="In the reference product, news comes from public sports feeds. No feed is connected in this build, so no headlines are shown." />
      <StaggerItem className="content-block">
        <GlassCard className="content-card"><h3>What belongs here when connected</h3><p>Team news, injury updates, player information and published timestamps, each linked to its source. Availability changes shift the projection most, so re-check confirmed lineups about an hour before start.</p></GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block"><div className="content-actions"><Pressable size="sm" onClick={() => navigate("research-gate")}>Open Research Gate</Pressable></div></StaggerItem>
    </ModuleShell>
  )
}

function NowPlayingSurface() {
  const { navigate } = useNavigation()
  return (
    <ModuleShell header={{ id: "now-playing", eyebrow: "Media", title: "Now Playing", subtitle: "A media discovery destination reached by swiping UP.", chips: ["Unavailable", "No media source"] }}>
      <StaggerItem className="content-block"><div className="content-note content-note--demo" role="note"><strong>No media source connected</strong><p>No tracks, audio visualisation or media cards are shown. The swipe-up navigation and directional transition are active and testable.</p></div></StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard className="content-card"><h3>Planned media language</h3><p>Now Playing transitions, audio visualisation, animated media cards and smooth content discovery remain part of the design identity; none is populated until a real media source is specified.</p></GlassCard>
      </StaggerItem>
      <StaggerItem className="content-block"><div className="content-actions"><Pressable size="sm" onClick={() => navigate("weather")}>Swipe-down target: Weather</Pressable></div></StaggerItem>
    </ModuleShell>
  )
}

function ProfileSurface() {
  const { preferences } = usePreferences()
  return (
    <ModuleShell header={{ id: "profile", eyebrow: "Profile & settings", title: "Profile", subtitle: "No account, no payment, no stakes. Research defaults and selections live on this device.", chips: ["Local only", "5 subpages"] }}>
      <StaggerItem className="content-block">
        <div className="content-stats">
          <div className="content-stat"><b>{preferences.favouriteSports.length}</b><span>Favourite sports</span></div>
          <div className="content-stat"><b>{preferences.researchDepth}</b><span>Default depth</span></div>
          <div className="content-stat"><b>{preferences.picks.length}</b><span>Sample picks</span></div>
        </div>
      </StaggerItem>
      <LinkTiles items={[
        { label: "Settings", to: "settings", body: "Favourite sports, odds format, research depth and risk appetite." },
        { label: "Account Info", to: "account-info", body: "Why there is no account, payment or credential in this build." },
        { label: "Advanced Settings", to: "advanced-settings", body: "Provider wiring and local reset controls." },
        { label: "Slip", to: "slip", body: "Selections from the sample set and illustrative shared-risk analysis." },
        { label: "Progression X Level", to: "progression-x-level", body: "Progression status, honestly unavailable until specified." },
      ]} />
      <StaggerItem className="content-block"><div className="content-note content-note--demo" role="note"><strong>Seeded demo dataset</strong><p>Realistic fixtures, markets and model inputs generated locally. Clearly labelled everywhere.</p></div></StaggerItem>
    </ModuleShell>
  )
}

function ProgressionSurface() {
  return (
    <ModuleShell header={{ id: "progression-x-level", eyebrow: "Profile", title: "Progression X Level", subtitle: "Progression intelligence is not part of the connected build.", chips: ["Unavailable", "No progression model"] }}>
      <StaggerItem className="content-block"><div className="content-note content-note--demo" role="note"><strong>No progression data connected</strong><p>No level, points, badges or history are shown. Nothing is invented where a real progression model has not been specified.</p></div></StaggerItem>
      <StaggerItem className="content-block">
        <GlassCard className="content-card"><h3>What would be required</h3><p>A defined progression model, a source of historical events and a persistence layer. Until then this surface stays honest rather than displaying sample levels.</p></GlassCard>
      </StaggerItem>
    </ModuleShell>
  )
}

function MoreSurface() {
  return (
    <ModuleShell header={{ id: "more", eyebrow: "More", title: "More", subtitle: "Help, background and the complete platform guide.", chips: ["5 destinations"] }}>
      <LinkTiles items={[
        { label: "Support", to: "support", body: "Quick answers and support@oddvantage.app." },
        { label: "FAQs", to: "faqs", body: "Estimates, demo data, tiers, assistant and responsible use." },
        { label: "About", to: "about", body: "Mission, data provenance and confidence tiers." },
        { label: "What Is ODD-Vantage", to: "what-is-odd-vantage", body: "What the platform is — and what it is not." },
        { label: "How to Use", to: "how-to-use", body: "The complete ten-topic guide to the platform." },
      ]} />
      <StaggerItem className="content-block"><div className="content-note content-note--info" role="note"><strong><Mail size={14} /> Contact</strong><p>support@oddvantage.app · 18+ · Research and estimates only, never guaranteed outcomes.</p></div></StaggerItem>
    </ModuleShell>
  )
}

const moduleViews: Record<string, () => ReactNode> = {
  messages: MessagesSurface,
  profile: ProfileSurface,
  weather: WeatherSurface,
  news: NewsSurface,
  "now-playing": NowPlayingSurface,
  "research-gate": ResearchSurface,
  "avis-intelligence": AvisSurface,
  browser: BrowserSurface,
  feeds: FeedsSurface,
  more: MoreSurface,
  settings: SettingsSurface,
  "advanced-settings": AdvancedSettingsSurface,
  slip: SlipSurface,
  "progression-x-level": ProgressionSurface,
}

export function ModuleView({ id }: { id: string }) {
  const View = moduleViews[id]
  return View ? <View /> : null
}

export function hasModuleView(id: string) {
  return Boolean(moduleViews[id])
}
