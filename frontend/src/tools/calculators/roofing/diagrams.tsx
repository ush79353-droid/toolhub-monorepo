/**
 * Original SVG diagrams for roofing geometry (not scraped).
 */

const fig =
  'mt-3 overflow-hidden rounded-xl border border-border bg-white p-3 sm:p-4';
const caption = 'mt-2 text-center text-xs text-muted-foreground';

export function RoofPitchDiagram({
  rise = 6,
  angleDeg,
}: {
  rise?: number;
  angleDeg?: number;
}) {
  const run = 12;
  const angle =
    angleDeg ?? (Math.atan(rise / run) * 180) / Math.PI;
  // Draw triangle: run along x, rise along y (scaled)
  const scale = 8;
  const x0 = 40;
  const y0 = 140;
  const x1 = x0 + run * scale;
  const y1 = y0;
  const x2 = x1;
  const y2 = y0 - rise * scale;

  return (
    <figure className={fig}>
      <svg
        viewBox="0 0 280 170"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label={`Roof pitch diagram ${rise}/12`}
      >
        <rect width="280" height="170" fill="#f8fafc" rx="8" />
        <text x="140" y="18" textAnchor="middle" fontSize="11" fill="#0f172a" fontWeight="600">
          Roof pitch {rise}/12 · ≈{angle.toFixed(1)}°
        </text>
        {/* House base */}
        <rect x="36" y="140" width={run * scale + 8} height="18" fill="#cbd5e1" />
        <text x="90" y="153" fontSize="9" fill="#334155">
          House base
        </text>
        {/* Slope triangle */}
        <polygon
          points={`${x0},${y0} ${x1},${y1} ${x2},${y2}`}
          fill="#bfdbfe"
          stroke="#1d4ed8"
          strokeWidth="1.5"
        />
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0f172a" strokeWidth="1.25" strokeDasharray="3 2" />
        <text x={x1 + 6} y={(y1 + y2) / 2} fontSize="10" fill="#0f172a">
          Rise {rise}
        </text>
        <text x={(x0 + x1) / 2 - 10} y={y0 + 14} fontSize="10" fill="#0f172a">
          Run {run}
        </text>
        <text x={x0 + 24} y={y0 - 20} fontSize="10" fill="#1e40af">
          θ ≈ {angle.toFixed(1)}°
        </text>
        {/* Eaves stub */}
        <line x1={x0 - 16} y1={y0} x2={x0} y2={y0} stroke="#64748b" strokeWidth="2" />
        <text x={x0 - 28} y={y0 - 6} fontSize="8" fill="#475569">
          Eaves
        </text>
      </svg>
      <figcaption className={caption}>
        Pitch = rise/run. Angle = arctan(rise/run). Slope factor = √(1+(rise/run)²).
      </figcaption>
    </figure>
  );
}

export function RoofStructureDiagram() {
  return (
    <figure className={fig}>
      <svg
        viewBox="0 0 320 180"
        className="mx-auto h-auto w-full max-w-lg"
        role="img"
        aria-label="Roof structure parts diagram"
      >
        <rect width="320" height="180" fill="#f8fafc" rx="8" />
        <text x="160" y="18" textAnchor="middle" fontSize="11" fill="#0f172a" fontWeight="600">
          Common roof parts (schematic)
        </text>
        {/* Simple hip-ish outline */}
        <polygon
          points="40,130 160,40 280,130 280,150 40,150"
          fill="#e2e8f0"
          stroke="#334155"
          strokeWidth="1.25"
        />
        <line x1="160" y1="40" x2="160" y2="150" stroke="#64748b" strokeDasharray="4 3" />
        <text x="168" y="70" fontSize="9" fill="#0f172a">
          Ridge
        </text>
        <text x="70" y="95" fontSize="9" fill="#0f172a">
          Hip
        </text>
        <text x="210" y="95" fontSize="9" fill="#0f172a">
          Valley*
        </text>
        <text x="50" y="145" fontSize="9" fill="#0f172a">
          Eaves
        </text>
        <text x="240" y="145" fontSize="9" fill="#0f172a">
          Rake
        </text>
        <rect x="120" y="100" width="40" height="28" fill="#94a3b8" stroke="#1e293b" />
        <text x="125" y="118" fontSize="8" fill="#fff">
          Dormer
        </text>
        <text x="16" y="172" fontSize="8" fill="#64748b">
          *Valleys appear where planes meet inward on more complex roofs.
        </text>
      </svg>
      <figcaption className={caption}>
        Ridge, hips, valleys, eaves, rakes, dormers, and roof planes.
      </figcaption>
    </figure>
  );
}
