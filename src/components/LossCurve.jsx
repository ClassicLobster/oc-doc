export default function LossCurve() {
  return (
    <figure className="diagram loss-curve">
      <svg viewBox="0 0 640 340" role="img" aria-label="Schematic training loss curve">
        {/* Gridlines */}
        <line x1="60" y1="60" x2="600" y2="60" stroke="var(--border)" strokeWidth="1" />
        <line x1="60" y1="120" x2="600" y2="120" stroke="var(--border)" strokeWidth="1" />
        <line x1="60" y1="180" x2="600" y2="180" stroke="var(--border)" strokeWidth="1" />
        <line x1="60" y1="240" x2="600" y2="240" stroke="var(--border)" strokeWidth="1" />

        {/* Axes */}
        <line x1="60" y1="40" x2="60" y2="270" stroke="currentColor" strokeWidth="1.5" />
        <line x1="60" y1="270" x2="610" y2="270" stroke="currentColor" strokeWidth="1.5" />
        <text x="335" y="300" textAnchor="middle" fill="var(--muted)" fontSize="13">training steps</text>
        <text x="20" y="155" textAnchor="middle" fill="var(--muted)" fontSize="13" transform="rotate(-90 20 155)">loss</text>

        {/* Y-axis tick labels */}
        <text x="50" y="65" textAnchor="end" fill="var(--muted)" fontSize="12">5</text>
        <text x="50" y="125" textAnchor="end" fill="var(--muted)" fontSize="12">4</text>
        <text x="50" y="185" textAnchor="end" fill="var(--muted)" fontSize="12">3</text>
        <text x="50" y="245" textAnchor="end" fill="var(--muted)" fontSize="12">2</text>

        {/* Loss curve: steep fall, then flattening */}
        <path
          d="M 70 75 C 120 110, 150 165, 200 195 S 320 235, 420 245 S 540 255, 590 258"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="3"
        />

        {/* Annotated points */}
        <circle cx="90" cy="92" r="5" fill="var(--accent)" />
        <text x="100" y="80" fill="var(--text)" fontSize="13" fontWeight="700">Early</text>
        <text x="100" y="97" fill="var(--muted)" fontSize="12">loss ~4.5 — model is guessing</text>

        <circle cx="300" cy="228" r="5" fill="var(--accent)" />
        <text x="310" y="216" fill="var(--text)" fontSize="13" fontWeight="700">Mid</text>
        <text x="310" y="233" fill="var(--muted)" fontSize="12">loss ~2 — grammar and facts land</text>

        <circle cx="560" cy="256" r="5" fill="var(--accent)" />
        <text x="570" y="244" textAnchor="end" fill="var(--text)" fontSize="13" fontWeight="700">Late</text>
        <text x="570" y="261" textAnchor="end" fill="var(--muted)" fontSize="12">loss ~1.2 — gains get expensive</text>
      </svg>
      <figcaption>Schematic, not measured data. Loss falls steeply at first, then flattens: each further reduction costs far more compute than the last.</figcaption>
    </figure>
  )
}
