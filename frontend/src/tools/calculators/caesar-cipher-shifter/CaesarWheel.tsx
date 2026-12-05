'use client';

import { LATIN_UPPER } from './types';

/**
 * Educational Caesar wheel: outer plaintext ring, inner ciphertext ring
 * rotated by normalized shift (encode mapping outer → inner).
 */
export function CaesarWheel({
  shift,
  mode = 'encode',
}: {
  /** Normalized 0…25 encode shift (or display shift). */
  shift: number;
  mode?: 'encode' | 'decode';
}) {
  const n = 26;
  const k = ((shift % n) + n) % n;
  const displayK = mode === 'decode' ? ((-k % n) + n) % n : k;
  const cx = 160;
  const cy = 160;
  const outerR = 132;
  const innerR = 88;
  const letters = LATIN_UPPER;

  const angleFor = (i: number, radius: number) => {
    // Start at top (−90°), clockwise.
    const deg = -90 + (i * 360) / n;
    const rad = (deg * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
      deg,
    };
  };

  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-muted/15 px-2 py-3"
      role="img"
      aria-label={`Caesar cipher wheel with shift ${k}. Outer A maps to inner ${letters[displayK]}.`}
    >
      <svg
        viewBox="0 0 320 320"
        className="mx-auto h-auto w-full max-w-sm"
        aria-hidden="true"
      >
        <circle
          cx={cx}
          cy={cy}
          r={outerR + 14}
          fill="none"
          stroke="currentColor"
          className="text-border"
          strokeWidth="1"
        />
        <circle
          cx={cx}
          cy={cy}
          r={(outerR + innerR) / 2}
          fill="none"
          stroke="currentColor"
          className="text-border"
          strokeWidth="1"
          strokeDasharray="2 4"
        />
        <circle
          cx={cx}
          cy={cy}
          r={innerR - 14}
          fill="rgba(56,189,248,0.08)"
          stroke="currentColor"
          className="text-accent"
          strokeWidth="1.5"
        />

        {letters.split('').map((_, i) => {
          const a = angleFor(i, (outerR + innerR) / 2);
          return (
            <line
              key={`ray-${i}`}
              x1={cx}
              y1={cy}
              x2={a.x}
              y2={a.y}
              stroke="currentColor"
              className="text-border"
              strokeWidth="0.6"
              opacity="0.5"
            />
          );
        })}

        {/* Outer (plaintext) ring */}
        {letters.split('').map((ch, i) => {
          const p = angleFor(i, outerR);
          return (
            <text
              key={`o-${ch}`}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="600"
              fill="#163c43"
            >
              {ch}
            </text>
          );
        })}

        {/* Inner (ciphertext) ring — rotated by displayK */}
        {letters.split('').map((ch, i) => {
          const pos = (i - displayK + n) % n;
          const p = angleFor(pos, innerR);
          return (
            <text
              key={`i-${ch}`}
              x={p.x}
              y={p.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize="11"
              fontWeight="600"
              fill="#2563eb"
            >
              {ch}
            </text>
          );
        })}

        <circle cx={cx} cy={cy} r="22" fill="#fff" stroke="#163c43" strokeWidth="1.5" />
        <text
          x={cx}
          y={cy - 4}
          textAnchor="middle"
          fontSize="10"
          fill="#163c43"
          fontWeight="700"
        >
          +{k}
        </text>
        <text
          x={cx}
          y={cy + 10}
          textAnchor="middle"
          fontSize="8"
          fill="#64748b"
        >
          {mode}
        </text>
      </svg>
      <p className="px-2 text-center text-[10px] text-muted-foreground">
        Outer ring = plaintext · Inner ring = ciphertext · A →{' '}
        {letters[displayK]} (shift {k}
        {mode === 'decode' ? ', decode direction' : ''})
      </p>
    </div>
  );
}
