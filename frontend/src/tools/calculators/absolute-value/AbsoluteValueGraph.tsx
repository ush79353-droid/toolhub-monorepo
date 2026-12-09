'use client';

export type AbsGraphKind = 'basic' | 'vertical' | 'horizontal' | 'reflection';

interface Props {
  kind: AbsGraphKind;
  className?: string;
}

const TITLES: Record<AbsGraphKind, string> = {
  basic: 'y = |x|',
  vertical: 'y = |x| + 2',
  horizontal: 'y = |x − 2|',
  reflection: 'y = −|x|',
};

/** Compact SVG V-graph for absolute-value transforms (guide figures). */
export function AbsoluteValueGraph({ kind, className = '' }: Props) {
  const width = 320;
  const height = 220;
  const pad = 28;
  const plotW = width - pad * 2;
  const plotH = height - pad * 2;
  const span = 5;

  const toX = (vx: number) => pad + ((vx + span) / (2 * span)) * plotW;
  const toY = (vy: number) => pad + plotH - ((vy + span) / (2 * span)) * plotH;

  const ox = toX(0);
  const oy = toY(0);

  const fn = (x: number): number => {
    switch (kind) {
      case 'basic':
        return Math.abs(x);
      case 'vertical':
        return Math.abs(x) + 2;
      case 'horizontal':
        return Math.abs(x - 2);
      case 'reflection':
        return -Math.abs(x);
    }
  };

  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -span + (2 * span * i) / 80;
    const y = fn(x);
    if (y < -span || y > span) continue;
    pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }

  return (
    <div className={`space-y-1 ${className}`}>
      <p className="text-xs font-medium text-accent">{TITLES[kind]}</p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full max-w-md rounded-xl border border-border bg-white"
        role="img"
        aria-label={`Absolute value graph ${TITLES[kind]}`}
      >
        {[-4, -2, 2, 4].map((v) => (
          <g key={v}>
            <line
              x1={toX(v)}
              y1={pad}
              x2={toX(v)}
              y2={pad + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={pad}
              y1={toY(v)}
              x2={pad + plotW}
              y2={toY(v)}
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
          stroke="#94A3B8"
          strokeWidth={1.5}
        />
        <line
          x1={ox}
          y1={pad}
          x2={ox}
          y2={pad + plotH}
          stroke="#94A3B8"
          strokeWidth={1.5}
        />
        <text x={pad + plotW - 8} y={oy - 6} className="fill-accent text-[10px]">
          x
        </text>
        <text x={ox + 6} y={pad + 12} className="fill-accent text-[10px]">
          y
        </text>
        <text x={ox + 4} y={oy + 12} className="fill-muted-foreground text-[9px]">
          0
        </text>
        <polyline
          points={pts.join(' ')}
          fill="none"
          stroke="#0EA5E9"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
