const sports = ["Football", "Basketball", "Tennis", "Golf", "NFL", "Ice hockey", "Cricket", "MMA"]

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="sports-marquee__group" aria-hidden={hidden}>
      {sports.map((sport) => (
        <span className="sport-chip" key={`${hidden ? "b" : "a"}-${sport}`}>
          <b>{sport}</b><i>✦</i>
        </span>
      ))}
    </div>
  )
}

export function SportsMarquee() {
  return (
    <div className="sports-marquee" role="marquee" aria-label="Sports covered by ODD Vantage">
      <div className="sports-marquee__track">
        <Group />
        <Group hidden />
      </div>
    </div>
  )
}
