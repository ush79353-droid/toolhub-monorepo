'use client';

import type { ClassroomSpacingResult, SeatingMode } from './types';
import { generateSeatingDiagramData } from './calculation';

interface Props {
  mode: SeatingMode;
  result: ClassroomSpacingResult | null;
}

export function ClassroomSeatingDiagram({ mode, result }: Props) {
  const data = result ? generateSeatingDiagramData(result) : null;
  const roomAcross = data?.roomAcross || 6;
  const roomAlong = data?.roomAlong || 8;
  const pad = 8;
  const vbW = 320;
  const vbH = 220;
  const scale = Math.min(
    (vbW - pad * 2) / roomAcross,
    (vbH - pad * 2) / roomAlong,
  );
  const ox = pad + (vbW - pad * 2 - roomAcross * scale) / 2;
  const oy = pad + (vbH - pad * 2 - roomAlong * scale) / 2;

  return (
    <div className="rounded-xl border border-border bg-muted/20 p-3">
      <p className="mb-2 text-xs font-medium text-muted-foreground">
        Classroom seating ({mode})
      </p>
      <svg
        viewBox={`0 0 ${vbW} ${vbH}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${mode} classroom seating diagram`}
      >
        <rect
          x={ox}
          y={oy}
          width={roomAcross * scale}
          height={roomAlong * scale}
          fill="#f8fafc"
          stroke="#163c43"
          strokeWidth={1.5}
          rx={4}
        />
        {(data?.placements ?? []).map((p, i) => (
          <g key={`${p.row}-${p.col}-${i}`}>
            <rect
              x={ox + p.x * scale}
              y={oy + p.y * scale}
              width={Math.max(2, p.w * scale)}
              height={Math.max(2, p.h * scale)}
              fill="#dbeafe"
              stroke="#2563eb"
              strokeWidth={1}
              rx={1.5}
            />
            <circle
              cx={ox + (p.x + p.w / 2) * scale}
              cy={oy + (p.y + p.h / 2) * scale}
              r={Math.max(1.5, Math.min(p.w, p.h) * scale * 0.22)}
              fill="#163c43"
              opacity={0.55}
            />
          </g>
        ))}
        {!data || data.placements.length === 0 ? (
          <text
            x={vbW / 2}
            y={vbH / 2}
            textAnchor="middle"
            className="fill-slate-400"
            fontSize={12}
          >
            Enter dimensions to preview desks
          </text>
        ) : null}
      </svg>
      {result ? (
        <p className="mt-2 text-xs text-muted-foreground">
          {result.capacity} desks · {result.rows} rows · usable{' '}
          {result.areaM2.toFixed(1)} m²
        </p>
      ) : null}
    </div>
  );
}
