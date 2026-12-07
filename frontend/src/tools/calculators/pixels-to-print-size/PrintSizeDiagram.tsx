'use client';

/** Simple paper-size comparison illustration. */
export function PrintSizeDiagram() {
  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label="Comparison of relative print paper sizes from 4x6 to tabloid"
    >
      <svg viewBox="0 0 320 150" className="mx-auto h-auto w-full max-w-md">
        <rect x="20" y="90" width="36" height="24" fill="#087E8B" opacity="0.35" stroke="#087E8B" />
        <text x="38" y="130" textAnchor="middle" className="fill-slate-500" fontSize="8">
          4×6
        </text>
        <rect x="70" y="78" width="40" height="36" fill="#087E8B" opacity="0.45" stroke="#087E8B" />
        <text x="90" y="130" textAnchor="middle" className="fill-slate-500" fontSize="8">
          5×7
        </text>
        <rect x="125" y="60" width="50" height="54" fill="#087E8B" opacity="0.55" stroke="#087E8B" />
        <text x="150" y="130" textAnchor="middle" className="fill-slate-500" fontSize="8">
          8×10
        </text>
        <rect x="190" y="40" width="55" height="74" fill="#087E8B" opacity="0.7" stroke="#087E8B" />
        <text x="217" y="130" textAnchor="middle" className="fill-slate-500" fontSize="8">
          Letter
        </text>
        <rect x="260" y="20" width="40" height="94" fill="#087E8B" opacity="0.85" stroke="#087E8B" />
        <text x="280" y="130" textAnchor="middle" className="fill-slate-500" fontSize="8">
          Tabloid
        </text>
        <text x="160" y="18" textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
          Relative print sizes
        </text>
      </svg>
    </div>
  );
}
