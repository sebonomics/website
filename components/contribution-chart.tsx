import type { CSSProperties } from "react"

// Decorative contribution-style activity, with stable clustered snapshots.
function activity(column: number, row: number, phase: number) {
  const seed = (Math.imul(column + 19 + phase * 41, 1597334677) ^ Math.imul(row + 7, 2654435761)) >>> 0
  const noise = (seed % 1000) / 1000
  const cluster = (Math.sin(column * .29 + phase * .6) + Math.cos(column * .13 - row * .35 + phase) + 2) / 4
  const weekend = row > 4 ? .18 : 0
  const level = noise < .18 + (1 - cluster) * .32 + weekend ? 0 : Math.min(4, 1 + Math.floor((noise * .45 + cluster * .55) * 4))
  return ["0.02", "0.16", "0.36", "0.62", "0.9"][level]
}
const activityColumns = Array.from({ length: 53 }, (_, column) =>
  Array.from({ length: 7 }, (_, row) => ({
    initial: activity(column, row, 0),
    next: activity(column, row, 1),
    later: activity(column, row, 2),
    delay: `${(-((column * 1.7 + row * 3.1) % 24)).toFixed(2)}s`,
    duration: `${24 + (column * 7 + row * 3) % 13}s`,
  })),
)

export function ContributionChart() {
  return (
    <div className="contribution-chart inline-collections pb-5" aria-hidden="true">
      <div className="wave-navigation">
        <div className="wave-group decorative-wave flex-1">
          <span className="wave-bars" aria-hidden="true">{activityColumns.flatMap((column, x) => column.map((cell, y) => <span key={`${x}-${y}`} style={{
            "--opacity": cell.initial,
            "--activity-next": cell.next,
            "--activity-later": cell.later,
            "--wave-delay": cell.delay,
            "--activity-duration": cell.duration,
          } as CSSProperties} />))}</span>
        </div>
      </div>
    </div>
  )
}
