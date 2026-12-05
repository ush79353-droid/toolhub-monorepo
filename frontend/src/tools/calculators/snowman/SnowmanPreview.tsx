'use client';

import type { SnowmanResult } from './types';

interface Props {
  result: SnowmanResult | null;
}

/** Lightweight SVG stacked-sphere preview — not a CAD render. */
export function SnowmanPreview({ result }: Props) {
  const n = result?.ballCount ?? 3;
  const ratio = result?.ratioParts ?? (n === 2 ? [5, 8] : [3, 5, 8]);
  // Draw bottom→top (large→small)
  const parts = result?.diametersM ?? [...ratio].reverse();
  const max = Math.max(...parts);
  const W = 120;
  const H = 140;
  const cx = W / 2;
  let y = H - 12;
  const circles: { cy: number; r: number }[] = [];
  for (const p of parts) {
    const r = (p / max) * 28;
    const cy = y - r;
    circles.push({ cy, r });
    y = cy - r + 2;
  }

  return (
    <div className="rounded-xl border border-border bg-muted/20 px-3 py-3 text-center">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mx-auto h-36 w-auto"
        role="img"
        aria-label={`${n}-ball snowman preview`}
      >
        {circles.map((c, i) => (
          <circle
            key={i}
            cx={cx}
            cy={c.cy}
            r={c.r}
            fill="#f8fafc"
            stroke="#087E8B"
            strokeWidth={2}
          />
        ))}
        {circles.length > 0 ? (
          <>
            <circle
              cx={cx - circles[circles.length - 1]!.r * 0.35}
              cy={circles[circles.length - 1]!.cy - 2}
              r={2}
              fill="#163C43"
            />
            <circle
              cx={cx + circles[circles.length - 1]!.r * 0.35}
              cy={circles[circles.length - 1]!.cy - 2}
              r={2}
              fill="#163C43"
            />
          </>
        ) : null}
      </svg>
      <p className="mt-1 text-xs text-muted-foreground">
        {result
          ? `${n}-ball · ${result.ratioLabel} · preview`
          : 'Snowman preview'}
      </p>
    </div>
  );
}
