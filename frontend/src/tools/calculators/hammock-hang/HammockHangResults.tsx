'use client';

import {
  formatForce,
  formatLength,
  roundN,
} from './calculation';
import type {
  ForceUnit,
  HammockHangResult,
  LengthUnit,
} from './types';

interface Props {
  result: HammockHangResult | null;
  lengthUnit: LengthUnit;
  forceUnit: ForceUnit;
  showTensionCompare: boolean;
}

function HammockDiagram({ result }: { result: HammockHangResult }) {
  const W = 360;
  const H = 200;
  const groundY = 180;
  const pad = 28;
  const maxSpan = Math.max(result.horizontalSuspensionM * 2 + 0.01, 0.01);
  // schematic scale
  const usable = W - pad * 2;
  const ridgeFrac = 0.45;
  const ridgeW = usable * ridgeFrac;
  const sideW = (usable - ridgeW) / 2;
  const leftAnchorX = pad;
  const rightAnchorX = W - pad;
  const leftAttachX = leftAnchorX + sideW;
  const rightAttachX = rightAnchorX - sideW;
  const dropRatio = Math.min(
    0.55,
    result.suspensionVerticalDropM /
      Math.max(result.horizontalSuspensionM, 0.01)
  );
  const attachY = groundY - 40 - result.estimatedSitHeightM * 20;
  const clampedAttachY = Math.min(groundY - 50, Math.max(50, attachY));
  const anchorY = clampedAttachY - 40 * dropRatio - 20;
  const lowY = clampedAttachY + 18;

  return (
    <div
      className="rounded-xl border border-border bg-muted/10 px-3 py-3"
      aria-label="Schematic hammock hang diagram"
    >
      <p className="mb-2 text-sm font-semibold text-accent">
        Schematic hang diagram
      </p>
      <p className="mb-2 text-xs text-muted-foreground">
        Not to exact engineering scale — proportions update with your angle and
        spacing.
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Hammock between anchors at about ${roundN(result.hangAngleDeg, 0)} degrees with estimated sit height labeled`}
      >
        <line
          x1={0}
          y1={groundY}
          x2={W}
          y2={groundY}
          stroke="currentColor"
          strokeWidth={2}
          opacity={0.35}
        />
        {/* trees */}
        <rect
          x={leftAnchorX - 8}
          y={anchorY - 10}
          width={16}
          height={groundY - (anchorY - 10)}
          fill="hsl(var(--accent) / 0.25)"
        />
        <rect
          x={rightAnchorX - 8}
          y={anchorY - 10}
          width={16}
          height={groundY - (anchorY - 10)}
          fill="hsl(var(--accent) / 0.25)"
        />
        {/* suspension */}
        <line
          x1={leftAnchorX}
          y1={anchorY}
          x2={leftAttachX}
          y2={clampedAttachY}
          stroke="hsl(var(--accent))"
          strokeWidth={2}
        />
        <line
          x1={rightAnchorX}
          y1={anchorY}
          x2={rightAttachX}
          y2={clampedAttachY}
          stroke="hsl(var(--accent))"
          strokeWidth={2}
        />
        {/* ridgeline */}
        <line
          x1={leftAttachX}
          y1={clampedAttachY}
          x2={rightAttachX}
          y2={clampedAttachY}
          stroke="hsl(var(--accent))"
          strokeWidth={1.5}
          strokeDasharray="4 3"
        />
        {/* hammock sag curve */}
        <path
          d={`M ${leftAttachX} ${clampedAttachY} Q ${(leftAttachX + rightAttachX) / 2} ${lowY} ${rightAttachX} ${clampedAttachY}`}
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth={3}
        />
        <circle cx={leftAnchorX} cy={anchorY} r={4} fill="hsl(var(--accent))" />
        <circle
          cx={rightAnchorX}
          cy={anchorY}
          r={4}
          fill="hsl(var(--accent))"
        />
        <text x={W / 2} y={groundY - 6} textAnchor="middle" fontSize={10}>
          ground
        </text>
        <text x={W / 2} y={lowY + 14} textAnchor="middle" fontSize={10}>
          sit height
        </text>
      </svg>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
        <li>
          Hang angle (from horizontal): {roundN(result.hangAngleDeg, 1)}°
        </li>
        <li>
          Ridgeline ratio: {roundN(result.ridgelineRatioPct, 1)}%
        </li>
      </ul>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold text-accent">{value}</p>
    </div>
  );
}

export function HammockHangResults({
  result,
  lengthUnit,
  forceUnit,
  showTensionCompare,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter positive spacing greater than ridgeline length, a hang angle
        between 0° and 90°, and weight to see estimates.
      </div>
    );
  }

  const L = lengthUnit;
  const F = forceUnit;

  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs text-muted-foreground">Recommended anchor height</p>
        <p className="text-2xl font-semibold text-accent">
          {formatLength(result.anchorHeightM, L)}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Sit height + estimated sag + suspension drop
        </p>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Suspension length / side"
          value={formatLength(result.suspensionLengthM, L)}
        />
        <Metric
          label="Horizontal distance / side"
          value={formatLength(result.horizontalSuspensionM, L)}
        />
        <Metric
          label="Suspension vertical drop"
          value={formatLength(result.suspensionVerticalDropM, L)}
        />
        <Metric
          label="Estimated sag offset"
          value={formatLength(result.estimatedSagOffsetM, L)}
        />
        <Metric
          label="Preferred / estimated sit height"
          value={formatLength(result.estimatedSitHeightM, L)}
        />
        <Metric
          label="Ridgeline ratio"
          value={`${roundN(result.ridgelineRatioPct, 1)}%`}
        />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <Metric
          label="Static tension / suspension line"
          value={formatForce(result.suspensionTensionN, F)}
        />
        <Metric
          label="Vertical load / side"
          value={formatForce(result.verticalLoadPerSideN, F)}
        />
      </div>

      <HammockDiagram result={result} />

      {showTensionCompare ? (
        <div className="rounded-xl border border-border bg-muted/10 px-3 py-3">
          <p className="mb-2 text-sm font-semibold text-accent">
            Understanding hammock suspension tension
          </p>
          <p className="mb-3 text-xs text-muted-foreground">
            For a fixed load, shallower angles raise idealized line tension: T =
            W / (2·sin θ). Not a certified rating.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[240px] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1.5 pr-2 font-medium">Angle</th>
                  <th className="py-1.5 font-medium">Tension / side</th>
                </tr>
              </thead>
              <tbody>
                {result.tensionCompare.map((row) => (
                  <tr
                    key={row.angleDeg}
                    className={
                      row.angleDeg === Math.round(result.hangAngleDeg)
                        ? 'bg-accent/10 font-semibold text-accent'
                        : 'text-accent'
                    }
                  >
                    <td className="py-1.5 pr-2">{row.angleDeg}°</td>
                    <td className="py-1.5">
                      {formatForce(row.tensionN, F)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <div className="rounded-lg border border-border bg-white px-3 py-2 text-xs text-muted-foreground">
        <p className="font-medium text-accent">Assumptions</p>
        <ul className="mt-1 list-disc space-y-0.5 pl-4">
          {result.assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </div>

      {result.warnings.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-xs text-amber-800">
          {result.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      ) : null}

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">
        Safety: inspect straps, trees, and hardware; protect bark; avoid
        excessive height; account for bouncing. This tool does not certify
        working loads.
      </p>
    </div>
  );
}
