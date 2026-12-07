'use client';

import { formatDistanceMm } from './calculation';
import type { DepthOfFieldResult, LengthUnit } from './types';

interface Props {
  result: DepthOfFieldResult;
  unit: LengthUnit;
}

/** Side-view schematic: camera → near → subject → far (or infinity). */
export function DofDiagram({ result, unit }: Props) {
  const {
    nearLimitMm,
    farLimitMm,
    farIsInfinity,
    subjectDistanceMm,
    hyperfocalMm,
  } = result;

  const maxFinite = Math.max(
    subjectDistanceMm,
    nearLimitMm,
    farIsInfinity ? subjectDistanceMm * 1.6 : (farLimitMm ?? subjectDistanceMm),
    hyperfocalMm * 0.15,
  );
  const scaleMax = farIsInfinity ? maxFinite * 1.25 : maxFinite * 1.05;

  const mapX = (mm: number) => {
    const t = Math.min(Math.max(mm / scaleMax, 0), 1);
    return 40 + t * 240;
  };

  const y = 70;
  const camX = 28;
  const nearX = mapX(nearLimitMm);
  const subX = mapX(subjectDistanceMm);
  const farX = farIsInfinity ? 290 : mapX(farLimitMm!);
  const sharpLeft = nearX;
  const sharpRight = farX;

  return (
    <div
      className="rounded-xl border border-border bg-white p-3"
      role="img"
      aria-label={`Depth of field from ${formatDistanceMm(nearLimitMm, unit, false)} to ${formatDistanceMm(farLimitMm, unit, farIsInfinity)}`}
    >
      <svg viewBox="0 0 320 130" className="mx-auto h-auto w-full max-w-md">
        <line
          x1={camX}
          y1={y}
          x2={300}
          y2={y}
          stroke="#cbd5e1"
          strokeWidth={2}
        />
        {/* blur zones */}
        <rect
          x={camX}
          y={y - 18}
          width={Math.max(sharpLeft - camX, 0)}
          height={36}
          fill="rgba(148,163,184,0.25)"
        />
        <rect
          x={sharpRight}
          y={y - 18}
          width={Math.max(300 - sharpRight, 0)}
          height={36}
          fill="rgba(148,163,184,0.25)"
        />
        {/* sharp zone */}
        <rect
          x={sharpLeft}
          y={y - 18}
          width={Math.max(sharpRight - sharpLeft, 2)}
          height={36}
          fill="rgba(8,126,139,0.2)"
          stroke="#087E8B"
          strokeWidth={1.5}
        />
        {/* camera */}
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
        {/* near */}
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
          fontWeight={600}
        >
          Near
        </text>
        {/* subject / focus */}
        <circle cx={subX} cy={y} r={6} fill="#DC2626" />
        <text
          x={subX}
          y={22}
          textAnchor="middle"
          className="fill-rose-700"
          fontSize={9}
          fontWeight={600}
        >
          Focus
        </text>
        {/* far */}
        <line
          x1={farX}
          y1={y - 22}
          x2={farX}
          y2={y + 22}
          stroke="#16a34a"
          strokeWidth={2}
          strokeDasharray="3 2"
        />
        <text
          x={Math.min(farX, 280)}
          y={118}
          textAnchor="middle"
          className="fill-green-700"
          fontSize={9}
          fontWeight={600}
        >
          {farIsInfinity ? 'Far ∞' : 'Far'}
        </text>
        <text
          x={160}
          y={118}
          textAnchor="middle"
          className="fill-slate-500"
          fontSize={8}
        >
          Teal = acceptably sharp · gray = blur
        </text>
      </svg>
      <p className="mt-1 text-center text-xs text-muted-foreground">
        Near {formatDistanceMm(nearLimitMm, unit, false)} · Focus{' '}
        {formatDistanceMm(subjectDistanceMm, unit, false)} · Far{' '}
        {formatDistanceMm(farLimitMm, unit, farIsInfinity)} · H{' '}
        {formatDistanceMm(hyperfocalMm, unit, false)}
      </p>
    </div>
  );
}
