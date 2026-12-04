'use client';

import { formatDimension } from './calculation';
import type { AspectRatio1610Result } from './types';
import { STANDARD_RATIO_LABEL } from './types';

/** Fixed 16:10 drawing box — never stretches with entered magnitude. */
const VIEW_W = 320;
const VIEW_H = 200;
const PAD = 28;
const BOX_W = VIEW_W - PAD * 2;
const BOX_H = (BOX_W * 10) / 16;
const BOX_X = PAD;
const BOX_Y = (VIEW_H - BOX_H) / 2;

const REFERENCE_RATIOS = ['16:10', '16:9', '17:10', '5:4', '5:3', '4:3'] as const;

interface Props {
  result: AspectRatio1610Result | null;
}

export function AspectRatioDiagram({ result }: Props) {
  const widthText = result
    ? `${formatDimension(result.width)} ${result.unit}`
    : 'Width';
  const heightText = result
    ? `${formatDimension(result.height)} ${result.unit}`
    : 'Height';

  return (
    <div className="space-y-2">
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        className="h-auto w-full max-w-full"
        role="img"
        aria-label={`16:10 aspect ratio diagram showing ${widthText} by ${heightText}`}
      >
        <title>16:10 aspect ratio visualization</title>
        <desc>
          Landscape rectangle fixed at 16:10. Dimension labels update with your
          inputs; the shape never stretches.
        </desc>

        {/* Soft guide frame */}
        <rect
          x={BOX_X - 4}
          y={BOX_Y - 4}
          width={BOX_W + 8}
          height={BOX_H + 8}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth={1}
          rx={2}
        />

        {/* Main 16:10 rectangle — magenta/purple outline */}
        <rect
          x={BOX_X}
          y={BOX_Y}
          width={BOX_W}
          height={BOX_H}
          fill="#faf5ff"
          stroke="#c026d3"
          strokeWidth={2.25}
          rx={1}
        />

        {/* Inner boundary lines */}
        <line
          x1={BOX_X + BOX_W / 2}
          y1={BOX_Y}
          x2={BOX_X + BOX_W / 2}
          y2={BOX_Y + BOX_H}
          stroke="#e879f9"
          strokeWidth={0.75}
          strokeDasharray="3 3"
          opacity={0.7}
        />
        <line
          x1={BOX_X}
          y1={BOX_Y + BOX_H / 2}
          x2={BOX_X + BOX_W}
          y2={BOX_Y + BOX_H / 2}
          stroke="#e879f9"
          strokeWidth={0.75}
          strokeDasharray="3 3"
          opacity={0.7}
        />

        {/* Center ratio label */}
        <text
          x={BOX_X + BOX_W / 2}
          y={BOX_Y + BOX_H / 2 - 4}
          textAnchor="middle"
          className="fill-fuchsia-700"
          style={{ fontSize: 18, fontWeight: 700 }}
        >
          {STANDARD_RATIO_LABEL}
        </text>
        <text
          x={BOX_X + BOX_W / 2}
          y={BOX_Y + BOX_H / 2 + 14}
          textAnchor="middle"
          className="fill-slate-500"
          style={{ fontSize: 10 }}
        >
          16:10 Aspect Ratio Calculator
        </text>

        {/* Width annotation */}
        <text
          x={BOX_X + BOX_W / 2}
          y={BOX_Y + BOX_H + 18}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 11, fontWeight: 600 }}
        >
          {widthText}
        </text>

        {/* Height annotation (rotated) */}
        <text
          x={BOX_X - 12}
          y={BOX_Y + BOX_H / 2}
          textAnchor="middle"
          className="fill-slate-600"
          style={{ fontSize: 11, fontWeight: 600 }}
          transform={`rotate(-90 ${BOX_X - 12} ${BOX_Y + BOX_H / 2})`}
        >
          {heightText}
        </text>
      </svg>

      <p className="text-center text-[11px] text-muted-foreground">
        Reference ratios:{' '}
        {REFERENCE_RATIOS.map((r, i) => (
          <span key={r}>
            <span
              className={
                r === '16:10' ? 'font-semibold text-fuchsia-700' : undefined
              }
            >
              {r}
            </span>
            {i < REFERENCE_RATIOS.length - 1 ? ' · ' : ''}
          </span>
        ))}
      </p>
    </div>
  );
}
