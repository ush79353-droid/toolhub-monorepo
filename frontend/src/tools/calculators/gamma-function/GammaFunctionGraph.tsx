'use client';

import {
  generateComplexMagnitudeGrid,
  generateExtendedGammaGraph,
  generatePositiveGammaGraph,
} from './calculation';

interface Props {
  variant: 'positive' | 'extended' | 'complex-mag';
  highlightX?: number | null;
  highlightY?: number | null;
  className?: string;
}

export function GammaFunctionGraph({
  variant,
  highlightX = null,
  highlightY = null,
  className = '',
}: Props) {
  const width = 400;
  const height = 240;
  const padL = 40;
  const padR = 12;
  const padT = 14;
  const padB = 32;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  if (variant === 'complex-mag') {
    const grid = generateComplexMagnitudeGrid();
    let maxLog = 0;
    for (const p of grid) {
      maxLog = Math.max(maxLog, Math.log10(1 + p.mag));
    }
    const reMin = -2.5;
    const reMax = 3.5;
    const imMin = -2.5;
    const imMax = 2.5;
    const toX = (re: number) =>
      padL + ((re - reMin) / (reMax - reMin)) * plotW;
    const toY = (im: number) =>
      padT + plotH - ((im - imMin) / (imMax - imMin)) * plotH;
    const cell = Math.max(plotW, plotH) / 40;

    return (
      <div
        className={`space-y-1 ${className}`}
        role="img"
        aria-label="Magnitude heatmap of complex Gamma"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full rounded-xl border border-border bg-white"
        >
          {grid.map((p, i) => {
            const intensity = Math.log10(1 + p.mag) / (maxLog || 1);
            const c = Math.round(255 - intensity * 180);
            return (
              <rect
                key={i}
                x={toX(p.re) - cell / 2}
                y={toY(p.im) - cell / 2}
                width={cell}
                height={cell}
                fill={`rgb(${c},${Math.round(200 + intensity * 40)},${Math.round(220 - intensity * 80)})`}
              />
            );
          })}
          <text
            x={padL + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            fontSize={11}
            fill="#0F172A"
            fontWeight={600}
          >
            |Γ(z)| heatmap (Re × Im)
          </text>
        </svg>
        <p className="text-xs text-muted-foreground">
          Darker / warmer cells indicate larger |Γ|. Poles are omitted.
        </p>
      </div>
    );
  }

  if (variant === 'extended') {
    const segments = generateExtendedGammaGraph();
    const xMin = -3.5;
    const xMax = 4;
    const yMin = -8;
    const yMax = 8;
    const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const toY = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;
    const zeroY = toY(0);
    const zeroX = toX(0);

    return (
      <div
        className={`space-y-1 ${className}`}
        role="img"
        aria-label="Gamma function with poles"
      >
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full rounded-xl border border-border bg-white"
        >
          {[0.25, 0.5, 0.75].map((f) => (
            <g key={f}>
              <line
                x1={padL}
                y1={padT + plotH * f}
                x2={padL + plotW}
                y2={padT + plotH * f}
                stroke="#E2E8F0"
                strokeWidth={1}
              />
              <line
                x1={padL + plotW * f}
                y1={padT}
                x2={padL + plotW * f}
                y2={padT + plotH}
                stroke="#E2E8F0"
                strokeWidth={1}
              />
            </g>
          ))}
          <line
            x1={padL}
            y1={zeroY}
            x2={padL + plotW}
            y2={zeroY}
            stroke="#94A3B8"
            strokeWidth={1}
          />
          <line
            x1={zeroX}
            y1={padT}
            x2={zeroX}
            y2={padT + plotH}
            stroke="#94A3B8"
            strokeWidth={1}
          />
          {[0, -1, -2, -3].map((p) => (
            <line
              key={p}
              x1={toX(p)}
              y1={padT}
              x2={toX(p)}
              y2={padT + plotH}
              stroke="#F87171"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          ))}
          {segments.map((seg, si) => {
            const d = seg
              .map(
                (p, i) =>
                  `${i === 0 ? 'M' : 'L'}${toX(p.x).toFixed(2)},${toY(p.y).toFixed(2)}`,
              )
              .join(' ');
            return (
              <path
                key={si}
                d={d}
                fill="none"
                stroke="#087E8B"
                strokeWidth={2}
              />
            );
          })}
          <text
            x={padL + plotW / 2}
            y={height - 8}
            textAnchor="middle"
            fontSize={11}
            fill="#0F172A"
            fontWeight={600}
          >
            Γ(x) with poles (dashed)
          </text>
        </svg>
      </div>
    );
  }

  // positive
  const pts = generatePositiveGammaGraph();
  const xMin = 0.15;
  const xMax = 5;
  let yMin = 0;
  let yMax = 1;
  for (const p of pts) {
    yMin = Math.min(yMin, p.y);
    yMax = Math.max(yMax, p.y);
  }
  yMax = Math.min(yMax * 1.05, 30);
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;
  const path = pts
    .map(
      (p, i) =>
        `${i === 0 ? 'M' : 'L'}${toX(p.x).toFixed(2)},${toY(p.y).toFixed(2)}`,
    )
    .join(' ');
  const showH =
    highlightX != null &&
    highlightY != null &&
    highlightX >= xMin &&
    highlightX <= xMax &&
    highlightY >= yMin &&
    highlightY <= yMax;

  return (
    <div
      className={`space-y-1 ${className}`}
      role="img"
      aria-label="Gamma function for positive reals"
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full rounded-xl border border-border bg-white"
      >
        {[0.25, 0.5, 0.75].map((f) => (
          <g key={f}>
            <line
              x1={padL}
              y1={padT + plotH * f}
              x2={padL + plotW}
              y2={padT + plotH * f}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
            <line
              x1={padL + plotW * f}
              y1={padT}
              x2={padL + plotW * f}
              y2={padT + plotH}
              stroke="#E2E8F0"
              strokeWidth={1}
            />
          </g>
        ))}
        <line
          x1={padL}
          y1={padT + plotH}
          x2={padL + plotW}
          y2={padT + plotH}
          stroke="#94A3B8"
          strokeWidth={1}
        />
        <line
          x1={padL}
          y1={padT}
          x2={padL}
          y2={padT + plotH}
          stroke="#94A3B8"
          strokeWidth={1}
        />
        {path ? (
          <path d={path} fill="none" stroke="#087E8B" strokeWidth={2.5} />
        ) : null}
        {showH ? (
          <circle
            cx={toX(highlightX!)}
            cy={toY(highlightY!)}
            r={5}
            fill="#087E8B"
          />
        ) : null}
        <text
          x={padL + plotW / 2}
          y={height - 8}
          textAnchor="middle"
          fontSize={11}
          fill="#0F172A"
          fontWeight={600}
        >
          y = Γ(x), x &gt; 0
        </text>
      </svg>
    </div>
  );
}
