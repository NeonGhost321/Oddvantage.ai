import { tickerItems } from "../data/sample"

function TickerGroup({ hidden }: { hidden?: boolean }) {
  return (
    <div className="ticker__group" aria-hidden={hidden}>
      {tickerItems.map((item) => (
        <span className="ticker__item" key={`${hidden ? "b" : "a"}-${item.label}-${item.home}`}>
          <span style={{ color: "var(--lime)", fontWeight: 700 }}>{item.label}</span>
          <b>{item.home}</b>
          <span>vs</span>
          <b>{item.away}</b>
          <span className={item.up ? "ticker__up" : "ticker__down"}>
            {item.up ? "▲" : "▼"} {item.value}
          </span>
        </span>
      ))}
    </div>
  )
}

/** Ambient market ribbon. Values are illustrative sample data, not live odds. */
export function Ticker() {
  return (
    <div className="ticker" role="marquee" aria-label="Illustrative market movement feed">
      <div className="ticker__track">
        <TickerGroup />
        <TickerGroup hidden />
      </div>
    </div>
  )
}
