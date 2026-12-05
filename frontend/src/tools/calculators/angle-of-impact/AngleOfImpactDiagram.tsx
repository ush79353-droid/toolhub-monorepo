import type { AngleOfImpactResult } from './types';

/**
 * Lightweight educational diagram: surface, elliptical stain, impact angle
 * relative to the surface (not a crime-scene illustration).
 */
export function AngleOfImpactDiagram({
  result,
}: {
  result: AngleOfImpactResult | null;
}) {
  const angle = result?.angleDegrees ?? 30;
  const ratio = result?.ratio ?? 0.5;
  // Ellipse: length along x, width along y (aspect from w/l).
  const rx = 70;
  const ry = Math.max(8, rx * Math.min(1, Math.max(0.05, ratio)));
  const rad = (angle * Math.PI) / 180;
  // Flight path from left, meeting surface at origin-ish; angle from surface.
  const pathLen = 85;
  const tipX = 160;
  const tipY = 118;
  const startX = tipX - pathLen * Math.cos(rad);
  const startY = tipY - pathLen * Math.sin(rad);

  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-muted/20 px-2 py-3"
      role="img"
      aria-label={
        result
          ? `Diagram of elliptical stain with estimated impact angle ${result.angleLabel}`
          : 'Diagram of elliptical bloodstain and impact angle'
      }
    >
      <svg
        viewBox="0 0 320 160"
        className="mx-auto h-auto w-full max-w-md"
        aria-hidden="true"
      >
        {/* Surface */}
        <line
          x1="40"
          y1="118"
          x2="280"
          y2="118"
          stroke="currentColor"
          className="text-accent"
          strokeWidth="2"
        />
        <text
          x="250"
          y="136"
          className="fill-muted-foreground"
          fontSize="10"
        >
          surface
        </text>

        {/* Perpendicular reference */}
        <line
          x1={tipX}
          y1="118"
          x2={tipX}
          y2="40"
          stroke="currentColor"
          className="text-muted-foreground"
          strokeWidth="1"
          strokeDasharray="4 3"
        />
        <text
          x={tipX + 4}
          y="52"
          className="fill-muted-foreground"
          fontSize="9"
        >
          90°
        </text>

        {/* Ellipse stain */}
        <ellipse
          cx={tipX}
          cy="118"
          rx={rx}
          ry={ry}
          fill="rgba(185, 28, 28, 0.35)"
          stroke="rgba(153, 27, 27, 0.85)"
          strokeWidth="1.5"
        />

        {/* Incoming path */}
        <line
          x1={startX}
          y1={startY}
          x2={tipX}
          y2={tipY}
          stroke="#2563eb"
          strokeWidth="2"
        />
        <circle cx={tipX} cy={tipY} r="3" fill="#2563eb" />

        {/* Angle arc (schematic) */}
        <path
          d={`M ${tipX + 36} 118 A 36 36 0 0 0 ${
            tipX + 36 * Math.cos(rad)
          } ${118 - 36 * Math.sin(rad)}`}
          fill="none"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
        <text
          x={tipX + 42}
          y={118 - 14}
          fill="#2563eb"
          fontSize="11"
          fontWeight="600"
        >
          α {result ? result.angleLabel : '—'}
        </text>
      </svg>
      <p className="px-2 text-center text-[10px] text-muted-foreground">
        Schematic only — ellipse proportions follow w/l; not a scene reconstruction.
      </p>
    </div>
  );
}
