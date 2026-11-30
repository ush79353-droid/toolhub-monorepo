'use client';

import { fromMeters, roundN } from './calculation';
import type { LengthUnit, SofaSizeBreakdown, SofaSizeInput } from './types';

interface Props {
  breakdown: SofaSizeBreakdown | null;
  input: SofaSizeInput;
}

export function SofaDiagram({ breakdown, input }: Props) {
  if (!breakdown) {
    return (
      <div
        className="flex h-48 items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 text-xs text-muted-foreground"
        role="img"
        aria-label="Sofa diagram placeholder"
      >
        Enter sofa dimensions to preview.
      </div>
    );
  }

  const unit: LengthUnit = input.unit;
  const roomOn = input.showRoom && breakdown.roomAreaM2 != null;
  const roomL = roomOn ? Number(input.roomLength) || 1 : 1;
  const roomW = roomOn ? Number(input.roomWidth) || 1 : 1;
  const sofaWDisp = fromMeters(breakdown.overallWidthM, unit);
  const sofaDDisp = fromMeters(breakdown.overallDepthM, unit);

  const rotate = input.rotateSofa;
  const sofaAlongL = rotate ? sofaDDisp : sofaWDisp;
  const sofaAlongW = rotate ? sofaWDisp : sofaDDisp;

  const pad = 20;
  const viewW = 280;
  const viewH = 200;
  const scale = Math.min(
    (viewW - 2 * pad) / (roomOn ? roomL : sofaAlongL * 1.4),
    (viewH - 2 * pad) / (roomOn ? roomW : sofaAlongW * 1.4)
  );

  const rw = (roomOn ? roomL : sofaAlongL * 1.4) * scale;
  const rh = (roomOn ? roomW : sofaAlongW * 1.4) * scale;
  const ox = (viewW - rw) / 2;
  const oy = (viewH - rh) / 2;

  const sw = sofaAlongL * scale;
  const sh = sofaAlongW * scale;
  const sx = ox + (rw - sw) / 2;
  const sy = oy + (rh - sh) / 2;

  const isL =
    input.config === 'l_shaped' ||
    input.config === 'corner' ||
    input.sofaType === 'l_shaped';

  const seatH = fromMeters(breakdown.seatHeightM, unit);
  const overallH = fromMeters(breakdown.overallHeightM, unit);
  const frontH = 70;
  const frontScale = frontH / Math.max(overallH, 1);

  return (
    <div className="space-y-3">
      <figure className="rounded-xl border border-border bg-white px-3 py-3">
        <figcaption className="text-xs font-semibold text-accent">
          Top view {roomOn ? '(room + sofa)' : '(sofa footprint)'}
        </figcaption>
        <svg
          viewBox={`0 0 ${viewW} ${viewH}`}
          className="mx-auto mt-2 h-auto w-full max-w-[300px]"
          role="img"
          aria-label={`Top view sofa ${roundN(sofaWDisp, 1)} by ${roundN(sofaDDisp, 1)} ${unit}`}
        >
          <rect
            x={ox}
            y={oy}
            width={rw}
            height={rh}
            fill="#f3f7f8"
            stroke="#163c43"
            strokeWidth={1.5}
          />
          {isL ? (
            <g>
              <rect
                x={sx}
                y={sy}
                width={sw * 0.7}
                height={sh * 0.45}
                fill="#9bb5bb"
                stroke="#163c43"
                strokeWidth={1}
              />
              <rect
                x={sx}
                y={sy}
                width={sw * 0.35}
                height={sh}
                fill="#7a9aa1"
                stroke="#163c43"
                strokeWidth={1}
              />
            </g>
          ) : (
            <rect
              x={sx}
              y={sy}
              width={sw}
              height={sh}
              fill="#9bb5bb"
              stroke="#163c43"
              strokeWidth={1.5}
              rx={3}
            />
          )}
          <text
            x={sx + sw / 2}
            y={sy - 4}
            textAnchor="middle"
            fontSize={9}
            className="fill-accent"
          >
            {roundN(sofaAlongL, 1)} {unit}
          </text>
        </svg>
      </figure>

      <figure className="rounded-xl border border-border bg-white px-3 py-3">
        <figcaption className="text-xs font-semibold text-accent">
          Front / side sketch
        </figcaption>
        <svg
          viewBox="0 0 280 100"
          className="mx-auto mt-2 h-auto w-full max-w-[300px]"
          role="img"
          aria-label="Front and side sofa elevation"
        >
          {/* Front */}
          <rect
            x={20}
            y={90 - overallH * frontScale}
            width={120}
            height={overallH * frontScale}
            fill="#e8f0f2"
            stroke="#163c43"
          />
          <rect
            x={20}
            y={90 - seatH * frontScale}
            width={120}
            height={3}
            fill="#163c43"
          />
          <text x={80} y={14} textAnchor="middle" fontSize={9} className="fill-accent">
            Front · H {roundN(overallH, 1)} {unit}
          </text>
          {/* Side */}
          <rect
            x={170}
            y={90 - overallH * frontScale}
            width={fromMeters(breakdown.overallDepthM, unit) * frontScale * 0.9}
            height={overallH * frontScale}
            fill="#d5e4e7"
            stroke="#163c43"
          />
          <text x={210} y={14} textAnchor="middle" fontSize={9} className="fill-accent">
            Side · D {roundN(fromMeters(breakdown.overallDepthM, unit), 1)}
          </text>
        </svg>
      </figure>
    </div>
  );
}
