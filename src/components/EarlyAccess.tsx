import { motion } from "motion/react"
import { useState, type FormEvent } from "react"
import { ArrowRight, Mail, Sparkles } from "./Icons"
import { Reveal } from "./Reveal"

export function EarlyAccess() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setMessage("Enter a valid email to join the list.")
      return
    }
    setMessage("Thanks — you're on the list. (Preview form; no data was sent.)")
    setEmail("")
  }

  return (
    <section className="section section--tight" id="newsletter" aria-labelledby="newsletter-title">
      <div className="container">
        <Reveal>
          <div className="newsletter-card">
            <div className="newsletter-card__ring" aria-hidden="true" />
            <span className="eyebrow"><Sparkles size={13} /> Weekly picks by mail</span>
            <h2 id="newsletter-title">A little clarity goes a long way.</h2>
            <p>
              Our best research and news, once a week. Or write to{" "}
              <a href="mailto:support@oddvantage.app">support@oddvantage.app</a>.
            </p>

            <form className="signup newsletter-card__form" onSubmit={submit} noValidate>
              <label className="sr-only" htmlFor="signup-email">Email address</label>
              <Mail size={17} aria-hidden="true" />
              <input
                id="signup-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-describedby="signup-message"
              />
              <motion.button className="btn btn--primary" type="submit" whileTap={{ scale: 0.98 }}>
                Join <ArrowRight className="btn__arrow" size={16} />
              </motion.button>
            </form>
            <div className="signup__msg" id="signup-message" role="status" aria-live="polite">{message}</div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
