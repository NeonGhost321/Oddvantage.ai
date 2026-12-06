import { MessageCircle, ShieldCheck, Sparkles } from "./Icons"
import { Reveal } from "./Reveal"

const team = [
  { initials: "NN", name: "Nuel Nathanel", role: "Founder & product lead" },
  { initials: "AO", name: "Ada Okafor", role: "Head of modelling" },
  { initials: "TL", name: "Tobi Lawal", role: "Data engineering" },
  { initials: "GM", name: "Grace Mensah", role: "Community & support" },
]

const quotes = [
  { text: "The explanations finally tell me why a pick is rated, not just that it is.", name: "Chidi E.", place: "Lagos" },
  { text: "Slip analysis caught two picks that relied on the same thing. Saved me.", name: "Sarah K.", place: "London" },
  { text: "Clean, fast and honest about uncertainty. Rare in this space.", name: "Marco R.", place: "Milan" },
]

export function SocialProof() {
  return (
    <section className="section section--tight" aria-labelledby="team-title">
      <div className="container">
        <Reveal>
          <span className="eyebrow"><Sparkles size={13} /> Our team</span>
          <div className="section-heading">
            <h2 id="team-title">Built by people who respect the data.</h2>
            <p>Modelling, engineering and support — all focused on making uncertainty easier to read.</p>
          </div>
        </Reveal>

        <div className="team-grid">
          {team.map((person, index) => (
            <Reveal key={person.initials} delay={index * 0.06}>
              <div className="team-card">
                <span className="team-card__avatar">{person.initials}</span>
                <b>{person.name}</b>
                <span>{person.role}</span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="section-heading" style={{ marginTop: 64 }}>
            <span className="eyebrow"><Sparkles size={13} /> What users say</span>
            <h2 style={{ fontSize: "clamp(1.8rem, 3.6vw, 2.6rem)" }}>Clearer, calmer research.</h2>
          </div>
        </Reveal>

        <div className="quote-grid">
          {quotes.map((quote, index) => (
            <Reveal key={quote.name} delay={index * 0.07}>
              <figure className="quote-card">
                <div className="quote-card__mark" aria-hidden="true">“</div>
                <blockquote>{quote.text}</blockquote>
                <figcaption>{quote.name} · {quote.place}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SupportCards() {
  return (
    <div className="support-grid">
      <Reveal>
        <div className="support-card">
          <MessageCircle size={22} color="var(--lime)" />
          <h3>Support bot</h3>
          <p>Ask the Vantage assistant about predictions, the app or your account — in plain language.</p>
          <a className="btn btn--primary btn--sm" href="#support">Chat now</a>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="support-card">
          <ShieldCheck size={22} color="var(--amber)" />
          <h3>Help centre</h3>
          <p>Short guides on reading edges, AI explanations, slip analysis and responsible use.</p>
          <a className="btn btn--ghost btn--sm" href="#how">Open the guide</a>
        </div>
      </Reveal>
    </div>
  )
}
