'use client';

/** Technical SVG: diameter, total depth, static level, water column. */
export function WellVolumeDiagram() {
  return (
    <svg
      viewBox="0 0 280 360"
      className="mx-auto h-auto w-full max-w-xs rounded-xl border border-border bg-white"
      role="img"
      aria-label="Cylindrical well diagram showing diameter, total depth, static water level, and water column height"
    >
      {/* Borehole walls */}
      <rect x="90" y="40" width="100" height="280" fill="#E8F4F5" stroke="#087E8B" strokeWidth="3" />
      {/* Water */}
      <rect x="93" y="160" width="94" height="157" fill="#5B8DEE" opacity="0.55" />
      {/* Static water line */}
      <line x1="70" y1="160" x2="210" y2="160" stroke="#163C43" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="215" y="164" className="fill-accent" fontSize="10">
        Static level
      </text>
      {/* Diameter arrow */}
      <line x1="90" y1="30" x2="190" y2="30" stroke="#163C43" strokeWidth="1" />
      <text x="140" y="24" textAnchor="middle" className="fill-muted-foreground" fontSize="10">
        Diameter D
      </text>
      {/* Total depth */}
      <line x1="60" y1="40" x2="60" y2="320" stroke="#163C43" strokeWidth="1" />
      <text
        x="48"
        y="180"
        textAnchor="middle"
        className="fill-muted-foreground"
        fontSize="10"
        transform="rotate(-90 48 180)"
      >
        Total depth Ht
      </text>
      {/* Water column */}
      <line x1="220" y1="160" x2="220" y2="317" stroke="#5B8DEE" strokeWidth="2" />
      <text
        x="235"
        y="240"
        textAnchor="middle"
        className="fill-accent"
        fontSize="10"
        transform="rotate(90 235 240)"
      >
        Hw = Ht − Hs
      </text>
      {/* Empty above */}
      <text x="140" y="110" textAnchor="middle" className="fill-muted-foreground" fontSize="10">
        Air / casing
      </text>
      <text x="140" y="240" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="600">
        Water
      </text>
      <text x="140" y="345" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
        Bottom of well
      </text>
    </svg>
  );
}
