'use client';

interface Props {
  k: number | null;
  x: number | null;
  y: number | null;
  hasData: boolean;
  className?: string;
}

export function DirectVariationGraph({
  k,
  x,
  y,
  hasData,
  className = '',
}: Props) {
  const width = 360;
  const height = 260;
  const pad = 36;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;

  if (!hasData || k == null) {
    return (
      <div
        className={`flex h-[220px] items-center justify-center rounded-xl border border-border bg-muted/20 ${className}`}
        role="img"
        aria-label="No graph data"
      >
        <div className="text-center text-sm text-muted-foreground">
          <p className="font-medium text-accent">y = k × x</p>
          <p className="mt-1">No data to display</p>
        </div>
      </div>
    );
  }

  const absK = Math.abs(k);
  // Choose x-span so the line and point are visible
  let spanX = 5;
  if (x != null && Math.abs(x) > spanX) spanX = Math.abs(x) * 1.25;
  if (absK > 0) {
    const needY = Math.max(Math.abs(y ?? 0), absK * spanX);
    spanX = Math.max(spanX, needY / Math.max(absK, 0.25) / 1.1);
  }
  spanX = Math.max(spanX, 1);
  const spanY = Math.max(spanX * Math.max(absK, 0.5), Math.abs(y ?? 0) * 1.25, 1);

  const toX = (vx: number) => pad + ((vx + spanX) / (2 * spanX)) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy + spanY) / (2 * spanY)) * plotH;

  const ox = toX(0);
  const oy = toY(0);
  const x1 = -spanX;
  const x2 = spanX;
  const y1 = k * x1;
  const y2 = k * x2;

  const point =
    x != null && y != null
      ? { px: toX(x), py: toY(y), label: `(${x}, ${y})` }
      : null;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label={`Direct variation graph y = ${k}x`}
    >
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full rounded-xl border border-border bg-white">
        {/* grid */}
        {[-1, -0.5, 0.5, 1].map((f) => (
          <g key={f}>
            <line
              x1={toX(f * spanX)}
              y1={pad}
              x2={toX(f * spanX)}
              y2={pad + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={toY(f * spanY)}
              x2={pad + plotW}
              y2={toY(f * spanY)}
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
          x={pad + plotW - 4}
          y={oy - 6}
          textAnchor="end"
          fontSize={11}
          fill="#64748B"
        >
          x
        </text>
        <text x={ox + 6} y={pad + 12} fontSize={11} fill="#64748B">
          y
        </text>
        {/* line y = kx */}
        <line
          x1={toX(x1)}
          y1={toY(y1)}
          x2={toX(x2)}
          y2={toY(y2)}
          stroke="#087E8B"
          strokeWidth={2.5}
        />
        <circle cx={ox} cy={oy} r={3} fill="#94A3B8" />
        {point ? (
          <>
            <circle cx={point.px} cy={point.py} r={5} fill="#087E8B" />
            <text
              x={point.px + 8}
              y={point.py - 8}
              fontSize={11}
              fontWeight={600}
              fill="#087E8B"
            >
              ({x}, {y})
            </text>
          </>
        ) : null}
      </svg>
      <p className="text-xs text-muted-foreground">
        Line y = {k}x through the origin
        {k > 0 ? ' (positive slope)' : k < 0 ? ' (negative slope)' : ' (horizontal)'}
        .
      </p>
    </div>
  );
}
