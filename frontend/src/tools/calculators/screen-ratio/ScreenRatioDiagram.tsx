'use client';

import { formatDimension } from './calculation';
import type { ScreenRatioResult } from './types';

const VIEW_W = 320;
const VIEW_H = 210;
const PAD = 36;

interface Props {
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  result: ScreenRatioResult | null;
}

/** Dynamic SVG frame — proportions follow the active ratio. */
export function ScreenRatioDiagram({
  ratioWidth,
  ratioHeight,
  ratioLabel,
  result,
}: Props) {
  const rw = ratioWidth > 0 ? ratioWidth : 16;
  const rh = ratioHeight > 0 ? ratioHeight : 9;
  const label = ratioLabel || `${rw}:${rh}`;
  const widthText = result
    ? `${formatDimension(result.width)} ${result.unit}`
    : 'Width';
  const heightText = result
    ? `${formatDimension(result.height)} ${result.unit}`
    : 'Height';

  const maxBoxW = VIEW_W - PAD * 2;
  const maxBoxH = VIEW_H - PAD * 2 - 8;
  const scale = Math.min(maxBoxW / rw, maxBoxH / rh);
  const boxW = rw * scale;
  const boxH = rh * scale;
  const boxX = (VIEW_W - boxW) / 2;
  const boxY = (VIEW_H - boxH) / 2;
  const stroke = '#c026d3';
  const tick = 5;

  return (
    <div className="space-y-1">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full max-w-full"
        role="img"
        aria-label={`Screen ratio diagram for ${label}, ${widthText} by ${heightText}`}
      >
        <title>Screen aspect ratio visualization</title>
        <desc>
          Rectangle scaled to the active width:height screen ratio. Labels
          update with dimensions when calculated.
        </desc>

        <rect
          x={boxX - 4}
          y={boxY - 4}
          width={boxW + 8}
          height={boxH + 8}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={1}
          rx={2}
        />
        <rect
          x={boxX}
          y={boxY}
          width={boxW}
          height={boxH}
          fill="#faf5ff"
          stroke={stroke}
          strokeWidth={2}
          rx={1}
        />

        <path
          d={`M${boxX} ${boxY - 10} V${boxY - 10 + tick} M${boxX + boxW} ${boxY - 10} V${boxY - 10 + tick} M${boxX} ${boxY - 10} H${boxX + boxW}`}
          stroke={stroke}
          fill="none"
          strokeWidth={1.25}
        />
        <text
          x={boxX + boxW / 2}
          y={boxY - 14}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 10, fontWeight: 600 }}
        >
          {widthText}
        </text>

        <path
          d={`M${boxX + boxW + 10} ${boxY} H${boxX + boxW + 10 - tick} M${boxX + boxW + 10} ${boxY + boxH} H${boxX + boxW + 10 - tick} M${boxX + boxW + 10} ${boxY} V${boxY + boxH}`}
          stroke={stroke}
          fill="none"
          strokeWidth={1.25}
        />
        <text
          x={boxX + boxW + 18}
          y={boxY + boxH / 2}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 10, fontWeight: 600 }}
          transform={`rotate(90 ${boxX + boxW + 18} ${boxY + boxH / 2})`}
        >
          {heightText}
        </text>

        <text
          x={boxX + boxW / 2}
          y={boxY + boxH / 2 + 5}
          textAnchor="middle"
          className="fill-fuchsia-700"
          style={{ fontSize: 15, fontWeight: 700 }}
        >
          {label}
        </text>
      </svg>
      <p className="text-center text-[11px] text-muted-foreground">
        Diagram follows the active screen aspect ratio.
      </p>
    </div>
  );
}
