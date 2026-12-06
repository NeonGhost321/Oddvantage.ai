import { Clock, Layers, Shield, Sparkles } from "./Icons"
import { Reveal } from "./Reveal"

const steps = [
  {
    num: "01",
    title: "Read the edge",
    body: "Find the gap between model probability and market price. Tier badges show how much confidence sits behind it.",
    icon: Shield,
  },
  {
    num: "02",
    title: "Open the explanation",
    body: "Each selection shows form, injuries, head-to-head and availability — plus what data is missing.",
    icon: Layers,
  },
  {
    num: "03",
    title: "Analyse the slip",
    body: "Combined odds and probability are shown together, with overlap warnings when legs rely on the same thing.",
    icon: Clock,
  },
]

export function HowItWorks() {
  return (
    <section className="section section--tight" id="how" aria-labelledby="how-title">
      <div className="container">
        <Reveal>
          <span className="eyebrow"><Sparkles size={13} /> Quick guide</span>
          <div className="section-heading">
            <h2 id="how-title">A clearer read in three moves.</h2>
            <p>Built for the way you already follow sport — a quick look before kickoff, not another screen to manage.</p>
          </div>
        </Reveal>

        <div className="steps">
          {steps.map((step, index) => (
            <Reveal key={step.num} delay={index * 0.09} className="step">
              <span className="step__num mono">{step.num} / 03</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <div className="step__icon"><step.icon size={24} /></div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
