'use client';

interface Props {
  product: string;
  factorA: string;
  factorB: string;
  sum: string;
  highlightFactors?: boolean;
  className?: string;
}

export function DiamondDiagram({
  product,
  factorA,
  factorB,
  sum,
  highlightFactors = false,
  className = '',
}: Props) {
  const w = 280;
  const h = 220;
  const cx = w / 2;
  const cy = h / 2;
  const pad = 28;

  // Diamond vertices: top, right, bottom, left
  const top = { x: cx, y: pad };
  const right = { x: w - pad, y: cy };
  const bottom = { x: cx, y: h - pad };
  const left = { x: pad, y: cy };

  const factorFill = highlightFactors ? '#087E8B' : '#163C43';
  const value = (v: string) => (v.trim() ? v : '—');

  return (
    <div
      className={`mx-auto w-full max-w-[280px] ${className}`}
      role="img"
      aria-label={`Diamond: product ${value(product)}, factors ${value(factorA)} and ${value(factorB)}, sum ${value(sum)}`}
    >
      <svg viewBox={`0 0 ${w} ${h}`} className="h-auto w-full">
        {/* X diagonals */}
        <line
          x1={left.x}
          y1={left.y}
          x2={right.x}
          y2={right.y}
          stroke="#94A3B8"
          strokeWidth={2}
        />
        <line
          x1={top.x}
          y1={top.y}
          x2={bottom.x}
          y2={bottom.y}
          stroke="#94A3B8"
          strokeWidth={2}
        />
        {/* Diamond outline */}
        <polygon
          points={`${top.x},${top.y} ${right.x},${right.y} ${bottom.x},${bottom.y} ${left.x},${left.y}`}
          fill="none"
          stroke="#087E8B"
          strokeWidth={2.5}
        />
        {/* Labels + values */}
        <text
          x={top.x}
          y={top.y - 8}
          textAnchor="middle"
          fontSize={10}
          fill="#64748B"
        >
          Product
        </text>
        <text
          x={top.x}
          y={top.y + 18}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill="#163C43"
          className="tabular-nums"
        >
          {value(product)}
        </text>

        <text
          x={left.x}
          y={left.y - 14}
          textAnchor="middle"
          fontSize={10}
          fill="#64748B"
        >
          Factor A
        </text>
        <text
          x={left.x}
          y={left.y + 6}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill={factorFill}
          className="tabular-nums"
        >
          {value(factorA)}
        </text>

        <text
          x={right.x}
          y={right.y - 14}
          textAnchor="middle"
          fontSize={10}
          fill="#64748B"
        >
          Factor B
        </text>
        <text
          x={right.x}
          y={right.y + 6}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill={factorFill}
          className="tabular-nums"
        >
          {value(factorB)}
        </text>

        <text
          x={bottom.x}
          y={bottom.y + 4}
          textAnchor="middle"
          fontSize={10}
          fill="#64748B"
        >
          Sum
        </text>
        <text
          x={bottom.x}
          y={bottom.y + 22}
          textAnchor="middle"
          fontSize={16}
          fontWeight={700}
          fill="#163C43"
          className="tabular-nums"
        >
          {value(sum)}
        </text>
      </svg>
    </div>
  );
}
