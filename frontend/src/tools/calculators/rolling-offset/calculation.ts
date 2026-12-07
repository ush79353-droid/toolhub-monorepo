/**
 * Pipe rolling offset (Omni Rolling Offset Calculator).
 *
 * c = √(h² + v²)
 * T = c / sin(θ)
 * R = c / tan(θ)
 *
 * Omni sample: h=100 cm, v=50 cm, θ=45° → c≈111.80, T≈158.11, R≈111.80.
 */

import type { RollingOffsetResult } from './types';

export const SOURCE_NOTE =
  'Omni rolling offset: c=√(h²+v²); T=c/sinθ; R=c/tanθ.';

export const DISCLAIMER =
  'Educational pipefitting geometry. Adjust for fitting takeoffs before cutting.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateRollingOffset(input: {
  rollCm: number;
  setCm: number;
  bendDeg: number;
}): RollingOffsetResult {
  if (!(input.rollCm >= 0) || !(input.setCm >= 0)) {
    throw new Error('Offsets must be non-negative');
  }
  if (!(input.rollCm > 0 || input.setCm > 0)) {
    throw new Error('Enter a positive roll or set offset');
  }
  if (!(input.bendDeg > 0) || !(input.bendDeg < 180)) {
    throw new Error('Bend angle must be between 0° and 180°');
  }

  const theta = (input.bendDeg * Math.PI) / 180;
  const sinT = Math.sin(theta);
  const tanT = Math.tan(theta);
  if (Math.abs(sinT) < 1e-12) {
    throw new Error('Bend angle yields zero sine');
  }
  if (Math.abs(tanT) < 1e-12) {
    throw new Error('Bend angle yields zero tangent');
  }

  const trueOffsetCm = Math.sqrt(
    input.rollCm * input.rollCm + input.setCm * input.setCm,
  );
  const travelCm = trueOffsetCm / sinT;
  const runCm = trueOffsetCm / tanT;

  return {
    trueOffsetCm: round(trueOffsetCm, 4),
    travelCm: round(travelCm, 4),
    runCm: round(runCm, 4),
    bendDeg: input.bendDeg,
    interpretation: `True offset ${round(trueOffsetCm, 2)} cm · travel ${round(travelCm, 2)} cm · run ${round(runCm, 2)} cm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
