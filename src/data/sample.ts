export type Sport = "Football" | "Basketball" | "Tennis" | "Baseball"

export type Fixture = {
  id: string
  league: string
  home: string
  away: string
  time: string
  edge: string
  confidence: number
  signal: "Strong" | "Moderate" | "Watch"
  direction: "up" | "flat"
}

/** Illustrative UI data only — not live odds, not real model output. */
export const fixtures: Record<Sport, Fixture[]> = {
  Football: [
    { id: "f1", league: "PL", home: "Northbridge", away: "Kingsport", time: "19:45", edge: "+3.8%", confidence: 87, signal: "Strong", direction: "up" },
    { id: "f2", league: "UCL", home: "Vale Rovers", away: "Aster FC", time: "21:00", edge: "+2.1%", confidence: 74, signal: "Moderate", direction: "flat" },
    { id: "f3", league: "LL", home: "Real Aurora", away: "Atlético Sol", time: "20:00", edge: "+1.6%", confidence: 68, signal: "Watch", direction: "up" },
    { id: "f4", league: "BL", home: "Hafen SV", away: "Union Nord", time: "19:30", edge: "+2.9%", confidence: 79, signal: "Moderate", direction: "flat" },
  ],
  Basketball: [
    { id: "b1", league: "NBA", home: "Harbor City", away: "Golden State", time: "23:00", edge: "+4.2%", confidence: 91, signal: "Strong", direction: "up" },
    { id: "b2", league: "NBA", home: "Copper State", away: "Lake Union", time: "01:30", edge: "+2.4%", confidence: 76, signal: "Moderate", direction: "flat" },
    { id: "b3", league: "EL", home: "Baskonia", away: "Olympiakos", time: "20:30", edge: "+1.9%", confidence: 71, signal: "Watch", direction: "up" },
    { id: "b4", league: "NBA", home: "River Kings", away: "Metro Stars", time: "00:00", edge: "+3.1%", confidence: 82, signal: "Strong", direction: "flat" },
  ],
  Tennis: [
    { id: "t1", league: "ATP", home: "A. Moreau", away: "L. Ferrer", time: "17:00", edge: "+5.1%", confidence: 88, signal: "Strong", direction: "up" },
    { id: "t2", league: "WTA", home: "M. Sato", away: "E. Novak", time: "19:00", edge: "+2.7%", confidence: 73, signal: "Moderate", direction: "flat" },
    { id: "t3", league: "ATP", home: "R. Halden", away: "P. Ibarra", time: "21:30", edge: "+1.4%", confidence: 64, signal: "Watch", direction: "up" },
    { id: "t4", league: "WTA", home: "C. Vega", away: "T. Brandt", time: "18:30", edge: "+3.3%", confidence: 80, signal: "Moderate", direction: "flat" },
  ],
  Baseball: [
    { id: "bb1", league: "MLB", home: "Bay Area", away: "Windy City", time: "22:20", edge: "+3.6%", confidence: 84, signal: "Strong", direction: "up" },
    { id: "bb2", league: "MLB", home: "Desert Kings", away: "Rockies", time: "20:40", edge: "+2.2%", confidence: 72, signal: "Moderate", direction: "flat" },
    { id: "bb3", league: "MLB", home: "Eastern Stars", away: "Gulf Tides", time: "23:10", edge: "+1.8%", confidence: 69, signal: "Watch", direction: "up" },
    { id: "bb4", league: "MLB", home: "Northern Pines", away: "Capital Nine", time: "19:05", edge: "+2.8%", confidence: 78, signal: "Moderate", direction: "flat" },
  ],
}

export const tickerItems = [
  { label: "PL", home: "Northbridge", away: "Kingsport", value: "+3.8%", up: true },
  { label: "NBA", home: "Harbor City", away: "Golden State", value: "+4.2%", up: true },
  { label: "ATP", home: "A. Moreau", away: "L. Ferrer", value: "-0.6%", up: false },
  { label: "UCL", home: "Vale Rovers", away: "Aster FC", value: "+2.1%", up: true },
  { label: "WTA", home: "M. Sato", away: "E. Novak", value: "+2.7%", up: true },
  { label: "MLB", home: "Bay Area", away: "Windy City", value: "-1.2%", up: false },
  { label: "BL", home: "Hafen SV", away: "Union Nord", value: "+2.9%", up: true },
]
