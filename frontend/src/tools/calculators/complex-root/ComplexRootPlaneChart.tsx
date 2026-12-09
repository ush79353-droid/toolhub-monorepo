'use client';

interface RootPoint {
  k: number;
  re: number;
  im: number;
}

interface Props {
  zRe: number;
  zIm: number;
  rootMagnitude: number;
  roots: readonly RootPoint[];
  className?: string;
}

export function ComplexRootPlaneChart({
  zRe,
  zIm,
  rootMagnitude,
  roots,
  className = '',
}: Props) {
  const width = 360;
  const height = 300;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  const maxAbs = Math.max(
    Math.abs(zRe),
    Math.abs(zIm),
    rootMagnitude,
    ...roots.map((w) => Math.hypot(w.re, w.im)),
    1,
  );
  const span = maxAbs * 1.35;

  const toX = (x: number) => pad + ((x + span) / (2 * span)) * plotW;
  const toY = (y: number) => pad + plotH - ((y + span) / (2 * span)) * plotH;

  const ox = toX(0);
  const oy = toY(0);
  const zx = toX(zRe);
  const zy = toY(zIm);
  const circleR = (rootMagnitude / (2 * span)) * plotW;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Complex plane with ${roots.length} roots on a circle of radius ${rootMagnitude}`}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full">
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
        {rootMagnitude > 0 ? (
          <circle
            cx={ox}
            cy={oy}
            r={circleR}
            fill="none"
            stroke="#94A3B8"
            strokeWidth={1.25}
            strokeDasharray="4 3"
          />
        ) : null}
        <circle cx={ox} cy={oy} r={3} fill="#94A3B8" />
        {(Math.abs(zRe) > 1e-12 || Math.abs(zIm) > 1e-12) && (
          <>
            <circle cx={zx} cy={zy} r={4} fill="#64748B" />
            <text x={zx + 7} y={zy - 7} fontSize={11} fill="#64748B">
              z
            </text>
          </>
        )}
        {roots.map((w) => {
          const x = toX(w.re);
          const y = toY(w.im);
          return (
            <g key={w.k}>
              <line
                x1={ox}
                y1={oy}
                x2={x}
                y2={y}
                stroke="#087E8B"
                strokeWidth={1}
                strokeOpacity={0.35}
              />
              <circle cx={x} cy={y} r={5} fill="#087E8B" />
              <text
                x={x + 7}
                y={y - 7}
                fontSize={11}
                fontWeight={600}
                fill="#087E8B"
              >
                w{w.k}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="text-xs text-muted-foreground">
        Roots lie on a circle of radius ⁿ√|z|, spaced by 360°/n.
      </p>
    </div>
  );
}
