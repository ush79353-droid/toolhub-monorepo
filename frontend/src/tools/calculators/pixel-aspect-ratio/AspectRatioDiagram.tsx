'use client';

import type { PixelAspectRatioResult } from './types';

const VIEW_W = 320;
const VIEW_H = 200;
const PAD = 36;

interface Props {
  /** Active display ratio parts (fallback 16:9). */
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  result: PixelAspectRatioResult | null;
}

/**
 * Dynamic frame diagram — box proportions follow the selected DAR,
 * not a fixed 16:9 template.
 */
export function AspectRatioDiagram({
  ratioWidth,
  ratioHeight,
  ratioLabel,
  result,
}: Props) {
  const rw = ratioWidth > 0 ? ratioWidth : 16;
  const rh = ratioHeight > 0 ? ratioHeight : 9;
  const label = ratioLabel || `${rw}:${rh}`;
  const widthText = result ? `${result.widthPx} px` : 'Width';
  const heightText = result ? `${result.heightPx} px` : 'Height';

  const maxBoxW = VIEW_W - PAD * 2;
  const maxBoxH = VIEW_H - PAD * 2 - 8;
  const scale = Math.min(maxBoxW / rw, maxBoxH / rh);
  const boxW = rw * scale;
  const boxH = rh * scale;
  const boxX = (VIEW_W - boxW) / 2;
  const boxY = (VIEW_H - boxH) / 2;

  const tick = 5;
  const stroke = '#c026d3';

  return (
    <div className="space-y-1">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full max-w-full"
        role="img"
        aria-label={`Display aspect ratio diagram for ${label}, ${widthText} by ${heightText}`}
      >
        <title>Pixel / display aspect ratio visualization</title>
        <desc>
          Rectangle scaled to the selected width:height display ratio. Labels
          update with pixel dimensions when calculated.
        </desc>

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

        {/* Width dimension bracket */}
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

        {/* Height dimension bracket */}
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
        Frame shape follows the selected display aspect ratio (DAR).
      </p>
    </div>
  );
}
