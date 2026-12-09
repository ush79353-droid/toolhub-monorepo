'use client';

interface Props {
  real: number;
  imag: number;
  conjImag: number;
  className?: string;
}

export function ComplexPlaneChart({
  real,
  imag,
  conjImag,
  className = '',
}: Props) {
  const width = 360;
  const height = 280;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  const maxAbs = Math.max(
    Math.abs(real),
    Math.abs(imag),
    Math.abs(conjImag),
    1,
  );
  const span = maxAbs * 1.35;

  const toX = (x: number) => pad + ((x + span) / (2 * span)) * plotW;
  const toY = (y: number) => pad + plotH - ((y + span) / (2 * span)) * plotH;

  const ox = toX(0);
  const oy = toY(0);
  const zx = toX(real);
  const zy = toY(imag);
  const cx = toX(real);
  const cy = toY(conjImag);

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Complex plane: z at (${real}, ${imag}), conjugate at (${real}, ${conjImag})`}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
        {/* grid */}
        {[-1, -0.5, 0.5, 1].map((f) => (
          <g key={f}>
            <line
              x1={toX(f * span)}
              y1={pad}
              x2={toX(f * span)}
              y2={pad + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={toY(f * span)}
              x2={pad + plotW}
              y2={toY(f * span)}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
          </g>
        ))}
        {/* axes */}
        <line
          x1={pad}
          y1={oy}
          x2={pad + plotW}
          y2={oy}
          stroke="#64748B"
          strokeWidth={1.5}
        />
        <line
          x1={ox}
          y1={pad}
          x2={ox}
          y2={pad + plotH}
          stroke="#64748B"
          strokeWidth={1.5}
        />
        <text
          x={pad + plotW - 8}
          y={oy - 6}
          textAnchor="end"
          fontSize={11}
          fill="#64748B"
        >
          Re
        </text>
        <text x={ox + 6} y={pad + 12} fontSize={11} fill="#64748B">
          Im
        </text>
        {/* reflection guide */}
        <line
          x1={zx}
          y1={zy}
          x2={cx}
          y2={cy}
          stroke="#94A3B8"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        {/* origin */}
        <circle cx={ox} cy={oy} r={3} fill="#94A3B8" />
        {/* z */}
        <circle cx={zx} cy={zy} r={5} fill="#087E8B" />
        <text
          x={zx + 8}
          y={zy - 8}
          fontSize={12}
          fontWeight={600}
          fill="#087E8B"
        >
          z
        </text>
        {/* conjugate */}
        <circle cx={cx} cy={cy} r={5} fill="#D97706" />
        <text
          x={cx + 8}
          y={cy + 14}
          fontSize={12}
          fontWeight={600}
          fill="#D97706"
        >
          z̄
        </text>
      </svg>
      <ul className="flex flex-wrap gap-3 text-xs text-muted-foreground">
        <li className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#087E8B]" />
          z ({real}, {imag})
        </li>
        <li className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#D97706]" />
          z̄ ({real}, {conjImag})
        </li>
      </ul>
    </div>
  );
}
