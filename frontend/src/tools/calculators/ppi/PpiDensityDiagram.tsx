'use client';

/** Low vs high pixel-density illustration. */
export function PpiDensityDiagram() {
  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label="Comparison of low versus high pixels per inch across one inch"
    >
      <svg viewBox="0 0 320 130" className="mx-auto h-auto w-full max-w-md">
        <text x="80" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          Low PPI
        </text>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={`l${i}`}
            x={30 + i * 26}
            y={36}
            width={24}
            height={24}
            fill="#087E8B"
            opacity={0.45}
            stroke="#fff"
          />
        ))}
        <line x1="30" y1="70" x2="132" y2="70" stroke="#94a3b8" strokeWidth="2" />
        <text x="81" y="88" textAnchor="middle" className="fill-slate-500" fontSize="9">
          1 inch
        </text>
        <text x="240" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          High PPI
        </text>
        {Array.from({ length: 12 }, (_, i) => (
          <rect
            key={`h${i}`}
            x={188 + (i % 6) * 16}
            y={36 + Math.floor(i / 6) * 16}
            width={14}
            height={14}
            fill="#087E8B"
            opacity={0.8}
            stroke="#fff"
          />
        ))}
        <line x1="188" y1="70" x2="282" y2="70" stroke="#94a3b8" strokeWidth="2" />
        <text x="235" y="88" textAnchor="middle" className="fill-slate-500" fontSize="9">
          1 inch
        </text>
        <text x="160" y="118" textAnchor="middle" className="fill-slate-500" fontSize="9">
          More pixels per inch → finer detail at the same physical size
        </text>
      </svg>
    </div>
  );
}
