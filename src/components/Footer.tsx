import { OddMark } from "./Logo"

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <a className="brand" href="#top" aria-label="ODD Vantage home">
            <OddMark className="brand__mark" />
            <span>ODD <span className="signature">Vantage</span></span>
          </a>
          <nav className="footer__links" aria-label="Footer navigation">
            <a href="#news">News</a>
            <a href="#signals">Predictions</a>
            <a href="#about">About</a>
            <a href="#how">Guide</a>
            <a href="#support">Support</a>
          </nav>
          <span className="footer__note">© {new Date().getFullYear()} ODD-Vantage</span>
        </div>
        <p className="footer__disclaimer">
          18+ · Research and estimates only, never guaranteed outcomes. Bet responsibly.
        </p>
      </div>
    </footer>
  )
}
