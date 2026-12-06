import { AnimatePresence, motion } from "motion/react"
import { useEffect, useState } from "react"
import { ArrowRight, Close, Menu } from "./Icons"
import { OddMark } from "./Logo"
import { ThemeToggle } from "./ui/ThemeToggle"

const links = [
  { href: "#news", label: "News" },
  { href: "#signals", label: "Predictions" },
  { href: "#about", label: "About" },
  { href: "#how", label: "Guide" },
  { href: "#support", label: "Support" },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <div className="announce" id="news">
        <div className="announce__inner">
          <span className="announce__live" aria-hidden="true" />
          <span>Live now — AI predictions for the next 3 days are in</span>
          <a href="#signals" style={{ textDecoration: "underline", textUnderlineOffset: 3 }}>See picks →</a>
        </div>
      </div>

      <header className={`nav${scrolled ? " nav--scrolled" : ""}${open ? " nav--open" : ""}`}>
        <div className="container nav__inner">
          <a className="brand" href="#top" aria-label="ODD Vantage home">
            <OddMark className="brand__mark" />
            <span className="brand__text">ODD<span className="signature">Vantage</span></span>
          </a>

          <nav className="nav__links" aria-label="Main navigation">
            {links.map((link) => (
              <a key={link.href} className="nav__link" href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <ThemeToggle />
            <a className="btn btn--ghost btn--sm" href="#about">Log in</a>
            <a className="btn btn--primary btn--sm" href="#support">
              Get started <ArrowRight className="btn__arrow" size={15} />
            </a>
            <button
              className="nav__toggle"
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  style={{ display: "grid" }}
                >
                  {open ? <Close size={19} /> : <Menu size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>
    </>
  )
}
