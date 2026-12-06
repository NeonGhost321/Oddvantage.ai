import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useState } from "react"
import { fixtures, type Sport } from "../data/sample"
import { Sparkles, Trend } from "./Icons"
import { Reveal } from "./Reveal"

const sports = Object.keys(fixtures) as Sport[]
const SPORT_STORAGE_KEY = "oddvantage-board-sport"
const ease = [0.22, 1, 0.36, 1] as const

function readSport(): Sport {
  try {
    const saved = sessionStorage.getItem(SPORT_STORAGE_KEY)
    if (saved && sports.some((item) => item === saved)) return saved as Sport
  } catch {
    // Session storage can be unavailable in restricted WebViews.
  }
  return "Football"
}

const pillClass = {
  Strong: "pill pill--mint",
  Moderate: "pill pill--violet",
  Watch: "pill pill--amber",
} as const

export function PredictionBoard() {
  const [sport, setSportState] = useState<Sport>(readSport)
  const reduce = useReducedMotion()

  const setSport = (next: Sport) => {
    setSportState(next)
    try {
      sessionStorage.setItem(SPORT_STORAGE_KEY, next)
    } catch {
      // The tab still works for the current session without persistence.
    }
  }

  return (
    <section className="section" id="signals" aria-labelledby="signals-title">
      <div className="section-glow" style={{ width: 420, height: 420, background: "rgba(190,245,62,0.10)", bottom: "6%", left: "-10%" }} />
      <div className="container">
        <Reveal>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <span className="eyebrow"><Sparkles size={13} /> Predictions · 3 days</span>
            <span className="sample-note">Illustrative sample data — not live odds or real model output</span>
          </div>
          <div className="section-heading">
            <h2 id="signals-title">Model probability vs market price.</h2>
            <p>Every fixture shows the gap, the confidence tier, and what the model used to get there. Nothing hidden behind a single number.</p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="board">
            <div className="board__head">
              <div className="tabs" role="tablist" aria-label="Sport">
                {sports.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={sport === item}
                    className="tab"
                    onClick={() => setSport(item)}
                  >
                    {sport === item && (
                      <motion.span
                        className="tab__pill"
                        layoutId="tab-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {item}
                  </button>
                ))}
              </div>
              <span className="sample-note">Research desk · sample board</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.table
                key={sport}
                className="board__table"
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -8 }}
                transition={{ duration: reduce ? 0.12 : 0.28, ease }}
              >
                <thead>
                  <tr>
                    <th scope="col">Match</th>
                    <th scope="col">Tier</th>
                    <th scope="col">Edge</th>
                    <th scope="col">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {fixtures[sport].map((fixture, index) => (
                    <tr key={fixture.id}>
                      <td>
                        <div className="match-cell">
                          <span className="match-cell__league">{fixture.league}</span>
                          <span className="match-cell__teams">
                            <b>{fixture.home} <span style={{ color: "var(--muted-2)" }}>vs</span> {fixture.away}</b>
                            <span>{fixture.time} · sample fixture</span>
                          </span>
                        </div>
                      </td>
                      <td><span className={pillClass[fixture.signal]}>{fixture.signal}</span></td>
                      <td>
                        <span style={{ color: fixture.direction === "up" ? "var(--lime)" : "var(--muted)", display: "inline-flex", alignItems: "center", gap: 5 }}>
                          <Trend size={13} /> {fixture.edge}
                        </span>
                      </td>
                      <td>
                        <div className="confidence">
                          <div className="confidence__track">
                            <motion.div
                              className="confidence__fill"
                              initial={{ width: 0 }}
                              animate={{ width: `${fixture.confidence}%` }}
                              transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : 0.12 + index * 0.07, ease }}
                            />
                          </div>
                          <b>{fixture.confidence}%</b>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </motion.table>
            </AnimatePresence>

            <div className="board__foot">
              <span>Numbers on this board are illustrative examples for interface demonstration.</span>
              <span className="sample-note">No real predictions shown</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
