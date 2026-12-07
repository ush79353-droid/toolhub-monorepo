'use client';

/** Simple thin-lens ray diagram for the calculator / article. */
export function LensRayDiagram() {
  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label="Thin lens ray diagram with object, lens, focal points, and image"
    >
      <svg viewBox="0 0 340 150" className="mx-auto h-auto w-full max-w-md">
        <line x1="20" y1="75" x2="320" y2="75" stroke="#cbd5e1" strokeWidth="2" />
        <line x1="170" y1="20" x2="170" y2="130" stroke="#087E8B" strokeWidth="3" />
        <polygon points="170,20 164,32 176,32" fill="#087E8B" />
        <polygon points="170,130 164,118 176,118" fill="#087E8B" />
        <circle cx="120" cy="75" r="3" fill="#64748b" />
        <circle cx="220" cy="75" r="3" fill="#64748b" />
        <text x="120" y="92" textAnchor="middle" className="fill-slate-500" fontSize="9">
          F
        </text>
        <text x="220" y="92" textAnchor="middle" className="fill-slate-500" fontSize="9">
          F′
        </text>
        <line x1="50" y1="75" x2="50" y2="40" stroke="#0ea5e9" strokeWidth="2" />
        <circle cx="50" cy="40" r="4" fill="#0ea5e9" />
        <text x="50" y="30" textAnchor="middle" className="fill-sky-700" fontSize="9">
          Object
        </text>
        <line
          x1="50"
          y1="40"
          x2="170"
          y2="75"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <line
          x1="50"
          y1="40"
          x2="170"
          y2="40"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <line
          x1="170"
          y1="40"
          x2="260"
          y2="110"
          stroke="#94a3b8"
          strokeWidth="1.5"
        />
        <line x1="260" y1="75" x2="260" y2="110" stroke="#DC2626" strokeWidth="2" />
        <circle cx="260" cy="110" r="4" fill="#DC2626" />
        <text x="260" y="124" textAnchor="middle" className="fill-rose-700" fontSize="9">
          Image
        </text>
        <text x="110" y="145" textAnchor="middle" className="fill-slate-500" fontSize="9">
          u
        </text>
        <text x="215" y="145" textAnchor="middle" className="fill-slate-500" fontSize="9">
          v
        </text>
      </svg>
    </div>
  );
}
