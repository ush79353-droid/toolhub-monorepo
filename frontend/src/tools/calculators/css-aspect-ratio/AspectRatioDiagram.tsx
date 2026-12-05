'use client';

import { formatDimension } from './calculation';
import type { CssAspectRatioResult } from './types';

const VIEW_W = 320;
const VIEW_H = 220;
const PAD = 24;

/** Nested reference frames + highlighted active ratio box. */
const FRAMES: readonly { label: string; rw: number; rh: number }[] = [
  { label: '16:10', rw: 16, rh: 10 },
  { label: '16:9', rw: 16, rh: 9 },
  { label: '17:10', rw: 17, rh: 10 },
  { label: '5:4', rw: 5, rh: 4 },
  { label: '5:3', rw: 5, rh: 3 },
  { label: '4:3', rw: 4, rh: 3 },
];

interface Props {
  result: CssAspectRatioResult | null;
}

export function AspectRatioDiagram({ result }: Props) {
  const activeRw = result?.ratioWidth ?? 16;
  const activeRh = result?.ratioHeight ?? 9;
  const activeLabel = result?.ratioLabel ?? '16:9';
  const widthText = result
    ? `${formatDimension(result.width)} ${result.unit}`
    : 'Width';
  const heightText = result
    ? `${formatDimension(result.height)} ${result.unit}`
    : 'Height';

  const maxBoxW = VIEW_W - PAD * 2;
  const maxBoxH = VIEW_H - PAD * 2 - 20;
  const scale = Math.min(maxBoxW / activeRw, maxBoxH / activeRh);
  const boxW = activeRw * scale;
  const boxH = activeRh * scale;
  const boxX = (VIEW_W - boxW) / 2;
  const boxY = (VIEW_H - boxH) / 2 - 4;

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full max-w-full"
        role="img"
        aria-label={`CSS aspect ratio diagram for ${activeLabel}, ${widthText} by ${heightText}`}
      >
        <title>CSS aspect ratio visualization</title>
        <desc>
          Landscape frame scaled to the selected ratio. Labels update with
          width and height; geometry stays proportional.
        </desc>

        {FRAMES.map((f, i) => {
          const s = Math.min(maxBoxW / f.rw, maxBoxH / f.rh) * (0.72 + i * 0.04);
          const w = f.rw * s;
          const h = f.rh * s;
          const x = (VIEW_W - w) / 2;
          const y = (VIEW_H - h) / 2 - 4;
          return (
            <rect
              key={f.label}
              x={x}
              y={y}
              width={w}
              height={h}
              fill="none"
              stroke="#e879f9"
              strokeWidth={0.75}
              opacity={0.35}
            />
          );
        })}

        <rect
          x={boxX}
          y={boxY}
          width={boxW}
          height={boxH}
          fill="#faf5ff"
          stroke="#c026d3"
          strokeWidth={2.25}
          rx={1}
        />

        <text
          x={VIEW_W / 2}
          y={boxY + boxH / 2 - 2}
          textAnchor="middle"
          className="fill-fuchsia-700"
          style={{ fontSize: 16, fontWeight: 700 }}
        >
          {activeLabel}
        </text>
        <text
          x={VIEW_W / 2}
          y={boxY + boxH / 2 + 14}
          textAnchor="middle"
          className="fill-slate-500"
          style={{ fontSize: 10 }}
        >
          CSS Aspect Ratio Calculator
        </text>

        <text
          x={VIEW_W / 2}
          y={boxY + boxH + 16}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 11, fontWeight: 600 }}
        >
          {widthText}
        </text>
        <text
          x={boxX - 10}
          y={boxY + boxH / 2}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 11, fontWeight: 600 }}
          transform={`rotate(-90 ${boxX - 10} ${boxY + boxH / 2})`}
        >
          {heightText}
        </text>
      </svg>

      <p className="text-center text-[11px] text-muted-foreground">
        Reference: 16:10 · 16:9 · 17:10 · 5:4 · 5:3 · 4:3
      </p>
    </div>
  );
}
