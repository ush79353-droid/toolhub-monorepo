'use client';

import { starCentersNormalized, starPath } from './calculation';

/** Old Glory palette (approximate Federal Standard references). */
const RED = '#B22234';
const WHITE = '#FFFFFF';
const BLUE = '#3C3B6E';

interface Props {
  /** Flag hoist (height) — any positive scale. */
  hoist: number;
  /** Flag fly (length) — any positive scale. */
  fly: number;
  className?: string;
}

/**
 * Live SVG U.S. flag: 13 stripes, blue canton, 50 stars in 9 alternating rows.
 * Geometry uses hoist:fly from props so custom proportions update the preview.
 */
export function FlagPreview({ hoist, fly, className = '' }: Props) {
  const H = hoist > 0 ? hoist : 10;
  const L = fly > 0 ? fly : 19;
  const stripeH = H / 13;
  const unionH = (7 * H) / 13;
  const unionL = (2 * L) / 5;
  const starR = (H * 0.0616) / 2;
  const centers = starCentersNormalized();

  return (
    <div
      className={`overflow-hidden rounded-lg border border-border bg-muted/20 p-2 ${className}`}
    >
      <svg
        viewBox={`0 0 ${L} ${H}`}
        className="mx-auto block h-auto w-full max-h-48"
        role="img"
        aria-label="United States flag preview with thirteen stripes and fifty stars"
        preserveAspectRatio="xMidYMid meet"
      >
        {Array.from({ length: 13 }, (_, i) => (
          <rect
            key={`stripe-${i}`}
            x={0}
            y={i * stripeH}
            width={L}
            height={stripeH}
            fill={i % 2 === 0 ? RED : WHITE}
          />
        ))}
        <rect x={0} y={0} width={unionL} height={unionH} fill={BLUE} />
        {centers.map((c, i) => (
          <path
            key={`star-${i}`}
            d={starPath(c.x * unionL, c.y * unionH, starR)}
            fill={WHITE}
          />
        ))}
      </svg>
    </div>
  );
}
