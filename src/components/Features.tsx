import { Layers, Sparkles, Trend } from "./Icons"
import { Reveal } from "./Reveal"

const features = [
  {
    icon: Sparkles,
    title: "AI predictions",
    body: "See the edge before kickoff. Our model weighs form, injuries and market prices to show where the odds look off.",
    tag: "Model probability",
  },
  {
    icon: Trend,
    title: "Stay ahead",
    body: "The game never stands still. Every pick shows our probability next to the bookmaker's, with the gap made obvious.",
    tag: "Model vs market",
  },
  {
    icon: Layers,
    title: "Ask anything",
    body: "Upload a screenshot and get a plain-English breakdown of what a line means and where the risk sits.",
    tag: "Vantage assistant",
  },
]

export function Features() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-glow" style={{ width: 340, height: 340, background: "rgba(190,245,62,.10)", top: "8%", right: "-8%" }} />
      <div className="container">
        <Reveal>
          <span className="eyebrow"><span className="eyebrow__dot" /> The bigger picture</span>
          <div className="section-heading">
            <h2 id="about-title">An edge. <span className="gradient-text">Not a guess.</span></h2>
            <p>Research depth and data provenance for every fixture — not a black box, and never a promise.</p>
          </div>
        </Reveal>

        <div className="feature-grid">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.08}>
              <article className="feature-card">
                <div className="feature-card__glow" aria-hidden="true" />
                <div className="feature-card__icon"><feature.icon size={22} /></div>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
                <span className="feature-card__tag">{feature.tag}</span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
