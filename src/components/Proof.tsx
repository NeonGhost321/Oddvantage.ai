import { Sparkles } from "./Icons"
import { Counter } from "./Counter"
import { Reveal } from "./Reveal"

const stats = [
  { value: 14, suffix: "", label: "leagues in the sample universe" },
  { value: 40, suffix: "+", label: "contextual inputs per match" },
  { value: 60, suffix: "s", label: "sample refresh cadence" },
  { value: 1, suffix: "", label: "clear brief, no spreadsheet" },
]

export function Proof() {
  return (
    <section className="section section--tight" id="edge" aria-labelledby="edge-title">
      <div className="container proof">
        <div>
          <Reveal>
            <span className="eyebrow"><Sparkles size={13} /> Why Odd Vantage</span>
            <div className="section-heading">
              <h2 id="edge-title">Confidence you can see the reasoning for.</h2>
              <p>The goal isn't to sound certain. It's to make uncertainty legible — and show exactly which inputs shaped a read.</p>
            </div>
          </Reveal>

          <div className="stat-grid">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.07}>
                <div className="stat-tile">
                  <strong><Counter value={stat.value} suffix={stat.suffix} /></strong>
                  <span>{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1}>
            <p className="sample-note" style={{ marginTop: 18 }}>Coverage figures describe the sample product concept</p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <figure className="quote">
            <div className="quote__mark" aria-hidden="true">“</div>
            <blockquote>We'd rather show you one honest signal than ten confident-looking guesses.</blockquote>
            <figcaption><b>Odd Vantage product note</b> · on designing for clarity</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
