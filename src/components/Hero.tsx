import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Check, Pulse, Sparkles, Trend } from "./Icons"
import { OddMark } from "./Logo"
import { SportsMarquee } from "./SportsMarquee"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0.2 : 0.6, delay: reduce ? 0 : delay, ease },
  })

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.div className="hero__kicker" {...rise(0.04)}>
            <OddMark />
            <span>ODD-Vantage · See beyond the odds.</span>
          </motion.div>

          <motion.h1 {...rise(0.1)}>
            <span className="line">Sports intelligence.</span>
            <span className="line">A different</span>
            <span className="line shimmer">perspective.</span>
          </motion.h1>

          <motion.p className="hero__sub" {...rise(0.18)}>
            Form. Injuries. Market prices. A clearer picture of every match — with uncertainty in plain sight.
          </motion.p>

          <motion.div className="hero__actions" {...rise(0.26)}>
            <a className="btn btn--primary" href="#signals">
              Enter the app <ArrowRight className="btn__arrow" size={17} />
            </a>
            <a className="btn btn--ghost" href="#signals">Browse predictions</a>
          </motion.div>

          <motion.div className="hero__note" {...rise(0.32)}>
            <Check size={15} />
            No account required to browse the sample board
          </motion.div>

          <motion.div className="hero__stats" {...rise(0.38)}>
            <div className="hero__stat"><strong>9</strong><span>sports covered</span></div>
            <div className="hero__stat"><strong>3 days</strong><span>prediction horizon</span></div>
            <div className="hero__stat"><strong>4 tiers</strong><span>of confidence</span></div>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduce ? 0.2 : 0.9, delay: reduce ? 0 : 0.18, ease }}
        >
          <div className="orbit" aria-hidden="true"><span className="orbit__satellite" /></div>

          <div className="pred-card">
            <div className="pred-card__top">
              <span className="pred-card__live"><Pulse size={13} /> Research brief</span>
              <span className="sample-note">Sample data</span>
            </div>

            <div className="pred-card__match">
              <div className="team team--home">
                <span className="team__badge">NB</span>
                <span className="team__name">Northbridge</span>
                <span className="team__meta">Form · W W D W</span>
              </div>
              <span className="pred-card__vs">VS</span>
              <div className="team team--away">
                <span className="team__badge">KS</span>
                <span className="team__name">Kingsport</span>
                <span className="team__meta">Away · L W D W</span>
              </div>
            </div>

            <div className="pred-card__bar">
              <motion.div
                className="pred-card__fill"
                initial={{ width: reduce ? "61%" : 0 }}
                animate={{ width: "61%" }}
                transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.7, ease }}
              />
            </div>
            <div className="pred-card__label">
              <span>Model probability</span>
              <strong>61%</strong>
            </div>

            <div className="pred-card__signals">
              <div className="signal">
                <span className="signal__name"><i className="signal__pip" /> Form &amp; availability</span>
                <strong>+7.4%</strong>
              </div>
              <div className="signal">
                <span className="signal__name"><i className="signal__pip signal__pip--amber" /> Market price drift</span>
                <strong>−0.06</strong>
              </div>
              <div className="signal">
                <span className="signal__name"><i className="signal__pip signal__pip--teal" /> Injury context</span>
                <strong>2 key updates</strong>
              </div>
            </div>

            <div className="pred-card__footer">
              <span className="mono">Premier League · sample</span>
              <span>View breakdown →</span>
            </div>
          </div>

          <motion.div
            className="float-chip float-chip--one"
            initial={{ opacity: 0, x: reduce ? 0 : -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.8, ease }}
          >
            <Trend size={15} /> Edge found <b>+3.8%</b>
          </motion.div>
          <motion.div
            className="float-chip float-chip--two"
            initial={{ opacity: 0, x: reduce ? 0 : 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 1, ease }}
          >
            <Sparkles size={15} /> Uncertainty shown
          </motion.div>
        </motion.div>
      </div>

      <SportsMarquee />
    </section>
  )
}
