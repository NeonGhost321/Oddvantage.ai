import { EarlyAccess } from "./EarlyAccess"
import { Features } from "./Features"
import { Footer } from "./Footer"
import { Hero } from "./Hero"
import { HowItWorks } from "./HowItWorks"
import { Nav } from "./Nav"
import { PredictionBoard } from "./PredictionBoard"
import { SocialProof, SupportCards } from "./SocialProof"
import { Sparkles } from "./Icons"
import { Reveal } from "./Reveal"

/** The original landing page, preserved as the Home surface. */
export function LandingHome() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <PredictionBoard />
        <SocialProof />

        <section className="section section--tight" id="support" aria-labelledby="support-title">
          <div className="section-glow" style={{ width: 360, height: 360, background: "rgba(227,180,106,.09)", top: "6%", left: "-8%" }} />
          <div className="container">
            <Reveal>
              <span className="eyebrow"><Sparkles size={13} /> Here to help</span>
              <div className="section-heading">
                <h2 id="support-title">A little clarity goes a long way.</h2>
                <p>Ask the assistant, read a short guide, or get in touch. No jargon, no mystery.</p>
              </div>
            </Reveal>
            <SupportCards />
          </div>
        </section>

        <EarlyAccess />
      </main>
      <Footer />
    </div>
  )
}
