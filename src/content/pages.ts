import type { ContentPage } from "./types"

const buildNote = {
  title: "Unconnected in this build",
  text: "This Android build has no live sports feed, odds provider, account, payment or AI model connected. Values labelled demo are illustrative only.",
}

/**
 * Copy is adapted from the live ODD-Vantage reference at https://oddvantage.lovable.app
 * and the master execution prompt. It is presented as guidance, never as live status.
 */
export const contentPages: Record<string, ContentPage> = {
  "how-to-use": {
    eyebrow: "Platform guide",
    title: "How to Use",
    subtitle: "A complete guide to researching a fixture, reading the intelligence, managing selections and staying honest about uncertainty.",
    chips: ["Guide", "Research", "Responsible use"],
    blocks: [
      { kind: "lead", text: "ODD-Vantage is a research and analysis tool. It produces probability estimates, not predictions of certain outcomes. Use it to compare a model's read with the market, then decide what to check next." },
      { kind: "note", tone: "demo", ...buildNote },

      { kind: "heading", text: "1. Understanding the platform" },
      { kind: "text", text: "ODD-Vantage helps fans research matches honestly. We compare our model's chance of each result with what bookmakers imply, and we always show the risks and missing data. The experience is built around transparent analytical outputs, not certainty." },
      { kind: "cards", columns: 3, items: [
        { title: "Research", body: "Fixture context, form, head-to-head, availability, news, market trend and model probability in one place.", tone: "lime" },
        { title: "Intelligence", body: "Tiered selections ranked by agreement and value gap, with the caveats kept visible.", tone: "sky" },
        { title: "Assistance", body: "AVIS answers research questions and helps you move through the app when a model backend is connected.", tone: "amber" },
      ] },
      { kind: "note", tone: "risk", title: "Research, not certainty", text: "No selection, tier or code is a guarantee. Terms like sure win, fixed or 100% are never used here, because they are not real." },

      { kind: "heading", text: "2. Navigating the interface" },
      { kind: "steps", items: [
        { title: "Use the dock", body: "Tap a destination to open it. The active destination is highlighted. Tap the handle to expand or collapse the dock." },
        { title: "Open nested pages", body: "Profile and More each open a submenu. Android Back closes a popup, then a submenu, then collapses the dock, then walks back through page history." },
        { title: "Use directional gestures", body: "Swipe UP for Now Playing, DOWN for Weather, LEFT for Browser and RIGHT for Messages. Transitions follow the direction of the gesture." },
        { title: "Hold for AVIS", body: "Scroll until the navbar shrinks, then press and hold it to chat or upload screenshots. Long-press only works while the navbar is collapsed." },
        { title: "Keep your place", body: "Theme, dock state, scroll positions and your on-device selections are preserved while you move between surfaces." },
      ] },

      { kind: "heading", text: "3. Understanding the available modules" },
      { kind: "cards", columns: 2, items: [
        { title: "Home", body: "The original ODD-Vantage landing experience with the illustrative prediction board." },
        { title: "Messages", body: "Inbox surface. No messaging backend is connected in this build; use Support to reach the team." },
        { title: "Profile", body: "Preferences, research defaults, on-device selections and progression information." },
        { title: "Weather", body: "Match-day conditions and stadium travel intelligence. No weather or traffic provider is connected here." },
        { title: "News", body: "Sports news surface. No public news feed is connected here." },
        { title: "Now Playing", body: "Media discovery surface. No media source is connected here." },
        { title: "Research Gate", body: "Quick, balanced and deep research workflows with an explicit uncertainty section." },
        { title: "AVIS Intelligence", body: "The integrated assistant surface; the hold gesture opens its popup when the dock is collapsed." },
        { title: "Browser", body: "Search the local illustrative fixture set by team, competition or venue." },
        { title: "Feeds", body: "A curated-desk view of the same clearly labelled sample fixtures." },
        { title: "More", body: "Support, FAQs, About, What Is ODD-Vantage and this guide." },
      ] },
      { kind: "actions", items: [
        { label: "Open Research Gate", to: "research-gate" },
        { label: "Browse fixtures", to: "browser" },
        { label: "Read the FAQs", to: "faqs" },
      ] },

      { kind: "heading", text: "4. Using Research Gate" },
      { kind: "text", text: "Ask about a fixture, compare two sides, explain a selection or summarise availability. Choose Quick for a fast read, Balanced for the default pass, or Deep for factor-level detail and head-to-head splits." },
      { kind: "list", items: [
        "Every answer is structured the same way: Findings, Considerations, Relevant data, Uncertainty / missing data and Suggested next step.",
        "Use “Ask with screenshot” when you want the assistant to read the image you have open; that requires an AI backend, which is not connected here.",
        "Research depth for this fixture is rated with an input-coverage note; several incomplete inputs widen the error band on every probability shown.",
        "No probability here should be read as a guaranteed outcome.",
      ] },
      { kind: "note", tone: "demo", title: "Demo research data", text: "All values in this build are seeded demo data, not a live feed. The reference research engine composes answers locally from its seeded dataset; this Android build does not call an external model." },

      { kind: "heading", text: "5. Interpreting sports intelligence" },
      { kind: "text", text: "Each pick shows our probability against the bookmaker's implied probability. A positive edge means the odds may be generous — not that the outcome will happen." },
      { kind: "list", items: [
        "Model probability: the estimate produced from the inputs currently available.",
        "Implied probability: the chance priced into the market odds.",
        "Edge: the gap between those two numbers, expressed in percentage points.",
        "Tier: how strongly the available inputs agree — never how certain an outcome is.",
        "Supporting context: team form, head-to-head records, injuries and team news, player information, market movement and match statistics.",
      ] },
      { kind: "tiers", items: [
        { tier: "Tier 1", title: "Strong agreement", body: "Strong agreement between model and data, tight uncertainty." },
        { tier: "Tier 2", title: "Solid edge", body: "Solid edge with a few open questions." },
        { tier: "Tier 3", title: "Value with variance", body: "Value gap present but higher variance." },
        { tier: "Tier 4", title: "Exploratory", body: "Interesting, not confident." },
      ] },

      { kind: "heading", text: "6. Understanding predictions" },
      { kind: "text", text: "Predictions here are estimates with stated uncertainty. They are not certain outcomes, and they should never be treated as such. Tier labels describe input agreement, not a probability of success." },
      { kind: "quote", text: "ODD-Vantage is a research and analysis tool. It produces probability estimates, not predictions of certain outcomes.", source: "ODD-Vantage disclaimer" },
      { kind: "actions", items: [{ label: "See the full responsible-use statement", to: "what-is-odd-vantage" }] },

      { kind: "heading", text: "7. Managing selections" },
      { kind: "text", text: "Add picks from any fixture to build a slip, then use Analyze on Profile to see shared risks between them. Your picks are stored only on this device; there are no stakes, no payments and no account." },
      { kind: "steps", items: [
        { title: "Find a fixture", body: "Use Browser search or the Feeds desk view. Every fixture here is clearly labelled illustrative sample data." },
        { title: "Add the pick", body: "Tap Add to slip. The selection appears in Profile → Slip with its illustrative edge and confidence." },
        { title: "Analyze together", body: "Open Slip and run Analyze to see concentration and shared-risk notes computed from the sample set only." },
        { title: "Remove or clear", body: "Remove one leg or clear the whole slip. Nothing is sent to a server." },
      ] },

      { kind: "heading", text: "8. Understanding historical performance" },
      { kind: "text", text: "No verified historical performance is connected in this build. Demo confidence and edge figures are illustrative and must not be read as a record of past accuracy." },
      { kind: "list", items: [
        "Check Data status in Research Gate to understand provenance, coverage and freshness concepts.",
        "Coverage is the share of model inputs a provider supplies for a sport; freshness is how long ago the last pass ran.",
        "Only treat a performance figure as real when a provider, timestamp and methodology are visible together.",
        "Do not infer accuracy from a demo confidence score.",
      ] },

      { kind: "heading", text: "9. Understanding risk and uncertainty" },
      { kind: "text", text: "Several inputs are incomplete for any fixture, which widens the error band on every probability shown. Availability changes shift the projection most, so re-check confirmed lineups about an hour before start." },
      { kind: "list", items: [
        "Track market movement until start time and re-run research if the line shifts.",
        "Choose a risk appetite in Settings: Conservative leans to tight uncertainty, Exploratory includes higher-variance research.",
        "Betting involves financial risk. Only ever stake what you can afford to lose, and set limits before you start.",
        "You must be of legal age in your jurisdiction and responsible for complying with local laws.",
      ] },
      { kind: "note", tone: "risk", title: "Missing data", text: "Uncertainty / missing data is a required part of every research read. If a section has no real source, it stays empty rather than being filled with an invented number." },

      { kind: "heading", text: "10. Using the platform effectively" },
      { kind: "steps", items: [
        { title: "Set your defaults", body: "Pick favourite sports, odds format, research depth and risk appetite in Settings. All are stored on this device only." },
        { title: "Filter, then research", body: "Narrow the fixture list, open the match context, then run the depth of research that matches the decision." },
        { title: "Refresh available data", body: "Use the refresh control on a surface where one exists. The reference guide says to tap the ODD logo to refresh; this build has no live provider to refresh from." },
        { title: "Keep motion comfortable", body: "The app follows your system reduced-motion setting and keeps navigation animations GPU-friendly." },
        { title: "Ask for help", body: "Use Support for FAQs and support@oddvantage.app, or hold the collapsed dock to open AVIS when an assistant backend is available." },
      ] },
      { kind: "actions", items: [
        { label: "Open Settings", to: "settings" },
        { label: "Contact Support", to: "support" },
        { label: "Open AVIS Intelligence", to: "avis-intelligence" },
      ] },
    ],
  },

  "what-is-odd-vantage": {
    eyebrow: "Definition",
    title: "What Is ODD-Vantage?",
    subtitle: "A research-driven sports intelligence experience built around transparent estimates and honest caveats.",
    chips: ["Research tool", "18+", "No guaranteed outcomes"],
    blocks: [
      { kind: "lead", text: "ODD-Vantage helps fans research matches honestly. We compare our model's chance of each result with what bookmakers imply, and we always show the risks and missing data." },
      { kind: "text", text: "The reference product describes itself as an AI sports prediction and research platform: model probability versus market price, research depth and data provenance for every fixture. This Android build preserves that identity and navigation shell, but does not connect the reference data or AI services." },
      { kind: "cards", columns: 2, items: [
        { title: "What it is", body: "A structured way to inspect fixtures, compare estimates with market prices, record selections and understand uncertainty.", tone: "lime" },
        { title: "What it is not", body: "Not a betting service, not an account or payment system, and not a source of guaranteed outcomes.", tone: "amber" },
      ] },
      { kind: "note", tone: "risk", title: "Responsible use", text: "ODD-Vantage is a research and analysis tool. It produces probability estimates, not predictions of certain outcomes. Betting involves financial risk. Only ever stake what you can afford to lose, and set limits before you start." },
      { kind: "text", text: "This build runs entirely on a clearly labelled illustrative dataset. No live sports feed, odds provider, account or payment is connected. You must be of legal age in your jurisdiction, and you are responsible for complying with your local laws." },
      { kind: "actions", items: [
        { label: "Read How to Use", to: "how-to-use" },
        { label: "Read the FAQs", to: "faqs" },
      ] },
    ],
  },

  about: {
    eyebrow: "About us",
    title: "About ODD-Vantage",
    subtitle: "Honest research, visible uncertainty and a clear separation between estimates and facts.",
    chips: ["Mission", "Confidence tiers", "Data provenance"],
    blocks: [
      { kind: "lead", text: "ODD-Vantage helps fans research matches honestly. We compare our model's chance of each result with what bookmakers imply, and we always show the risks and missing data." },
      { kind: "heading", text: "Our mission" },
      { kind: "text", text: "Make sports intelligence understandable: show the estimate, show the market, show the inputs and show what is missing. A researcher should be able to tell live, stale, offline and demo data apart at a glance." },
      { kind: "heading", text: "Where data comes from" },
      { kind: "text", text: "In the reference product, live fixtures come from API-Sports. When it's unavailable, sample matches are clearly labelled as demo data. News comes from public sports feeds. In this Android build, no provider is connected, so every displayed figure remains illustrative." },
      { kind: "note", tone: "demo", ...buildNote },
      { kind: "heading", text: "Confidence tiers" },
      { kind: "tiers", items: [
        { tier: "Tier 1", title: "Strong agreement", body: "Strong agreement between model and data, tight uncertainty." },
        { tier: "Tier 2", title: "Solid edge", body: "Solid edge with a few open questions." },
        { tier: "Tier 3", title: "Value with variance", body: "Value gap present but higher variance." },
        { tier: "Tier 4", title: "Exploratory", body: "Exploratory — interesting, not confident." },
      ] },
      { kind: "note", tone: "risk", title: "How tiers read", text: "Tiers describe how strongly the inputs agree, never how certain an outcome is." },
      { kind: "actions", items: [
        { label: "Back to Home", to: "home" },
        { label: "Read the guide", to: "how-to-use" },
      ] },
    ],
  },

  support: {
    eyebrow: "Help centre",
    title: "Support",
    subtitle: "Straight answers about the assistant, demo data and your sports preferences.",
    chips: ["support@oddvantage.app", "FAQs", "Responsible use"],
    blocks: [
      { kind: "lead", text: "Need a hand? Read the quick answers below, open the FAQs, or email the team directly." },
      { kind: "faq", items: [
        { question: "How do I open the assistant?", answer: "Scroll until the bottom bar shrinks, then press and hold it." },
        { question: "Why do I see 'demo data'?", answer: "The live sports feed is unavailable, so sample matches are shown and clearly labelled." },
        { question: "Are predictions guaranteed?", answer: "No. They are estimates with stated uncertainty. Only stake what you can afford to lose." },
        { question: "How do I change my sports?", answer: "Go to Profile and pick your favourite sports." },
      ] },
      { kind: "note", tone: "demo", title: "This build", text: "No live sports feed or AI assistant backend is connected here. The hold gesture opens the AVIS surface, but it cannot generate an answer until a real service is specified." },
      { kind: "actions", items: [
        { label: "Email us", href: "mailto:support@oddvantage.app" },
        { label: "Open all FAQs", to: "faqs" },
        { label: "Open Settings", to: "settings" },
      ] },
    ],
  },

  faqs: {
    eyebrow: "Help centre",
    title: "FAQs",
    subtitle: "The questions that matter most about research, estimates, data and responsible use.",
    chips: ["10 answers", "Demo data", "18+"],
    blocks: [
      { kind: "faq", items: [
        { question: "Is ODD-Vantage a betting service?", answer: "No. It is a research and analysis tool that produces probability estimates, not predictions of certain outcomes. No account, payment or stake is connected in this build." },
        { question: "Are predictions guaranteed?", answer: "No. They are estimates with stated uncertainty. Only stake what you can afford to lose." },
        { question: "Why do I see 'demo data'?", answer: "The live sports feed is unavailable, so sample matches are shown and clearly labelled." },
        { question: "How do I open the assistant?", answer: "Scroll until the bottom bar shrinks, then press and hold it. Long-press only activates when the navbar is collapsed." },
        { question: "How do I change my sports?", answer: "Go to Profile and pick your favourite sports. All sports stay browsable." },
        { question: "What does a positive edge mean?", answer: "Each pick shows our probability versus the bookmaker's implied probability. A positive edge means the odds may be generous — not that the outcome is certain." },
        { question: "How should I read confidence tiers?", answer: "Tiers describe how strongly the inputs agree, never how certain an outcome is. Tier 1 is strong agreement with tight uncertainty; Tier 4 is exploratory." },
        { question: "Can I trust historical performance shown here?", answer: "No verified performance history is connected. Demo confidence and edge figures are illustrative and are not a record of past accuracy." },
        { question: "What happens when data is missing?", answer: "Uncertainty widens. Research keeps a missing-data section instead of filling it with invented numbers." },
        { question: "How do I contact the team?", answer: "Email support@oddvantage.app or open the Support page from More." },
      ] },
      { kind: "note", tone: "risk", title: "Responsible use", text: "Betting involves financial risk. Only ever stake what you can afford to lose, and set limits before you start. You must be of legal age in your jurisdiction." },
      { kind: "actions", items: [{ label: "Email support", href: "mailto:support@oddvantage.app" }, { label: "Read How to Use", to: "how-to-use" }] },
    ],
  },

  "account-info": {
    eyebrow: "Profile",
    title: "Account Info",
    subtitle: "There is no account, payment or stake in this build.",
    chips: ["Local only", "No authentication", "18+"],
    blocks: [
      { kind: "lead", text: "This build stores nothing on a server and takes no money. It is a research surface for adults — every number is an estimate." },
      { kind: "cards", columns: 2, items: [
        { title: "No account", body: "No sign-in, email verification or identity provider is connected. No account details are shown because none exist." },
        { title: "No payment", body: "There is no wallet, deposit, withdrawal or stake. Selections are on-device notes only." },
        { title: "On-device data", body: "Favourite sports, research defaults, risk appetite and sample picks are saved in this WebView's local storage." },
        { title: "Your responsibility", body: "You must be of legal age in your jurisdiction and comply with your local laws." },
      ] },
      { kind: "note", tone: "info", title: "Reference behaviour", text: "The reference app includes an auth screen and provider sign-in options, but none is connected in this Android build. No credentials are requested here." },
      { kind: "actions", items: [{ label: "Open Settings", to: "settings" }, { label: "Reset local data", to: "advanced-settings" }] },
    ],
  },
}
