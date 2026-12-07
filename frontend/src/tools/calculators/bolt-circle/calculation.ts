/**
 * Bolt circle coordinates (Omni Bolt Circle Calculator).
 * B = 360° / n
 * θ_i = A + i·B  (i = 0 … n−1)
 * x_i = x_c + R·cos(θ_i)
 * y_i = y_c + R·sin(θ_i)
 * Source: https://www.omnicalculator.com/math/bolt-circle
 * Fixture: n=5, R=50, A=0 → (50,0), (15.4508,47.5528), …
 */

import type { BoltCircleResult, BoltHoleCoord } from './types';

export const SOURCE_NOTE =
  'Omni bolt circle: θ_i=A+360°·i/n; x=x_c+R cosθ; y=y_c+R sinθ (deg→rad).';

export const DISCLAIMER =
  'Educational bolt-pattern layout. Verify CNC/CAD axis conventions before cutting.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateBoltCircle(input: {
  holeCount: number;
  firstAngleDeg: number;
  offsetXMm: number;
  offsetYMm: number;
  radiusMm: number;
}): BoltCircleResult {
  const n = input.holeCount;
  if (!(n >= 1) || !Number.isInteger(n)) {
    throw new Error('Number of holes must be a positive whole number.');
  }
  if (!(input.radiusMm >= 0)) {
    throw new Error('Radius must be non-negative.');
  }
  if (!Number.isFinite(input.firstAngleDeg)) {
    throw new Error('First-hole angle must be a finite number.');
  }
  if (
    !Number.isFinite(input.offsetXMm) ||
    !Number.isFinite(input.offsetYMm)
  ) {
    throw new Error('Center offsets must be finite numbers.');
  }

  const step = 360 / n;
  const holes: BoltHoleCoord[] = [];
  for (let i = 0; i < n; i++) {
    const angleDeg = input.firstAngleDeg + step * i;
    const rad = (angleDeg * Math.PI) / 180;
    holes.push({
      index: i + 1,
      angleDeg: round(angleDeg, 6),
      xMm: round(input.offsetXMm + input.radiusMm * Math.cos(rad), 6),
      yMm: round(input.offsetYMm + input.radiusMm * Math.sin(rad), 6),
    });
  }

  return {
    holes,
    interpretation: `${n} holes on R=${input.radiusMm} mm · first angle ${input.firstAngleDeg}°.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
