'use client';

interface RingDiagramProps {
  diameterLabel: string;
  circumferenceLabel: string;
}

export function RingDiagram({
  diameterLabel,
  circumferenceLabel,
}: RingDiagramProps) {
  const cx = 110;
  const cy = 90;
  const r = 48;

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        Inside ring measurements
      </p>
      <svg
        viewBox="0 0 280 180"
        className="mx-auto h-auto w-full max-w-[280px]"
        role="img"
        aria-label={`Ring diagram showing inside diameter ${diameterLabel} and circumference ${circumferenceLabel}.`}
      >
        {/* Ring band */}
        <circle
          cx={cx}
          cy={cy}
          r={r + 10}
          fill="none"
          stroke="#c45c6a"
          strokeWidth="14"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="#d4e4e8"
          stroke="#163c43"
          strokeWidth="2"
        />
        {/* Diameter */}
        <line
          x1={cx - r}
          y1={cy}
          x2={cx + r}
          y2={cy}
          stroke="#163c43"
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />
        <text x={cx} y={cy - 8} textAnchor="middle" fill="#163c43" fontSize="10">
          Ø
        </text>
        {/* Circumference arc hint */}
        <path
          d={`M ${cx + r * 0.7} ${cy - r * 0.7} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#c45c6a"
          strokeWidth="2"
        />
        <text x={200} y={50} fill="#163c43" fontSize="10">
          Circumference
        </text>
        {/* Finger tape hint */}
        <ellipse
          cx={230}
          cy={120}
          rx={22}
          ry={28}
          fill="none"
          stroke="#163c43"
          strokeWidth="1.5"
        />
        <path
          d="M 210 120 Q 230 100 250 120"
          fill="none"
          stroke="#c45c6a"
          strokeWidth="2"
        />
        <text x={230} y={162} textAnchor="middle" fill="#163c43" fontSize="8">
          Finger measure
        </text>
      </svg>
      <dl className="mt-1 grid grid-cols-2 gap-2 text-[11px] text-muted-foreground">
        <div>
          <dt className="font-medium text-accent">Inside diameter</dt>
          <dd className="tabular-nums">{diameterLabel}</dd>
        </div>
        <div>
          <dt className="font-medium text-accent">Inside circumference</dt>
          <dd className="tabular-nums">{circumferenceLabel}</dd>
        </div>
      </dl>
    </div>
  );
}
