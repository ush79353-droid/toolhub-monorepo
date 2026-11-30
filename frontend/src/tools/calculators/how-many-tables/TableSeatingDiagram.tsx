'use client';

import type { TableShape } from './types';

interface Props {
  shape: TableShape;
  seatCount: number;
  lengthLabel?: string;
  widthLabel?: string;
  diameterLabel?: string;
}

/** Original SVG seating preview — caps markers for readability. */
export function TableSeatingDiagram({
  shape,
  seatCount,
  lengthLabel,
  widthLabel,
  diameterLabel,
}: Props) {
  const n = Math.max(0, Math.min(seatCount, 24));
  const w = 280;
  const h = 180;
  const cx = w / 2;
  const cy = h / 2;

  if (shape === 'round') {
    const tableR = 48;
    const seatR = tableR + 22;
    const seats = Array.from({ length: n }, (_, i) => {
      const theta = (2 * Math.PI * i) / Math.max(n, 1) - Math.PI / 2;
      return {
        x: cx + seatR * Math.cos(theta),
        y: cy + seatR * Math.sin(theta),
      };
    });
    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="h-auto w-full max-w-sm"
        role="img"
        aria-label={`Round table diagram with ${seatCount} seats`}
      >
        <circle
          cx={cx}
          cy={cy}
          r={tableR}
          fill="#f8fafc"
          stroke="#163c43"
          strokeWidth={2}
        />
        {diameterLabel ? (
          <text
            x={cx}
            y={cy + 4}
            textAnchor="middle"
            className="fill-accent"
            fontSize={11}
          >
            ⌀ {diameterLabel}
          </text>
        ) : null}
        {seats.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={6} fill="#163c43" />
        ))}
        <text
          x={cx}
          y={h - 8}
          textAnchor="middle"
          className="fill-muted-foreground"
          fontSize={10}
        >
          {seatCount} seats
          {seatCount > 24 ? ' (preview capped)' : ''}
        </text>
      </svg>
    );
  }

  const tw = 160;
  const th = 56;
  const tx = cx - tw / 2;
  const ty = cy - th / 2;
  const longPerSide = Math.floor(n / 2);
  // Distribute markers along long sides; leftover as end markers if odd
  const top = Array.from({ length: longPerSide }, (_, i) => {
    const x = tx + ((i + 0.5) / Math.max(longPerSide, 1)) * tw;
    return { x, y: ty - 14 };
  });
  const bottom = Array.from({ length: longPerSide }, (_, i) => {
    const x = tx + ((i + 0.5) / Math.max(longPerSide, 1)) * tw;
    return { x, y: ty + th + 14 };
  });
  const ends: { x: number; y: number }[] = [];
  const remainder = n - longPerSide * 2;
  if (remainder >= 1) ends.push({ x: tx - 14, y: cy });
  if (remainder >= 2) ends.push({ x: tx + tw + 14, y: cy });

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="h-auto w-full max-w-sm"
      role="img"
      aria-label={`Rectangular table diagram with ${seatCount} seats`}
    >
      <rect
        x={tx}
        y={ty}
        width={tw}
        height={th}
        rx={4}
        fill="#f8fafc"
        stroke="#163c43"
        strokeWidth={2}
      />
      {lengthLabel ? (
        <text
          x={cx}
          y={cy + 4}
          textAnchor="middle"
          className="fill-accent"
          fontSize={10}
        >
          {lengthLabel}
          {widthLabel ? ` × ${widthLabel}` : ''}
        </text>
      ) : null}
      {[...top, ...bottom, ...ends].map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={6} fill="#163c43" />
      ))}
      <text
        x={cx}
        y={h - 8}
        textAnchor="middle"
        className="fill-muted-foreground"
        fontSize={10}
      >
        {seatCount} seats
        {seatCount > 24 ? ' (preview capped)' : ''}
      </text>
    </svg>
  );
}
