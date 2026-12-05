'use client';

import type { MoonPhaseName } from './types';

interface Props {
  phaseAngle: number;
  phaseName: MoonPhaseName;
  illumination: number;
}

/**
 * Northern-hemisphere style disk: waxing lights from the right.
 * Terminator ellipse uses |cos(phaseAngle)| — visual approximation only.
 */
export function MoonPhaseVisual({
  phaseAngle,
  phaseName,
  illumination,
}: Props) {
  const a = ((phaseAngle % 360) + 360) % 360;
  const rad = (a * Math.PI) / 180;
  const rx = Math.abs(Math.cos(rad)) * 48;
  const waxing = a <= 180;
  // 0–90: dark ellipse; 90–180: light ellipse; 180–270: light; 270–360: dark
  const ellipseLit =
    (waxing && a >= 90) || (!waxing && a < 270);

  const label = `Moon illustration: ${phaseName}, ${(illumination * 100).toFixed(0)} percent illuminated`;

  return (
    <svg
      viewBox="0 0 120 120"
      className="mx-auto h-36 w-36 sm:h-40 sm:w-40"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="mp-surface" cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#f8f4e8" />
          <stop offset="55%" stopColor="#e4d9b8" />
          <stop offset="100%" stopColor="#c4b896" />
        </radialGradient>
        <clipPath id="mp-clip">
          <circle cx="60" cy="60" r="48" />
        </clipPath>
      </defs>
      <circle cx="60" cy="60" r="54" fill="#0b1220" />
      <g clipPath="url(#mp-clip)">
        <circle cx="60" cy="60" r="48" fill="#252b3a" />
        {waxing ? (
          <rect
            x="60"
            y="12"
            width="48"
            height="96"
            fill="url(#mp-surface)"
          />
        ) : (
          <rect
            x="12"
            y="12"
            width="48"
            height="96"
            fill="url(#mp-surface)"
          />
        )}
        <ellipse
          cx="60"
          cy="60"
          rx={Math.max(rx, 0.01)}
          ry="48"
          fill={ellipseLit ? 'url(#mp-surface)' : '#252b3a'}
        />
      </g>
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1"
      />
    </svg>
  );
}
