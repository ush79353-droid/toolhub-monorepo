'use client';

import { formatDistanceMm } from './calculation';
import type { HyperfocalResult, LengthUnit } from './types';

interface Props {
  result: HyperfocalResult;
  unit: LengthUnit;
}

/** Side-view: camera → near → hyperfocal focus → infinity. */
export function HyperfocalDiagram({ result, unit }: Props) {
  const {
    nearLimitMm,
    farIsInfinity,
    focusDistanceMm,
    hyperfocalMm,
  } = result;

  const scaleMax = Math.max(hyperfocalMm, focusDistanceMm, nearLimitMm) * 1.15;

  const mapX = (mm: number) => {
    const t = Math.min(Math.max(mm / scaleMax, 0), 1);
    return 40 + t * 220;
  };

  const y = 70;
  const camX = 28;
  const nearX = mapX(nearLimitMm);
  const focusX = mapX(focusDistanceMm);
  const farX = 300;

  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label={`Hyperfocal ${formatDistanceMm(hyperfocalMm, unit, false)}; near ${formatDistanceMm(nearLimitMm, unit, false)}; far ${formatDistanceMm(null, unit, farIsInfinity)}`}
    >
      <svg viewBox="0 0 320 130" className="mx-auto h-auto w-full max-w-md">
        <line
          x1={camX}
          y1={y}
          x2={farX}
          y2={y}
          stroke="#cbd5e1"
          strokeWidth={2}
        />
        <rect
          x={camX}
          y={y - 18}
          width={Math.max(nearX - camX, 0)}
          height={36}
          fill="rgba(148,163,184,0.25)"
        />
        <rect
          x={nearX}
          y={y - 18}
          width={Math.max(farX - nearX, 2)}
          height={36}
          fill="rgba(8,126,139,0.2)"
          stroke="#087E8B"
          strokeWidth={1.5}
        />
        <rect
          x={camX - 10}
          y={y - 12}
          width={18}
          height={24}
          rx={2}
          fill="#087E8B"
        />
        <text x={camX - 8} y={y + 36} className="fill-accent" fontSize={9}>
          Camera
        </text>
        <line
          x1={nearX}
          y1={y - 22}
          x2={nearX}
          y2={y + 22}
          stroke="#0ea5e9"
          strokeWidth={2}
          strokeDasharray="3 2"
        />
        <text
          x={nearX}
          y={22}
          textAnchor="middle"
          className="fill-sky-700"
          fontSize={9}
        >
          Near
        </text>
        <circle cx={focusX} cy={y} r={5} fill="#DC2626" />
        <text
          x={focusX}
          y={22}
          textAnchor="middle"
          className="fill-rose-700"
          fontSize={9}
        >
          {result.focusedAtHyperfocal ? 'H' : 'Focus'}
        </text>
        {farIsInfinity ? (
          <>
            <polygon
              points={`${farX - 4},${y - 8} ${farX + 8},${y} ${farX - 4},${y + 8}`}
              fill="#16a34a"
            />
            <text
              x={farX - 2}
              y={110}
              textAnchor="end"
              className="fill-green-700"
              fontSize={9}
            >
              ∞
            </text>
          </>
        ) : null}
        <text x={160} y={122} textAnchor="middle" className="fill-slate-500" fontSize={9}>
          Acceptable sharpness → infinity when focused at H
        </text>
      </svg>
    </div>
  );
}
