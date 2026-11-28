'use client';

import type { LaceSegment, LacingPattern } from './types';
import { LACING_PATTERN_LABELS } from './types';

interface LacingDiagramProps {
  pattern: LacingPattern;
  eyeletPairs: number;
  horizontalMm: number;
  verticalMm: number;
  segments: LaceSegment[];
  horizontalLabel: string;
  verticalLabel: string;
}

export function LacingDiagram({
  pattern,
  eyeletPairs,
  horizontalMm,
  verticalMm,
  segments,
  horizontalLabel,
  verticalLabel,
}: LacingDiagramProps) {
  const n = Math.max(2, Math.min(20, eyeletPairs || 2));
  const padX = 48;
  const padY = 28;
  const drawH = 120;
  const drawV = Math.max(80, Math.min(160, n * 18));
  const width = padX * 2 + drawH;
  const height = padY * 2 + drawV + 24;

  const scaleX = horizontalMm > 0 ? drawH / horizontalMm : 1;
  const scaleY = verticalMm > 0 ? drawV / (Math.max(1, n - 1) * verticalMm) : 1;

  const sx = (x: number) => padX + x * scaleX;
  // Flip Y so row 0 is at bottom (shoe orientation)
  const maxY = (n - 1) * verticalMm;
  const sy = (y: number) => padY + (maxY - y) * scaleY;

  const leftEy: { cx: number; cy: number }[] = [];
  const rightEy: { cx: number; cy: number }[] = [];
  for (let i = 0; i < n; i++) {
    const y = i * verticalMm;
    leftEy.push({ cx: sx(0), cy: sy(y) });
    rightEy.push({ cx: sx(horizontalMm), cy: sy(y) });
  }

  return (
    <div className="rounded-xl border border-border bg-white p-3">
      <p className="mb-2 text-[13px] font-semibold text-accent">
        {LACING_PATTERN_LABELS[pattern]} diagram
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto h-auto w-full max-w-[320px]"
        role="img"
        aria-label={`${LACING_PATTERN_LABELS[pattern]} lacing with ${n} eyelet pairs. Horizontal ${horizontalLabel}, vertical ${verticalLabel}.`}
      >
        {/* Spacing dimension H */}
        <line
          x1={padX}
          y1={height - 14}
          x2={padX + drawH}
          y2={height - 14}
          stroke="#163c43"
          strokeWidth="1"
          markerStart="url(#arrowL)"
          markerEnd="url(#arrowR)"
        />
        <text
          x={padX + drawH / 2}
          y={height - 2}
          textAnchor="middle"
          fill="#163c43"
          fontSize="9"
        >
          H {horizontalLabel}
        </text>

        {/* Spacing dimension V (left side) */}
        {n > 1 ? (
          <>
            <line
              x1={12}
              y1={sy(0)}
              x2={12}
              y2={sy(verticalMm)}
              stroke="#163c43"
              strokeWidth="1"
            />
            <text
              x={10}
              y={(sy(0) + sy(verticalMm)) / 2}
              textAnchor="end"
              dominantBaseline="middle"
              fill="#163c43"
              fontSize="8"
              transform={`rotate(-90 10 ${(sy(0) + sy(verticalMm)) / 2})`}
            >
              V
            </text>
          </>
        ) : null}

        <defs>
          <marker
            id="arrowL"
            markerWidth="6"
            markerHeight="6"
            refX="1"
            refY="3"
            orient="auto"
          >
            <path d="M6,0 L0,3 L6,6 Z" fill="#163c43" />
          </marker>
          <marker
            id="arrowR"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#163c43" />
          </marker>
        </defs>

        {/* Lace segments */}
        {segments.map((s, idx) => (
          <line
            key={idx}
            x1={sx(s.start.x)}
            y1={sy(s.start.y)}
            x2={sx(s.end.x)}
            y2={sy(s.end.y)}
            stroke={
              s.type === 'horizontal'
                ? '#c45c6a'
                : s.type === 'vertical'
                  ? '#5a8a94'
                  : '#163c43'
            }
            strokeWidth={s.type === 'vertical' ? 1.5 : 2}
            strokeDasharray={s.type === 'vertical' ? '4 3' : undefined}
            opacity={0.9}
          />
        ))}

        {/* Free-end hints at top */}
        {leftEy[n - 1] && rightEy[n - 1] ? (
          <>
            <line
              x1={leftEy[n - 1]!.cx}
              y1={leftEy[n - 1]!.cy}
              x2={leftEy[n - 1]!.cx - 18}
              y2={leftEy[n - 1]!.cy - 22}
              stroke="#c45c6a"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <line
              x1={rightEy[n - 1]!.cx}
              y1={rightEy[n - 1]!.cy}
              x2={rightEy[n - 1]!.cx + 18}
              y2={rightEy[n - 1]!.cy - 22}
              stroke="#c45c6a"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        ) : null}

        {/* Eyelets */}
        {leftEy.map((e, i) => (
          <circle
            key={`L${i}`}
            cx={e.cx}
            cy={e.cy}
            r={5}
            fill="#fff"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ))}
        {rightEy.map((e, i) => (
          <circle
            key={`R${i}`}
            cx={e.cx}
            cy={e.cy}
            r={5}
            fill="#fff"
            stroke="#163c43"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <p className="mt-1 text-center text-[11px] text-muted-foreground">
        Solid = visible path · dashed = vertical/hidden · top tips = free ends
      </p>
    </div>
  );
}
